"use client";

import Image from "next/image";
import LocaleLink from "@/lib/i18n/LocaleLink";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useStitchScrollReveal } from "@/lib/hooks/useStitchScrollReveal";
import StitchHomeCta from "@/components/landing/stitch/StitchHomeCta";
import StitchPersonalRadar from "@/components/landing/stitch/StitchPersonalRadar";
import Logo from "@/components/brand/Logo";
import { ROUTES } from "@/constants/routes";
import {
  blueprintPath,
  DECISION_HUB_PATH,
  readStoredReportId,
  relationHubPath,
} from "@/lib/stitch/hubPaths";
import { useAppSession } from "@/lib/routing/useAppSession";
import { useHydrated } from "@/lib/hooks/useHydrated";

import StitchRelationshipRadar from "@/components/landing/stitch/StitchRelationshipRadar";
import StitchDecisionJournalPreview from "@/components/landing/stitch/StitchDecisionJournalPreview";
import StitchJourneySection from "@/components/landing/stitch/StitchJourneySection";

const EYEBROW_CLASS =
  "mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-accent-emerald";
/** ko-KR (2026-12-06): labels in sentence case ("How it works"), not tracked-out caps. */
const EYEBROW_CLASS_KO = "mb-3 inline-block text-sm font-semibold text-accent-emerald";

