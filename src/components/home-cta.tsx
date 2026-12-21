"use client";

import { ArrowRight, FileText } from "lucide-react";
import { useSiteModals } from "./site-provider";

export function RequestBriefingButton({
  label = "Request access",
  variant = "primary",
  scope = "",
  className = "",
}: {
  label?: string;
  variant?: "primary" | "secondary" | "dark";
  scope?: string;
  className?: string;
}) {
  const { openAccessModal } = useSiteModals();

  const styles =
    variant === "primary"
      ? "bg-white text-[#0a0a0b] hover:bg-zinc-200 border border-white"
      : variant === "dark"
      ? "bg-[#111112] text-white hover:bg-zinc-800 border border-[#111112]"
      : "bg-transparent text-white hover:bg-white/8 border border-white/25";

  return (
    <button
      type="button"
      onClick={() => openAccessModal(scope)}
      className={`group inline-flex cursor-pointer items-center justify-center gap-2 rounded-sm px-5 py-2.5 text-[14px] font-medium transition-colors ${styles} ${className}`}
    >
      <span>{label}</span>
      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
    </button>
  );
}

export function ExploreReportButton({
  label = "Inspect sample report",
  variant = "light",
}: {
  label?: string;
  variant?: "light" | "dark";
}) {
  const { openSampleReport } = useSiteModals();

  const styles =
    variant === "light"
      ? "border border-[#111112]/25 bg-transparent text-[#111112] hover:bg-[#111112] hover:text-white"
      : "border border-white/25 bg-transparent text-white hover:bg-white/10";

  return (
    <button
      type="button"
      onClick={openSampleReport}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-sm px-5 py-2.5 text-[14px] font-medium transition-colors ${styles}`}
    >
      <FileText className="h-4 w-4" />
      <span>{label}</span>
    </button>
  );
}
