"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, Shield, ShieldAlert, Sparkles } from "lucide-react";
import { SHIELD_COMPONENTS, type ShieldComponentSpec } from "@/lib/theater-data";
import { WatchmakerCore } from "./watchmaker-core";
import { LayerInspectorDrawer } from "./layer-inspector-drawer";

export function ScrollStory() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [selected, setSelected] = useState<ShieldComponentSpec | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    const onScroll = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToFraction = useCallback((fraction: number) => {
    const el = wrapperRef.current;
    if (!el) return;
    const top = el.offsetTop;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: top + scrollable * fraction,
      behavior: "smooth",
    });
  }, []);

  const jumpToSimulator = useCallback(() => {
    const sim = document.getElementById("simulator");
    sim?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const attackIntensity =
    progress < 0.2
      ? 0
      : progress < 0.56
      ? (progress - 0.2) / 0.3
      : progress < 0.72
      ? 1 - (progress - 0.56) / 0.16
      : 0;

  const shieldActive = progress >= 0.48;
  const explodeProgress =
    progress < 0.58 ? 0 : Math.min(1, (progress - 0.58) / 0.34);

  const act =
    progress < 0.24 ? 1 : progress < 0.48 ? 2 : progress < 0.62 ? 3 : 4;

  const actCopy = {
    1: {
      eyebrow: "DomAiynLabs · Caliber DL-01",
      headline: "Engineered to protect intelligence.",
      sub: "Every modern AI system operates in hostile territory. Scroll down to watch how real attacks strike—and how Koala & Bayora intercept every layer.",
    },
    2: {
      eyebrow: "Act I · Unprotected Model",
      headline: "Without a shield, one payload breaks everything.",
      sub: "XSS scripts, malicious viruses, poisoned plugins, and indirect prompt injections breach unprotected models in milliseconds—leaking keys and rewriting behavior.",
    },
    3: {
      eyebrow: "Act II · Koala + Bayora Engaged",
      headline: "Intercepted before impact.",
      sub: "The outer Koala perimeter strips foreign code while Bayora isolates, deflects, and neutralizes adversarial directives mid-flight.",
    },
    4: {
      eyebrow: "Act III · Exploded Architecture",
      headline: "Six moving layers. Click any ring to inspect.",
      sub: "Like a precision timepiece, every ring has one critical function. Select any floating component to inspect the exact attack it stops.",
    },
  }[act];

  return (
    <>
      <div
        ref={wrapperRef}
        id="story"
        className="relative h-[360vh] bg-[#f5f5f7]"
      >
        <div className="sticky top-0 flex h-screen min-h-[680px] flex-col justify-between overflow-hidden bg-gradient-to-b from-white via-[#f5f5f7] to-white pt-16">
          {/* Subtle Ambient Studio Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-80 transition-opacity duration-500"
            style={{
              background:
                act === 2
                  ? "radial-gradient(ellipse 65% 100% at 50% 0%, rgba(200,30,30,0.08), transparent 75%)"
                  : act === 3
                  ? "radial-gradient(ellipse 65% 100% at 50% 0%, rgba(0,96,57,0.08), transparent 75%)"
                  : "radial-gradient(ellipse 65% 100% at 50% 0%, rgba(163,126,44,0.08), transparent 75%)",
            }}
          />

          <div className="relative z-10 mx-auto grid w-full max-w-[1280px] flex-1 items-center gap-6 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Narrative */}
            <div className="flex flex-col justify-center lg:col-span-5">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#1d1d1f] shadow-sm">
                {act === 2 ? (
                  <ShieldAlert className="h-3.5 w-3.5 text-[#c81e1e]" />
                ) : act === 3 ? (
                  <Shield className="h-3.5 w-3.5 text-[#006039]" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5 text-[#a37e2c]" />
                )}
                <span>{actCopy.eyebrow}</span>
              </div>

              <h1 className="mt-5 text-[clamp(2.25rem,4.7vw,4.15rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#1d1d1f]">
                {actCopy.headline}
              </h1>

              <p className="mt-5 max-w-md text-[15.5px] leading-[1.6] text-[#6e6e73] sm:text-[16.5px]">
                {actCopy.sub}
              </p>

              {act === 4 ? (
                <div className="mt-7 flex flex-wrap gap-2">
                  {SHIELD_COMPONENTS.map((comp) => (
                    <button
                      key={comp.id}
                      type="button"
                      onClick={() => setSelected(comp)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/12 bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#1d1d1f] shadow-sm transition-all hover:border-[#006039] hover:bg-[#006039] hover:text-white"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{
                          backgroundColor:
                            comp.brand === "Koala" ? "#006039" : "#a37e2c",
                        }}
                      />
                      <span>
                        {comp.index} {comp.name.split(" ")[0]}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={jumpToSimulator}
                    className="cursor-pointer rounded-full bg-[#006039] px-5 py-2.5 text-[13.5px] font-medium text-white shadow-sm transition-colors hover:bg-[#004d2e]"
                  >
                    Try live attack simulator
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToFraction(act === 1 ? 0.36 : 0.92)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-2.5 text-[13.5px] font-medium text-[#1d1d1f] transition-colors hover:border-[#1d1d1f]"
                  >
                    <span>{act === 1 ? "Watch attack strike" : "Explode shield layers"}</span>
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Right Interactive Rolex-Dial Processor Core */}
            <div className="relative flex items-center justify-center lg:col-span-7">
              <WatchmakerCore
                explodeProgress={explodeProgress}
                attackIntensity={attackIntensity}
                selectedId={selected?.id ?? null}
                shieldActive={shieldActive}
                onSelectComponent={setSelected}
              />
            </div>
          </div>

          {/* Bottom Apple-Style Chapter Scrub Dock */}
          <div className="relative z-20 mx-auto flex w-full max-w-[1280px] flex-col items-center justify-between gap-3 px-6 pb-6 sm:flex-row sm:px-10">
            <div className="flex flex-wrap items-center justify-center gap-1 rounded-full border border-black/10 bg-white/90 p-1 shadow-sm backdrop-blur-md">
              {[
                { label: "01 Core", target: 0.04, active: act === 1 },
                { label: "02 Attack", target: 0.38, active: act === 2 },
                { label: "03 Defend", target: 0.54, active: act === 3 },
                { label: "04 Explode", target: 0.94, active: act === 4 },
              ].map((chapter) => (
                <button
                  key={chapter.label}
                  type="button"
                  onClick={() => scrollToFraction(chapter.target)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                    chapter.active
                      ? "bg-[#006039] text-white"
                      : "text-[#6e6e73] hover:text-[#1d1d1f]"
                  }`}
                >
                  {chapter.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#6e6e73]">
              <span>Scroll to control timeline</span>
              <span className="inline-block h-1 w-24 overflow-hidden rounded-full bg-black/10">
                <span
                  className="block h-full bg-[#a37e2c] transition-[width] duration-75"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </span>
            </div>
          </div>
        </div>
      </div>

      <LayerInspectorDrawer
        component={selected}
        onClose={() => setSelected(null)}
        onJumpSimulator={jumpToSimulator}
      />
    </>
  );
}
