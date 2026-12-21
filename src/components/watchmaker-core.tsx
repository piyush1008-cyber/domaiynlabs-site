"use client";

import Image from "next/image";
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
  const rOuter = 236;
  const rInner = isMajor ? 220 : 229;
  return {
    i,
    isMajor,
    x1: 260 + Math.cos(rad) * rInner,
    y1: 260 + Math.sin(rad) * rInner,
    x2: 260 + Math.cos(rad) * rOuter,
    y2: 260 + Math.sin(rad) * rOuter,
  };
});

const ATTACK_VECTORS = [
  { id: "xss", label: "XSS", x1: 30, y1: 92, x2: 145, y2: 195 },
  { id: "virus", label: "VIRUS", x1: 492, y1: 86, x2: 375, y2: 190 },
  { id: "inject", label: "INJECT", x1: 18, y1: 315, x2: 138, y2: 274 },
  { id: "exfil", label: "EXFIL", x1: 500, y1: 332, x2: 382, y2: 276 },
  { id: "break", label: "BREAK", x1: 260, y1: 18, x2: 260, y2: 120 },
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
  const tiltX = clampedExplode * 46;
  const isThreatened = clampedAttack > 0.15;

  return (
    <div
      className="relative mx-auto flex h-[380px] w-full max-w-[540px] items-center justify-center sm:h-[470px] lg:h-[520px]"
      style={{ perspective: "1300px" }}
    >
      {/* Rolex Deep Forest Velvet Dial Case (floats cleanly on Apple white porcelain!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full transition-all duration-500 sm:inset-6"
        style={{
          background:
            isThreatened && !shieldActive
              ? "radial-gradient(circle at 38% 30%, #3b0d0d 0%, #190505 58%, #090202 100%)"
              : "radial-gradient(circle at 35% 28%, #085434 0%, #022c1b 56%, #01140c 100%)",
          boxShadow:
            clampedExplode > 0.25
              ? "0 40px 90px rgba(0, 61, 36, 0.22), inset 0 0 0 1px rgba(212, 184, 114, 0.35)"
              : "0 30px 75px rgba(0, 45, 26, 0.28), 0 0 0 6px #f5f5f7, 0 0 0 7px rgba(163, 126, 44, 0.38)",
          opacity: Math.max(0.22, 1 - clampedExplode * 0.72),
          transform: `rotateX(${tiltX * 0.45}deg) scale(${1 - clampedExplode * 0.08})`,
        }}
      />

      {/* Specular Sapphire Crystal Glint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 overflow-hidden rounded-full"
        style={{ opacity: Math.max(0, 1 - clampedExplode * 0.9) }}
      >
        <div
          className="specular-sweep absolute -top-20 left-0 h-[140%] w-24"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.22) 50%, transparent 100%)",
          }}
        />
      </div>

      {/* Central Machined Silicon Die */}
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
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Outer Fixed Engraved Champagne-Gold Bezel */}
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
            <linearGradient id="rolexGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f0dca8" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#a37e2c" stopOpacity="0.65" />
              <stop offset="78%" stopColor="#e5cf94" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#7a5e20" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          <circle
            cx="260"
            cy="260"
            r="242"
            fill="none"
            stroke="url(#rolexGoldGrad)"
            strokeWidth="1.4"
          />

          <g className="spin-bezel-slow">
            {BEZEL_TICKS.map((tick) => (
              <line
                key={tick.i}
                x1={tick.x1}
                y1={tick.y1}
                x2={tick.x2}
                y2={tick.y2}
                stroke={tick.isMajor ? "#e6cf98" : "#8ba89a"}
                strokeWidth={tick.isMajor ? 1.6 : 0.85}
                strokeOpacity={tick.isMajor ? 0.95 : 0.5}
              />
            ))}
          </g>

          <g className="spin-inner-ccw">
            <circle
              cx="260"
              cy="260"
              r="198"
              fill="none"
              stroke="url(#rolexGoldGrad)"
              strokeWidth="1.1"
              strokeDasharray="36 22 6 22"
            />
            <circle
              cx="260"
              cy="260"
              r="166"
              fill="none"
              stroke={shieldActive ? "#34d399" : "#d4b872"}
              strokeOpacity={shieldActive ? 0.65 : 0.32}
              strokeWidth="1"
              strokeDasharray="110 40"
            />
          </g>

          {/* Incoming Attack Vectors */}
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
                    stroke={shieldActive ? "#d4b872" : "#f87171"}
                    strokeWidth={shieldActive ? 1.5 : 2.1}
                    strokeOpacity={Math.max(0, p * (blocked ? 0.45 : 0.95))}
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx={px}
                    cy={py}
                    r={blocked ? 3.5 : 4.8}
                    fill={blocked ? "#34d399" : "#ef4444"}
                    opacity={p > 0.02 ? 1 : 0}
                  />
                  {blocked && (
                    <circle
                      cx={px}
                      cy={py}
                      r="14"
                      fill="none"
                      stroke="#34d399"
                      strokeWidth="1.6"
                      className="shield-burst"
                    />
                  )}
                  <text
                    x={vec.x1}
                    y={vec.y1 - 9}
                    textAnchor="middle"
                    fill={blocked ? "#6ee7b7" : "#fecaca"}
                    fontSize="9"
                    fontFamily="var(--font-jetbrains-mono), monospace"
                    fontWeight="600"
                    letterSpacing="0.16em"
                    opacity={p > 0.15 ? 0.95 : 0}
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
          const ringColor =
            comp.brand === "Koala" ? "#006039" : "#a37e2c";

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
                  ? ringColor
                  : clampedExplode > 0.15
                  ? `${ringColor}aa`
                  : "rgba(212,184,114,0.22)",
                boxShadow: isSelected
                  ? `0 0 32px ${ringColor}45, inset 0 0 20px ${ringColor}22`
                  : clampedExplode > 0.25
                  ? `0 18px 34px rgba(0, 45, 26, 0.18), inset 0 0 12px ${ringColor}18`
                  : "none",
                background:
                  clampedExplode > 0.18
                    ? `radial-gradient(circle, ${ringColor}18 0%, rgba(255,255,255,0.72) 72%, rgba(245,245,247,0.88) 100%)`
                    : "transparent",
              }}
              className={`group absolute left-1/2 top-1/2 cursor-pointer rounded-full border transition-all duration-300 ${
                isSelected ? "z-30 border-2" : "z-20 border"
              } ${showAsClickable ? "hover:border-[#006039]" : ""}`}
            >
              {clampedExplode > 0.28 && (
                <span
                  style={{
                    transform: `translateY(-50%) rotateX(${-clampedExplode * 66}deg)`,
                  }}
                  className={`pointer-events-none absolute -right-2 top-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[10px] font-medium tracking-wider shadow-md backdrop-blur-md transition-all sm:-right-8 ${
                    isSelected
                      ? "border-[#006039] bg-[#006039] text-white"
                      : "border-black/12 bg-white/95 text-[#1d1d1f] group-hover:border-[#006039] group-hover:text-[#006039]"
                  }`}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: isSelected ? "#e6cf98" : ringColor }}
                  />
                  <span className="hidden sm:inline">
                    {comp.index} {comp.name.split(" ")[0]}
                  </span>
                  <span className="sm:hidden">{comp.index}</span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Horological Status Caption */}
      <div className="pointer-events-none absolute -bottom-3 left-0 right-0 flex items-center justify-center gap-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#6e6e73]">
        <span
          className={`h-1.5 w-1.5 rounded-full transition-colors ${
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
            ? "Exploded View · Click Any Ring to Inspect"
            : "Caliber DL-01 · DomAiynLabs Shield Core"}
        </span>
      </div>
    </div>
  );
}
