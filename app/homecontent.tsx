// app/homecontent.tsx
"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { useClerkReady } from "@/lib/clerk/useClerkReady";
import { getPublicDisplayName, hasOAuthAccount } from "@/lib/clerk/displayName";
import {
  seedDisplayNameFromClerkFallback,
  shouldPromptForDisplayName,
} from "@/lib/clerk/displayNameSync";
import DisplayNameSetupModal from "@/components/home/DisplayNameSetupModal";
import ConnectionSuccessModal from "@/components/relationship/ConnectionSuccessModal";
import { AnimatePresence, motion } from "framer-motion";
import type { RelCounts, ResumeState } from "@/lib/home/homeEntryTypes";
import {
  invalidateReportSession,
  loadReportSession,
  getCachedReportId,
} from "@/lib/home/reportSession";
import { invalidateHomeResumeCache } from "@/lib/home/fetchHomeResumeClient";
import FirstEntryDiagnostics from "@/components/debug/FirstEntryDiagnostics";
import StitchLandingPage from "@/components/landing/stitch/StitchLandingPage";
import StartChoiceModal from "@/components/landing/stitch/StartChoiceModal";
import { hasSurveyV2Session } from "@/lib/v2/survey/session";
import { setStitchAuthHandler, setStitchPersonalChoiceHandler } from "@/lib/stitch/authBridge";
import { resolveEntryDestination } from "@/lib/routing/resolveEntryDestination";
import { homeInviteTokens, isInviteEntry } from "@/lib/invite/inviteEntry";
import type { EntryIntent } from "@/lib/routing/resolveEntryDestination";
import {
  resolveHubHrefForIntent,
  blueprintPath,
  relationHubPath,
} from "@/lib/stitch/hubPaths";
import { ROUTES } from "@/constants/routes";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { isPsychSurveyRequired } from "@/lib/i18n/localePolicy";
import { nextInfoStepPath } from "@/lib/profile/infoSteps";
import { setSelfProfileReturn } from "@/lib/relationship/selfProfileReturn";
import {
  buildDiscoveryRoleText,
  discoveryRoleTextToBody,
  fetchDiscoveryRoleIds,
} from "@/lib/relationship/map/discoveryRoleText";

const HomeAuthSignInPanel = dynamic(
  () => import("@/components/home/HomeAuthSignInPanel"),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[220px] items-center justify-center text-sm text-slate-500">
        로그인 화면을 불러오는 중…
      </div>
    ),
  },
);

const emptyResume = (): ResumeState => ({
  loading: false,
  reportId: null,
  hasReport: false,
  surveyCompleted: false,
  birthDate: null,
});

/**
 * Stitch 단일 진입 플로우:
 * 랜딩 [시작하기] → 모달(설문/로그인) → 설문 10문항 → 출생 → Blueprint
 * SSOT: loadReportSession (/api/home/resume). localStorage.reportId는 힌트만.
 */
