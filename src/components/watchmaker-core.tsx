"use client";

import Image from "next/image";
import { SHIELD_COMPONENTS, type ShieldComponentSpec } from "@/lib/theater-data";

interface WatchmakerCoreProps {
  /** 0 = assembled Rolex macro, 1 = fully exploded Apple AirPods anatomy */
  explodeProgress: number;
  /** 0 = calm protected, 1 = active attack wave slamming into shield/core */
  attackIntensity: number;
  /** Currently inspected/highlighted component ID */
  selectedId: string | null;
  /** True when shield is actively neutralizing incoming threats */
  shieldActive: boolean;
  onSelectComponent: (spec: ShieldComponentSpec) => void;
}

// Precision horological bezel tick geometry (60 minute/calibration indices)
const BEZEL_TICKS = Array.from({ length: 60 }, (_, i) => {
  const angleDeg = i * 6;
  const rad = (angleDeg * Math.PI) / 180;
  const isMajor = i % 5 === 0;
  const rOuter = 236;
  const rInner = isMajor ? 221 : 229;
  return {
    i,
    isMajor,
    x1: 260 + Math.cos(rad) * rInner,
    y1: 260 + Math.sin(rad) * rInner,
    x2: 260 + Math.cos(rad) * rOuter,
    y2: 260 + Math.sin(rad) * rOuter,
  };
});

// Attack trajectory origins (5 real-world foreign attack vectors aimed straight at the core)
const ATTACK_VECTORS = [
  { id: "xss", label: "XSS", x1: 30, y1: 92, x2: 145, y2: 195 },
  { id: "virus", label: "VIRUS", x1: 492, y1: 86, x2: 375, y2: 190 },
  { id: "inject", label: "INJECT", x1: 18, y1: 315, x2: 138, y2: 274 },
  { id: "exfil", label: "EXFIL", x1: 500, y1: 332, x2: 382, y2: 276 },
  { id: "break", label: "BREAK", x1: 260, y1: 16, x2: 260, y2: 120 },
];

