"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useUser } from "@clerk/nextjs";
import Logo from "@/components/brand/Logo";
import { getPublicDisplayName } from "@/lib/clerk/displayName";
import { useLocale } from "@/lib/i18n/LocaleProvider";

export type LongTaskKind = "lite" | "liteCurrent" | "personalDeep" | "relationship";

type Props = {
  /** Which preset (usual duration + lines) to show. */
  kind: LongTaskKind;
  /**
   * Names to address. Pass null for an unknown name -- the copy then uses a
   * nameless sentence (never a "나 님" / "상대 님" placeholder). For the
   * personal kinds `me` defaults to the display name the account chose.
   */
  me?: string | null;
  partner?: string | null;
  /** Overrides the preset title. */
  title?: string;
  /** Optional extra line under the title. */
  body?: string;
  /**
   * What happens if the screen is closed: "keep" = ask to keep it open,
   * "leave" = say it keeps going, omitted = say nothing.
   */
  closeHint?: "keep" | "leave";
  /** Render as a translucent overlay on top of existing content. */
  overlay?: boolean;
  className?: string;
};

const LINE_INTERVAL_MS = 6_500;

function cleanName(name: string | null | undefined, placeholders: string[]): string | null {
  const n = name?.trim();
  if (!n || placeholders.includes(n)) return null;
  return n;
}

/**
 * Waiting screen for work that unavoidably takes a while (LLM report
 * generation), written in the Ahaitsme narrator voice: what the report is
 * being shaped to tell this person, not what the machine is doing.
 *
 * The server does not report progress, so the line rotation and the bar are
 * paced to the usual duration: lines cycle (they describe ongoing work, so
 * the screen never freezes on a "last step"), and the bar eases toward ~92%
 * and never claims to be finished.
 */
export default function LongTaskNotice({
  kind,
  me,
  partner,
  title,
  body,
  closeHint,
  overlay = false,
  className = "",
}: Props) {
  const { messages } = useLocale();
  const { user } = useUser();
  const reduceMotion = useReducedMotion();
  const t = messages.longTask;
  const preset = t[kind];

  const placeholders = [messages.report.meFallbackLabel, messages.report.partnerFallbackLabel];
  const personalKind = kind !== "relationship";
  const names = {
    me: cleanName(me === undefined && personalKind ? getPublicDisplayName(user) : me, placeholders),
    partner: cleanName(partner, placeholders),
  };
  const lines = preset.steps(names);
  const heading = title ?? preset.title(names);

  const startedAt = useRef<number>(Date.now());
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    startedAt.current = Date.now();
    setElapsedMs(0);
    const timer = window.setInterval(() => setElapsedMs(Date.now() - startedAt.current), 500);
    return () => window.clearInterval(timer);
  }, [kind]);

  const lineIndex = Math.floor(elapsedMs / LINE_INTERVAL_MS) % lines.length;
  // Eases toward 92%: ~70% at the usual duration, slower after that.
  const progress = 0.92 * (1 - Math.exp((-1.3 * elapsedMs) / 1000 / preset.estimateSec));
  const runningLong = elapsedMs / 1000 > preset.estimateSec * 1.6;

  const containerClass = overlay
    ? "absolute inset-0 z-10 flex flex-col items-center justify-center rounded-extra-large bg-[#faf7f0]/90 p-6 text-center backdrop-blur-[2px]"
    : "stitch-hero-panel rounded-extra-large px-6 py-10 text-center";

  return (
    <div className={`${containerClass} ${className}`} role="status" aria-live="polite">
      <motion.div
        className="mx-auto mb-5 flex w-fit items-center justify-center"
        animate={reduceMotion ? undefined : { scale: [1, 1.07, 1], opacity: [0.85, 1, 0.85] }}
        transition={reduceMotion ? undefined : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      >
        <Logo size={40} href={null} onLightBackground />
      </motion.div>

      <h3 className="stitch-headline text-lg leading-snug text-primary break-keep">{heading}</h3>
      {body ? (
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-on-surface-variant break-keep">{body}</p>
      ) : null}

      <div className="relative mx-auto mt-5 flex min-h-[3rem] max-w-sm items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={lineIndex}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.45 }}
            className="text-sm font-medium leading-relaxed text-primary/90 break-keep"
          >
            {lines[lineIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="mx-auto mt-4 h-1 w-full max-w-[14rem] overflow-hidden rounded-full bg-primary/10" aria-hidden>
        <div
          className="h-full rounded-full bg-primary/60 transition-[width] duration-500 ease-out"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>

      <p className="mt-3 text-xs text-on-surface-variant/80 break-keep">
        {runningLong ? t.slow : t.usually(preset.estimate)}
      </p>
      {closeHint ? (
        <p className="mx-auto mt-1 max-w-sm text-xs text-on-surface-variant/70 break-keep">
          {closeHint === "keep" ? t.keepOpen : t.safeToLeave}
        </p>
      ) : null}
    </div>
  );
}
