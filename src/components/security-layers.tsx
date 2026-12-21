"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Layers } from "lucide-react";
import { SECURITY_LAYERS } from "@/lib/bayora-data";

export function SecurityLayers() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = SECURITY_LAYERS[activeIndex];

  const moveIndex = (delta: number) => {
    setActiveIndex(
      (prev) => (prev + delta + SECURITY_LAYERS.length) % SECURITY_LAYERS.length
    );
  };

  const handleTabKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      moveIndex(1);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      moveIndex(-1);
    }
  };

  return (
    <section
      id="architecture"
      className="border-t border-white/10 bg-[#090a0c] py-24 sm:py-32"
      aria-labelledby="architecture-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              01 / Bayora Security Architecture
            </p>
            <h2
              id="architecture-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl"
            >
              Six defense layers. One continuous record.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Select a control layer below to inspect how Bayora isolates, tests, hardens,
            and documents production AI systems prior to release.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Hardware visual + precision wireframe concentric rings */}
          <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#050607] p-6 lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              {SECURITY_LAYERS.map((layer, idx) => {
                const isSelected = idx === activeIndex;
                const diameter = 42 + idx * 11;
                return (
                  <span
                    key={layer.id}
                    style={{ width: `${diameter}%`, height: `${diameter}%` }}
                    className={`absolute rounded-full border transition-all duration-500 ${
                      isSelected
                        ? "border-slate-300/60 shadow-[0_0_24px_rgba(148,163,184,0.14)]"
                        : "border-white/[0.06]"
                    }`}
                  />
                );
              })}
            </div>

            <div className="relative z-10 w-[82%] max-w-[380px]">
              <Image
                src="/images/bayora-chip.jpg"
                alt="Bayora isolated AI security processor architecture"
                width={640}
                height={640}
                className="chip-blend h-auto w-full object-contain"
              />
            </div>

            <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] tabular-nums text-zinc-400">
              <span>
                LAYER <strong className="text-white">{active.number}</strong> / 06
              </span>
              <span className="uppercase tracking-wider text-zinc-300">
                {active.shortLabel}
              </span>
            </div>
          </div>

          {/* Interactive Layer Directory + Active Specification Panel */}
          <div className="lg:col-span-7">
            <div
              role="tablist"
              aria-label="Bayora security layers"
              onKeyDown={handleTabKeyDown}
              className="divide-y divide-white/10 border-y border-white/10"
            >
              {SECURITY_LAYERS.map((layer, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={layer.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    aria-controls={`panel-${layer.id}`}
                    id={`tab-${layer.id}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex w-full cursor-pointer items-center justify-between gap-4 px-3 py-4 text-left transition-colors sm:px-4 ${
                      isActive
                        ? "bg-white/[0.05] text-white"
                        : "text-zinc-400 hover:bg-white/[0.025] hover:text-zinc-200"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-mono text-xs tabular-nums transition-colors ${
                          isActive ? "text-white" : "text-zinc-500 group-hover:text-zinc-300"
                        }`}
                      >
                        {layer.number}
                      </span>
                      <span className="text-base font-medium tracking-tight">
                        {layer.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="hidden font-mono text-[11px] uppercase tracking-wider text-zinc-500 sm:inline">
                        {layer.shortLabel}
                      </span>
                      <ArrowRight
                        className={`h-4 w-4 transition-transform ${
                          isActive
                            ? "translate-x-0.5 text-white"
                            : "text-zinc-600 group-hover:text-zinc-300"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Specification Readout */}
            <div
              role="tabpanel"
              id={`panel-${active.id}`}
              aria-labelledby={`tab-${active.id}`}
              className="mt-6 rounded-lg border border-white/12 bg-[#0f1115] p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                  <Layers className="h-3.5 w-3.5" />
                  <span>
                    {active.number} / {active.name}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => moveIndex(-1)}
                    aria-label="Previous security layer"
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded border border-white/12 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <span className="font-mono text-[11px] tabular-nums text-zinc-500">
                    {activeIndex + 1} / {SECURITY_LAYERS.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => moveIndex(1)}
                    aria-label="Next security layer"
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded border border-white/12 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">
                {active.summary}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                {active.details}
              </p>

              <div className="mt-6 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-3">
                {active.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                      {metric.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-zinc-200">
                      {metric.value}
                    </p>
                  </div>
                ))}
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                    Primary Output
                  </p>
                  <p className="mt-1 text-sm font-medium text-zinc-200">
                    {active.deliverable}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