export default function HomeContent() {
  const router = useRouter();
  const { messages, href: localize, locale } = useLocale();
  const searchParams = useSearchParams();
  const { isLoaded, isSignedIn, userId } = useClerkReady();
  const { user } = useUser();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [nameSetupOpen, setNameSetupOpen] = useState(false);
  const [startChoiceOpen, setStartChoiceOpen] = useState(false);
  const [startChoiceVariant, setStartChoiceVariant] = useState<"all" | "personal">("all");
  const [creatingReport, setCreatingReport] = useState(false);
  const [resume, setResume] = useState<ResumeState>({
    ...emptyResume(),
    loading: true,
  });
  const [relCounts, setRelCounts] = useState<RelCounts>({
    pending: 0,
    completed: 0,
  });

  useEffect(() => {
    setStitchAuthHandler(() => setAuthModalOpen(true));
    // Mobile browsers reload the tab after a trip to the mail app; Clerk's hash
    // (#/factor-one…) says sign-in was mid-way, so reopen it there.
    if (window.location.hash.startsWith("#/")) setAuthModalOpen(true);
    return () => setStitchAuthHandler(null);
  }, []);

  // Dock '나' while signed out: personal-analysis choice, not sign-in.
  useEffect(() => {
    setStitchPersonalChoiceHandler(() => {
      setStartChoiceVariant("personal");
      setStartChoiceOpen(true);
    });
    return () => setStitchPersonalChoiceHandler(null);
  }, []);

  // Invite / connect flow only when THIS visit's URL says so (lib/invite/inviteEntry.ts):
  // the plain site address never acts on a token left from an earlier invite.
  // Latched for the life of this page so in-page URL updates don't drop it.
  // Set in the effect below, which runs before the invite / connect effects.
  const inviteEntryRef = useRef(false);
  const storedInviteTokens = useCallback(
    () => homeInviteTokens(inviteEntryRef.current, typeof window === "undefined" ? null : localStorage),
    [],
  );

  useEffect(() => {
    if (isInviteEntry(searchParams)) inviteEntryRef.current = true;
    const token = searchParams.get("token");
    if (token) localStorage.setItem("inviteToken", token);
    const connectToken = searchParams.get("connectToken");
    if (connectToken) localStorage.setItem("connectToken", connectToken);
  }, [searchParams]);

  useEffect(() => {
    if (!authModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAuthModalOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [authModalOpen]);

  // "Start my analysis" while signed out opens sign-in; once signed in, the
  // same start continues (no second click). OAuth comes back via ?start=self.
  const pendingStartRef = useRef(false);
  useEffect(() => {
    if (isSignedIn && authModalOpen) {
      queueMicrotask(() => setAuthModalOpen(false));
    }
  }, [isSignedIn, authModalOpen]);

  useEffect(() => {
    if (!isLoaded) return;

    let cancelled = false;
    const hint =
      typeof window !== "undefined"
        ? localStorage.getItem("reportId")?.trim() ?? ""
        : "";

    if (!isSignedIn && !hint) {
      setResume(emptyResume());
      setRelCounts({ pending: 0, completed: 0 });
      return;
    }

    setResume((s) => ({
      ...s,
      loading: true,
      reportId: hint || s.reportId,
      hasReport: Boolean(hint || s.reportId),
    }));

    void (async () => {
      try {
        const session = await loadReportSession({
          context: "home",
          hydrate: true,
        });
        if (cancelled) return;

        setResume({
          loading: false,
          reportId: session.reportId || null,
          hasReport: session.hasReport,
          surveyCompleted: session.surveyCompleted,
          birthDate: session.birthDate,
        });
        setRelCounts(session.relationshipSummary);
      } catch (e) {
        console.error("[home] session_error");
        if (!cancelled) {
          setResume(emptyResume());
          setRelCounts({ pending: 0, completed: 0 });
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isLoaded, isSignedIn]);

  const inviteAutoRanRef = useRef(false);
  const connectAutoRanRef = useRef(false);
  // Birth-first invite/connect entry: guards the redirect to
  // /invite-birth's draft mode so it only fires once per mount, not on
  // every dependency change while still signed out.
  const inviteDraftRedirectRanRef = useRef(false);
  const connectDraftRedirectRanRef = useRef(false);

  const goToSurvey = useCallback(
    (reportId: string, opts?: { skipSurvey?: boolean }) => {
      const { inviteToken, connectToken } = storedInviteTokens();
      // Birth-data-first free relationship result: invite/connect-originated
      // signups skip the survey gate and go straight to birth entry, then a
      // free 10-role relationship result. Survey stays fully optional,
      // offered later from that result screen. This is the ONLY branch
      // point for that -- plain signup (no token) falls through unchanged
      // to the exact survey-first path this app always had.
      //
      // opts.skipSurvey lets a caller that already knows this is an
      // invite/connect flow say so explicitly, instead of this function
      // re-deriving it from localStorage: completeInvite/completeConnect
      // remove inviteToken/connectToken the moment they succeed, so by the
      // time most callers reach this function the token is already gone
      // and a localStorage-only check would silently fall through to the
      // survey path even for a real invite/connect joiner. Callers that
      // don't know (or aren't invite/connect-related) omit opts and keep
      // the old localStorage-derived behavior.
      const skipSurvey = opts?.skipSurvey ?? Boolean(inviteToken || connectToken);
      if (skipSurvey) {
        const params = new URLSearchParams({ reportId });
        router.push(localize(`${ROUTES.inviteBirth}?${params.toString()}`));
        return;
      }
      // US/KR onboarding split (lib/i18n/localePolicy.ts): a plain KR
      // signup (no invite/connect token) skips the mandatory 10-question
      // survey and goes straight to birth entry -- Saju data alone is
      // enough for a KR base analysis. US keeps the original
      // survey-first path unchanged. app/onboarding/birth itself still
      // double-checks this (isPsychSurveyRequired) so a stray/shared link
      // can't bypass the US gate.
      if (!isPsychSurveyRequired(locale)) {
        const params = new URLSearchParams({ reportId });
        router.push(localize(`${ROUTES.onboardingBirth}?${params.toString()}`));
        return;
      }
      const params = new URLSearchParams();
      params.set("reportId", reportId);
      router.push(localize(`${ROUTES.surveyV2}?${params.toString()}`));
    },
    [router, localize, locale, storedInviteTokens],
  );

  const [connectedModal, setConnectedModal] = useState<{
    sharerName: string;
    onConfirm: () => void;
    title?: string;
    body?: string;
    primaryLabel?: string;
    secondaryLabel?: string;
    onSecondary?: () => void;
    /**
     * Relationship Discovery: when set, the modal body is extended with the
     * "who is who to whom" sentences + role meanings for this pair.
     */
    discovery?: {
      reportId: string;
      relationshipReportId: string;
      partnerName: string;
    };
  } | null>(null);
  const [loadedRole, setLoadedRole] = useState<{ key: string; body: string } | null>(null);
  const discoveryKey = connectedModal?.discovery
    ? `${connectedModal.discovery.reportId}:${connectedModal.discovery.relationshipReportId}`
    : "";
  const discoveryRoleBody = loadedRole?.key === discoveryKey ? loadedRole.body : null;
  useEffect(() => {
    const d = connectedModal?.discovery;
    if (!d) return;
    let cancelled = false;
    void fetchDiscoveryRoleIds(d.reportId, d.relationshipReportId).then((ids) => {
      if (cancelled || !ids) return;
      const text = buildDiscoveryRoleText({
        locale,
        partnerName: d.partnerName,
        roleId: ids.roleId,
        reciprocalRoleId: ids.reciprocalRoleId,
        messages: messages.relationshipMap,
      });
      if (text) setLoadedRole({ key: discoveryKey, body: discoveryRoleTextToBody(text) });
    });
    return () => {
      cancelled = true;
    };
    // discoveryKey identifies the pair; the modal object itself changes identity often.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [discoveryKey, locale, messages]);

  /**
   * Relationship Discovery -- the inviter's side. When a friend joined via
   * this user's invite/connect link, the inviter's own membership row stays
   * "unseen" until they look at it. On the first home entry of a session with
   * a completed report, show one popup ("who are you to each other" + what it
   * means). "Check it out" marks it seen and opens the Relation Map focused on
   * that friend; "Later" leaves it unseen (the hub card still shows it).
   */
  const inviterDiscoveryRanRef = useRef(false);
  useEffect(() => {
    if (!isLoaded || !isSignedIn || resume.loading || inviterDiscoveryRanRef.current) return;
    const reportId = resume.reportId;
    if (!reportId || !resume.surveyCompleted) return;
    // A pending invite/connect acceptance owns the home screen's modal.
    const pending = storedInviteTokens();
    if (pending.inviteToken || pending.connectToken) return;
    try {
      if (sessionStorage.getItem("discoveryPopupShown") === reportId) {
        inviterDiscoveryRanRef.current = true;
        return;
      }
    } catch {
      /* storage unavailable: fall through, the ref still limits it to once per mount */
    }
    inviterDiscoveryRanRef.current = true;
    void (async () => {
      try {
        const res = await fetch(`/api/connect/discoveries?reportId=${encodeURIComponent(reportId)}`);
        const data = (await res.json().catch(() => null)) as {
          discoveries?: { relationshipReportId: string; name: string }[];
        } | null;
        const first = res.ok && Array.isArray(data?.discoveries) ? data.discoveries[0] : null;
        if (!first) return;
        try {
          sessionStorage.setItem("discoveryPopupShown", reportId);
        } catch {
          /* ignore */
        }
        setConnectedModal((prev) =>
          prev ?? {
            sharerName: first.name,
            title: messages.connect.discoveryTitle,
            body: messages.connect.discoveryBody(first.name),
            primaryLabel: messages.connect.discoveryConfirmCta,
            secondaryLabel: messages.connect.connectedSharerSecondaryCta,
            onSecondary: () => {},
            discovery: {
              reportId,
              relationshipReportId: first.relationshipReportId,
              partnerName: first.name,
            },
            onConfirm: () => {
              void fetch("/api/connect/discoveries/seen", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  reportId,
                  relationshipReportId: first.relationshipReportId,
                }),
              }).finally(() => {
                router.push(
                  localize(relationHubPath(reportId, first.relationshipReportId)),
                );
              });
            },
          },
        );
      } catch {
        /* best-effort popup: never block the home screen */
      }
    })();
  }, [
    storedInviteTokens,
    isLoaded,
    isSignedIn,
    resume.loading,
    resume.reportId,
    resume.surveyCompleted,
    messages,
    router,
    localize,
  ]);

  /**
   * Once a friend connection is actually usable (the joiner has their own
   * birth data on file — i.e. right when they log back in with a completed
   * report, or right after invite-birth saves it), give them a real choice
   * instead of dropping them straight into one destination: see the
   * connection they just formed, or their own free personal analysis.
   *
   * Relationship Discovery Flow V1: the primary CTA lands on the
   * Relation Map (relationHubPath's `focus` param), not directly on the
   * relationship detail/analysis page — "우리 관계 발견하기" is the map
   * reveal (role + description), with the actual free analysis one more
   * explicit tap away from there (PersonPreviewPanel's own CTA).
   */
  const buildReadyModalActions = useCallback(
    (reportId: string) => {
      const pendingRelationshipReportId =
        localStorage.getItem("pendingRelationshipReportId")?.trim() ?? "";
      localStorage.removeItem("pendingRelationshipReportId");
      localStorage.removeItem("pendingConnectionSharerName");
      localStorage.removeItem("pendingConnectionAlreadyConnected");
      const onConfirm = () => {
        router.push(
          localize(relationHubPath(reportId, pendingRelationshipReportId || undefined)),
        );
      };
      const onSecondary = () => router.push(localize(blueprintPath(reportId)));
      return {
        onConfirm,
        onSecondary,
        relationshipReportId: pendingRelationshipReportId,
      };
    },
    [router, localize],
  );

  /** 초대 링크 수락: 초대자와 내 리포트를 연결. 성공/이미완료 시 로컬 토큰 제거. */
  const completeInvite = useCallback(
    async (reportId: string, inviteToken: string) => {
      try {
        const res = await fetch("/api/invite/complete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ inviteToken, reportId }),
        });
        if (res.ok || res.status === 404 || res.status === 410) {
          localStorage.removeItem("inviteToken");
        }
        const body = (await res.json().catch(() => ({}))) as {
          sharer_name?: string | null;
          relationship_report_id?: string | null;
          alreadyConnected?: boolean | null;
        };
        if (body.relationship_report_id) {
          localStorage.setItem("pendingRelationshipReportId", body.relationship_report_id);
        }
        if (body.sharer_name) {
          localStorage.setItem("pendingConnectionSharerName", body.sharer_name);
          localStorage.setItem(
            "pendingConnectionAlreadyConnected",
            body.alreadyConnected ? "1" : "0",
          );
        }
        return {
          ok: res.ok,
          sharerName: body.sharer_name ?? null,
          alreadyConnected: body.alreadyConnected ?? false,
        };
      } catch (e) {
        console.error("[home] invite_complete_error");
        return { ok: false, sharerName: null, alreadyConnected: false };
      }
    },
    [],
  );

  /**
   * 개인 연결 링크 수락 — completeInvite와 동일한 모양(별도 시스템, 별도
   * localStorage 키)의 병렬 경로. 성공/이미완료(404) 시 로컬 토큰 제거.
   */
  const completeConnect = useCallback(
    async (reportId: string, connectToken: string) => {
      try {
        const res = await fetch("/api/connect/complete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token: connectToken, reportId }),
        });
        if (res.ok || res.status === 404) {
          localStorage.removeItem("connectToken");
        }
        const body = (await res.json().catch(() => ({}))) as {
          sharer_name?: string | null;
          relationshipReportId?: string | null;
          alreadyConnected?: boolean | null;
          error?: string | null;
        };
        if (body.relationshipReportId) {
          localStorage.setItem("pendingRelationshipReportId", body.relationshipReportId);
        }
        if (body.sharer_name) {
          localStorage.setItem("pendingConnectionSharerName", body.sharer_name);
          localStorage.setItem(
            "pendingConnectionAlreadyConnected",
            body.alreadyConnected ? "1" : "0",
          );
        }
        return {
          ok: res.ok,
          sharerName: body.sharer_name ?? null,
          alreadyConnected: body.alreadyConnected ?? false,
          // The API already distinguishes "expired/invalid" (404) from e.g.
          // "that's your own link" (400 selfLinkError) and localizes the
          // right copy for each -- the caller used to discard this and
          // always show the generic invalid-link message, so a self-link
          // click showed "link expired" instead of the accurate reason.
          errorMessage: body.error ?? null,
        };
      } catch (e) {
        console.error("[home] connect_complete_error");
        return { ok: false, sharerName: null, alreadyConnected: false, errorMessage: null };
      }
    },
    [],
  );

  /**
   * The actual report-creation body — no display-name concerns here at
   * all. Display name is a separate, account-level attribute (Clerk
   * publicMetadata, see lib/clerk/displayNameSync.ts), fully decoupled
   * from report creation/lifecycle.
   */
  const proceedToReportCreation = useCallback(async () => {
    const { inviteToken, connectToken } = storedInviteTokens();
    setCreatingReport(true);
    invalidateReportSession();
    invalidateHomeResumeCache();

    let data: { id: string };
    try {
      const res = await fetch("/api/report/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          report_type: "self",
        }),
      });
      const body = (await res.json().catch(() => ({}))) as {
        id?: string;
        error?: string;
      };
      if (!res.ok || !body.id) {
        console.error("[home] report_create_failed", res.status);
        alert(messages.errors.generic);
        setCreatingReport(false);
        return;
      }
      data = { id: body.id };
    } catch (e) {
      console.error("[home] report_create_error");
      alert(messages.errors.network);
      setCreatingReport(false);
      return;
    }

    localStorage.setItem("reportId", data.id);
    setResume({
      loading: false,
      reportId: data.id,
      hasReport: true,
      surveyCompleted: false,
      birthDate: null,
    });
    let sharerName: string | null = null;
    if (inviteToken) {
      localStorage.setItem("inviteToken", inviteToken);
      const result = await completeInvite(data.id, inviteToken);
      sharerName = result.sharerName;
    }
    if (connectToken) {
      const result = await completeConnect(data.id, connectToken);
      sharerName = result.sharerName;
    }

    // Captured from the local inviteToken/connectToken values (not a fresh
    // localStorage read) -- completeInvite/completeConnect above already
    // cleared those keys on success, so re-reading them here would always
    // come back empty. See goToSurvey's opts.skipSurvey comment.
    const cameFromInviteOrConnect = Boolean(inviteToken || connectToken);

    setCreatingReport(false);

    // A connection was actually made (invite or connect) — show the
    // "connected with X!" confirmation before continuing, instead of
    // silently dropping the joiner straight into the survey with zero
    // acknowledgment that a relationship was formed. No connection (plain
    // first-time signup) skips straight to the survey as before.
    if (sharerName) {
      setConnectedModal({
        sharerName,
        onConfirm: () => goToSurvey(data.id, { skipSurvey: cameFromInviteOrConnect }),
      });
      return;
    }
    goToSurvey(data.id, { skipSurvey: cameFromInviteOrConnect });
  }, [goToSurvey, messages, completeInvite, completeConnect, storedInviteTokens]);

  /**
   * Explicit save from DisplayNameSetupModal (email/password signup) —
   * saves the name first, then proceeds. Display-name save and report
   * creation stay two separate calls, never coupled into one request.
   */
  const handleNameSetupSubmit = useCallback(
    async (name: string) => {
      setCreatingReport(true);
      try {
        const res = await fetch("/api/account/display-name", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ displayName: name }),
        });
        if (!res.ok) {
          console.error("[home] display_name_save_failed", res.status);
          alert(messages.errors.generic);
          return;
        }
        await user?.reload?.();
        setNameSetupOpen(false);
        await proceedToReportCreation();
      } catch (e) {
        console.error("[home] display_name_save_error");
        alert(messages.errors.network);
      } finally {
        setCreatingReport(false);
      }
    },
    [user, messages, proceedToReportCreation],
  );

  const createReportAndSurvey = useCallback(async () => {
    if (!userId) {
      pendingStartRef.current = true;
      setAuthModalOpen(true);
      return;
    }
    pendingStartRef.current = false;
    // Google/OAuth signup: seed publicMetadata.displayName from the
    // provider's own name, silently, only if nothing is set yet — no
    // extra prompt. Email/password signup has no name to seed from, so
    // DisplayNameSetupModal collects one (see handleNameSetupSubmit)
    // before report creation proceeds. Already has a name -> skip both.
    const existingDisplayName = getPublicDisplayName(user);
    if (shouldPromptForDisplayName(existingDisplayName, hasOAuthAccount(user))) {
      setNameSetupOpen(true);
      return;
    }
    if (!existingDisplayName) {
      const seeded = await seedDisplayNameFromClerkFallback(user ?? null);
      // shouldPromptForDisplayName never re-checks an OAuth account, on the
      // assumption the provider always has a name to seed from — but some
      // Google/Workspace accounts expose no usable name (privacy settings,
      // enterprise policy), so the seed silently returns null and this
      // person would otherwise proceed straight into report creation
      // permanently nameless ("탐사자"/"상대" everywhere downstream), with
      // no path to ever be asked. Fall back to the same explicit prompt
      // email signup always gets.
      if (!seeded) {
        setNameSetupOpen(true);
        return;
      }
    }
    setNameSetupOpen(false);
    await proceedToReportCreation();
  }, [userId, user, proceedToReportCreation]);

  /**
   * 초대 링크로 진입 시 랜딩 히어로를 보여주지 않고 바로 이어서 진행.
   * - 로그인 안 됨 → 생년월일시+장소부터 입력받고(app/invite-birth 드래프트
   *   모드), 로그인/가입은 "제출" 시점에만 요구 -- 그 페이지가 로그인 완료
   *   후 리포트 생성+초대 연결+출생정보 저장까지 알아서 이어간다
   * - 완료된 리포트 있음 → 즉시 연결 후 관계 허브로
   * - 진행 중/미완료 리포트 있음 → 그 리포트로 연결 후 설문 이어하기
   * - 리포트 없음 → 새로 생성 후 설문 (완료 후 자동 연결)
   */
  useEffect(() => {
    if (!isLoaded || resume.loading || inviteAutoRanRef.current) return;
    const { inviteToken } = storedInviteTokens();
    if (!inviteToken) return;

    if (!isSignedIn) {
      if (!inviteDraftRedirectRanRef.current) {
        inviteDraftRedirectRanRef.current = true;
        router.push(localize(ROUTES.inviteBirth));
      }
      return;
    }

    inviteAutoRanRef.current = true;

    // A member only fills in what is actually missing (shared rule: KR survey
    // optional, US required). Nothing already saved is asked again.
    const inviteeMissingStep = resume.reportId
      ? nextInfoStepPath({
          reportId: resume.reportId,
          hasBirth: Boolean(resume.birthDate),
          hasSurvey: resume.surveyCompleted,
          surveyRequired: isPsychSurveyRequired(locale),
        })
      : null;

    if (resume.reportId && !inviteeMissingStep) {
      const reportId = resume.reportId;
      void completeInvite(reportId, inviteToken).then(({ sharerName, alreadyConnected }) => {
        const goToHub = () => router.push(localize(relationHubPath(reportId)));
        if (sharerName) {
          const { onConfirm, onSecondary, relationshipReportId } =
            buildReadyModalActions(reportId);
          setConnectedModal({
            sharerName,
            onConfirm,
            title: alreadyConnected
              ? messages.connect.alreadyConnectedTitle(sharerName)
              : messages.connect.discoveryReadyTitle(sharerName),
            body: alreadyConnected
              ? messages.connect.alreadyConnectedBody
              : messages.connect.discoveryReadyBody,
            primaryLabel: messages.connect.discoverRelationshipCta,
            secondaryLabel: messages.connect.connectedJoinerPersonalAnalysisCta,
            onSecondary,
            discovery:
              !alreadyConnected && relationshipReportId
                ? { reportId, relationshipReportId, partnerName: sharerName }
                : undefined,
          });
          return;
        }
        goToHub();
      });
      return;
    }

    if (resume.hasReport && resume.reportId && inviteeMissingStep) {
      const reportId = resume.reportId;
      const missingStep = inviteeMissingStep;
      // After the missing step, come back to the Relation Map (connected).
      const fillMissing = () => {
        setSelfProfileReturn(relationHubPath(reportId));
        router.push(localize(missingStep));
      };
      void completeInvite(reportId, inviteToken).then(({ sharerName, alreadyConnected }) => {
        if (sharerName) {
          setConnectedModal({
            sharerName,
            onConfirm: fillMissing,
            title: alreadyConnected
              ? messages.connect.alreadyConnectedTitle(sharerName)
              : undefined,
            body: alreadyConnected ? messages.connect.alreadyConnectedBody : undefined,
          });
          return;
        }
        fillMissing();
      });
      return;
    }

    void createReportAndSurvey();
  }, [
    storedInviteTokens,
    isLoaded,
    isSignedIn,
    resume,
    completeInvite,
    createReportAndSurvey,
    goToSurvey,
    router,
    localize,
    messages,
    buildReadyModalActions,
    locale,
  ]);

  /**
   * 개인 연결 링크로 진입 시 이어서 진행 — 위 초대 링크 이펙트와 동일한
   * 구조의 병렬 경로(별도 ref, 별도 localStorage 키). 두 토큰은 서로 다른
   * 시스템이라 동시에 존재할 일이 없지만, 혹시 있어도 서로의 ref/키를
   * 건드리지 않는다.
   */
  useEffect(() => {
    if (!isLoaded || resume.loading || connectAutoRanRef.current) return;
    const { connectToken } = storedInviteTokens();
    if (!connectToken) return;

    if (!isSignedIn) {
      if (!connectDraftRedirectRanRef.current) {
        connectDraftRedirectRanRef.current = true;
        router.push(localize(ROUTES.inviteBirth));
      }
      return;
    }

    connectAutoRanRef.current = true;

    // completeConnect resolves `res.ok` — a 404 here means the token itself
    // didn't resolve (invalid/expired/reset), not "already connected" (the
    // link is a persistent, reusable token, never consumed on success). The
    // caller used to ignore this and always navigate on, so a real failure
    // looked identical to success: the user reached the dashboard with
    // nothing actually connected and no indication anything went wrong.
    if (resume.surveyCompleted && resume.reportId) {
      const reportId = resume.reportId;
      void completeConnect(reportId, connectToken).then(({ ok, sharerName, alreadyConnected, errorMessage }) => {
        if (!ok) alert(errorMessage ?? messages.connect.invalidBody);
        const goToHub = () => router.push(localize(relationHubPath(reportId)));
        if (ok && sharerName) {
          const { onConfirm, onSecondary, relationshipReportId } =
            buildReadyModalActions(reportId);
          setConnectedModal({
            sharerName,
            onConfirm,
            title: alreadyConnected
              ? messages.connect.alreadyConnectedTitle(sharerName)
              : messages.connect.discoveryReadyTitle(sharerName),
            body: alreadyConnected
              ? messages.connect.alreadyConnectedBody
              : messages.connect.discoveryReadyBody,
            primaryLabel: messages.connect.discoverRelationshipCta,
            secondaryLabel: messages.connect.connectedJoinerPersonalAnalysisCta,
            onSecondary,
            discovery:
              !alreadyConnected && relationshipReportId
                ? { reportId, relationshipReportId, partnerName: sharerName }
                : undefined,
          });
          return;
        }
        goToHub();
      });
      return;
    }

    if (resume.hasReport && resume.reportId) {
      const reportId = resume.reportId;
      void completeConnect(reportId, connectToken).then(({ ok, sharerName, alreadyConnected, errorMessage }) => {
        if (!ok) alert(errorMessage ?? messages.connect.invalidBody);
        if (ok && sharerName) {
          setConnectedModal({
            sharerName,
            onConfirm: () => goToSurvey(reportId, { skipSurvey: true }),
            title: alreadyConnected
              ? messages.connect.alreadyConnectedTitle(sharerName)
              : undefined,
            body: alreadyConnected ? messages.connect.alreadyConnectedBody : undefined,
          });
          return;
        }
        goToSurvey(reportId, { skipSurvey: true });
      });
      return;
    }

    void createReportAndSurvey();
  }, [
    storedInviteTokens,
    isLoaded,
    isSignedIn,
    resume,
    completeConnect,
    createReportAndSurvey,
    goToSurvey,
    router,
    localize,
    messages,
    buildReadyModalActions,
  ]);

  // "/?start=self": arriving from the relationship hub ("add my details
  // first") -- start the same free self-profile flow as the start button
  // (name prompt included). Signed out: open the sign-in modal instead.
  const startSelfRanRef = useRef(false);
  // "/?start=choice": after linking a 30-day pass -- open the existing
  // "where to start" chooser (personal / relationship / Decision Journal).
  useEffect(() => {
    const start = searchParams.get("start");
    if ((start !== "self" && start !== "choice" && start !== "personal") || startSelfRanRef.current) return;
    if (!isLoaded || resume.loading) return;
    startSelfRanRef.current = true;
    router.replace(localize("/"), { scroll: false });
    if (start === "choice" || start === "personal") {
      // "personal" = dock '나' from another page while signed out.
      setStartChoiceVariant(start === "personal" ? "personal" : "all");
      setStartChoiceOpen(true);
      return;
    }
    void createReportAndSurvey();
  }, [searchParams, isLoaded, resume.loading, router, localize, createReportAndSurvey]);

  useEffect(() => {
    if (!isSignedIn || !userId || !pendingStartRef.current) return;
    pendingStartRef.current = false;
    void createReportAndSurvey();
  }, [isSignedIn, userId, createReportAndSurvey]);

  const startFreeSurvey = useCallback(async () => {
    if (creatingReport) return;
    setStartChoiceOpen(false);
    await createReportAndSurvey();
  }, [creatingReport, createReportAndSurvey]);

  const openStartChoice = useCallback(() => {
    if (creatingReport) return;
    setStartChoiceVariant("all");
    setStartChoiceOpen(true);
  }, [creatingReport]);

  const browseProductsFromStart = useCallback(() => {
    setStartChoiceOpen(false);
    setAuthModalOpen(false);
    router.push(localize(ROUTES.pricing));
  }, [router, localize]);

  const openLoginFromStart = useCallback(() => {
    setStartChoiceOpen(false);
    setAuthModalOpen(true);
  }, []);

  const safeNavigate = useCallback(
    async (intent: EntryIntent) => {
      setStartChoiceOpen(false);

      const reportIdHint =
        resume.reportId?.trim() || getCachedReportId() || undefined;

      if (intent === "blueprint") {
        if (isSignedIn) {
          const href = await resolveHubHrefForIntent("blueprint", {
            urlHint: reportIdHint,
            isSignedIn: true,
          });
          router.push(localize(href));
        } else if (reportIdHint) {
          router.push(localize(blueprintPath(reportIdHint)));
        } else {
          await createReportAndSurvey();
        }
        return;
      }

      if (intent === "relationships") {
        if (isSignedIn) {
          const href = await resolveHubHrefForIntent("relationships", {
            urlHint: reportIdHint,
            isSignedIn: true,
          });
          router.push(localize(href));
        } else {
          router.push(localize(relationHubPath(reportIdHint || "")));
        }
        return;
      }

      if (intent === "decision") {
        router.push(localize(ROUTES.decision));
        return;
      }

      const hubDestination = resolveEntryDestination({
        intent,
        session: null,
        isSignedIn: isSignedIn ?? false,
        reportIdHint,
        surveyRequired: isPsychSurveyRequired(locale),
      });
      if (hubDestination) {
        router.push(localize(hubDestination));
        return;
      }

      const destination = resolveEntryDestination({
        intent,
        session:
          resume.reportId != null
            ? {
                reportId: resume.reportId,
                source: "resume" as const,
                invalidHint: false,
                surveyCompleted:
                  resume.surveyCompleted ||
                  (resume.reportId ? hasSurveyV2Session(resume.reportId) : false),
                hasReport: resume.hasReport,
                birthDate: resume.birthDate,
                birthTime: null,
                birthPlace: null,
                isPremium: false,
                relationshipSummary: relCounts,
              }
            : null,
        isSignedIn: isSignedIn ?? false,
        reportIdHint,
        surveyRequired: isPsychSurveyRequired(locale),
      });
      if (destination) router.push(localize(destination));
    },
    [
      createReportAndSurvey,
      isSignedIn,
      locale,
      relCounts,
      resume.birthDate,
      resume.hasReport,
      resume.reportId,
      resume.surveyCompleted,
      router,
      localize,
    ],
  );

  const diagExtra = useMemo(
    () => ({
      landingShell: "stitch-organic",
      resume,
      relCounts,
    }),
    [resume, relCounts],
  );

  return (
    <>
      <FirstEntryDiagnostics scope="HomeContent" extra={diagExtra} />
      <StitchLandingPage
        resumeLoading={(isSignedIn ?? false) && resume.loading}
        creatingReport={creatingReport}
        onOpenStartChoice={openStartChoice}
        onStartPersonal={() => {
          if (isSignedIn) void safeNavigate("blueprint");
          else void startFreeSurvey();
        }}
        onStartRelationship={() => void safeNavigate("relationships")}
      />

      <StartChoiceModal
        open={startChoiceOpen}
        variant={startChoiceVariant}
        signedIn={isSignedIn ?? false}
        busy={creatingReport}
        onClose={() => setStartChoiceOpen(false)}
        onStartFree={() => void startFreeSurvey()}
        onLogin={openLoginFromStart}
        onBrowseProducts={browseProductsFromStart}
        onGoBlueprint={() => void safeNavigate("blueprint")}
        onGoRelationships={() => void safeNavigate("relationships")}
        onGoDecision={() => void safeNavigate("decision")}
      />

      <DisplayNameSetupModal
        open={nameSetupOpen}
        busy={creatingReport}
        onSubmit={(name) => void handleNameSetupSubmit(name)}
      />

      <ConnectionSuccessModal
        open={connectedModal != null}
        title={
          connectedModal?.title ??
          messages.connect.connectedJoinerTitle(connectedModal?.sharerName ?? "")
        }
        body={(() => {
          const base = connectedModal?.body ?? messages.connect.connectedJoinerBody;
          return discoveryRoleBody ? `${base}\n\n${discoveryRoleBody}` : base;
        })()}
        primaryLabel={connectedModal?.primaryLabel ?? messages.connect.connectedJoinerCta}
        onPrimary={() => {
          if (!connectedModal) return;
          const { onConfirm } = connectedModal;
          setConnectedModal(null);
          onConfirm();
        }}
        secondaryLabel={connectedModal?.secondaryLabel}
        onSecondary={
          connectedModal?.onSecondary
            ? () => {
                if (!connectedModal?.onSecondary) return;
                const { onSecondary } = connectedModal;
                setConnectedModal(null);
                onSecondary();
              }
            : undefined
        }
      />

      <AnimatePresence>
        {authModalOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
              aria-label={messages.common.close}
              onClick={() => setAuthModalOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="auth-modal-title"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.99 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-[101] w-full max-w-[420px] rounded-extra-extra-large border border-outline-variant/30 bg-surface-container-lowest p-5 shadow-2xl sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div className="text-left">
                  <h2
                    id="auth-modal-title"
                    className="stitch-headline text-lg font-bold tracking-tight text-primary"
                  >
                    {messages.landing.authModalTitle}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-on-surface-variant/80">
                    {messages.landing.authModalBody}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(false)}
                  className="shrink-0 rounded-full p-2 text-on-surface-variant/60 transition hover:bg-secondary/10 hover:text-on-surface"
                  aria-label={messages.common.close}
                >
                  <span className="block text-xl leading-none">×</span>
                </button>
              </div>
              <HomeAuthSignInPanel fallbackRedirectPath="/?start=self" />
              {!isSignedIn ? (
                <div className="mt-4 border-t border-outline-variant/30 pt-4 text-center">
                  <p className="text-xs text-on-surface-variant/70">
                    {messages.landing.authModalGuestBuyLead}
                  </p>
                  <button
                    type="button"
                    onClick={browseProductsFromStart}
                    className="mt-1 text-sm font-semibold text-primary underline underline-offset-4 hover:text-secondary"
                  >
                    {messages.landing.authModalGuestBuyCta}
                  </button>
                </div>
              ) : null}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
