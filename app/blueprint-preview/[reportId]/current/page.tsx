"use client";

import { blueprintMissingStepPath } from "@/lib/v2/blueprint/blueprintMissingStep";
import { isPsychSurveyRequired } from "@/lib/i18n/localePolicy";
import { Suspense, useEffect, useState } from "react";
import LocaleLink from "@/lib/i18n/LocaleLink";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { useParams, useRouter } from "next/navigation";
import StitchSurveyShell from "@/components/survey/StitchSurveyShell";
import {
  StitchReportError,
  StitchReportLoading,
} from "@/components/results/deep/StitchReportStatus";
import { StitchFreeReportView } from "@/components/results/free/StitchFreeReportView";
import LongTaskNotice from "@/components/common/LongTaskNotice";
import { PwaFloatingBanner } from "@/components/account/InstallAppButton";
import { useBlueprintBundle } from "@/lib/v2/blueprint/useBlueprintBundle";
import { useCurrentLiteReport } from "@/lib/v2/lite/useLiteReport";

function CurrentDetailContent() {
  const router = useRouter();
  const { locale, messages, href: localize } = useLocale();
  const params = useParams();
  const reportId = decodeURIComponent(String(params.reportId ?? ""));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!reportId) {
      router.replace(localize("/"));
      return;
    }
    setReady(true);
  }, [reportId, router, localize]);

  const { bundle, loading: bundleLoading } = useBlueprintBundle(reportId, ready);
  const profile = bundle?.survey?.profile ?? null;
  const { report, loading, error, retry } = useCurrentLiteReport(
    reportId,
    profile,
    Boolean(bundle),
  );

  useEffect(() => {
    if (!ready || bundleLoading || bundle) return;
    void (async () => {
      const next = await blueprintMissingStepPath(reportId, isPsychSurveyRequired(locale));
      if (next) router.replace(localize(next));
    })();
  }, [ready, bundle, bundleLoading, router, localize, reportId, locale]);

  if (ready && !bundleLoading && bundle && !profile) {
    // KR without a survey: this page is survey-based, so offer the
    // (optional) survey instead of showing made-up results.
    return (
      <StitchSurveyShell className="stitch-survey stitch-results">
        <main className="mx-auto flex max-w-2xl flex-col gap-4 px-5 py-16 text-center">
          <h1 className="stitch-headline text-xl text-primary">{messages.report.surveyForCurrentTitle}</h1>
          <p className="text-sm leading-relaxed text-on-surface-variant">{messages.report.surveyForCurrentBody}</p>
          <LocaleLink href={`/survey-v2?reportId=${encodeURIComponent(reportId)}`} className="stitch-cta-primary w-full">
            {messages.report.surveyForCurrentCta}
          </LocaleLink>
          <LocaleLink
            href={`/blueprint-preview?reportId=${encodeURIComponent(reportId)}`}
            className="text-sm text-on-surface-variant underline-offset-2 hover:text-primary hover:underline"
          >
            {messages.blueprint.backToBlueprint}
          </LocaleLink>
        </main>
      </StitchSurveyShell>
    );
  }

  if (!ready || bundleLoading || !bundle || !profile) {
    return (
      <StitchSurveyShell className="stitch-survey stitch-results">
        <div className="flex min-h-[50vh] items-center justify-center px-6">
          <p className="text-sm text-on-surface-variant">{messages.report.chrome.loading}</p>
        </div>
      </StitchSurveyShell>
    );
  }

  return (
    <StitchSurveyShell className="stitch-survey stitch-results">
      <main className="mx-auto flex max-w-2xl flex-col gap-5 px-5 py-16">
        {loading && !report ? (
          <LongTaskNotice kind="liteCurrent" />
        ) : null}
        {error && !report ? (
          <StitchReportError
            message={error}
            onRetry={retry}
            retryLabel={messages.report.chrome.retry}
          />
        ) : null}
        {report ? <PwaFloatingBanner /> : null}
        {report ? (
          <StitchFreeReportView
            reportId={reportId}
            title={messages.blueprint.surveyResultLabel}
            oneLineSummary={report.one_line_summary}
            axesScores={profile.primary_axes}
            sections={{
              pattern: report.current_pattern,
              strength: report.key_strength,
              growth: report.growth_edge,
              hint: report.decision_hint,
              action: report.small_action,
            }}
            locale={locale}
            // ?autostart=1 marks this as an explicit "start Personal Deep
            // analysis" click (see useSlimV1Integrated.ts) so a
            // credit-exhausted outcome opens the Purchase Selector
            // automatically instead of a manual "Buy" CTA.
            onUpsellClick={() =>
              router.push(
                localize(`/blueprint-preview/${encodeURIComponent(reportId)}/essence/deep?autostart=1`),
              )
            }
          />
        ) : null}

        <div className="flex flex-col gap-3">
          <button
            type="button"
            className="stitch-cta-primary w-full"
            onClick={() =>
              router.push(
                localize(`/blueprint-preview?reportId=${encodeURIComponent(reportId)}`),
              )
            }
          >
            {messages.blueprint.backToBlueprint}
          </button>
          <LocaleLink
            href={`/blueprint-preview/${encodeURIComponent(reportId)}/essence`}
            className="text-center text-sm text-on-surface-variant underline-offset-2 hover:text-primary hover:underline"
          >
            {messages.blueprint.viewEssenceProfile}
          </LocaleLink>
        </div>
      </main>
    </StitchSurveyShell>
  );
}

function CurrentDetailFallback() {
  const { messages } = useLocale();
  return (
    <StitchSurveyShell className="stitch-survey stitch-results">
      <div className="flex min-h-[50vh] items-center justify-center px-6">
        <p className="text-sm text-on-surface-variant">{messages.report.chrome.loading}</p>
      </div>
    </StitchSurveyShell>
  );
}

export default function CurrentDetailPage() {
  return (
    <Suspense fallback={<CurrentDetailFallback />}>
      <CurrentDetailContent />
    </Suspense>
  );
}
