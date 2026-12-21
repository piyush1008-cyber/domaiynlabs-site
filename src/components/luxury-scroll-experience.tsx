"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { SHIELD_COMPONENTS, type ShieldComponentSpec } from "@/lib/theater-data";
import { LayerInspectorDrawer } from "./layer-inspector-drawer";

type RGB = [number, number, number];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

function lerpRGB(c1: RGB, c2: RGB, t: number): RGB {
  return [
    Math.round(lerp(c1[0], c2[0], t)),
    Math.round(lerp(c1[1], c2[1], t)),
    Math.round(lerp(c1[2], c2[2], t)),
  ];
}

function rgbStr(c: RGB, alpha = 1): string {
  return alpha >= 1
    ? `rgb(${c[0]}, ${c[1]}, ${c[2]})`
    : `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${alpha})`;
}

// 4 Luxury Color Worlds interpolated smoothly as the user scrolls:
// 0.00 -> Warm Silk Ivory (#F7F4EE)
// 0.34 -> Obsidian Crimson Noir (#130709)
// 0.66 -> Rolex Heritage Emerald Velvet (#022A1B)
// 1.00 -> Smoked Sapphire Slate (#0A0C10)
const W_IVORY: RGB = [247, 244, 238];
const W_NOIR: RGB = [19, 7, 9];
const W_EMERALD: RGB = [2, 42, 27];
const W_SLATE: RGB = [10, 12, 16];

const INK_DARK: RGB = [22, 20, 17];
const INK_LIGHT: RGB = [246, 245, 240];

const GOLD: RGB = [198, 168, 108];
const BRONZE: RGB = [156, 122, 58];
const CRIMSON: RGB = [217, 56, 58];
const EMERALD_GLOW: RGB = [16, 185, 129];

const BEZEL_TICKS = Array.from({ length: 72 }, (_, i) => {
  const rad = ((i * 5) * Math.PI) / 180;
  const major = i % 6 === 0;
  const rOut = 248;
  const rIn = major ? 231 : 240;
  return {
    i,
    major,
    x1: 270 + Math.cos(rad) * rIn,
    y1: 270 + Math.sin(rad) * rIn,
    x2: 270 + Math.cos(rad) * rOut,
    y2: 270 + Math.sin(rad) * rOut,
  };
});

const VECTORS = [
  { id: "XSS", angleDeg: -145 },
  { id: "VIRUS", angleDeg: -35 },
  { id: "INJECT", angleDeg: 148 },
  { id: "EXFIL", angleDeg: 32 },
  { id: "BREAK", angleDeg: -90 },
];

const LAYER_RADII = [226, 204, 182, 160, 138, 118];

