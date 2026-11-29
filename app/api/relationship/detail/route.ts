import { auth, currentUser } from "@clerk/nextjs/server";
import { pickBasicForLocale, readBasicResultForLocale } from "@/lib/relationship/basicResultByLocale";
import { effectiveViewerReportId, withProfileBirth } from "@/lib/account/profileGroup";
import { logServerError } from "@/lib/security/safeLog";
import { createRouteSupabaseClient, supabaseConfigErrorResponse } from "@/lib/supabase/serverClient";
import { NextResponse } from "next/server";
import {
  getPremiumPerspectiveForKind,
  getRomanticSajuDeepReport,
  getWorkColleagueDeepReport,
  getCohabitationDeepReport,
  getFamilyParentDeepReport,
  getFriendSocialDeepReport,
  hasPremiumCacheForKindLocale,
  isRelationshipFavorite,
  parseRelationshipKind,
  RELATIONSHIP_KINDS,
  RELATIONSHIP_KIND_LABELS,
  type RelationshipKind,
  type ResultPremiumByKind,
} from "@/lib/relationship/relationshipKind";
import { resolveRequestLocale } from "@/lib/i18n/llmLocale";
import { getResultBasicLocale } from "@/lib/relationship/resultBasicLocale";
import {
  getViewerPerspectiveSlice,
  localizeAxisFallbackLines,
} from "@/lib/relationship/normalizeRelationshipPerspectives";
import { fetchRelationshipReportByIdSafe } from "@/lib/relationship/relationshipReportQuery";
import { isBirthPlaceFallback } from "@/lib/v2/onboarding/birthFallbackPolicy";
import { resolveClerkDisplayNamesByUserId } from "@/lib/relationship/resolveClerkDisplayNames";
import {
  resolveMeDisplayName,
  resolveOtherDisplayName,
  slotDisplayNames,
  isStoredPlaceholderName,
} from "@/lib/relationship/relationshipPersonNames";
import { applyCurrentReportNames } from "@/lib/relationship/applyCurrentReportNames";
import { parseRomanticDeepViewModel } from "@/lib/relationship/detail/parseRomanticDeepViewModel";
import { assertOwnedViewerParticipantAccess } from "@/lib/report/assertOwnedReportAccess";
import { omitWorkContextOutputFromReport } from "@/lib/relationship/workColleague/stripWorkContextOutputForClient";
import { omitFamilyContextOutputFromReport } from "@/lib/relationship/familyParent/stripFamilyContextOutputForClient";
import { omitFriendContextOutputFromReport } from "@/lib/relationship/friend/stripFriendContextOutputForClient";
import { omitMarriageContextOutputFromReport } from "@/lib/relationship/marriage/stripMarriageContextOutputForClient";
import { omitRomanticContextInputFromReport } from "@/lib/relationship/romantic/stripRomanticContextInputForClient";
import { isRomanticV4ReportEnabled } from "@/lib/relationship/romantic/prototypeV4/romanticV4ReportFlag";
import { resolveRomanticV4ForResponse } from "@/lib/relationship/romantic/prototypeV4/productionAdapter/romanticV4Persistence";
import { calculateSajuBundle } from "@/lib/v2/saju/calculateSajuBundle";
import { toV1SajuApiPayload } from "@/lib/saju/toApiPayload";
import { extractDomainSajuSignals } from "@/lib/personCore/sajuSignals/extractDomainSajuSignals";
import { mapPsychMasterJson } from "@/lib/personCore/mappers/mapPsychMasterJson";
import { buildWorkColleagueReportEnriched } from "@/lib/relationship/enrichment/buildWorkColleagueReportEnriched";
import { buildFriendReportEnriched } from "@/lib/relationship/enrichment/buildFriendReportEnriched";
import { isStaleWorkReportBlock, isStaleFriendReportBlock } from "@/lib/relationship/reportStalenessGuard";
import { WORK_COLLEAGUE_DEEP_FORMAT } from "@/lib/prompts/relationshipPremium/workColleague";
import { FRIEND_SOCIAL_DEEP_FORMAT } from "@/lib/prompts/relationshipPremium/friendSocial";
import { describeSnapshot, loadReportInputFacts, parseInputSnapshot } from "@/lib/report/inputSnapshot";
import {
  accessibleSources,
  buildViewerByKind,
  loadPremiumAccess,
  pickPremiumSource,
  saveOwnedRelationshipPremium,
  type PremiumSource,
} from "@/lib/relationship/premiumAccess";
import type { Locale } from "@/lib/i18n/locale";

