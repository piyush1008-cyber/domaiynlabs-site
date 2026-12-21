"use client";

import { useEffect } from "react";
import { ArrowRight, ShieldCheck, X, Zap } from "lucide-react";
import type { ShieldComponentSpec } from "@/lib/theater-data";
import { useSiteModals } from "./site-provider";

interface LayerInspectorDrawerProps {
  component: ShieldComponentSpec | null;
  onClose: () => void;
  onJumpSimulator: () => void;
}

export function LayerInspectorDrawer({
  component,
  onClose,
  onJumpSimulator,
}: LayerInspectorDrawerProps) {
  const { openAccessModal } = useSiteModals();

  useEffect(() => {
    if (!component) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [component, onClose]);

  if (!component) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspector-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="relative flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-black/10 bg-[#f7f4ee] p-7 text-[#161411] shadow-2xl sm:p-9">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close component detail"
          className="absolute right-5 top-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/12 text-[#57534e] transition-colors hover:border-[#161411] hover:text-[#161411]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#57534e]">
          <span
            className="h-2 w-2 rounded-full"
            style={{
              backgroundColor: component.brand === "Koala" ? "#006039" : "#9c7a3a",
            }}
          />
          <span>
            Layer {component.index} / {component.brand}
          </span>
        </div>

        <h2
          id="inspector-title"
          className="mt-3 text-3xl font-medium tracking-[-0.025em] text-[#161411]"
        >
          {component.name}
        </h2>
        <p className="mt-1 font-serif text-xl italic text-[#9c7a3a]">
          {component.subtitle}
        </p>

        <p className="mt-6 text-[15px] leading-relaxed text-[#44403c]">
          {component.role}
        </p>

        <div className="mt-7 grid grid-cols-2 gap-4 border-y border-black/10 py-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#6e6e73]">
              Response Latency
            </p>
            <p className="mt-1 font-mono text-base font-semibold text-[#1d1d1f]">
              {component.latency}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#6e6e73]">
              Precision Spec
            </p>
            <p className="mt-1 font-mono text-base font-semibold text-[#1d1d1f]">
              {component.precision}
            </p>
          </div>
        </div>

        <div className="mt-7 space-y-4">
          <div className="rounded-xl border border-[#c81e1e]/20 bg-[#fdf2f2] p-4">
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#c81e1e]">
              <Zap className="h-3.5 w-3.5" />
              <span>Real-World Attack Stopped</span>
            </div>
            <p className="mt-1.5 text-sm font-semibold text-[#1d1d1f]">
              {component.attackStopped}
            </p>
            <pre className="mt-2.5 overflow-x-auto rounded-lg bg-white p-3 font-mono text-[11px] leading-relaxed text-[#9b1c1c] border border-[#c81e1e]/15">
              <code>{component.samplePayload}</code>
            </pre>
          </div>

          <div className="rounded-xl border border-[#006039]/25 bg-[#f2f8f5] p-4">
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#006039]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>How This Layer Destroys It</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#1d1d1f]">
              {component.howItWorks}
            </p>
            <p className="mt-3 border-t border-[#006039]/15 pt-2.5 font-mono text-[11px] font-medium text-[#006039]">
              ✓ {component.neutralizationStep}
            </p>
          </div>
        </div>

        <div className="mt-auto space-y-3 pt-8">
          <button
            type="button"
            onClick={() => {
              onClose();
              onJumpSimulator();
            }}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#006039] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#004d2e]"
          >
            <span>Test this attack live</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              openAccessModal(`Interested in ${component.name} (${component.brand}).`);
            }}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-black/15 px-5 py-2.5 text-sm font-medium text-[#1d1d1f] transition-colors hover:bg-[#f5f5f7]"
          >
            <span>Request Bayora briefing</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