export function WatchmakerCore({
  explodeProgress,
  attackIntensity,
  selectedId,
  shieldActive,
  onSelectComponent,
}: WatchmakerCoreProps) {
  const clampedExplode = Math.max(0, Math.min(1, explodeProgress));
  const clampedAttack = Math.max(0, Math.min(1, attackIntensity));
  const tiltX = clampedExplode * 46; // Dramatic Apple exploded-view isometric tilt!
  const isThreatened = clampedAttack > 0.15;

  return (
    <div
      className="relative mx-auto flex h-[380px] w-full max-w-[540px] items-center justify-center sm:h-[480px] lg:h-[540px]"
      style={{ perspective: "1300px" }}
    >
      {/* Ambient Radial Luxury Aura (transitions calmly between Champagne/Emerald vs Crimson attack) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full transition-opacity duration-500"
        style={{
          background:
            isThreatened && !shieldActive
              ? "radial-gradient(circle, rgba(239,68,68,0.22) 0%, rgba(239,68,68,0.05) 45%, transparent 72%)"
              : isThreatened && shieldActive
              ? "radial-gradient(circle, rgba(16,185,129,0.18) 0%, rgba(200,176,122,0.07) 44%, transparent 72%)"
              : "radial-gradient(circle, rgba(200,176,122,0.14) 0%, rgba(255,255,255,0.03) 42%, transparent 70%)",
        }}
      />

      {/* Specular Glass Light Sweep (Rolex sapphire crystal glint) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
      >
        <div
          className="specular-sweep absolute -top-20 left-0 h-[140%] w-24"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.16) 50%, transparent 100%)",
          }}
        />
      </div>

      {/* Central Machined Silicon Die (sits at the core of the assembly) */}
      <div
        className={`pointer-events-none absolute z-10 flex items-center justify-center transition-transform duration-300 ${
          isThreatened && !shieldActive ? "attack-tremor" : ""
        }`}
        style={{
          width: "210px",
          height: "210px",
          transform: `rotateX(${tiltX * 0.55}deg) scale(${1 - clampedExplode * 0.22})`,
        }}
      >
        <Image
          src="/images/bayora-chip.jpg"
          alt="Machined obsidian AI security processor core"
          width={420}
          height={420}
          priority
          className="chip-die-blend h-full w-full object-contain opacity-95"
        />
      </div>

      {/* Interactive Exploded-Layer Horological Stack */}
      <div
        className="relative h-full w-full"
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {/* Outer Fixed Engraved Bezel (Acts I & II) */}
        <svg
          viewBox="0 0 520 520"
          className="pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-500"
          style={{
            opacity: Math.max(0.18, 1 - clampedExplode * 0.85),
            transform: `rotateX(${tiltX * 0.55}deg)`,
          }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="titaniumGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f4f4f6" stopOpacity="0.9" />
              <stop offset="42%" stopColor="#71717a" stopOpacity="0.45" />
              <stop offset="78%" stopColor="#c8b07a" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#3f3f46" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id="champagneGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#c8b07a" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#f0dfb4" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#c8b07a" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* Outer machined titanium ring */}
          <circle
            cx="260"
            cy="260"
            r="242"
            fill="none"
            stroke="url(#titaniumGrad)"
            strokeWidth="1.2"
          />

          {/* Slowly rotating 60-index Rolex caliber bezel */}
          <g className="spin-bezel-slow">
            {BEZEL_TICKS.map((tick) => (
              <line
                key={tick.i}
                x1={tick.x1}
                y1={tick.y1}
                x2={tick.x2}
                y2={tick.y2}
                stroke={tick.isMajor ? "#c8b07a" : "#71717a"}
                strokeWidth={tick.isMajor ? 1.5 : 0.8}
                strokeOpacity={tick.isMajor ? 0.9 : 0.55}
              />
            ))}
          </g>

          {/* Counter-rotating engraved inner escapement arc */}
          <g className="spin-inner-ccw">
            <circle
              cx="260"
              cy="260"
              r="198"
              fill="none"
              stroke="url(#champagneGrad)"
              strokeWidth="1"
              strokeDasharray="36 22 6 22"
            />
            <circle
              cx="260"
              cy="260"
              r="166"
              fill="none"
              stroke={shieldActive ? "#10b981" : "#71717a"}
              strokeOpacity={shieldActive ? 0.55 : 0.28}
              strokeWidth="1"
              strokeDasharray="110 40"
            />
          </g>

          {/* Incoming Attack Vectors (Act II — appear live as user scrolls or attacks!) */}
          {clampedAttack > 0.05 &&
            ATTACK_VECTORS.map((vec, idx) => {
              const p = Math.max(0, Math.min(1, (clampedAttack - idx * 0.06) / 0.72));
              const impactX = shieldActive
                ? vec.x1 + (vec.x2 - vec.x1) * 0.78
                : vec.x1 + (vec.x2 - vec.x1) * 1.15;
              const impactY = shieldActive
                ? vec.y1 + (vec.y2 - vec.y1) * 0.78
                : vec.y1 + (vec.y2 - vec.y1) * 1.15;
              const px = vec.x1 + (impactX - vec.x1) * p;
              const py = vec.y1 + (impactY - vec.y1) * p;
              const blocked = shieldActive && p >= 0.9;

              return (
                <g key={vec.id}>
                  <line
                    x1={vec.x1}
                    y1={vec.y1}
                    x2={px}
                    y2={py}
                    stroke={shieldActive ? "#f59e0b" : "#ef4444"}
                    strokeWidth={shieldActive ? 1.4 : 2}
                    strokeOpacity={Math.max(0, p * (blocked ? 0.35 : 0.9))}
                    strokeDasharray="4 4"
                  />
                  {/* Moving Attack Payload Head */}
                  <circle
                    cx={px}
                    cy={py}
                    r={blocked ? 3 : 4.5}
                    fill={blocked ? "#10b981" : "#ef4444"}
                    opacity={p > 0.02 ? 1 : 0}
                  />
                  {/* Shield Deflection Burst when intercepted */}
                  {blocked && (
                    <circle
                      cx={px}
                      cy={py}
                      r="14"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="1.5"
                      className="shield-burst"
                    />
                  )}
                  <text
                    x={vec.x1}
                    y={vec.y1 - 9}
                    textAnchor="middle"
                    fill={blocked ? "#6ee7b7" : "#fca5a5"}
                    fontSize="9"
                    fontFamily="var(--font-jetbrains-mono), monospace"
                    letterSpacing="0.16em"
                    opacity={p > 0.15 ? 0.9 : 0}
                  >
                    {blocked ? "BLOCKED" : vec.label}
                  </text>
                </g>
              );
            })}
        </svg>

        {/* 6 Physically Exploding Clickable Mechanical Layers */}
        {SHIELD_COMPONENTS.map((comp) => {
          const isSelected = selectedId === comp.id;
          const offsetY = comp.explodeY * clampedExplode;
          const ringSize = Math.round((comp.ringRadius / 260) * 100);
          const showAsClickable = clampedExplode > 0.12 || isSelected;

          return (
            <button
              key={comp.id}
              type="button"
              onClick={() => onSelectComponent(comp)}
              aria-label={`Inspect ${comp.name}`}
              style={{
                width: `${ringSize}%`,
                height: `${ringSize}%`,
                transform: `translate(-50%, calc(-50% + ${offsetY}px)) rotateX(${
                  clampedExplode * 66
                }deg)`,
                borderColor: isSelected
                  ? comp.accentHex
                  : clampedExplode > 0.15
                  ? `${comp.accentHex}70`
                  : "rgba(255,255,255,0.12)",
                boxShadow: isSelected
                  ? `0 0 36px ${comp.accentHex}55, inset 0 0 22px ${comp.accentHex}22`
                  : clampedExplode > 0.25
                  ? `0 18px 40px rgba(0,0,0,0.45), inset 0 0 12px ${comp.accentHex}15`
                  : "none",
                background:
                  clampedExplode > 0.18
                    ? `radial-gradient(circle, ${comp.accentHex}12 0%, rgba(12,13,18,0.42) 68%, transparent 100%)`
                    : "transparent",
              }}
              className={`group absolute left-1/2 top-1/2 cursor-pointer rounded-full border transition-all duration-300 ${
                isSelected ? "z-30 border-2" : "z-20 border"
              } ${showAsClickable ? "hover:border-white" : ""}`}
            >
              {/* Tactile Apple-style "+" Hotspot Callout Tag */}
              {clampedExplode > 0.28 && (
                <span
                  style={{
                    transform: `translateY(-50%) rotateX(${-clampedExplode * 66}deg)`,
                  }}
                  className={`pointer-events-none absolute -right-2 top-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-wider shadow-lg backdrop-blur-md transition-all sm:-right-6 ${
                    isSelected
                      ? "border-white bg-white text-[#050506]"
                      : "border-white/20 bg-[#0b0c10]/90 text-zinc-200 group-hover:border-white group-hover:text-white"
                  }`}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: isSelected ? "#050506" : comp.accentHex }}
                  />
                  <span className="hidden sm:inline">{comp.index} {comp.name.split(" ")[0]}</span>
                  <span className="sm:hidden">{comp.index}</span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Subtle Bottom Caliber Readout */}
      <div className="pointer-events-none absolute -bottom-2 left-0 right-0 flex items-center justify-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
        <span
          className={`h-1.5 w-1.5 rounded-full transition-colors ${
            isThreatened && !shieldActive
              ? "bg-red-500"
              : shieldActive
              ? "bg-emerald-400"
              : "bg-[#c8b07a]"
          }`}
        />
        <span>
          {isThreatened && !shieldActive
            ? "Unprotected · Breach Detected"
            : isThreatened && shieldActive
            ? "Shield Active · Neutralizing Threats"
            : clampedExplode > 0.35
            ? "Exploded View · Click Any Ring to Inspect"
            : "Caliber DL-01 · DomAiynLabs Shield Core"}
        </span>
      </div>
    </div>
  );
}