export const runtime = "nodejs";

/** 단일 관계 분석 행 + 현재 보는 사람 시점의 perspective 슬라이스 */
export async function GET(req: Request) {
  try {
    const sp = new URL(req.url).searchParams;
    const relationshipReportId = sp.get("relationshipReportId")?.trim();
    let viewerReportId = sp.get("viewerReportId")?.trim();

    const kindParam = sp.get("relationshipKind")?.trim();
    // "mine" | "shared" | "legacy" -- which readable copy to show (falls back
    // to mine > shared > legacy when the requested one is not readable).
    const requestedSource = sp.get("premiumSource")?.trim() || null;
    const relationshipKind = parseRelationshipKind(kindParam);
    const locale = resolveRequestLocale({
      bodyLanguage: sp.get("language") ?? sp.get("locale"),
      headerLanguage:
        req.headers.get("x-aha-locale") ?? req.headers.get("accept-language"),
    });

    if (!relationshipReportId || !viewerReportId) {
      return NextResponse.json(
        { error: "relationshipReportId와 viewerReportId가 필요합니다." },
        { status: 400 },
      );
    }

    const supabase = createRouteSupabaseClient();
    if (!supabase) return supabaseConfigErrorResponse();

    const { row: rr, error } = await fetchRelationshipReportByIdSafe(
      supabase,
      relationshipReportId,
    );

    if (error || !rr) {
      return NextResponse.json(
        { error: "관계 분석을 찾을 수 없습니다." },
        { status: 404 },
      );
    }

    const { userId } = await auth();
    // Main report passed by the screen -> the grouped report that is the
    // participant (lib/account/profileGroup.ts); unchanged otherwise.
    viewerReportId = await effectiveViewerReportId(supabase, viewerReportId, rr.report_id_a, rr.report_id_b);
    const accessGuard = await assertOwnedViewerParticipantAccess(
      supabase,
      userId,
      viewerReportId,
      rr.report_id_a,
      rr.report_id_b,
      locale,
    );
    if (accessGuard) return accessGuard;

    const partnerId =
      rr.report_id_a === viewerReportId ? rr.report_id_b : rr.report_id_a;

    // Everything below up to the response is independent once access is
    // checked, so it is fetched concurrently instead of one call after
    // another (each sequential hop was a separate DB / Clerk round trip).
    const fetchParticipant = async (reportId: string) => {
      const { data } = await supabase
        .from("reports")
        .select("id,name,birth_date,birth_time,birth_place,clerk_user_id,report_type,survey_answers")
        .eq("id", reportId)
        .maybeSingle();
      // Grouped self report -> the main report's saved birth details.
      return data ? await withProfileBirth(supabase, data) : data;
    };
    const repAPromise = fetchParticipant(rr.report_id_a);
    const repBPromise = fetchParticipant(rr.report_id_b);
    const partnerClerkNamePromise = (viewerReportId === rr.report_id_a ? repBPromise : repAPromise).then(
      (p) =>
        p?.report_type === "partner_manual"
          ? ({} as Awaited<ReturnType<typeof resolveClerkDisplayNamesByUserId>>)
          : resolveClerkDisplayNamesByUserId([p?.clerk_user_id]),
    );
    const legacyByKind = (rr.result_premium_by_kind ?? {}) as ResultPremiumByKind;
    const [repA, repB, basicLocaleRow, { access }, favorited, clerkUser, partnerClerkNameById] =
      await Promise.all([
        repAPromise,
        repBPromise,
        readBasicResultForLocale(supabase, relationshipReportId, locale),
        // Only what THIS viewer may read (premiumAccess.ts): own report, an
        // actively shared report of the partner, or the legacy row. Nothing
        // else reaches the response -- no body, no summary.
        loadPremiumAccess(supabase, {
          relationshipReportId,
          viewerReportId,
          partnerReportId: partnerId,
          viewerClerkUserId: userId ?? null,
          locale,
          legacyByKind,
          withPayload: true,
        }),
        isRelationshipFavorite(supabase, viewerReportId, relationshipReportId),
        userId ? currentUser() : Promise.resolve(null),
        partnerClerkNamePromise,
      ]);

    const viewer =
      viewerReportId === rr.report_id_a ? repA : repB;
    const partner =
      viewerReportId === rr.report_id_a ? repB : repA;

    // Free result in this screen's language (lib/relationship/basicResultByLocale.ts):
    // a result made in the other language is not shown here; the screen
    // offers to create one in this language instead.
    const basicPick = pickBasicForLocale({
      original: rr.result_basic,
      localeRow: basicLocaleRow,
      locale,
    });
    const basic = (basicPick.kind === "locale_row" || basicPick.kind === "original" ? basicPick.result : null) as {
      perspectives?: Record<string, Record<string, unknown>>;
    } | null;

    // Stored reports can carry built-in filler lines in the other language
    // (pre-fix padding); show those in the viewer's locale.
    const perspectiveBasic = localizeAxisFallbackLines(
      getViewerPerspectiveSlice(
        basic?.perspectives ?? null,
        viewerReportId,
        rr.report_id_a,
        rr.report_id_b,
        { partnerReportName: partner?.name },
      ),
      locale,
    );
    const storedKind = parseRelationshipKind(rr.relationship_kind);
    const activeKind = kindParam ? relationshipKind : storedKind;

    const chosenSource = {} as Record<RelationshipKind, PremiumSource | null>;
    for (const k of RELATIONSHIP_KINDS) {
      chosenSource[k] = pickPremiumSource(access[k], k === activeKind ? requestedSource : null);
    }
    const byKind = buildViewerByKind(access, locale, chosenSource, legacyByKind);
    const activeSource = chosenSource[activeKind];
    const activeAccess = access[activeKind];

    const perspectivePremium = getPremiumPerspectiveForKind(
      byKind,
      activeKind,
      viewerReportId,
      rr.report_id_a,
      rr.report_id_b,
      { partnerReportName: partner?.name },
    );

    const viewerIsReportA = viewerReportId === rr.report_id_a;
    // Locale-aware fallbacks (mirrors analyze/premium/route.ts's labelA/labelB
    // resolution) -- without an explicit `fallback`, resolveViewerDisplayName
    // and resolvePartnerDisplayName default to the hardcoded Korean "나"/
    // "상대", which would leak into an English-locale report whenever neither
    // a real name nor a Clerk name is available.
    // Canonical names (lib/relationship/relationshipPersonNames.ts): the
    // same rule every Relationship surface and generation prompt uses.
    const viewerName = resolveMeDisplayName({
      accountDisplayName: (clerkUser?.publicMetadata as Record<string, unknown> | undefined)?.displayName,
      reportName: viewer?.name,
      clerkFullName: clerkUser?.fullName,
      clerkFirstName: clerkUser?.firstName,
      locale,
    });
    const partnerIsManual = partner?.report_type === "partner_manual";
    const partnerName = resolveOtherDisplayName({
      isManualPartner: partnerIsManual,
      reportName: partner?.name,
      accountDisplayName: partner?.clerk_user_id ? partnerClerkNameById[partner.clerk_user_id] : undefined,
      locale,
    });
    // Current canonical name per report slot -- for surfaces that re-render a
    // stored report's name fields (Family). person_a_name/person_b_name below
    // keep their existing meaning (they seed the Romantic legacy substitution).
    const displayNames = slotDisplayNames({
      viewerIsReportA: viewerReportId === rr.report_id_a,
      meDisplayName: viewerName,
      otherDisplayName: partnerName,
    });
    // repA/repB.name is the raw DB `reports.name` column, which can hold a
    // legacy-stored placeholder literal ("상대", "Partner", "Person A", ...)
    // from before isStoredPlaceholderName existed -- using it as-is here
    // bypassed the canonical resolver entirely, so a viewer with a perfectly
    // real, resolvable nickname (viewerName/partnerName above) could still
    // see the literal placeholder word rendered as their name. Guard it the
    // same way the canonical resolver already treats a stored/snapshot name.
    const repAName = repA?.name?.trim();
    const repBName = repB?.name?.trim();
    const personAName =
      (repAName && !isStoredPlaceholderName(repAName) ? repAName : "") ||
      (viewerIsReportA ? viewerName : partnerName) ||
      "Person A";
    const personBName =
      (repBName && !isStoredPlaceholderName(repBName) ? repBName : "") ||
      (!viewerIsReportA ? viewerName : partnerName) ||
      "Person B";

    const romanticDeepRaw =
      activeKind === "romantic"
        ? getRomanticSajuDeepReport(byKind, locale)
        : null;
    const romanticDeepReport = romanticDeepRaw
      ? parseRomanticDeepViewModel(
          omitRomanticContextInputFromReport(romanticDeepRaw),
        )
      : null;

    const romanticV4Enabled = isRomanticV4ReportEnabled();
    const romanticDeepReportV4 =
      activeKind === "romantic" && romanticV4Enabled
        ? resolveRomanticV4ForResponse(byKind as unknown as Record<string, unknown>, locale)
        : null;

    let workColleagueDeepRaw =
      activeKind === "work"
        ? getWorkColleagueDeepReport(byKind, locale)
        : null;

    // Phase 3B Auto-Upgrade: if cached Work report is stale (e.g. missing saju_chart_a
    // or generated under old analysis_engine_version), re-hydrate it on the fly
    // deterministically (0 LLM credits, ~10ms execution) so the user gets fresh,
    // fully-wired Saju report data immediately on read.
    // Stale-format upgrade only for a report this viewer can already read
    // (never builds a paid report from nothing). Saved only into the
    // viewer's OWN report; a shared or legacy original is never rewritten.
    if (activeKind === "work" && workColleagueDeepRaw && isStaleWorkReportBlock(workColleagueDeepRaw)) {
      if (repA?.birth_date && repB?.birth_date) {
        try {
          const bundleA = calculateSajuBundle({
            birthDate: repA.birth_date,
            birthTime: repA.birth_time || "12:00",
          });
          const bundleB = calculateSajuBundle({
            birthDate: repB.birth_date,
            birthTime: repB.birth_time || "12:00",
          });
          const sajuJsonA = toV1SajuApiPayload(bundleA) as any;
          const sajuJsonB = toV1SajuApiPayload(bundleB) as any;
          const workSignalsA = extractDomainSajuSignals(bundleA, "work").work;
          const workSignalsB = extractDomainSajuSignals(bundleB, "work").work;
          const psychMasterA = mapPsychMasterJson({
            displayName: personAName,
            bundle: bundleA,
            surveyAnswers: (repA.survey_answers as any) ?? {},
          });
          const psychMasterB = mapPsychMasterJson({
            displayName: personBName,
            bundle: bundleB,
            surveyAnswers: (repB.survey_answers as any) ?? {},
          });

          workColleagueDeepRaw = buildWorkColleagueReportEnriched({
            nicknameA: personAName,
            nicknameB: personBName,
            sajuJsonA,
            sajuJsonB,
            birthPlaceA: repA.birth_place,
            birthPlaceB: repB.birth_place,
            psychMasterA,
            psychMasterB,
            workSignalsA,
            workSignalsB,
            personCoreMeta: {
              reportIdA: rr.report_id_a,
              reportIdB: rr.report_id_b,
              inputFingerprintA: `fp_${rr.report_id_a}`,
              inputFingerprintB: `fp_${rr.report_id_b}`,
            },
            locale,
          });

          if (activeSource === "mine" && userId) {
            void saveOwnedRelationshipPremium(supabase, {
              relationshipReportId,
              ownerReportId: viewerReportId,
              ownerClerkUserId: userId,
              kind: "work",
              locale: locale as Locale,
              payload: { format: WORK_COLLEAGUE_DEEP_FORMAT, report: workColleagueDeepRaw },
              reason: "auto_upgrade",
            });
          }
        } catch (e) {
          logServerError("Auto-upgrade work report failed", e);
        }
      }
    }

    // A saved report's structured name fields (meta.nickname_a/b,
    // section_dna.person_a/b.nickname, ...) are frozen at generation time --
    // if the viewer or partner's account nickname changed since, or the
    // partner's account wasn't resolvable yet at generation time (baking in
    // the locale placeholder "Partner"/"상대" as their literal "nickname"),
    // this report would otherwise keep showing that stale/placeholder name
    // forever. applyCurrentReportNames swaps ONLY those exact name-field
    // values to the canonical current names computed above (displayNames) --
    // it never touches free-text prose, so a generic "partner" used as a
    // relationship noun in the narrative is left exactly as written, and the
    // underlying analysis content is not regenerated or altered.
    const workColleagueDeepReport = workColleagueDeepRaw
      ? applyCurrentReportNames(omitWorkContextOutputFromReport(workColleagueDeepRaw), displayNames)
      : null;

    const cohabitationDeepRaw =
      activeKind === "cohabitation"
        ? getCohabitationDeepReport(byKind, locale)
        : null;
    const cohabitationDeepReport = cohabitationDeepRaw
      ? applyCurrentReportNames(omitMarriageContextOutputFromReport(cohabitationDeepRaw), displayNames)
      : null;

    const familyDeepRaw =
      activeKind === "family"
        ? getFamilyParentDeepReport(byKind, locale)
        : null;
    const familyDeepReport = familyDeepRaw
      ? applyCurrentReportNames(omitFamilyContextOutputFromReport(familyDeepRaw), displayNames)
      : null;

    let friendshipDeepRaw =
      activeKind === "friendship"
        ? getFriendSocialDeepReport(byKind, locale)
        : null;

    if (activeKind === "friendship" && friendshipDeepRaw && isStaleFriendReportBlock(friendshipDeepRaw)) {
      if (repA?.birth_date && repB?.birth_date) {
        try {
          const bundleA = calculateSajuBundle({
            birthDate: repA.birth_date,
            birthTime: repA.birth_time || "12:00",
          });
          const bundleB = calculateSajuBundle({
            birthDate: repB.birth_date,
            birthTime: repB.birth_time || "12:00",
          });
          const sajuJsonA = toV1SajuApiPayload(bundleA) as any;
          const sajuJsonB = toV1SajuApiPayload(bundleB) as any;
          const friendshipSignalsA = extractDomainSajuSignals(bundleA, "friendship").friendship;
          const friendshipSignalsB = extractDomainSajuSignals(bundleB, "friendship").friendship;
          const psychMasterA = mapPsychMasterJson({
            displayName: personAName,
            bundle: bundleA,
            surveyAnswers: (repA.survey_answers as any) ?? {},
          });
          const psychMasterB = mapPsychMasterJson({
            displayName: personBName,
            bundle: bundleB,
            surveyAnswers: (repB.survey_answers as any) ?? {},
          });

          friendshipDeepRaw = buildFriendReportEnriched({
            nicknameA: personAName,
            nicknameB: personBName,
            sajuJsonA,
            sajuJsonB,
            birthPlaceA: repA.birth_place,
            birthPlaceB: repB.birth_place,
            psychMasterA,
            psychMasterB,
            friendshipSignalsA,
            friendshipSignalsB,
            personCoreMeta: {
              reportIdA: rr.report_id_a,
              reportIdB: rr.report_id_b,
              inputFingerprintA: `fp_${rr.report_id_a}`,
              inputFingerprintB: `fp_${rr.report_id_b}`,
            },
            locale,
          });

          if (activeSource === "mine" && userId) {
            void saveOwnedRelationshipPremium(supabase, {
              relationshipReportId,
              ownerReportId: viewerReportId,
              ownerClerkUserId: userId,
              kind: "friendship",
              locale: locale as Locale,
              payload: { format: FRIEND_SOCIAL_DEEP_FORMAT, report: friendshipDeepRaw },
              reason: "auto_upgrade",
            });
          }
        } catch (e) {
          logServerError("Auto-upgrade friend report failed", e);
        }
      }
    }

    const friendshipDeepReport = friendshipDeepRaw
      ? applyCurrentReportNames(omitFriendContextOutputFromReport(friendshipDeepRaw), displayNames)
      : null;

    const activeKindReportReady =
      activeKind === "cohabitation"
        ? Boolean(cohabitationDeepReport)
        : activeKind === "work"
          ? Boolean(workColleagueDeepReport)
          : activeKind === "family"
            ? Boolean(familyDeepReport)
            : activeKind === "friendship"
              ? Boolean(friendshipDeepReport)
              : activeKind === "romantic"
                ? // When V4 is enabled for this environment, "ready" means a
                  // current V4 report specifically — a V1-only report no
                  // longer counts as ready, so the client shows its existing
                  // generate/regenerate affordance instead of silently
                  // rendering V2/legacy. When V4 is off (intentional
                  // environment-level rollback), V1 readiness is unchanged.
                  romanticV4Enabled
                  ? Boolean(romanticDeepReportV4)
                  : Boolean(romanticDeepReport)
                : false;

    // "Made with the info at that time" for the shown copy (best-effort:
    // never blocks the report if the snapshot column is not there yet).
    let premiumGeneratedWith: { generatedAt: string | null; inputsChanged: boolean | null } = {
      generatedAt: null,
      inputsChanged: null,
    };
    const shownRowId =
      activeSource === "mine" ? activeAccess.mine?.id : activeSource === "shared" ? activeAccess.shared?.id : null;
    if (shownRowId) {
      const { data: snapRow, error: snapErr } = await supabase
        .from("relationship_premium_reports")
        .select("input_snapshot, updated_at")
        .eq("id", shownRowId)
        .maybeSingle();
      if (!snapErr && snapRow) {
        const snap = parseInputSnapshot((snapRow as { input_snapshot?: unknown }).input_snapshot);
        if (snap) {
          const [fa, fb] = await Promise.all([
            loadReportInputFacts(supabase, rr.report_id_a),
            loadReportInputFacts(supabase, rr.report_id_b),
          ]);
          premiumGeneratedWith = describeSnapshot(snap, fa && fb ? [fa, fb] : null);
        } else {
          premiumGeneratedWith = { generatedAt: (snapRow as { updated_at?: string }).updated_at ?? null, inputsChanged: null };
        }
      }
    }

    const responseBody: Record<string, unknown> = {
      relationship_report_id: rr.id,
      report_id_a: rr.report_id_a,
      report_id_b: rr.report_id_b,
      viewer_is_report_a: viewerIsReportA,
      analysis_type: rr.analysis_type,
      relationship_kind: activeKind,
      relationship_kinds: RELATIONSHIP_KINDS,
      relationship_kind_labels: RELATIONSHIP_KIND_LABELS,
      viewer_report_id: viewerReportId,
      partner_report_id: partnerId,
      viewer_name: viewerName,
      partner_name: partnerName,
      my_name: viewerName,
      display_partner_name: partnerName,
      viewer_birth_time_unknown: !viewer?.birth_time?.trim(),
      partner_birth_time_unknown: !partner?.birth_time?.trim(),
      viewer_birth_place_unknown: isBirthPlaceFallback(viewer?.birth_place),
      partner_birth_place_unknown: isBirthPlaceFallback(partner?.birth_place),
      person_a_name: personAName,
      display_name_a: displayNames.a,
      display_name_b: displayNames.b,
      person_b_name: personBName,
      perspective_basic: perspectiveBasic,
      perspective_premium: perspectivePremium,
      romantic_deep_report: romanticDeepReport,
      romantic_deep_report_v4: romanticDeepReportV4,
      /** See romanticV4Enabled comment above — lets the client distinguish "V4 off in this environment" from "V4 on but unavailable for this report". */
      romantic_v4_enabled: romanticV4Enabled,
      work_colleague_deep_report: workColleagueDeepReport,
      cohabitation_deep_report: cohabitationDeepReport,
      family_deep_report: familyDeepReport,
      friendship_deep_report: friendshipDeepReport,
      /** Same completion rule as analyze cache / hub — non-stale report ready. */
      premium_ready: activeKindReportReady,
      // Per kind, in the language being viewed (another language's report
      // doesn't count -- it is generated separately).
      // Readiness = what THIS viewer can open in this language.
      premium_kinds_ready: RELATIONSHIP_KINDS.filter((k) =>
        hasPremiumCacheForKindLocale(byKind, k, locale),
      ),
      /** Per kind: readable copies for this viewer ("mine" | "shared" | "legacy"). */
      premium_access: Object.fromEntries(
        RELATIONSHIP_KINDS.map((k) => [k, accessibleSources(access[k])]),
      ),
      /** When the shown copy was made and whether inputs changed since (no raw data). */
      premium_generated_with: premiumGeneratedWith,
      /** Which copy of the active kind this response carries. */
      premium_source: activeSource,
      /** Id of that copy (mine/shared only; legacy has none). Used by the share section. */
      premium_report_id:
        activeSource === "mine"
          ? activeAccess.mine?.id ?? null
          : activeSource === "shared"
            ? activeAccess.shared?.id ?? null
            : null,
      locale,
      /** Locale the stored result_basic was generated in; null = unknown/legacy row. */
      basic_locale: getResultBasicLocale(basic),
      /** The free result exists only in this other language (offer "Create in this language"). */
      basic_other_locale: basicPick.kind === "other_locale_only" ? basicPick.otherLocale : null,
      is_favorite: favorited,
    };

    return NextResponse.json(responseBody);
  } catch (e) {
    logServerError("relationship/detail:", e, "internal_error");
    return NextResponse.json({ error: "조회 실패" }, { status: 500 });
  }
}
