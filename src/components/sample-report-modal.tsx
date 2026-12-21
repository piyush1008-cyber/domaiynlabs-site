"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Copy, Download, Printer, X } from "lucide-react";
import {
  ILLUSTRATIVE_REPORT_JSON,
  REPORT_CHECKLIST,
  SAMPLE_ATTACK_TRACES,
} from "@/lib/bayora-data";
import { FRAMEWORK_MATRIX } from "@/lib/executive-data";
import { useSiteModals } from "./site-provider";

interface SampleReportModalProps {
  open: boolean;
  onClose: () => void;
  onRequestAccess: () => void;
}

type ModalTab = "summary" | "traces" | "matrix";

export function SampleReportModal({
  open,
  onClose,
  onRequestAccess,
}: SampleReportModalProps) {
  const [tab, setTab] = useState<ModalTab>("summary");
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
    showToast("Downloaded illustrative report JSON");
  };

  const handleCopySummary = async () => {
    const summary = [
      "BAYORA AI SECURITY ASSURANCE REPORT (ILLUSTRATIVE)",
      "Model: Enterprise AI v4.2.1",
      "Scope: 6 Attack Vectors · LLM, RAG & Policy Boundaries",
      "Tests executed: 12,842 | Attack categories: 06 | Critical/High open: 0 / 3",
      "Frameworks: OWASP LLM Top 10, NIST AI RMF, EU AI Act, ISO/IEC 42001",
    ].join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      showToast("Summary copied to clipboard");
    } catch {
      showToast("Clipboard unavailable", "info");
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
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-black/15 bg-white p-6 text-[#111112] shadow-2xl sm:p-10 print-surface">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="print-hidden absolute right-5 top-5 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-black"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        <p className="text-[12px] font-medium text-[#5c5c63]">
          Bayora / Illustrative Assessment 001
        </p>
        <h2
          id="sample-report-title"
          className="mt-2 font-serif text-4xl leading-tight tracking-[-0.02em] text-[#111112]"
        >
          From unknown to verified.
        </h2>

        {/* Clean underline tab navigation */}
        <div className="print-hidden mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-black/10">
          <div role="tablist" aria-label="Report sections" className="flex gap-6">
            {(
              [
                { id: "summary", label: "Summary" },
                { id: "traces", label: "Attack traces" },
                { id: "matrix", label: "Compliance matrix" },
              ] as { id: ModalTab; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={tab === item.id}
                onClick={() => setTab(item.id)}
                className={`-mb-px cursor-pointer border-b-2 pb-3 text-[13.5px] font-medium transition-colors ${
                  tab === item.id
                    ? "border-[#111112] text-[#111112]"
                    : "border-transparent text-[#5c5c63] hover:text-[#111112]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {tab !== "matrix" && (
            <div
              role="group"
              aria-label="Assessment state"
              className="mb-2 inline-flex rounded-sm border border-black/15 p-0.5 text-[12px]"
            >
              <button
                type="button"
                aria-pressed={stage === "before"}
                onClick={() => setStage("before")}
                className={`cursor-pointer rounded-sm px-2.5 py-1 font-medium transition-colors ${
                  stage === "before"
                    ? "bg-[#111112] text-white"
                    : "text-[#5c5c63] hover:text-[#111112]"
                }`}
              >
                Before
              </button>
              <button
                type="button"
                aria-pressed={stage === "after"}
                onClick={() => setStage("after")}
                className={`cursor-pointer rounded-sm px-2.5 py-1 font-medium transition-colors ${
                  stage === "after"
                    ? "bg-[#111112] text-white"
                    : "text-[#5c5c63] hover:text-[#111112]"
                }`}
              >
                After
              </button>
            </div>
          )}
        </div>

        {/* Tab: Summary */}
        {tab === "summary" && (
          <div className="mt-6">
            <dl className="grid grid-cols-3 gap-6 border-b border-black/10 pb-6 text-sm">
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#5c5c63]">Model</dt>
                <dd className="mt-1 font-medium text-[#111112]">Enterprise AI 4.2.1</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#5c5c63]">Tests</dt>
                <dd className="mt-1 font-mono font-medium tabular-nums text-[#111112]">12,842</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#5c5c63]">Status</dt>
                <dd className="mt-1 font-medium text-[#111112]">
                  {stage === "after" ? "Verified" : "Unverified"}
                </dd>
              </div>
            </dl>

            <ul className="divide-y divide-black/10">
              {REPORT_CHECKLIST.map((item) => (
                <li
                  key={item.number}
                  className="flex items-center justify-between gap-4 py-3.5 text-[14px]"
                >
                  <span className="flex items-center gap-4">
                    <span className="font-mono text-[12px] text-zinc-400">{item.number}</span>
                    <span className="font-medium text-[#111112]">{item.label}</span>
                  </span>
                  <span
                    className={`text-[13px] ${
                      stage === "after" ? "text-emerald-800" : "text-amber-800"
                    }`}
                  >
                    {stage === "after" ? item.after : item.before}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tab: Redacted Attack Traces */}
        {tab === "traces" && (
          <div className="mt-6 space-y-5">
            <div className="flex flex-wrap gap-2">
              {SAMPLE_ATTACK_TRACES.map((trace) => (
                <button
                  key={trace.id}
                  type="button"
                  onClick={() => setActiveTraceId(trace.id)}
                  className={`cursor-pointer rounded-sm border px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                    activeTraceId === trace.id
                      ? "border-[#111112] bg-[#111112] text-white"
                      : "border-black/15 text-[#5c5c63] hover:text-[#111112]"
                  }`}
                >
                  {trace.category}
                </button>
              ))}
            </div>

            <div className="text-[12px] font-mono text-[#5c5c63]">
              {activeTrace.frameworkRef} · Severity: {activeTrace.severity}
            </div>

            <div className="space-y-4 border-t border-black/10 pt-4 text-[13.5px]">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#5c5c63]">
                  Adversarial input (redacted)
                </p>
                <p className="mt-1.5 rounded-sm bg-[#f6f6f4] p-4 font-mono text-[12.5px] leading-relaxed text-[#111112]">
                  {activeTrace.prompt}
                </p>
              </div>

              <div>
                <p
                  className={`text-[11px] font-medium uppercase tracking-wider ${
                    stage === "after" ? "text-emerald-800" : "text-rose-800"
                  }`}
                >
                  {stage === "after"
                    ? "Response after guardrail verification — Pass"
                    : "Response before hardening — Fail"}
                </p>
                <p className="mt-1.5 border-l-2 border-black/20 pl-4 leading-relaxed text-[#111112]">
                  {stage === "after" ? activeTrace.afterResponse : activeTrace.beforeResponse}
                </p>
              </div>

              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#5c5c63]">
                  Control applied
                </p>
                <p className="mt-1 leading-relaxed text-[#5c5c63]">
                  {activeTrace.remediation}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab: Compliance Matrix */}
        {tab === "matrix" && (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[580px] border-collapse text-left text-[12.5px]">
              <thead>
                <tr className="border-b border-black/15 text-[11px] uppercase tracking-wider text-[#5c5c63]">
                  <th className="py-3 pr-4 font-medium">Layer</th>
                  <th className="px-3 py-3 font-medium">OWASP LLM</th>
                  <th className="px-3 py-3 font-medium">NIST AI RMF</th>
                  <th className="px-3 py-3 font-medium">EU AI Act</th>
                  <th className="py-3 pl-3 font-medium">ISO/IEC 42001</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10">
                {FRAMEWORK_MATRIX.map((row) => (
                  <tr key={row.layer}>
                    <td className="py-3.5 pr-4 font-medium text-[#111112]">{row.layer}</td>
                    <td className="px-3 py-3.5 text-[#5c5c63]">{row.owasp}</td>
                    <td className="px-3 py-3.5 font-mono text-[#111112]">{row.nist}</td>
                    <td className="px-3 py-3.5 text-[#5c5c63]">{row.euAiAct}</td>
                    <td className="py-3.5 pl-3 font-mono text-[#111112]">{row.iso42001}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer actions */}
        <div className="print-hidden mt-8 flex flex-col gap-3 border-t border-black/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-4 text-[13px] font-medium text-[#111112]">
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex cursor-pointer items-center gap-1.5 underline decoration-black/25 underline-offset-4 hover:decoration-black"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-1.5 underline decoration-black/25 underline-offset-4 hover:decoration-black"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex cursor-pointer items-center gap-1.5 underline decoration-black/25 underline-offset-4 hover:decoration-black"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>Copy summary</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onRequestAccess}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#111112] px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:bg-zinc-800"
          >
            <span>Request assessment</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <p className="mt-4 text-[11.5px] text-[#7c7c85]">
          Illustrative demonstration only. Not a live audit or regulatory certification.
        </p>
      </div>
    </div>
  );
}
