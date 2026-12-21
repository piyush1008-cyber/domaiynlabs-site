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
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspector-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="relative flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-white/15 bg-[#0a0b0e] p-7 text-zinc-100 shadow-2xl sm:p-9">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close component detail"
          className="absolute right-5 top-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-zinc-400 transition-colors hover:border-white hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: component.accentHex }}
          />
          <span>
            Layer {component.index} / {component.brand}
          </span>
        </div>

        <h2
          id="inspector-title"
          className="mt-3 text-3xl font-medium tracking-[-0.025em] text-white"
        >
          {component.name}
        </h2>
        <p className="mt-1 font-serif text-xl italic text-[#c8b07a]">
          {component.subtitle}
        </p>

        <p className="mt-6 text-[15px] leading-relaxed text-zinc-300">
          {component.role}
        </p>

        <div className="mt-7 grid grid-cols-2 gap-4 border-y border-white/10 py-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              Response Latency
            </p>
            <p className="mt-1 font-mono text-base font-medium text-white">
              {component.latency}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              Precision Spec
            </p>
            <p className="mt-1 font-mono text-base font-medium text-white">
              {component.precision}
            </p>
          </div>
        </div>

        {/* Visual Attack → Interception Anatomy */}
        <div className="mt-7 space-y-4">
          <div className="rounded-lg border border-red-500/25 bg-red-500/[0.06] p-4">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-red-300">
              <Zap className="h-3.5 w-3.5" />
              <span>Real-World Attack Stopped</span>
            </div>
            <p className="mt-1.5 text-sm font-medium text-white">
              {component.attackStopped}
            </p>
            <pre className="mt-2.5 overflow-x-auto rounded bg-black/50 p-3 font-mono text-[11px] leading-relaxed text-red-200">
              <code>{component.samplePayload}</code>
            </pre>
          </div>

          <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/[0.06] p-4">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>How This Layer Destroys It</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-200">
              {component.howItWorks}
            </p>
            <p className="mt-3 border-t border-emerald-500/20 pt-2.5 font-mono text-[11px] text-emerald-300">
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
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-[#050506] transition-colors hover:bg-zinc-200"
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
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/10"
          >
            <span>Request Bayora briefing</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
