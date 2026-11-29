"use client";

import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import Logo from "@/components/brand/Logo";
import LongTaskNotice from "@/components/common/LongTaskNotice";
import { useLocale } from "@/lib/i18n/LocaleProvider";

type Props = {
  partnerName: string;
  /** The viewer's own name, when the screen knows it (named waiting copy). */
  viewerName?: string | null;
  kindLabel: string;
  phase?: "loading" | "generating";
  inProgress?: boolean;
};

export default function RelationshipGeneratingPanel({
  partnerName,
  viewerName = null,
  kindLabel,
  phase = "generating",
  inProgress = false,
}: Props) {
  const { messages, href: localize } = useLocale();

  // Active generation: the detailed waiting screen (steps, elapsed time,
  // reassurance when it runs long). Loading a saved report and "already
  // generating elsewhere" keep the short panel below.
  if (phase === "generating" && !inProgress) {
    return (
      <LongTaskNotice
        kind="relationship"
        className="mb-6"
        me={viewerName}
        partner={partnerName}
        closeHint="keep"
      />
    );
  }

  let title = messages.report.generatingReportTitle;
  let subtitle = messages.report.generatingSubtitle(partnerName, kindLabel);

  if (inProgress) {
    title = messages.report.relationshipAlreadyGeneratingTitle;
    subtitle = messages.report.relationshipAlreadyGeneratingBody;
  } else if (phase === "loading") {
    title = messages.report.loadingReportTitle;
    subtitle = messages.report.analyzingHint;
  } else if (messages.report.relationshipGeneratingTitle) {
    title = messages.report.relationshipGeneratingTitle;
    subtitle = messages.report.relationshipGeneratingBody;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="stitch-hero-panel mb-6 rounded-extra-large border border-secondary/25 p-8 text-center"
    >
      <div className="mx-auto mb-4 flex flex-col items-center gap-3">
        <Logo size={36} href={localize("/")} onLightBackground />
        <Loader2 className="h-7 w-7 animate-spin text-secondary" aria-hidden />
      </div>
      <h2 className="stitch-headline text-xl text-primary">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
        {subtitle}
      </p>
    </motion.div>
  );
}
