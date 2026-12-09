/** "failed": the lookup itself failed (e.g. 401 on a stale login) -- not the same as having no profile. */
export type CanonicalReportIdSource = "resume" | "hint-fallback" | "none" | "failed";

export type ResolveCanonicalReportIdResult = {
  canonicalReportId: string;
  urlHint: string;
  source: CanonicalReportIdSource;
  invalidHint: boolean;
  surveyCompleted: boolean;
};
