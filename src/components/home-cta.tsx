"use client";

import { ArrowUpRight, FileCheck2 } from "lucide-react";
import { useSiteModals } from "./site-provider";

export function RequestBriefingButton({
  label = "Request enterprise access",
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
      ? "bg-white text-[#090a0c] hover:bg-zinc-200 border border-white"
      : variant === "dark"
      ? "bg-[#111317] text-white hover:bg-zinc-800 border border-[#111317]"
      : "bg-transparent text-white hover:bg-white/10 border border-white/25";

  return (
    <button
      type="button"
      onClick={() => openAccessModal(scope)}
      className={`group inline-flex cursor-pointer items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium transition-colors ${styles} ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </button>
  );
}

export function ExploreReportButton({
  label = "Explore sample report",
  variant = "light",
}: {
  label?: string;
  variant?: "light" | "dark";
}) {
  const { openSampleReport } = useSiteModals();

  const styles =
    variant === "light"
      ? "border border-[#111317]/25 bg-white text-[#111317] hover:bg-zinc-100"
      : "border border-white/20 bg-white/[0.04] text-white hover:bg-white/[0.09]";

  return (
    <button
      type="button"
      onClick={openSampleReport}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium transition-colors ${styles}`}
    >
      <FileCheck2 className="h-4 w-4" />
      <span>{label}</span>
    </button>
  );
}
