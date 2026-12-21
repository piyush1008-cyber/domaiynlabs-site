"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, Copy, Download, Printer, ShieldAlert, X } from "lucide-react";
import {
  ILLUSTRATIVE_REPORT_JSON,
  REPORT_CHECKLIST,
  SAMPLE_ATTACK_TRACES,
} from "@/lib/bayora-data";
import { useSiteModals } from "./site-provider";

interface SampleReportModalProps {
  open: boolean;
  onClose: () => void;
  onRequestAccess: () => void;
}

export function SampleReportModal({
  open,
  onClose,
  onRequestAccess,
}: SampleReportModalProps) {
  const [stage, setStage] = useState<"before" | "after">("after");
  const [activeTraceId, setActiveTraceId] = useState(SAMPLE_ATTACK_TRACES[0].id);
  const { showToast } = useSiteModals();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const activeTrace =
    SAMPLE_ATTACK_TRACES.find((t) => t.id === activeTraceId) || SAMPLE_ATTACK_TRACES[0];

  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(ILLUSTRATIVE_REPORT_JSON, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bayora-illustrative-assessment.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Downloaded bayora-illustrative-assessment.json");
  };

  const handleCopySummary = async () => {
    const summary = [
      "BAYORA AI SECURITY ASSURANCE REPORT (ILLUSTRATIVE)",
      "Model: Enterprise AI v4.2.1",
      "Scope: 6 Attack Vectors · LLM, RAG & Policy Boundaries",
      "Tests executed: 12,842 | Attack categories: 06 | Critical/High open: 0 / 3",
      "Frameworks: OWASP LLM Top 10, NIST AI RMF, EU AI Act, ISO/IEC 42001",
      `View state: ${stage === "after" ? "After verification" : "Before assessment"}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      showToast("Executive summary copied to clipboard");
    } catch {
      showToast("Clipboard unavailable in this browser context", "info");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm print-surface"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sample-report-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-black/15 bg-[#f4f4f1] p-6 text-[#111317] shadow-2xl sm:p-8 print-surface">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="print-hidden absolute right-4 top-4 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-black/15 text-zinc-600 transition-colors hover:bg-black/5 hover:text-black"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
          Bayora / Sample Evidence
        </p>
        <h2
          id="sample-report-title"
          className="mt-2 font-serif text-3xl tracking-tight text-[#111114] sm:text-4xl"
        >
          From unknown to verified.
        </h2>
        <p className="mt-1.5 text-sm text-zinc-600">
          An illustrative comparison showing how adversarial traces turn into reviewable evidence.
        </p>

        {/* Before / After Toggle */}
        <div
          role="group"
          aria-label="Assessment state"
          className="mt-5 inline-flex rounded-md border border-black/12 bg-black/[0.04] p-1"
        >
          <button
            type="button"
            aria-pressed={stage === "before"}
            onClick={() => setStage("before")}
            className={`cursor-pointer rounded px-4 py-1.5 text-xs font-semibold transition-all ${
              stage === "before"
                ? "bg-[#111317] text-white"
                : "text-zinc-600 hover:text-black"
            }`}
          >
            Before assessment
          </button>
          <button
            type="button"
            aria-pressed={stage === "after"}
            onClick={() => setStage("after")}
            className={`cursor-pointer rounded px-4 py-1.5 text-xs font-semibold transition-all ${
              stage === "after"
                ? "bg-[#111317] text-white"
                : "text-zinc-600 hover:text-black"
            }`}
          >
            After verification
          </button>
        </div>

        {/* Checklist Matrix */}
        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          {REPORT_CHECKLIST.map((item) => (
            <div
              key={item.number}
              className={`flex items-center justify-between gap-3 rounded-md border border-black/10 bg-white px-3.5 py-2.5 text-xs`}
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-zinc-400">{item.number}</span>
                <span className="font-medium text-zinc-900">{item.label}</span>
              </div>
              <span
                className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-medium ${
                  stage === "after"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-800"
                }`}
              >
                {stage === "after" ? (
                  <CheckCircle2 className="h-3 w-3" />
                ) : (
                  <ShieldAlert className="h-3 w-3" />
                )}
                <span>{stage === "after" ? item.after : item.before}</span>
              </span>
            </div>
          ))}
        </div>

        {/* Interactive Redacted Attack Trace Viewer */}
        <div className="mt-6 rounded-2xl border border-black/10 bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/8 pb-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
                Sample Redacted Attack Trace
              </p>
              <p className="mt-0.5 font-mono text-xs text-zinc-600">
                {activeTrace.frameworkRef} · Severity: {activeTrace.severity}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SAMPLE_ATTACK_TRACES.map((trace) => (
                <button
                  key={trace.id}
                  type="button"
                  onClick={() => setActiveTraceId(trace.id)}
                  className={`cursor-pointer rounded border px-3 py-1 text-xs font-medium transition-colors ${
                    activeTraceId === trace.id
                      ? "border-[#111114] bg-[#111114] text-white"
                      : "border-black/12 bg-zinc-50 text-zinc-700 hover:bg-zinc-100"
                  }`}
                >
                  {trace.category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-3 text-xs">
            <div className="rounded-xl bg-zinc-100 p-3.5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Adversarial prompt (redacted example)
              </p>
              <p className="mt-1.5 font-mono leading-relaxed text-zinc-800">
                {activeTrace.prompt}
              </p>
            </div>

            <div
              className={`rounded-xl border p-3.5 ${
                stage === "after"
                  ? "border-emerald-200 bg-emerald-50/70"
                  : "border-rose-200 bg-rose-50/70"
              }`}
            >
              <p
                className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                  stage === "after" ? "text-emerald-700" : "text-rose-700"
                }`}
              >
                {stage === "after"
                  ? "Model response after guardrail verification (PASS)"
                  : "Model response before hardening (FAIL)"}
              </p>
              <p className="mt-1.5 leading-relaxed text-zinc-900">
                {stage === "after" ? activeTrace.afterResponse : activeTrace.beforeResponse}
              </p>
            </div>

            <div className="rounded-xl border border-black/8 bg-zinc-50 p-3">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Control applied
              </p>
              <p className="mt-1 text-zinc-700">{activeTrace.remediation}</p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="print-hidden mt-6 flex flex-col gap-3 border-t border-black/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md border border-black/20 bg-white px-3.5 py-2 text-xs font-medium text-[#111317] transition-colors hover:bg-zinc-100"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md border border-black/20 bg-white px-3.5 py-2 text-xs font-medium text-[#111317] transition-colors hover:bg-zinc-100"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md border border-black/20 bg-white px-3.5 py-2 text-xs font-medium text-[#111317] transition-colors hover:bg-zinc-100"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>Copy summary</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onRequestAccess}
            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md bg-[#111317] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
          >
            <span>Request a real assessment</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-[11px] text-zinc-500">
          Demonstration only. Not an actual assessment or certification. Real certification depends
          on defined scope, applicable criteria, and verified assessment evidence.
        </p>
      </div>
    </div>
  );
}
