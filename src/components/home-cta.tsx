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
  variant?: "primary" | "secondary" | "dark" | "gold";
  scope?: string;
  className?: string;
}) {
  const { openAccessModal } = useSiteModals();

  const styles =
    variant === "gold"
      ? "bg-[#e6cf98] text-[#002b19] hover:bg-[#f0dfb4] border border-[#e6cf98]"
      : variant === "primary"
      ? "bg-[#006039] text-white hover:bg-[#004d2e] border border-[#006039]"
      : variant === "dark"
      ? "bg-[#1d1d1f] text-white hover:bg-black border border-[#1d1d1f]"
      : "bg-transparent text-white hover:bg-white/10 border border-white/30";

  return (
    <button
      type="button"
      onClick={() => openAccessModal(scope)}
      className={`group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-medium transition-colors ${styles} ${className}`}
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
  variant?: "light" | "dark" | "gold-outline";
}) {
  const { openSampleReport } = useSiteModals();

  const styles =
    variant === "gold-outline"
      ? "border border-[#e6cf98]/50 bg-transparent text-[#f0dfb4] hover:bg-[#e6cf98]/15"
      : variant === "light"
      ? "border border-black/15 bg-white text-[#1d1d1f] hover:border-[#006039] hover:text-[#006039]"
      : "border border-white/30 bg-transparent text-white hover:bg-white/10";

  return (
    <button
      type="button"
      onClick={openSampleReport}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-medium transition-colors ${styles}`}
    >
      <FileText className="h-4 w-4" />
      <span>{label}</span>
    </button>
  );
}
