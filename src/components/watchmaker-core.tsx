"use client";

import Image from "next/image";
import { useState } from "react";
import { SHIELD_COMPONENTS, type ShieldComponentSpec } from "@/lib/theater-data";

interface WatchmakerCoreProps {
  /** 0 = assembled Rolex watchmaker dial, 1 = fully exploded Apple AirPods anatomy */
  explodeProgress: number;
  /** 0 = calm protected, 1 = active attack wave slamming into shield/core */
  attackIntensity: number;
  /** Currently inspected/highlighted component ID */
  selectedId: string | null;
  /** True when shield is actively neutralizing incoming threats */
  shieldActive: boolean;
  onSelectComponent: (spec: ShieldComponentSpec) => void;
}

const BEZEL_TICKS = Array.from({ length: 60 }, (_, i) => {
  const angleDeg = i * 6;
  const rad = (angleDeg * Math.PI) / 180;
  const isMajor = i % 5 === 0;
  const rOuter = 232;
  const rInner = isMajor ? 216 : 225;
  return {
    i,
    isMajor,
    x1: 260 + Math.cos(rad) * rInner,
    y1: 260 + Math.sin(rad) * rInner,
    x2: 260 + Math.cos(rad) * rOuter,
    y2: 260 + Math.sin(rad) * rOuter,
  };
});

// Positioned well clear of the outer bezel rim for crisp readability on Apple porcelain
const ATTACK_VECTORS = [
  { id: "xss", label: "XSS", x1: 42, y1: 68, x2: 155, y2: 185 },
  { id: "virus", label: "VIRUS", x1: 478, y1: 68, x2: 365, y2: 185 },
  { id: "inject", label: "INJECT", x1: 38, y1: 446, x2: 150, y2: 332 },
  { id: "exfil", label: "EXFIL", x1: 482, y1: 446, x2: 370, y2: 332 },
  { id: "break", label: "BREAK", x1: 260, y1: 24, x2: 260, y2: 122 },
];

