"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Play,
  RotateCcw,
  ShieldCheck,
  ShieldOff,
  Terminal,
} from "lucide-react";
import {
  LIVE_ATTACK_SCENARIOS,
  type LiveAttackScenario,
} from "@/lib/theater-data";

type SimPhase = "idle" | "flying" | "resolved";

export function AttackSimulator() {
  const [scenario, setScenario] = useState<LiveAttackScenario>(LIVE_ATTACK_SCENARIOS[0]);
  const [shieldEnabled, setShieldEnabled] = useState(true);
  const [phase, setPhase] = useState<SimPhase>("idle");
  const [packetPct, setPacketPct] = useState(0);
  const [visibleLogs, setVisibleLogs] = useState<number>(0);
  const [hoverGlow, setHoverGlow] = useState({ x: 50, y: 50, active: false });
  const rafRef = useRef<number>(0);
  const logTimerRef = useRef<number[]>([]);

  const clearTimers = () => {
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    logTimerRef.current.forEach((id) => window.clearTimeout(id));
    logTimerRef.current = [];
  };

  useEffect(() => clearTimers, []);

  const reset = () => {
    clearTimers();
    setPhase("idle");
    setPacketPct(0);
    setVisibleLogs(0);
  };

  const launchAttack = () => {
    clearTimers();
    setPhase("flying");
    setPacketPct(0);
    setVisibleLogs(1);

    const duration = shieldEnabled ? 950 : 1250;
    const stopAt = shieldEnabled ? 54 : 88;
    const start = performance.now();

    const animate = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      setPacketPct(eased * stopAt);

      if (t < 1) {
        rafRef.current = window.requestAnimationFrame(animate);
      } else {
        setPhase("resolved");
      }
    };

    rafRef.current = window.requestAnimationFrame(animate);

    const count = shieldEnabled ? scenario.trace.length : 3;
    for (let i = 1; i < count; i++) {
      const id = window.setTimeout(() => {
        setVisibleLogs(i + 1);
      }, i * 320);
      logTimerRef.current.push(id);
    }
  };

  const breached = phase === "resolved" && !shieldEnabled;
  const blocked = phase === "resolved" && shieldEnabled;

  return (
    <section
      id="simulator"
      className="relative overflow-hidden border-y border-black/8 bg-[#f7f4ee] py-24 sm:py-32"
      aria-labelledby="simulator-heading"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#9c7a3a]">
              Interactive Defense Lab
            </p>
            <h2
              id="simulator-heading"
              className="mt-3 text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#161411]"
            >
              Launch a real attack.{" "}
              <span className="font-serif italic text-[#006039]">Watch what survives.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#57534e]">
              Select a foreign threat below, switch the shield on or off, and fire the
              payload across the live circuit.
            </p>
          </div>

          <div
            role="group"
            aria-label="Shield toggle"
            className="inline-flex w-fit rounded-full border border-black/10 bg-[#ece7dc] p-1"
          >
            <button
              type="button"
              aria-pressed={!shieldEnabled}
              onClick={() => {
                reset();
                setShieldEnabled(false);
              }}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                !shieldEnabled
                  ? "bg-[#b91c1c] text-white shadow-sm"
                  : "text-[#57534e] hover:text-[#161411]"
              }`}
            >
              <ShieldOff className="h-3.5 w-3.5" />
              <span>Shield OFF</span>
            </button>
            <button
              type="button"
              aria-pressed={shieldEnabled}
              onClick={() => {
                reset();
                setShieldEnabled(true);
              }}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                shieldEnabled
                  ? "bg-[#006039] text-[#f7f4ee] shadow-sm"
                  : "text-[#57534e] hover:text-[#161411]"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Koala + Bayora ON</span>
            </button>
          </div>
        </div>

        {/* Attack Selector Pills */}
        <div className="mt-10 flex flex-wrap gap-2">
          {LIVE_ATTACK_SCENARIOS.map((item) => {
            const active = item.id === scenario.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  reset();
                  setScenario(item);
                }}
                className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] font-medium transition-all ${
                  active
                    ? "border-[#9c7a3a] bg-[#9c7a3a]/14 text-[#161411]"
                    : "border-black/10 bg-[#fbf9f5] text-[#57534e] hover:border-black/25 hover:text-[#161411]"
                }`}
              >
                <span className="mr-2 font-mono text-[10px] text-[#9c7a3a]">
                  {item.shortTag}
                </span>
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Sculpted Warm Silk Luxury Simulator Chassis */}
        <div
          className={`mt-8 overflow-hidden rounded-3xl border transition-all duration-500 ${
            breached
              ? "border-[#b91c1c]/35 bg-[#fbf2f2]"
              : blocked
              ? "border-[#006039]/30 bg-[#f0f6f3]"
              : "border-black/10 bg-[#efeae0]"
          }`}
        >
          <div className="flex flex-col justify-between gap-4 border-b border-black/8 bg-[#fbf9f5]/85 px-6 py-4 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#57534e]">
                Vector · {scenario.vector}
              </p>
              <p className="mt-1 truncate font-mono text-xs text-[#991b1b]">
                {scenario.payload}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {phase !== "idle" && (
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/15 bg-[#fbf9f5] px-4 py-2 text-xs font-medium text-[#161411] transition-colors hover:border-[#161411]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              )}
              <button
                type="button"
                onClick={launchAttack}
                disabled={phase === "flying"}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold text-[#f7f4ee] shadow-sm transition-all disabled:opacity-60 ${
                  shieldEnabled
                    ? "bg-[#006039] hover:bg-[#004d2e]"
                    : "bg-[#b91c1c] hover:bg-[#991b1b]"
                }`}
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{phase === "flying" ? "Payload in flight..." : "Launch Attack"}</span>
              </button>
            </div>
          </div>

          {/* Animated Circuit Conduit — Live Cursor Color Reaction */}
          <div
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setHoverGlow({
                x: ((e.clientX - r.left) / r.width) * 100,
                y: ((e.clientY - r.top) / r.height) * 100,
                active: true,
              });
            }}
            onPointerLeave={() => setHoverGlow((p) => ({ ...p, active: false }))}
            className="relative px-6 py-16 sm:px-12 sm:py-20"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: hoverGlow.active ? 1 : 0,
                background: `radial-gradient(circle 220px at ${hoverGlow.x}% ${hoverGlow.y}%, ${
                  shieldEnabled ? "rgba(0,96,57,0.12)" : "rgba(200,30,30,0.11)"
                }, transparent 72%)`,
              }}
            />
            <div
              aria-hidden="true"
              className="absolute left-[10%] right-[10%] top-1/2 h-[1.5px] -translate-y-1/2 bg-black/12"
            />

            {(phase === "flying" || phase === "resolved") && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 transition-none"
                style={{ left: `${10 + packetPct * 0.8}%` }}
              >
                {blocked ? (
                  <div className="relative flex items-center justify-center">
                    <span className="shield-burst absolute h-14 w-14 rounded-full border-2 border-[#006039]" />
                    <span className="rounded-full bg-[#006039] px-3 py-1 font-mono text-[10px] font-semibold text-white shadow-md">
                      NEUTRALIZED
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 rounded-full bg-[#c81e1e] px-3 py-1 font-mono text-[10px] font-bold text-white shadow-lg">
                    <AlertTriangle className="h-3 w-3" />
                    <span>{scenario.shortTag}</span>
                  </div>
                )}
              </div>
            )}

            <div className="relative z-10 flex items-center justify-between">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#b91c1c]/35 bg-[#fbf9f5] text-[#b91c1c] shadow-sm sm:h-16 sm:w-16">
                  <AlertTriangle className="h-6 w-6" />
                </div>
                <span className="mt-3 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#161411]">
                  Foreign Input
                </span>
              </div>

              <div className="flex flex-col items-center text-center">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-full border-2 shadow-md transition-all duration-300 sm:h-20 sm:w-20 ${
                    shieldEnabled
                      ? blocked
                        ? "border-[#006039] bg-[#006039] text-[#e6cf98] shadow-[0_12px_32px_rgba(0,96,57,0.35)]"
                        : "border-[#006039]/70 bg-[#fbf9f5] text-[#006039]"
                      : "border-dashed border-black/25 bg-[#fbf9f5]/70 text-[#57534e]"
                  }`}
                >
                  {shieldEnabled ? (
                    <ShieldCheck className="h-8 w-8" />
                  ) : (
                    <ShieldOff className="h-7 w-7" />
                  )}
                </div>
                <span className="mt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#161411]">
                  {shieldEnabled ? scenario.savedBy : "No Shield"}
                </span>
                <span className="hidden font-mono text-[9px] text-[#57534e] sm:block">
                  {shieldEnabled ? scenario.shieldLayer : "Bypassed"}
                </span>
              </div>

              <div className="flex flex-col items-center text-center">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-full border-2 font-mono text-xs font-semibold shadow-sm transition-all duration-300 sm:h-16 sm:w-16 ${
                    breached
                      ? "attack-tremor border-[#b91c1c] bg-[#b91c1c] text-white"
                      : blocked
                      ? "border-[#9c7a3a] bg-[#003d24] text-[#e6cf98]"
                      : "border-black/20 bg-[#161411] text-[#f7f4ee]"
                  }`}
                >
                  AI
                </div>
                <span className="mt-3 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#161411]">
                  {breached ? "Compromised" : blocked ? "Protected" : "Your Model"}
                </span>
              </div>
            </div>
          </div>

          {/* Outcome & Trace Footer */}
          <div className="grid gap-6 border-t border-black/8 bg-[#fbf9f5] p-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#6e6e73]">
                <Terminal className="h-3.5 w-3.5" />
                <span>Live Interception Trace</span>
              </div>
              <ul className="mt-3 space-y-2 font-mono text-xs">
                {phase === "idle" ? (
                  <li className="text-[#6e6e73]">
                    Awaiting launch&hellip; Press &ldquo;Launch Attack&rdquo; above to simulate.
                  </li>
                ) : shieldEnabled ? (
                  scenario.trace.slice(0, visibleLogs).map((line, i) => (
                    <li
                      key={i}
                      className={
                        i === visibleLogs - 1 && blocked
                          ? "font-semibold text-[#006039]"
                          : "text-[#1d1d1f]"
                      }
                    >
                      <span className="mr-2 text-[#a37e2c]">0{i + 1}</span>
                      {line}
                    </li>
                  ))
                ) : (
                  <>
                    <li className="text-[#9b1c1c]">
                      01 Payload bypassed disabled perimeter
                    </li>
                    {visibleLogs >= 2 && (
                      <li className="text-[#9b1c1c]">
                        02 Foreign instructions entered AI execution core
                      </li>
                    )}
                    {visibleLogs >= 3 && (
                      <li className="font-semibold text-[#c81e1e]">
                        03 BREACH — {scenario.unprotectedOutcome.headline}
                      </li>
                    )}
                  </>
                )}
              </ul>
            </div>

            <div className="lg:col-span-6 lg:border-l lg:border-black/8 lg:pl-6">
              {breached ? (
                <div>
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#c81e1e]">
                    Impact without shield
                  </p>
                  <p className="mt-2 rounded-lg border border-[#c81e1e]/25 bg-[#fdf2f2] p-3 font-mono text-xs text-[#7f1d1d]">
                    {scenario.unprotectedOutcome.leakedSnippet}
                  </p>
                  <p className="mt-2 text-xs text-[#6e6e73]">
                    {scenario.unprotectedOutcome.impact}
                  </p>
                </div>
              ) : blocked ? (
                <div>
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#006039]">
                    Saved in {scenario.interceptTimeMs} ms by {scenario.shieldLayer}
                  </p>
                  <p className="mt-2 rounded-lg border border-[#006039]/25 bg-[#f2f8f5] p-3 text-xs text-[#003d24]">
                    {scenario.protectedOutcome.cleanResponse}
                  </p>
                  <p className="mt-2 text-xs text-[#6e6e73]">
                    {scenario.protectedOutcome.actionTaken}
                  </p>
                </div>
              ) : (
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9c7a3a]">
                    Why this matters
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#57534e]">
                    Flip between <strong className="text-[#161411]">Shield OFF</strong> and{" "}
                    <strong className="text-[#161411]">Koala + Bayora ON</strong> to see how
                    the exact same foreign payload behaves in production.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
