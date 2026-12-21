"use client";

import Image from "next/image";
import { useState } from "react";
import { SECURITY_LAYERS } from "@/lib/bayora-data";

export function SecurityLayers() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = SECURITY_LAYERS[activeIndex];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % SECURITY_LAYERS.length);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex(
        (prev) => (prev - 1 + SECURITY_LAYERS.length) % SECURITY_LAYERS.length
      );
    }
  };

  return (
    <section
      id="architecture"
      className="bg-[#0a0a0b] py-28 text-white sm:py-36"
      aria-labelledby="architecture-heading"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
        <div className="max-w-xl">
          <p className="text-[13px] font-medium text-[#9c9ca5]">Architecture</p>
          <h2
            id="architecture-heading"
            className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.03em] text-white"
          >
            Six layers from sandbox to continuous assurance.
          </h2>
        </div>

        <div className="mt-16 grid items-center gap-16 lg:grid-cols-12">
          {/* Clean seamless hardware render — no artificial box or CSS rings */}
          <div className="flex flex-col items-center lg:col-span-5">
            <div className="w-full max-w-[420px]">
              <Image
                src="/images/bayora-chip.jpg"
                alt="Bayora isolated AI security processor architecture"
                width={640}
                height={640}
                className="chip-seamless h-auto w-full object-contain"
              />
            </div>
            <p className="mt-4 text-[13px] text-[#7c7c85]">
              {active.number} of 06 &mdash; {active.name}
            </p>
          </div>

          {/* Calm editorial list separated only by subtle hairlines */}
          <div className="lg:col-span-7">
            <div
              role="tablist"
              aria-label="Bayora security layers"
              onKeyDown={handleKeyDown}
              className="divide-y divide-white/10 border-y border-white/10"
            >
              {SECURITY_LAYERS.map((layer, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div key={layer.id}>
                    <button
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      aria-controls={`panel-${layer.id}`}
                      id={`tab-${layer.id}`}
                      onClick={() => setActiveIndex(idx)}
                      className="flex w-full cursor-pointer items-baseline justify-between gap-6 py-5 text-left transition-colors hover:text-white"
                    >
                      <span className="flex items-baseline gap-5">
                        <span
                          className={`font-mono text-[12px] tabular-nums ${
                            isActive ? "text-white" : "text-[#63636c]"
                          }`}
                        >
                          {layer.number}
                        </span>
                        <span
                          className={`text-[19px] tracking-[-0.015em] ${
                            isActive ? "font-medium text-white" : "text-[#9c9ca5]"
                          }`}
                        >
                          {layer.name}
                        </span>
                      </span>
                      <span
                        className={`hidden text-[13px] sm:inline ${
                          isActive ? "text-zinc-300" : "text-[#63636c]"
                        }`}
                      >
                        {layer.shortLabel}
                      </span>
                    </button>

                    {isActive && (
                      <div
                        role="tabpanel"
                        id={`panel-${layer.id}`}
                        aria-labelledby={`tab-${layer.id}`}
                        className="pb-6 pl-9 pr-4"
                      >
                        <p className="max-w-xl text-[15px] leading-relaxed text-[#b4b4bc]">
                          {layer.summary} {layer.details}
                        </p>
                        <p className="mt-4 text-[13px] text-[#7c7c85]">
                          Output:{" "}
                          <span className="text-zinc-300">{layer.deliverable}</span>
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
