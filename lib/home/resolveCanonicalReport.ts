import type { SupabaseClient } from "@supabase/supabase-js";
import { countHubRelationshipSummary } from "@/lib/relationship/hubRelationshipSummary";
import { isV2SurveyCompleteForReport } from "@/lib/v2/survey/dbCompletion";
import { logServerError } from "@/lib/security/safeLog";
import {
  extractSafeErrorShape,
  formatSafeErrorShape,
} from "@/lib/security/errorShape";
import {
  diagnosePostgrestErrorFields,
  formatPostgrestErrorFieldDiagnostic,
} from "@/lib/security/postgrestErrorFieldDiagnostics";

export type CanonicalReportRow = {
  id: string;
  name: string | null;
  clerk_user_id: string | null;
  created_at: string | null;
  birth_date: string | null;
  birth_time: string | null;
  birth_place: string | null;
  entitlement: string | null;
  report_type: string | null;
};

const REPORT_SELECT =
  "id, name, clerk_user_id, created_at, birth_date, birth_time, birth_place, entitlement, report_type";

/** Manually-added friend proxy reports (app/api/relationship/manual/route.ts) share
 *  the adder's clerk_user_id but must never be treated as "my" canonical report —
 *  same value fetchOwnedReports excludes at the query level. */
const PARTNER_MANUAL_REPORT_TYPE = "partner_manual";

function isEligibleForCanonicalReport(
  row: Pick<CanonicalReportRow, "report_type">,
): boolean {
  return row.report_type !== PARTNER_MANUAL_REPORT_TYPE;
}

function sortByNewest(a: CanonicalReportRow, b: CanonicalReportRow): number {
  const ta = a.created_at ? Date.parse(a.created_at) : 0;
  const tb = b.created_at ? Date.parse(b.created_at) : 0;
  return tb - ta;
}

async function fetchOwnedReports(
  supabase: SupabaseClient,
  clerkUserId: string,
): Promise<CanonicalReportRow[]> {
  const { data, error } = await supabase
    .from("reports")
    .select(REPORT_SELECT)
    .eq("clerk_user_id", clerkUserId)
    // /api/report/create already applies this same exclusion to its own
    // owned-report lookup.
    .neq("report_type", PARTNER_MANUAL_REPORT_TYPE)
    .order("created_at", { ascending: false })
    .limit(30);

  if (error) {
    // Structural-only diagnostic: property names + short scalar code/status
    // fields, never message/details/hint — same bounded shape used for the
    // report/create insert-failure diagnostics.
    console.error(
      "[error-shape]",
      "context=resolveCanonicalReport.owned",
      ...formatSafeErrorShape(extractSafeErrorShape(error)),
      `sha=${process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "local"}`,
    );
    console.error(
      "[error-fields]",
      "context=resolveCanonicalReport.owned",
      ...formatPostgrestErrorFieldDiagnostic(
        diagnosePostgrestErrorFields(error),
      ),
      `sha=${process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "local"}`,
    );
    logServerError("resolveCanonicalReport.owned", error);
    return [];
  }
  return (data ?? []) as CanonicalReportRow[];
}

async function fetchReportById(
  supabase: SupabaseClient,
  reportId: string,
): Promise<CanonicalReportRow | null> {
  const { data, error } = await supabase
    .from("reports")
    .select(REPORT_SELECT)
    .eq("id", reportId)
    .maybeSingle();

  if (error) {
    logServerError("resolveCanonicalReport.byId", error);
    return null;
  }
  return (data as CanonicalReportRow | null) ?? null;
}

/** Grouped self report id -> its main report id, for one account. Empty on any error. */
async function fetchGroupedInto(
  supabase: SupabaseClient,
  clerkUserId: string,
): Promise<Map<string, string>> {
  const { data, error } = await supabase
    .from("reports")
    .select("id, merged_into_report_id")
    .eq("clerk_user_id", clerkUserId)
    .not("merged_into_report_id", "is", null);
  if (error || !data) return new Map();
  return new Map(
    (data as { id: string; merged_into_report_id: string }[]).map((r) => [r.id, r.merged_into_report_id]),
  );
}

export type CanonicalReportResult = {
  report: CanonicalReportRow | null;
  invalidHint: boolean;
  /** Survey completion of `report`, already computed while picking it. */
  surveyCompleted: boolean;
  /** Hub summary of `report` when it was computed while picking it (completed survey only). */
  relationshipSummary: { pending: number; completed: number } | null;
};

/**
 * 로그인 사용자의 대표 report — 본인 소유 행만 후보.
 * orphan/guest claim 없음.
 */
