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

  // Derive smooth bidirectional frame values directly from scroll progress (works UP & DOWN!)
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

  // Active Act Metadata
  const act =
    progress < 0.24
      ? 1
      : progress < 0.48
      ? 2
      : progress < 0.62
      ? 3
      : 4;

  const actCopy = {
    1: {
      eyebrow: "DomAiynLabs · Caliber DL-01",
      headline: "Engineered to protect intelligence.",
      sub: "Every modern AI system operates in hostile territory. Scroll down to watch how real attacks strike—and how Koala & Bayora intercept every layer.",
      badge: "Precision Unveiling",
    },
    2: {
      eyebrow: "Act I · Unprotected Model",
      headline: "Without a shield, one payload breaks everything.",
      sub: "XSS scripts, malicious viruses, poisoned plugins, and indirect prompt injections breach unprotected models in milliseconds—leaking keys and rewriting behavior.",
      badge: "Live Threat Volley",
    },
    3: {
      eyebrow: "Act II · Koala + Bayora Engaged",
      headline: "Intercepted before impact.",
      sub: "The outer Koala perimeter strips foreign code while Bayora isolates, deflects, and neutralizes adversarial directives mid-flight.",
      badge: "Shield Neutralizing",
    },
    4: {
      eyebrow: "Act III · Exploded Architecture",
      headline: "Six moving layers. Click any ring to inspect.",
      sub: "Just like a precision timepiece, every ring has a single critical function. Select any floating component to see the exact attack it stops.",
      badge: "Interactive Anatomy",
    },
  }[act];

  return (
    <>
      <div
        ref={wrapperRef}
        id="story"
        className="relative h-[360vh] bg-[#030304]"
      >
        <div className="sticky top-0 flex h-screen min-h-[680px] flex-col justify-between overflow-hidden bg-[#030304] pt-16">
          {/* Subtle Top Chapter Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-80 transition-opacity duration-500"
            style={{
              background:
                act === 2
                  ? "radial-gradient(ellipse 65% 100% at 50% 0%, rgba(239,68,68,0.14), transparent 75%)"
                  : act === 3
                  ? "radial-gradient(ellipse 65% 100% at 50% 0%, rgba(16,185,129,0.12), transparent 75%)"
                  : "radial-gradient(ellipse 65% 100% at 50% 0%, rgba(200,176,122,0.11), transparent 75%)",
            }}
          />

          {/* Main Pinned Stage */}
          <div className="relative z-10 mx-auto grid w-full max-w-[1280px] flex-1 items-center gap-6 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Narrative (updates fluidly as user scrolls up/down) */}
            <div className="flex flex-col justify-center lg:col-span-5">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.2em] text-zinc-300">
                {act === 2 ? (
                  <ShieldAlert className="h-3.5 w-3.5 text-red-400" />
                ) : act === 3 ? (
                  <Shield className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5 text-[#c8b07a]" />
                )}
                <span>{actCopy.eyebrow}</span>
              </div>

              <h1 className="mt-5 text-[clamp(2.25rem,4.7vw,4.15rem)] font-medium leading-[1.03] tracking-[-0.035em] text-white transition-all duration-300">
                {actCopy.headline}
              </h1>

              <p className="mt-5 max-w-md text-[15.5px] leading-[1.6] text-zinc-400 sm:text-[16.5px]">
                {actCopy.sub}
              </p>

              {/* Quick Layer Pill Buttons in Exploded View (curiosity triggers!) */}
              {act === 4 ? (
                <div className="mt-7 flex flex-wrap gap-2">
                  {SHIELD_COMPONENTS.map((comp) => (
                    <button
                      key={comp.id}
                      type="button"
                      onClick={() => setSelected(comp)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-zinc-200 transition-colors hover:border-white hover:bg-white hover:text-[#050506]"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: comp.accentHex }}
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
                    className="cursor-pointer rounded-full bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#050506] transition-colors hover:bg-zinc-200"
                  >
                    Try live attack simulator
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToFraction(act === 1 ? 0.36 : 0.92)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-4 py-2.5 text-[13.5px] font-medium text-zinc-200 transition-colors hover:border-white hover:text-white"
                  >
                    <span>{act === 1 ? "Watch attack strike" : "Explode shield layers"}</span>
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Right Interactive Horological Shield Core */}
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

          {/* Bottom Apple-style Interactive Chapter Scrub Dock */}
          <div className="relative z-20 mx-auto flex w-full max-w-[1280px] flex-col items-center justify-between gap-3 px-6 pb-6 sm:flex-row sm:px-10">
            <div className="flex flex-wrap items-center justify-center gap-1 rounded-full border border-white/12 bg-[#0b0c10]/85 p-1 backdrop-blur-md">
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
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors ${
                    chapter.active
                      ? "bg-white text-[#050506]"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {chapter.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-zinc-500">
              <span>Scroll to control timeline</span>
              <span className="inline-block h-1 w-24 overflow-hidden rounded-full bg-white/10">
                <span
                  className="block h-full bg-[#c8b07a] transition-[width] duration-75"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Apple-Style Slide-Out Component Detail Inspector */}
      <LayerInspectorDrawer
        component={selected}
        onClose={() => setSelected(null)}
        onJumpSimulator={jumpToSimulator}
      />
    </>
  );
}