/** "HOW IT WORKS" -> "How it works" */
function toSentenceCase(label: string): string {
  const lower = label.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

type Props = {
  resumeLoading: boolean;
  creatingReport: boolean;
  onOpenStartChoice: () => void;
  /** ko-KR hero: two direct buttons instead of the start chooser. */
  onStartPersonal?: () => void;
  onStartRelationship?: () => void;
};

function renderFormattedText(text?: string, highlightSubstr?: string) {
  if (!text) return null;
  const lines = text.split("\n");
  return lines.map((line, lIdx) => {
    const parts = line.split(/(Aha It['’]s me!?|AHA IT['’]S ME!?)/gi);
    return (
      <span key={lIdx} className={lIdx > 0 ? "block mt-1" : "block"}>
        {parts.map((part, pIdx) => {
          if (/^Aha It['’]s me!?$/i.test(part.trim())) {
            return (
              <span key={pIdx} className="font-bold text-primary">
                {part}
              </span>
            );
          }
          if (highlightSubstr && part.includes(highlightSubstr)) {
            const subParts = part.split(highlightSubstr);
            return subParts.map((sp, sIdx) => (
              <span key={sIdx}>
                {sp}
                {sIdx < subParts.length - 1 ? (
                  <span className="font-semibold text-primary">
                    {highlightSubstr}
                  </span>
                ) : null}
              </span>
            ));
          }
          return part;
        })}
      </span>
    );
  });
}

export default function StitchLandingPage({
  resumeLoading,
  creatingReport,
  onOpenStartChoice,
  onStartPersonal,
  onStartRelationship,
}: Props) {
  const router = useRouter();
  const mainRef = useStitchScrollReveal();
  const { locale, messages, href: localize } = useLocale();
  const { reportId: sessionReportId } = useAppSession({ hydrate: false });
  const hydrated = useHydrated();
  const [storedReportId, setStoredReportId] = useState("");

  useEffect(() => {
    setStoredReportId(readStoredReportId());
  }, []);

  const isKo = locale === "ko-KR";
  const eyebrowClass = isKo ? EYEBROW_CLASS_KO : EYEBROW_CLASS;
  const label = (text: string) => (isKo ? toSentenceCase(text) : text);
  /** Small caps-style labels inside cards: plain sentence case on ko-KR. */
  const smallLabelClass = (base: string) =>
    isKo ? base.replace("uppercase", "").replace(/tracking-\[[^\]]+\]/, "") : base;

  const reportId = hydrated
    ? sessionReportId?.trim() || storedReportId
    : "";

  const reportCards = [
    {
      img: "/landing/relationships/lovers.png",
      eyebrow: "Lovers",
      title: messages.landing.reportsLoverTitle,
      desc: messages.landing.reportsLoverDesc,
    },
    {
      img: "/landing/relationships/couple.png",
      eyebrow: "Couples",
      title: messages.landing.reportsCoupleTitle,
      desc: messages.landing.reportsCoupleDesc,
    },
    {
      img: "/landing/relationships/family.png",
      eyebrow: "Family",
      title: messages.landing.reportsFamilyTitle,
      desc: messages.landing.reportsFamilyDesc,
    },
    {
      img: "/landing/relationships/colleagues.png",
      eyebrow: "Colleagues",
      title: messages.landing.reportsColleagueTitle,
      desc: messages.landing.reportsColleagueDesc,
    },
    {
      img: "/landing/relationships/friends.png",
      eyebrow: "Friends",
      title: messages.landing.reportsFriendTitle,
      desc: messages.landing.reportsFriendDesc,
    },
  ];

  const philosophyQuestions = [
    {
      text: messages.landing.philosophyPoint1,
      highlight: messages.landing.philosophyPoint1Highlight,
    },
    {
      text: messages.landing.philosophyPoint2,
      highlight: messages.landing.philosophyPoint2Highlight,
    },
    {
      text: messages.landing.philosophyPoint3,
      highlight: messages.landing.philosophyPoint3Highlight,
    },
  ];

  return (
    <div className="stitch-landing overflow-x-hidden">
      <main
        id="main"
        ref={mainRef}
        className="relative mx-auto max-w-[1200px] overflow-hidden px-edge-margin-mobile pb-12 pt-6 md:px-edge-margin-desktop md:pb-20 md:pt-10"
      >
        <section
          data-stitch-reveal
          className="stitch-hero-panel relative mx-auto flex w-full max-w-4xl flex-col items-center overflow-hidden rounded-extra-extra-large stitch-reveal-visible"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent-emerald-soft/80 blur-2xl" aria-hidden />
          <div className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-accent-rose-soft blur-2xl" aria-hidden />
          <div className="relative w-full min-h-[min(500px,85dvh)] md:min-h-[380px]">
            <div className="flex min-h-[inherit] flex-col justify-center items-center p-8 md:p-14 text-center">
              <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
                <div className="mb-4 flex justify-center">
                  <Logo size={42} href={localize("/")} priority />
                </div>
                <p className={isKo ? "mb-3 text-sm font-bold text-primary" : "mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary"}>
                  Aha It&apos;s me!
                </p>
                {/* 메인 타이틀 (H1): heroTitle을 굵고 크게, heroSubtitle을 보조 카피로 아래에 배치 */}
                <h1 className="stitch-headline mb-2 whitespace-pre-line text-balance text-center text-2xl font-extrabold text-primary break-keep sm:text-3xl md:text-4xl max-w-xl">
                  {messages.landing.heroTitle}
                </h1>
                {messages.landing.heroSubtitle ? (
                  <p className="mb-5 whitespace-pre-line text-balance text-center text-base font-semibold text-primary/80 break-keep sm:text-lg md:text-xl max-w-xl">
                    {messages.landing.heroSubtitle}
                  </p>
                ) : null}

                {/* 본문 카피 (있을 때만 — ko-KR은 비워둠) */}
                {messages.landing.heroBody1 ? (
                  <p className="mb-4 whitespace-pre-line text-center text-base sm:text-lg leading-relaxed text-on-surface-variant/90 break-keep max-w-xl font-normal">
                    {messages.landing.heroBody1}
                  </p>
                ) : null}

                {/* CTA 버튼 (시작하기 →) */}
                <StitchHomeCta
                  resumeLoading={resumeLoading}
                  creatingReport={creatingReport}
                  onOpenStartChoice={onOpenStartChoice}
                  onStartPersonal={onStartPersonal}
                  onStartRelationship={onStartRelationship}
                />
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS Section (4-Step Process Flow Cards) */}
        <section
          id="how-it-works"
          data-stitch-reveal
          className="scroll-mt-20 mt-stack-lg md:mt-section-gap text-left"
        >
          <div className="mb-6 text-left">
            <span className={eyebrowClass}>
              {label(messages.landing.frameworkEyebrow || "HOW IT WORKS")}
            </span>
            <h2 className="stitch-headline text-3xl font-bold leading-tight text-primary md:text-4xl text-left">
              {messages.landing.journeyTitle}
            </h2>
          </div>

          <StitchJourneySection reportId={reportId} />
        </section>

        {/* 퍼스널 분석 섹션 (Below Principles) */}
        <section
          data-stitch-reveal
          className="mt-stack-lg md:mt-section-gap text-left"
        >
          <div className="mb-6 flex flex-col items-start justify-between gap-3 text-left sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-accent-emerald/40 bg-accent-emerald-soft/60 px-3.5 py-1 text-xs font-semibold text-primary">
                <span>{messages.landing.personalExampleEyebrow || "예시 · 개인 분석"}</span>
              </div>
              <h2 className="stitch-headline whitespace-pre-line text-3xl font-bold leading-tight text-primary md:text-4xl text-left">
                {messages.landing.personalHeadline}
              </h2>
            </div>
            <p className="text-xs font-medium leading-relaxed text-on-surface-variant/80 sm:max-w-xs sm:text-right">
              {messages.landing.personalExampleNotice}
            </p>
          </div>
          <div className="rounded-extra-extra-large border border-outline-variant/30 bg-surface-container-lowest p-8 shadow-sm md:p-12 text-left">
            <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
              <div className="order-2 lg:order-1">
                <div className="grid gap-8 sm:grid-cols-2">
                  <div className="border-t-2 border-accent-rose/70 pt-5">
                    <p className={smallLabelClass("text-xs font-semibold uppercase tracking-[0.16em] text-accent-rose")}>
                      {label(messages.landing.personalInnateEyebrow || "NATURAL")}
                    </p>
                    <h4 className="mt-2 text-xl font-semibold text-primary">
                      {messages.landing.personalInnateTitle}
                    </h4>
                    <div className="mt-3 text-sm leading-relaxed text-on-surface-variant">
                      <p className="text-on-surface-variant/80">
                        {messages.landing.personalInnateDescLine1}
                      </p>
                      <p className="font-medium text-primary">
                        {messages.landing.personalInnateDescLine2}
                      </p>
                    </div>
                  </div>
                  <div className="border-t-2 border-accent-emerald/70 pt-5">
                    <p className={smallLabelClass("text-xs font-semibold uppercase tracking-[0.16em] text-accent-emerald")}>
                      {label(messages.landing.personalCurrentEyebrow || "CURRENT")}
                    </p>
                    <h4 className="mt-2 text-xl font-semibold text-primary">
                      {messages.landing.personalCurrentTitle}
                    </h4>
                    <div className="mt-3 text-sm leading-relaxed text-on-surface-variant">
                      <p className="text-on-surface-variant/80">
                        {messages.landing.personalCurrentDescLine1}
                      </p>
                      <p className="font-medium text-primary">
                        {messages.landing.personalCurrentDescLine2}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 rounded-extra-large border border-accent-emerald/30 bg-secondary-container/60 p-6">
                  <p className={smallLabelClass("text-xs font-semibold uppercase tracking-[0.16em] text-accent-emerald")}>
                    {messages.landing.personalGapLabel}
                  </p>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-on-surface-variant whitespace-pre-line">
                    {messages.landing.personalGapBodyLine1}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-primary whitespace-pre-line">
                    {renderFormattedText(
                      messages.landing.personalGapBodyLine2,
                      messages.landing.personalGapBodyLine2Highlight,
                    )}
                  </p>
                </div>
              </div>
              <div className="order-1 flex items-center justify-center lg:order-2">
                <StitchPersonalRadar
                  labels={messages.landing.radarLabels}
                  sampleBadgeText={messages.landing.personalExampleEyebrow}
                />
              </div>
            </div>
            <div className="mt-10 flex justify-end">
              <LocaleLink href={blueprintPath(reportId)} className="stitch-cta-primary group">
                {messages.landing.personalCta}
              </LocaleLink>
            </div>
          </div>
        </section>

        {/* BRAND PHILOSOPHY Section (Below Personal Analysis) */}
        <section
          data-stitch-reveal
          className="mt-stack-lg md:mt-section-gap text-left"
        >
          <div className="mb-6 text-left">
            <span className={eyebrowClass}>
              {label(messages.landing.philosophyEyebrow || "BRAND PHILOSOPHY")}
            </span>
            <h2 className="stitch-headline text-3xl font-bold leading-tight text-primary md:text-4xl text-left whitespace-pre-line">
              {messages.landing.philosophyHeadline}
            </h2>
          </div>

          <div className="rounded-extra-extra-large border border-outline-variant/30 bg-surface-container-lowest p-6 sm:p-10 shadow-sm">
            {messages.landing.philosophySubheadline ? (
              <p className="mb-6 whitespace-pre-line text-base sm:text-lg leading-relaxed text-on-surface-variant/90 font-normal">
                {messages.landing.philosophySubheadline}
              </p>
            ) : null}

            <ul className="divide-y divide-outline-variant/30 border-y border-outline-variant/30">
              {philosophyQuestions.map(({ text, highlight }, i) => (
                <li key={i} className="flex gap-5 py-5">
                  <span className="text-sm text-accent-rose font-bold">
                    0{i + 1}
                  </span>
                  <div className="text-base leading-relaxed text-on-surface-variant">
                    {renderFormattedText(text, highlight)}
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-outline-variant/30 pt-6 space-y-6">
              <p className="text-sm sm:text-base leading-relaxed text-primary/90 whitespace-pre-line font-medium text-left">
                {renderFormattedText(messages.landing.philosophyConclusion)}
              </p>
              <div className="rounded-2xl border border-outline-variant/30 bg-surface-container-low/50 p-6 text-left">
                <p className="text-base sm:text-lg leading-relaxed text-on-surface-variant whitespace-pre-line font-normal">
                  {renderFormattedText(messages.landing.philosophyBridge)}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Relationship Reports Grid (Swapped: Placed BEFORE FROM ME TO US) */}
        <section
          data-stitch-reveal
          className="mt-stack-lg md:mt-section-gap"
        >
          <div className="mb-12">
            <span className={eyebrowClass}>Relationship reports</span>
            <h3 className="stitch-headline text-3xl leading-tight font-normal md:text-4xl">
              {messages.landing.reportsHeadline}
            </h3>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reportCards.map(({ img, eyebrow, title, desc }) => (
              <div
                key={eyebrow}
                className="relative flex flex-col justify-between rounded-extra-extra-large border border-outline-variant/30 bg-surface-container-lowest p-8 shadow-sm transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="pointer-events-none absolute right-6 top-6 h-20 w-20 sm:h-24 sm:w-24">
                    <Image
                      src={img}
                      alt={title}
                      fill
                      sizes="96px"
                      className="object-contain"
                    />
                  </div>
                  <p className={smallLabelClass("pr-20 text-xs font-semibold uppercase tracking-[0.16em] text-accent-emerald sm:pr-24")}>
                    {label(eyebrow)}
                  </p>
                  <h4 className="mt-3 pr-20 text-2xl font-semibold text-primary sm:pr-24">
                    {title}
                  </h4>
                  <p className="mt-4 pr-16 text-sm leading-relaxed text-on-surface-variant">
                    {desc}
                  </p>
                </div>
                <LocaleLink
                  href={relationHubPath(reportId)}
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-accent-emerald/50 px-5 py-2.5 text-xs font-medium text-primary transition-colors hover:border-primary hover:bg-primary hover:text-on-primary"
                >
                  {messages.landing.reportsCtaLabel}
                </LocaleLink>
              </div>
            ))}

            <div className="flex flex-col justify-between rounded-extra-extra-large border border-primary bg-primary p-8 text-on-primary shadow-sm">
              <div>
                <p className={smallLabelClass("text-xs font-semibold uppercase tracking-[0.16em] text-on-primary/70")}>
                  {isKo ? "Start now" : "Start Now"}
                </p>
                <h4 className="mt-3 text-2xl font-semibold">
                  {messages.landing.reportsStartTitle}
                </h4>
                <p className="mt-4 text-sm leading-relaxed text-on-primary/80">
                  {messages.landing.reportsStartDesc}
                </p>
              </div>
              <LocaleLink
                href={relationHubPath(reportId)}
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-on-primary/60 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-on-primary hover:text-primary"
              >
                {messages.landing.reportsStartCta}
              </LocaleLink>
            </div>
          </div>
        </section>

        {/* 관계 분석 섹션 — FROM ME TO US (Swapped: Placed AFTER Relationship Reports) */}
        <section
          data-stitch-reveal
          className="mt-stack-lg md:mt-section-gap text-left"
        >
          <div className="mb-6 text-left">
            <span className={eyebrowClass}>
              {label(messages.landing.relBridgeEyebrow || "FROM ME TO US")}
            </span>
            <h2 className="stitch-headline whitespace-pre-line text-3xl font-bold leading-tight text-primary md:text-4xl text-left">
              {messages.landing.relBridgeHeadline}
            </h2>
          </div>

          <div className="rounded-extra-extra-large border border-outline-variant/30 bg-surface-container-lowest p-8 shadow-sm md:p-12 text-left space-y-8">
            <p className="whitespace-pre-line text-base leading-relaxed text-on-surface-variant max-w-2xl">
              {messages.landing.relBridgeSupporting}
            </p>

            <div className="my-6 flex justify-center">
              <StitchRelationshipRadar
                sampleBadgeText={messages.landing.relBridgeSampleBadge || "예시 샘플 데이터"}
              />
            </div>

            <div className="border-t border-outline-variant/20 pt-6 space-y-3 max-w-2xl">
              <h4 className="stitch-headline whitespace-pre-line text-xl font-semibold text-primary sm:text-2xl">
                {messages.landing.relBridgeStatement}
              </h4>
              <p className="whitespace-pre-line text-sm sm:text-base leading-relaxed text-on-surface-variant">
                {renderFormattedText(
                  messages.landing.relBridgeStatementSupporting,
                  messages.landing.relBridgeHighlight,
                )}
              </p>
            </div>
          </div>
        </section>

        {/* 결정일기 섹션 */}
        <section
          data-stitch-reveal
          className="mt-stack-lg md:mt-section-gap text-left"
        >
          <div className="mb-6 text-left">
            <span className={eyebrowClass}>
              {label(messages.landing.journalEyebrow || "DECISION JOURNAL")}
            </span>
            <h2 className="stitch-headline whitespace-pre-line text-3xl font-bold leading-tight text-primary md:text-4xl text-left">
              {messages.landing.journalHeadline}
            </h2>
          </div>

          <div className="rounded-extra-extra-large border border-outline-variant/30 bg-surface-container-lowest p-8 shadow-sm md:p-12 text-left space-y-8">
            <p className="whitespace-pre-line text-base leading-relaxed text-on-surface-variant max-w-2xl">
              {renderFormattedText(messages.landing.journalBody)}
            </p>

            <div className="my-6">
              <StitchDecisionJournalPreview />
            </div>

            <div className="border-t border-outline-variant/20 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-base sm:text-lg font-medium leading-relaxed text-primary whitespace-pre-line">
                {messages.landing.journalClosing}
              </p>
              <LocaleLink href={DECISION_HUB_PATH} className="stitch-cta-primary shrink-0 self-end sm:self-center group">
                {messages.landing.journalCta}
              </LocaleLink>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-section-gap rounded-t-extra-extra-large border-t border-outline-variant/30 bg-primary px-edge-margin-mobile py-16 pb-32 text-on-primary md:px-edge-margin-desktop">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="mb-4 flex items-center gap-2">
              <Logo size={32} href={localize("/")} onDarkBackground />
              <h5 className="text-2xl font-semibold text-on-primary">
                Aha It&apos;s me!
              </h5>
            </div>
            <h6 className="mt-4 text-xl font-medium leading-snug text-on-primary/95 whitespace-pre-line">
              {messages.landing.footerPhilosophy || "나를 오해하지 말고,\n이해하세요."}
            </h6>
            <p className="mt-3 max-w-md text-xs sm:text-sm leading-relaxed text-on-primary/75 whitespace-pre-line">
              {messages.landing.footerDesc || messages.landing.footerTagline}
            </p>
          </div>

          <div className="md:col-span-2">
            <h6 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-emerald-soft/90">
              {messages.account.title}
            </h6>
            <ul className="flex flex-col gap-2.5 text-sm text-on-primary/80">
              <li>
                <LocaleLink
                  href={ROUTES.accountProfile}
                  className="transition hover:text-accent-rose-soft"
                >
                  {messages.account.profile}
                </LocaleLink>
              </li>
              <li>
                <LocaleLink
                  href={ROUTES.accountBilling}
                  className="transition hover:text-accent-rose-soft"
                >
                  {messages.account.billing}
                </LocaleLink>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h6 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-emerald-soft/90">
              {messages.footer.support}
            </h6>
            <ul className="flex flex-col gap-2.5 text-sm text-on-primary/80">
              <li>
                <LocaleLink
                  href={ROUTES.about}
                  className="transition hover:text-accent-rose-soft"
                >
                  {messages.nav.about}
                </LocaleLink>
              </li>
              <li>
                <LocaleLink
                  href={ROUTES.pricing}
                  className="transition hover:text-accent-rose-soft"
                >
                  {messages.nav.pricing}
                </LocaleLink>
              </li>
              <li>
                <LocaleLink
                  href={ROUTES.faq}
                  className="transition hover:text-accent-rose-soft"
                >
                  {messages.nav.faq}
                </LocaleLink>
              </li>
              <li>
                <LocaleLink
                  href={ROUTES.contact}
                  className="transition hover:text-accent-rose-soft"
                >
                  {messages.nav.contact}
                </LocaleLink>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h6 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-emerald-soft/90">
              {messages.footer.legal}
            </h6>
            <ul className="flex flex-col gap-2.5 text-sm text-on-primary/80">
              <li>
                <LocaleLink
                  href={ROUTES.terms}
                  className="transition hover:text-accent-rose-soft"
                >
                  {messages.footer.terms}
                </LocaleLink>
              </li>
              <li>
                <LocaleLink
                  href={ROUTES.privacy}
                  className="transition hover:text-accent-rose-soft"
                >
                  {messages.footer.privacy}
                </LocaleLink>
              </li>
              <li>
                <LocaleLink
                  href={ROUTES.refund}
                  className="transition hover:text-accent-rose-soft"
                >
                  {messages.footer.refund}
                </LocaleLink>
              </li>
              {locale === "en-US" ? (
                <li>
                  <LocaleLink
                    href={ROUTES.doNotSell}
                    className="transition hover:text-accent-rose-soft"
                  >
                    {messages.cookieBanner.doNotSell}
                  </LocaleLink>
                </li>
              ) : null}
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-16 flex max-w-[1200px] flex-col justify-between gap-4 border-t border-on-primary/15 pt-8 text-xs md:flex-row">
          <div className="space-y-3 text-on-primary/60">
            <p>
              © {new Date().getFullYear()} Aha It&apos;s me!{" "}
              {messages.footer.copyrightSuffix}
            </p>
            <div className="max-w-xl space-y-0.5 text-[11px] leading-relaxed text-on-primary/55">
              <p>
                {messages.footer.business.companyLabel}:{" "}
                {messages.footer.business.companyName} | {messages.footer.business.ceoLabel}:{" "}
                {messages.footer.business.ceoName}
              </p>
              <p>
                {messages.footer.business.bizNumberLabel}:{" "}
                {messages.footer.business.bizNumber}
              </p>
              {messages.footer.business.mailOrderNumber ? (
                <p>
                  {messages.footer.business.mailOrderLabel}:{" "}
                  {messages.footer.business.mailOrderNumber}
                </p>
              ) : null}
              <p>
                {messages.footer.business.addressLabel}:{" "}
                {messages.footer.business.address}
              </p>
              {messages.footer.business.supportLabel ? (
                <p>
                  {messages.footer.business.supportLabel}:{" "}
                  {messages.footer.business.phone} /{" "}
                  <a
                    href={`mailto:${messages.footer.business.email}`}
                    className="underline underline-offset-2 hover:text-on-primary"
                  >
                    {messages.footer.business.email}
                  </a>
                </p>
              ) : (
                <>
                  <p>
                    {messages.footer.business.phoneLabel}:{" "}
                    {messages.footer.business.phone}
                  </p>
                  {messages.footer.business.phoneNote ? (
                    <p className="text-on-primary/40">
                      {messages.footer.business.phoneNote}
                    </p>
                  ) : null}
                  <p>
                    {messages.footer.business.emailLabel}:{" "}
                    <a
                      href={`mailto:${messages.footer.business.email}`}
                      className="underline underline-offset-2 hover:text-on-primary"
                    >
                      {messages.footer.business.email}
                    </a>
                  </p>
                </>
              )}
              {locale === "ko-KR" ? (
                <p>
                  <a
                    href={`https://www.ftc.go.kr/bizCommPop.do?wrkr_no=${messages.footer.business.bizNumber.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-on-primary"
                  >
                    {messages.footer.business.bizVerifyLabel}
                  </a>
                </p>
              ) : null}
            </div>
          </div>
          <nav
            className="flex flex-wrap gap-x-4 gap-y-1 text-on-primary/55"
            aria-label="Hub shortcuts"
          >
            <LocaleLink href={blueprintPath(reportId)} className="hover:text-on-primary">
              {messages.nav.blueprint}
            </LocaleLink>
            <LocaleLink href={relationHubPath(reportId)} className="hover:text-on-primary">
              {messages.nav.relationLab}
            </LocaleLink>
            <LocaleLink href={DECISION_HUB_PATH} className="hover:text-on-primary">
              {messages.nav.decision}
            </LocaleLink>
          </nav>
        </div>
      </footer>
    </div>
  );
}