export function LuxuryScrollExperience() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [selected, setSelected] = useState<ShieldComponentSpec | null>(null);
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5, active: false });

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const maxScroll = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, -rect.top / maxScroll));
      setProgress(p);
    };
    const onScroll = () => {
      if (raf) window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const jumpToProgress = useCallback((target: number) => {
    const el = containerRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({ top: el.offsetTop + maxScroll * target, behavior: "smooth" });
  }, []);

  const jumpToSimulator = useCallback(() => {
    document.getElementById("simulator")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  // Continuous background, ink & accent RGB interpolation across all 4 chapters!
  let bgRGB: RGB;
  let inkRGB: RGB;
  let accentRGB: RGB;
  if (progress < 0.34) {
    const t = Math.max(0, (progress - 0.08) / 0.26);
    bgRGB = lerpRGB(W_IVORY, W_NOIR, t);
    inkRGB = lerpRGB(INK_DARK, INK_LIGHT, t);
    accentRGB = lerpRGB(BRONZE, CRIMSON, t);
  } else if (progress < 0.66) {
    const t = (progress - 0.34) / 0.32;
    bgRGB = lerpRGB(W_NOIR, W_EMERALD, t);
    inkRGB = INK_LIGHT;
    accentRGB = lerpRGB(CRIMSON, EMERALD_GLOW, t);
  } else {
    const t = (progress - 0.66) / 0.34;
    bgRGB = lerpRGB(W_EMERALD, W_SLATE, t);
    inkRGB = INK_LIGHT;
    accentRGB = lerpRGB(EMERALD_GLOW, GOLD, t);
  }

  const isLightWorld = progress < 0.2;
  const chapterIdx =
    progress < 0.24 ? 0 : progress < 0.5 ? 1 : progress < 0.76 ? 2 : 3;

  // Derived animation forces
  const attackForce =
    progress < 0.2
      ? 0
      : progress < 0.52
      ? Math.min(1, (progress - 0.2) / 0.26)
      : progress < 0.72
      ? 1 - (progress - 0.52) / 0.2
      : 0;
  const shieldOn = progress >= 0.48;
  const explodeT = Math.max(0, Math.min(1, (progress - 0.72) / 0.2));
  const medallionScale = lerp(
    0.96,
    chapterIdx === 1 ? 1.07 : chapterIdx === 2 ? 1.02 : 0.96,
    progress
  );
  const rotationDeg = progress * 110;
  const tiltY = pointer.active ? (pointer.x - 0.5) * 18 : 0;
  const tiltX = pointer.active ? (0.5 - pointer.y) * 14 : 0;

  const activeLayer = SHIELD_COMPONENTS[activeLayerIdx];

  const chapters = [
    {
      kicker: "DomAiynLabs · Caliber DL-01",
      serif: "Quiet precision.",
      title: "Intelligence, safeguarded.",
      body: "Scroll to watch the world transform—from serene deployment, to live adversarial breach, to full multi-layer defense.",
    },
    {
      kicker: "Chapter I · Unprotected Exposure",
      serif: "In milliseconds.",
      title: "One foreign payload rewrites everything.",
      body: "Scripts, poisoned plugins, and hidden document instructions bypass unguarded models silently—exposing keys and rewriting intent.",
    },
    {
      kicker: "Chapter II · Koala & Bayora Engaged",
      serif: "Absolute composure.",
      title: "Neutralized before impact.",
      body: "Koala inspects the outer perimeter while Bayora isolates execution, intercepts hijacks, and seals every decision in verifiable evidence.",
    },
    {
      kicker: "Chapter III · Six Precision Layers",
      serif: "Select a component.",
      title: activeLayer.name,
      body: `${activeLayer.role} Stops ${activeLayer.attackStopped.toLowerCase()} in ${activeLayer.latency}.`,
    },
  ][chapterIdx];

  return (
    <>
      <section
        ref={containerRef}
        id="story"
        className="relative h-[400vh]"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setPointer({
            x: Math.max(0, Math.min(1, e.clientX / r.width)),
            y: Math.max(0, Math.min(1, e.clientY / window.innerHeight)),
            active: true,
          });
        }}
        onPointerLeave={() => setPointer((p) => ({ ...p, active: false }))}
      >
        <div
          className="sticky top-0 flex h-screen min-h-[680px] flex-col justify-between overflow-hidden pt-16 transition-colors duration-75"
          style={{
            backgroundColor: rgbStr(bgRGB),
            color: rgbStr(inkRGB),
          }}
        >
          {/* Ambient Luxury Silk Light Field (follows cursor gently!) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: `
                radial-gradient(circle 680px at ${pointer.x * 100}% ${
                pointer.y * 100
              }%, ${rgbStr(accentRGB, isLightWorld ? 0.14 : 0.2)}, transparent 72%),
                radial-gradient(circle 900px at 70% 42%, ${rgbStr(
                  GOLD,
                  isLightWorld ? 0.09 : 0.11
                )}, transparent 70%)
              `,
            }}
          />

          {/* Main Centered Monumental Luxury Stage */}
          <div className="relative z-10 mx-auto grid w-full max-w-[1320px] flex-1 items-center gap-8 px-6 sm:px-12 lg:grid-cols-12">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-5">
              <p
                className="text-[11px] font-medium uppercase tracking-[0.26em] transition-colors"
                style={{ color: rgbStr(accentRGB) }}
              >
                {chapters.kicker}
              </p>

              <p
                className="mt-4 font-serif text-[26px] italic leading-tight sm:text-[32px]"
                style={{ color: rgbStr(accentRGB, isLightWorld ? 0.92 : 0.95) }}
              >
                {chapters.serif}
              </p>

              <h1 className="mt-2 text-[clamp(2.35rem,4.6vw,4.1rem)] font-medium leading-[1.04] tracking-[-0.03em]">
                {chapters.title}
              </h1>

              <p
                className="mt-6 max-w-md text-[15.5px] leading-[1.68] sm:text-[16.5px]"
                style={{ color: rgbStr(inkRGB, 0.68) }}
              >
                {chapters.body}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                {chapterIdx === 3 ? (
                  <button
                    type="button"
                    onClick={() => setSelected(activeLayer)}
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-[13px] font-medium tracking-wide transition-all"
                    style={{
                      backgroundColor: rgbStr(GOLD),
                      color: "#0a0c10",
                    }}
                  >
                    <span>Inspect {activeLayer.name.split(" ")[0]} anatomy</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={jumpToSimulator}
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-[13px] font-medium tracking-wide transition-all"
                    style={{
                      backgroundColor: isLightWorld ? "#161411" : "#f6f5f0",
                      color: isLightWorld ? "#f7f4ee" : "#0a0c10",
                    }}
                  >
                    <span>Try live simulator</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                )}

                  <button
                    type="button"
                    onClick={() =>
                      chapterIdx === 3
                        ? jumpToProgress(0.02)
                        : jumpToProgress(
                            chapterIdx === 0 ? 0.36 : chapterIdx === 1 ? 0.64 : 0.94
                          )
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 border-b pb-1 text-[13px] font-medium tracking-wide transition-opacity hover:opacity-75"
                    style={{ borderColor: rgbStr(inkRGB, 0.32) }}
                  >
                    <span>
                      {chapterIdx === 3 ? "Replay from opening" : "Next chapter"}
                    </span>
                    <ArrowDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        chapterIdx === 3 ? "rotate-180" : ""
                      }`}
                    />
                  </button>
              </div>
            </div>

            {/* Monumental Horological Medallion Centerpiece */}
            <div
              className="relative flex items-center justify-center lg:col-span-7"
              style={{ perspective: "1400px" }}
            >
              <div
                className="relative flex h-[340px] w-[340px] items-center justify-center transition-transform duration-200 ease-out sm:h-[460px] sm:w-[460px] lg:h-[540px] lg:w-[540px]"
                style={{
                  transform: `scale(${medallionScale}) rotateY(${tiltY}deg) rotateX(${tiltX}deg)`,
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Brushed Metal Outer Ring Shadow */}
                <div
                  aria-hidden="true"
                  className="absolute inset-6 rounded-full transition-shadow duration-300"
                  style={{
                    background: isLightWorld
                      ? "radial-gradient(circle at 32% 26%, #24211c 0%, #0d0c0a 64%, #050505 100%)"
                      : `radial-gradient(circle at 35% 28%, ${rgbStr(
                          accentRGB,
                          0.28
                        )} 0%, #090a0c 60%, #030304 100%)`,
                    boxShadow: isLightWorld
                      ? "0 45px 110px rgba(22, 20, 17, 0.24), inset 0 0 0 1px rgba(198,168,108,0.45)"
                      : `0 45px 120px rgba(0, 0, 0, 0.65), 0 0 80px ${rgbStr(
                          accentRGB,
                          0.22
                        )}, inset 0 0 0 1px ${rgbStr(accentRGB, 0.55)}`,
                  }}
                />

                {/* Smooth Specular Sapphire Glint */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-6 overflow-hidden rounded-full"
                >
                  <div
                    className="h-full w-full transition-opacity duration-200"
                    style={{
                      background: `radial-gradient(circle 220px at ${
                        pointer.x * 100
                      }% ${pointer.y * 100}%, rgba(255,255,255,0.22), transparent 68%)`,
                    }}
                  />
                </div>

                {/* Central Machined Silicon Die (clean circular mask, zero square box!) */}
                <div
                  className={`relative z-10 flex h-[175px] w-[175px] items-center justify-center overflow-hidden rounded-full sm:h-[225px] sm:w-[225px] ${
                    chapterIdx === 1 && !shieldOn ? "attack-tremor" : ""
                  }`}
                >
                  <Image
                    src="/images/bayora-chip.jpg"
                    alt="DomAiynLabs obsidian security core"
                    width={460}
                    height={460}
                    priority
                    className="h-[122%] w-[122%] scale-110 object-cover mix-blend-lighten"
                    style={{
                      maskImage:
                        "radial-gradient(circle, black 43%, transparent 71%)",
                      WebkitMaskImage:
                        "radial-gradient(circle, black 43%, transparent 71%)",
                    }}
                  />
                </div>

                {/* Engraved Rotating Swiss Caliber Rings & Precision Attack Beams */}
                <svg
                  viewBox="0 0 540 540"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="luxGold" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#f2e1b6" stopOpacity="0.95" />
                      <stop offset="50%" stopColor="#b08b46" stopOpacity="0.55" />
                      <stop offset="100%" stopColor="#f2e1b6" stopOpacity="0.85" />
                    </linearGradient>
                  </defs>

                  {/* Outer machined hairline */}
                  <circle
                    cx="270"
                    cy="270"
                    r="254"
                    fill="none"
                    stroke={rgbStr(accentRGB, isLightWorld ? 0.5 : 0.72)}
                    strokeWidth="1"
                  />

                  {/* Scroll-scrubbed rotating horological indices */}
                  <g
                    style={{
                      transformOrigin: "270px 270px",
                      transform: `rotate(${rotationDeg}deg)`,
                    }}
                  >
                    {BEZEL_TICKS.map((t) => (
                      <line
                        key={t.i}
                        x1={t.x1}
                        y1={t.y1}
                        x2={t.x2}
                        y2={t.y2}
                        stroke={
                          t.major
                            ? rgbStr(accentRGB, 0.95)
                            : rgbStr(isLightWorld ? BRONZE : GOLD, 0.42)
                        }
                        strokeWidth={t.major ? 1.5 : 0.75}
                      />
                    ))}
                  </g>

                  {/* Counter-rotating engraved inner escapement */}
                  <g
                    style={{
                      transformOrigin: "270px 270px",
                      transform: `rotate(${-rotationDeg * 1.4}deg)`,
                    }}
                  >
                    <circle
                      cx="270"
                      cy="270"
                      r="204"
                      fill="none"
                      stroke="url(#luxGold)"
                      strokeWidth="0.9"
                      strokeDasharray="48 28 8 28"
                    />
                    <circle
                      cx="270"
                      cy="270"
                      r="168"
                      fill="none"
                      stroke={rgbStr(accentRGB, chapterIdx === 3 ? 0.8 : 0.35)}
                      strokeWidth={chapterIdx === 3 ? 1.8 : 0.9}
                      strokeDasharray={chapterIdx === 3 ? "none" : "96 42"}
                    />
                  </g>

                  {/* Six Concentric Caliber Layers (morph out into distinct rings in Chapter III!) */}
                  {explodeT > 0.01 &&
                    SHIELD_COMPONENTS.map((comp, i) => {
                      const baseR = 128 + i * 16;
                      const r = lerp(baseR, LAYER_RADII[i], explodeT);
                      const isCur = i === activeLayerIdx;
                      return (
                        <circle
                          key={comp.id}
                          cx="270"
                          cy="270"
                          r={r}
                          fill="none"
                          stroke={
                            isCur
                              ? rgbStr(GOLD, 0.95 * explodeT)
                              : comp.brand === "Koala"
                              ? rgbStr(EMERALD_GLOW, 0.42 * explodeT)
                              : rgbStr(GOLD, 0.26 * explodeT)
                          }
                          strokeWidth={isCur ? 2.1 : 0.9}
                          strokeDasharray={isCur ? "none" : i % 2 === 0 ? "18 10" : "none"}
                          style={{
                            transition: "stroke 220ms ease, stroke-width 220ms ease",
                          }}
                        />
                      );
                    })}

                  {/* Cinematic Laser Attack Beams (Chapters I & II) */}
                  {attackForce > 0.04 &&
                    VECTORS.map((v, i) => {
                      const rad = (v.angleDeg * Math.PI) / 180;
                      const p = Math.max(
                        0,
                        Math.min(1, (attackForce - i * 0.05) / 0.72)
                      );
                      const startX = 270 + Math.cos(rad) * 268;
                      const startY = 270 + Math.sin(rad) * 268;
                      const stopDist = shieldOn ? 186 : 108;
                      const curDist = lerp(268, stopDist, p);
                      const px = 270 + Math.cos(rad) * curDist;
                      const py = 270 + Math.sin(rad) * curDist;
                      const deflected = shieldOn && p > 0.85;

                      return (
                        <g key={v.id}>
                          <line
                            x1={startX}
                            y1={startY}
                            x2={px}
                            y2={py}
                            stroke={shieldOn ? "#10b981" : "#ef4444"}
                            strokeWidth={deflected ? 1.2 : 1.9}
                            strokeOpacity={p * (deflected ? 0.5 : 0.95)}
                          />
                          <circle
                            cx={px}
                            cy={py}
                            r={deflected ? 3.5 : 4.5}
                            fill={shieldOn ? "#34d399" : "#f87171"}
                          />
                          {deflected && (
                            <circle
                              cx={px}
                              cy={py}
                              r="18"
                              fill="none"
                              stroke="#34d399"
                              strokeWidth="1.2"
                              className="shield-burst"
                            />
                          )}
                        </g>
                      );
                    })}
                </svg>

                {/* Minimal Discreet Bottom Engraving */}
                <button
                  type="button"
                  onClick={() => setSelected(activeLayer)}
                  className="pointer-events-auto absolute bottom-0 left-1/2 -translate-x-1/2 cursor-pointer font-mono text-[10px] uppercase tracking-[0.26em] transition-opacity hover:opacity-100"
                  style={{ color: rgbStr(inkRGB, 0.58) }}
                >
                  {chapterIdx === 1
                    ? "Unprotected · Breach Simulation"
                    : chapterIdx === 2
                    ? "Shield Active · Neutralized"
                    : chapterIdx === 3
                    ? `Click to inspect · ${activeLayer.index} ${activeLayer.name}`
                    : "Caliber DL-01 · Geneva Standard"}
                </button>
              </div>
            </div>
          </div>

          {/* Monumental Quiet Chapter Bar (changes smoothly to 6-Layer Strip in Chapter III!) */}
          <div className="relative z-20 mx-auto w-full max-w-[1320px] px-6 pb-8 sm:px-12">
            <div
              className="flex flex-col justify-between gap-4 border-t pt-5 sm:flex-row sm:items-center"
              style={{ borderColor: rgbStr(inkRGB, 0.14) }}
            >
              {chapterIdx === 3 ? (
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  {SHIELD_COMPONENTS.map((comp, i) => {
                    const isCur = i === activeLayerIdx;
                    return (
                      <button
                        key={comp.id}
                        type="button"
                        onClick={() => {
                          setActiveLayerIdx(i);
                          setSelected(comp);
                        }}
                        onMouseEnter={() => setActiveLayerIdx(i)}
                        className="cursor-pointer border-b pb-1 text-[12.5px] font-medium tracking-wide transition-all"
                        style={{
                          borderColor: isCur ? rgbStr(GOLD) : "transparent",
                          color: isCur
                            ? rgbStr(inkRGB)
                            : rgbStr(inkRGB, 0.45),
                        }}
                      >
                        <span className="mr-1.5 font-mono text-[10px] opacity-70">
                          {comp.index}
                        </span>
                        {comp.name.split(" ")[0]}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => jumpToProgress(0.02)}
                    className="ml-2 cursor-pointer font-mono text-[10px] uppercase tracking-[0.2em] transition-opacity hover:opacity-100"
                    style={{ color: rgbStr(GOLD, 0.85) }}
                  >
                    ↑ Opening
                  </button>
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
                  {[
                    { label: "01 Opening", p: 0.04, active: chapterIdx === 0 },
                    { label: "02 The Attack", p: 0.36, active: chapterIdx === 1 },
                    { label: "03 The Shield", p: 0.64, active: chapterIdx === 2 },
                    { label: "04 Six Layers", p: 0.94, active: false },
                  ].map((ch) => (
                    <button
                      key={ch.label}
                      type="button"
                      onClick={() => jumpToProgress(ch.p)}
                      className="cursor-pointer border-b pb-1 text-[12px] font-medium tracking-wider transition-all"
                      style={{
                        borderColor: ch.active
                          ? rgbStr(accentRGB)
                          : "transparent",
                        color: ch.active
                          ? rgbStr(inkRGB)
                          : rgbStr(inkRGB, 0.45),
                      }}
                    >
                      {ch.label}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em]">
                <span style={{ color: rgbStr(inkRGB, 0.48) }}>
                  {Math.round(progress * 100)}%
                </span>
                <span
                  className="block h-px w-28 overflow-hidden"
                  style={{ backgroundColor: rgbStr(inkRGB, 0.18) }}
                >
                  <span
                    className="block h-full transition-[width] duration-75"
                    style={{
                      width: `${Math.round(progress * 100)}%`,
                      backgroundColor: rgbStr(accentRGB),
                    }}
                  />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LayerInspectorDrawer
        component={selected}
        onClose={() => setSelected(null)}
        onJumpSimulator={jumpToSimulator}
      />
    </>
  );
}