export function WatchmakerCore({
  explodeProgress,
  attackIntensity,
  selectedId,
  shieldActive,
  onSelectComponent,
}: WatchmakerCoreProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5, inside: false });

  const clampedExplode = Math.max(0, Math.min(1, explodeProgress));
  const clampedAttack = Math.max(0, Math.min(1, attackIntensity));
  const isThreatened = clampedAttack > 0.15;

  // Live magnetic 3D parallax responding smoothly to cursor movement
  const parallaxY = pointer.inside ? (pointer.x - 0.5) * 18 : 0;
  const parallaxX = pointer.inside ? (0.5 - pointer.y) * 14 : 0;
  const tiltX = clampedExplode * 46;

  const activeFocusId = hoveredId ?? selectedId;
  const activeFocusComp = activeFocusId
    ? SHIELD_COMPONENTS.find((c) => c.id === activeFocusId) ?? null
    : null;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    setPointer({ x, y, inside: true });
  };

  const handlePointerLeave = () => {
    setPointer({ x: 0.5, y: 0.5, inside: false });
    setHoveredId(null);
  };

  // Dynamic hover color accent (exciting live shift when moving cursor!)
  const dynamicHighlight = activeFocusComp
    ? activeFocusComp.brand === "Koala"
      ? "#10b981"
      : "#d4b872"
    : shieldActive
    ? "#10b981"
    : "#d4b872";

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto flex h-[410px] w-full max-w-[600px] items-center justify-center sm:h-[490px] lg:h-[540px]"
      style={{ perspective: "1350px" }}
    >
      {/* Dynamic Cursor-Following Spotlight Halo on Porcelain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full transition-opacity duration-300"
        style={{
          opacity: pointer.inside ? 1 : 0,
          background: `radial-gradient(circle 230px at ${pointer.x * 100}% ${
            pointer.y * 100
          }%, ${dynamicHighlight}24 0%, transparent 72%)`,
        }}
      />

      {/* Interactive 3D Dial Container (tracks cursor tilt!) */}
      <div
        className="relative flex h-full w-full items-center justify-center transition-transform duration-150 ease-out"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateY(${parallaxY}deg) rotateX(${parallaxX}deg)`,
        }}
      >
        {/* Rolex Deep Forest Velvet Dial Case */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[320px] w-[320px] rounded-full transition-all duration-500 sm:h-[400px] sm:w-[400px] lg:h-[430px] lg:w-[430px]"
          style={{
            background:
              isThreatened && !shieldActive
                ? "radial-gradient(circle at 38% 30%, #4b1010 0%, #1c0505 58%, #090202 100%)"
                : pointer.inside && hoveredId
                ? `radial-gradient(circle at ${pointer.x * 100}% ${
                    pointer.y * 100
                  }%, ${dynamicHighlight}55 0%, #033521 48%, #01140c 100%)`
                : "radial-gradient(circle at 35% 28%, #085434 0%, #022c1b 56%, #01140c 100%)",
            boxShadow:
              clampedExplode > 0.25
                ? "0 36px 80px rgba(0, 45, 26, 0.16), inset 0 0 0 1px rgba(212, 184, 114, 0.35)"
                : pointer.inside
                ? `0 34px 85px rgba(0, 45, 26, 0.34), 0 0 0 6px #f5f5f7, 0 0 0 8px ${dynamicHighlight}88`
                : "0 28px 70px rgba(0, 45, 26, 0.26), 0 0 0 6px #f5f5f7, 0 0 0 7px rgba(163, 126, 44, 0.38)",
            opacity: Math.max(0.14, 1 - clampedExplode * 0.82),
            transform: `rotateX(${tiltX * 0.45}deg) scale(${1 - clampedExplode * 0.08})`,
          }}
        />

        {/* Cursor-Reactive Sapphire Glint (moves live with your mouse!) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[320px] w-[320px] overflow-hidden rounded-full sm:h-[400px] sm:w-[400px] lg:h-[430px] lg:w-[430px]"
          style={{ opacity: Math.max(0, 1 - clampedExplode * 0.9) }}
        >
          {pointer.inside ? (
            <div
              className="absolute inset-0 transition-opacity duration-200"
              style={{
                background: `radial-gradient(circle 140px at ${pointer.x * 100}% ${
                  pointer.y * 100
                }%, rgba(255,255,255,0.28) 0%, transparent 70%)`,
              }}
            />
          ) : (
            <div
              className="specular-sweep absolute -top-20 left-0 h-[140%] w-24"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.22) 50%, transparent 100%)",
              }}
            />
          )}
        </div>

        {/* Central Machined Silicon Die — Strictly Circular Mask (ZERO dark square edge!) */}
        <div
          className={`pointer-events-none absolute z-10 flex items-center justify-center overflow-hidden rounded-full transition-all duration-300 ${
            isThreatened && !shieldActive ? "attack-tremor" : ""
          }`}
          style={{
            width: clampedExplode > 0.3 ? "132px" : "200px",
            height: clampedExplode > 0.3 ? "132px" : "200px",
            opacity: Math.max(0.28, 1 - clampedExplode * 0.52),
            transform: `rotateX(${tiltX * 0.55}deg)`,
          }}
        >
          <Image
            src="/images/bayora-chip.jpg"
            alt="Machined obsidian AI security processor core"
            width={420}
            height={420}
            priority
            className="h-[118%] w-[118%] scale-110 object-cover mix-blend-lighten"
            style={{
              maskImage: "radial-gradient(circle, black 44%, transparent 72%)",
              WebkitMaskImage: "radial-gradient(circle, black 44%, transparent 72%)",
            }}
          />
        </div>

        {/* Engraved Horological Bezel & Crisp High-Contrast Attack Vectors */}
        <svg
          viewBox="0 0 520 520"
          className="pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-500"
          style={{
            opacity: Math.max(0.08, 1 - clampedExplode * 0.92),
          }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="rolexGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f0dca8" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#a37e2c" stopOpacity="0.7" />
              <stop offset="78%" stopColor="#e5cf94" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#7a5e20" stopOpacity="0.45" />
            </linearGradient>
          </defs>

          <g style={{ transformOrigin: "260px 260px", transform: `scale(${0.86})` }}>
            <circle
              cx="260"
              cy="260"
              r="240"
              fill="none"
              stroke={pointer.inside ? dynamicHighlight : "url(#rolexGoldGrad)"}
              strokeWidth={pointer.inside ? "2" : "1.5"}
              className="transition-colors duration-300"
            />
            <g className="spin-bezel-slow">
              {BEZEL_TICKS.map((tick) => (
                <line
                  key={tick.i}
                  x1={tick.x1}
                  y1={tick.y1}
                  x2={tick.x2}
                  y2={tick.y2}
                  stroke={
                    tick.isMajor
                      ? pointer.inside
                        ? dynamicHighlight
                        : "#e6cf98"
                      : "#8ba89a"
                  }
                  strokeWidth={tick.isMajor ? 1.8 : 0.9}
                  strokeOpacity={tick.isMajor ? 0.95 : 0.52}
                />
              ))}
            </g>
            <g className="spin-inner-ccw">
              <circle
                cx="260"
                cy="260"
                r="196"
                fill="none"
                stroke="url(#rolexGoldGrad)"
                strokeWidth="1.15"
                strokeDasharray="36 22 6 22"
              />
              <circle
                cx="260"
                cy="260"
                r="164"
                fill="none"
                stroke={shieldActive ? "#34d399" : "#d4b872"}
                strokeOpacity={shieldActive ? 0.72 : 0.36}
                strokeWidth="1.1"
                strokeDasharray="110 40"
              />
            </g>
          </g>

          {/* High-Contrast Pill-Badged Attack Vectors (clear on Apple white porcelain!) */}
          {clampedAttack > 0.05 &&
            ATTACK_VECTORS.map((vec, idx) => {
              const p = Math.max(0, Math.min(1, (clampedAttack - idx * 0.06) / 0.72));
              const impactX = shieldActive
                ? vec.x1 + (vec.x2 - vec.x1) * 0.72
                : vec.x1 + (vec.x2 - vec.x1) * 1.1;
              const impactY = shieldActive
                ? vec.y1 + (vec.y2 - vec.y1) * 0.72
                : vec.y1 + (vec.y2 - vec.y1) * 1.1;
              const px = vec.x1 + (impactX - vec.x1) * p;
              const py = vec.y1 + (impactY - vec.y1) * p;
              const blocked = shieldActive && p >= 0.88;
              const badgeText = blocked ? "BLOCKED" : vec.label;
              const badgeW = blocked ? 68 : 54;

              return (
                <g key={vec.id}>
                  <line
                    x1={vec.x1}
                    y1={vec.y1}
                    x2={px}
                    y2={py}
                    stroke={shieldActive ? "#006039" : "#c81e1e"}
                    strokeWidth={shieldActive ? 1.8 : 2.2}
                    strokeOpacity={Math.max(0, p * (blocked ? 0.55 : 0.95))}
                    strokeDasharray="5 4"
                  />
                  <circle
                    cx={px}
                    cy={py}
                    r={blocked ? 4.5 : 5.5}
                    fill={blocked ? "#006039" : "#c81e1e"}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    opacity={p > 0.02 ? 1 : 0}
                  />
                  {blocked && (
                    <circle
                      cx={px}
                      cy={py}
                      r="14"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2"
                      className="shield-burst"
                    />
                  )}
                  <g opacity={p > 0.12 ? 1 : 0}>
                    <rect
                      x={vec.x1 - badgeW / 2}
                      y={vec.y1 - 12}
                      width={badgeW}
                      height="20"
                      rx="10"
                      fill={blocked ? "#006039" : "#c81e1e"}
                    />
                    <text
                      x={vec.x1}
                      y={vec.y1 + 2}
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="9.5"
                      fontFamily="var(--font-jetbrains-mono), monospace"
                      fontWeight="700"
                      letterSpacing="0.1em"
                    >
                      {badgeText}
                    </text>
                  </g>
                </g>
              );
            })}
        </svg>

        {/* 6 Physically Exploding 3D Glass Rings (clickable, color-shifting on hover!) */}
        <div
          className="relative h-full w-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {SHIELD_COMPONENTS.map((comp) => {
            const isSelected = selectedId === comp.id;
            const isHovered = hoveredId === comp.id;
            const isEmphasized = isSelected || isHovered;
            const isDimmed = activeFocusId !== null && !isEmphasized;
            const offsetY = comp.explodeY * clampedExplode;
            const ringSize = Math.round((comp.ringRadius / 260) * 84);
            const ringColor = comp.brand === "Koala" ? "#006039" : "#a37e2c";
            const glowColor = comp.brand === "Koala" ? "#10b981" : "#d4b872";

            return (
              <button
                key={comp.id}
                type="button"
                onClick={() => onSelectComponent(comp)}
                onMouseEnter={() => setHoveredId(comp.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(comp.id)}
                onBlur={() => setHoveredId(null)}
                aria-label={`Inspect ${comp.name}`}
                style={{
                  width: `${ringSize}%`,
                  height: `${ringSize}%`,
                  transform: `translate(-50%, calc(-50% + ${offsetY}px)) rotateX(${
                    clampedExplode * 66
                  }deg) scale(${isEmphasized ? 1.07 : 1})`,
                  borderColor: isEmphasized
                    ? glowColor
                    : clampedExplode > 0.15
                    ? `${ringColor}b8`
                    : "rgba(212,184,114,0.28)",
                  opacity: isDimmed ? 0.32 : 1,
                  boxShadow: isEmphasized
                    ? `0 0 38px ${glowColor}70, inset 0 0 22px ${glowColor}35`
                    : clampedExplode > 0.25
                    ? `0 16px 32px rgba(0, 45, 26, 0.14), inset 0 0 12px ${ringColor}14`
                    : "none",
                  background: isEmphasized
                    ? `radial-gradient(circle, ${glowColor}36 0%, ${ringColor}1a 68%, transparent 100%)`
                    : clampedExplode > 0.18
                    ? `radial-gradient(circle, ${ringColor}12 0%, rgba(255,255,255,0.68) 70%, rgba(245,245,247,0.85) 100%)`
                    : "transparent",
                }}
                className={`absolute left-1/2 top-1/2 cursor-pointer rounded-full transition-all duration-300 ${
                  isEmphasized ? "z-30 border-[2.5px]" : "z-20 border-[1.5px]"
                }`}
              />
            );
          })}
        </div>

        {/* SEPARATE FLAT 2D CALLOUT LABELS (ZERO 3D SQUASHING — 100% RAZOR SHARP!) */}
        {clampedExplode > 0.32 && (
          <div className="pointer-events-none absolute inset-0 z-40">
            {SHIELD_COMPONENTS.map((comp) => {
              const isHovered = hoveredId === comp.id || selectedId === comp.id;
              const ringColor = comp.brand === "Koala" ? "#006039" : "#a37e2c";
              const labelY = 50 + (comp.explodeY / 540) * 100 * clampedExplode;

              return (
                <button
                  key={`label-${comp.id}`}
                  type="button"
                  onClick={() => onSelectComponent(comp)}
                  onMouseEnter={() => setHoveredId(comp.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  style={{ top: `${labelY}%` }}
                  className={`pointer-events-auto absolute right-0 -translate-y-1/2 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1.5 text-[11.5px] font-medium shadow-md backdrop-blur-md transition-all duration-200 hidden sm:inline-flex ${
                    isHovered
                      ? comp.brand === "Koala"
                        ? "scale-105 border-[#006039] bg-[#006039] text-white"
                        : "scale-105 border-[#a37e2c] bg-[#a37e2c] text-white"
                      : "border-black/12 bg-white/95 text-[#1d1d1f] hover:border-[#006039]"
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: isHovered ? "#ffffff" : ringColor,
                    }}
                  />
                  <span className="font-mono text-[10px] opacity-70">{comp.index}</span>
                  <span>{comp.name}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Live Hover / Status Telemetry Caption */}
      <div className="pointer-events-none absolute -bottom-4 left-0 right-0 flex items-center justify-center px-4 text-center">
        {activeFocusComp ? (
          <div className="inline-flex items-center gap-2.5 rounded-full border border-black/12 bg-white px-4 py-1.5 text-xs font-medium text-[#1d1d1f] shadow-md">
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor:
                  activeFocusComp.brand === "Koala" ? "#006039" : "#a37e2c",
              }}
            />
            <span className="font-semibold">{activeFocusComp.name}</span>
            <span className="text-zinc-300">|</span>
            <span className="text-[#6e6e73]">
              Stops {activeFocusComp.attackStopped.toLowerCase()}
            </span>
            <span className="hidden font-mono text-[11px] font-semibold text-[#006039] sm:inline">
              · {activeFocusComp.latency} · Click to inspect
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#6e6e73]">
            <span
              className={`h-2 w-2 rounded-full transition-colors ${
                isThreatened && !shieldActive
                  ? "bg-[#c81e1e]"
                  : shieldActive
                  ? "bg-[#006039]"
                  : "bg-[#a37e2c]"
              }`}
            />
            <span>
              {isThreatened && !shieldActive
                ? "Unprotected · Breach Detected"
                : isThreatened && shieldActive
                ? "Shield Active · Neutralizing Threats"
                : clampedExplode > 0.35
                ? "Hover or Click Any Layer Name to Inspect"
                : "Move Cursor Across Dial · Scroll to Explode"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