export async function resolveCanonicalReport(
  supabase: SupabaseClient,
  clerkUserId: string,
  reportIdHint?: string,
): Promise<CanonicalReportResult> {
  let invalidHint = false;
  // The owned list, the grouping map and the hint row are independent
  // lookups -- fetched together instead of one after another. The hint row
  // is fetched for the raw hint; if the hint turns out to be a grouped
  // report, its main report is fetched afterwards (rare).
  const rawHint = reportIdHint;
  const [ownedAll, groupedInto, rawHintRow] = await Promise.all([
    fetchOwnedReports(supabase, clerkUserId),
    // Grouped self reports (lib/account/profileGroup.ts) are never the main
    // report: they are shown through the report they are grouped into, and a
    // hint pointing at one means its main report. Accounts without grouping:
    // empty map, unchanged behavior.
    fetchGroupedInto(supabase, clerkUserId),
    rawHint ? fetchReportById(supabase, rawHint) : Promise.resolve(null),
  ]);
  const owned = ownedAll.filter((r) => !groupedInto.has(r.id));
  if (reportIdHint && groupedInto.has(reportIdHint)) {
    reportIdHint = groupedInto.get(reportIdHint);
  }

  let hintReport: CanonicalReportRow | null = null;
  if (reportIdHint) {
    hintReport =
      reportIdHint === rawHint ? rawHintRow : await fetchReportById(supabase, reportIdHint);
    if (!hintReport) {
      invalidHint = true;
    } else if (hintReport.clerk_user_id !== clerkUserId) {
      invalidHint = true;
      hintReport = null;
    } else if (!isEligibleForCanonicalReport(hintReport)) {
      // Same eligibility rule as fetchOwnedReports — a hint pointing at a
      // partner_manual proxy report must not be treated as valid self-report
      // evidence either (it would otherwise still enter candidateMap below
      // and could win the completed-survey / relationship-count scoring).
      invalidHint = true;
      hintReport = null;
    }
  }

  const candidateMap = new Map<string, CanonicalReportRow>();
  for (const r of owned) candidateMap.set(r.id, r);
  if (hintReport) candidateMap.set(hintReport.id, hintReport);

  const candidates = [...candidateMap.values()];
  if (candidates.length === 0) {
    return { report: null, invalidHint, surveyCompleted: false, relationshipSummary: null };
  }

  const scored = await Promise.all(
    candidates.map(async (report) => ({
      report,
      surveyCompleted: await isV2SurveyCompleteForReport(supabase, report.id),
    })),
  );

  const completed = scored
    .filter((x) => x.surveyCompleted)
    .map((x) => x.report);

  if (completed.length > 0) {
    const withRelationships = await Promise.all(
      completed.map(async (report) => ({
        report,
        summary: await countHubRelationshipSummary(supabase, report.id),
      })),
    );

    withRelationships.sort((a, b) => {
      const aRel = a.summary.completed + a.summary.pending;
      const bRel = b.summary.completed + b.summary.pending;
      if (aRel !== bRel) return bRel - aRel;

      const aHasBirth = Boolean(a.report.birth_date?.trim());
      const bHasBirth = Boolean(b.report.birth_date?.trim());
      if (aHasBirth !== bHasBirth) return aHasBirth ? -1 : 1;

      if (reportIdHint) {
        if (a.report.id === reportIdHint && b.report.id !== reportIdHint) {
          return -1;
        }
        if (b.report.id === reportIdHint && a.report.id !== reportIdHint) {
          return 1;
        }
      }

      return sortByNewest(a.report, b.report);
    });

    const best = withRelationships[0]!;
    const pick = best.report;
    if (
      reportIdHint &&
      reportIdHint !== pick.id &&
      !completed.some((r) => r.id === reportIdHint)
    ) {
      invalidHint = true;
    }
    return { report: pick, invalidHint, surveyCompleted: true, relationshipSummary: best.summary };
  }

  // No candidate has a completed survey, so whichever report is picked below
  // is known to be incomplete (it was scored above).
  if (hintReport && !invalidHint) {
    return { report: hintReport, invalidHint: false, surveyCompleted: false, relationshipSummary: null };
  }

  const latestOwned = [...owned].sort(sortByNewest)[0] ?? null;
  if (latestOwned) {
    if (reportIdHint && reportIdHint !== latestOwned.id) {
      invalidHint = true;
    }
    return { report: latestOwned, invalidHint, surveyCompleted: false, relationshipSummary: null };
  }

  return { report: null, invalidHint, surveyCompleted: false, relationshipSummary: null };
}
