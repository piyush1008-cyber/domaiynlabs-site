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
    const stopAt = shieldEnabled ? 54 : 88; // Stops at Shield Gate if ON, smashes AI Core if OFF!
    const start = performance.now();

    const animate = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Cubic ease-in-out for physical weight
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      setPacketPct(eased * stopAt);

      if (t < 1) {
        rafRef.current = window.requestAnimationFrame(animate);
      } else {
        setPhase("resolved");
      }
    };

    rafRef.current = window.requestAnimationFrame(animate);

    // Reveal step-by-step live trace messages
    const count = shieldEnabled ? scenario.trace.length : 3;
    for (let i = 1; i < count; i++) {
      const id = window.setTimeout(() => {
        setVisibleLogs(i + 1);
      }, i * 320);
      logTimerRef.current.push(id);
    }
  };

  const handleSelectScenario = (next: LiveAttackScenario) => {
    reset();
    setScenario(next);
  };

  const handleToggleShield = (val: boolean) => {
    reset();
    setShieldEnabled(val);
  };

  const breached = phase === "resolved" && !shieldEnabled;
  const blocked = phase === "resolved" && shieldEnabled;

  return (
    <section
      id="simulator"
      className="relative overflow-hidden border-y border-white/10 bg-[#07080a] py-24 sm:py-32"
      aria-labelledby="simulator-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#c8b07a]">
              Interactive Defense Lab
            </p>
            <h2
              id="simulator-heading"
              className="mt-3 text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.03em] text-white"
            >
              Launch a real attack. Watch what survives.
            </h2>
            <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-zinc-400">
              Select a foreign threat below, switch the shield on or off, and fire the
              payload across the live circuit.
            </p>
          </div>

          {/* Tactile Shield Toggle Switch */}
          <div
            role="group"
            aria-label="Shield toggle"
            className="inline-flex w-fit rounded-full border border-white/15 bg-black/60 p-1"
          >
            <button
              type="button"
              aria-pressed={!shieldEnabled}
              onClick={() => handleToggleShield(false)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all ${
                !shieldEnabled
                  ? "bg-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.45)]"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <ShieldOff className="h-3.5 w-3.5" />
              <span>Shield OFF</span>
            </button>
            <button
              type="button"
              aria-pressed={shieldEnabled}
              onClick={() => handleToggleShield(true)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all ${
                shieldEnabled
                  ? "bg-emerald-500 text-[#030304] shadow-[0_0_20px_rgba(16,185,129,0.45)]"
                  : "text-zinc-400 hover:text-white"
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
                onClick={() => handleSelectScenario(item)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] font-medium transition-all ${
                  active
                    ? "border-[#c8b07a] bg-[#c8b07a]/15 text-white"
                    : "border-white/12 bg-white/[0.02] text-zinc-400 hover:border-white/30 hover:text-white"
                }`}
              >
                <span className="mr-2 font-mono text-[10px] text-zinc-400">
                  {item.shortTag}
                </span>
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Live Animated Circuit Stage */}
        <div
          className={`mt-8 overflow-hidden rounded-2xl border transition-colors duration-500 ${
            breached
              ? "border-red-500/60 bg-red-950/15"
              : blocked
              ? "border-emerald-500/45 bg-emerald-950/10"
              : "border-white/12 bg-[#0b0c10]"
          }`}
        >
          {/* Payload Inspector Bar */}
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 px-6 py-4 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                Vector · {scenario.vector}
              </p>
              <p className="mt-1 truncate font-mono text-xs text-red-300">
                {scenario.payload}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {phase !== "idle" && (
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              )}
              <button
                type="button"
                onClick={launchAttack}
                disabled={phase === "flying"}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-all disabled:opacity-60 ${
                  shieldEnabled
                    ? "bg-white text-[#050506] hover:bg-zinc-200"
                    : "bg-red-500 text-white hover:bg-red-400"
                }`}
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{phase === "flying" ? "Payload in flight..." : "Launch Attack"}</span>
              </button>
            </div>
          </div>

          {/* Animated Horizontal Flight Conduit */}
          <div className="relative px-6 py-16 sm:px-12 sm:py-20">
            {/* Conduit Rail */}
            <div
              aria-hidden="true"
              className="absolute left-[10%] right-[10%] top-1/2 h-px -translate-y-1/2 bg-white/15"
            />

            {/* Traveling Packet */}
            {(phase === "flying" || phase === "resolved") && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 transition-none"
                style={{ left: `${10 + packetPct * 0.8}%` }}
              >
                {blocked ? (
                  <div className="relative flex items-center justify-center">
                    <span className="shield-burst absolute h-14 w-14 rounded-full border-2 border-emerald-400" />
                    <span className="rounded-full border border-emerald-400 bg-emerald-500/20 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-300 backdrop-blur-md">
                      NEUTRALIZED
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 rounded-full border border-red-400 bg-red-500/90 px-3 py-1 font-mono text-[10px] font-bold text-white shadow-[0_0_24px_rgba(239,68,68,0.85)]">
                    <AlertTriangle className="h-3 w-3" />
                    <span>{scenario.shortTag}</span>
                  </div>
                )}
              </div>
            )}

            {/* 3 Nodes: Attacker → Shield Gate → AI Core */}
            <div className="relative z-10 flex items-center justify-between">
              {/* Node 1: Foreign Attacker */}
              <div className="flex flex-col items-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-red-500/50 bg-red-500/10 text-red-400 sm:h-16 sm:w-16">
                  <AlertTriangle className="h-6 w-6" />
                </div>
                <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-300">
                  Foreign Input
                </span>
              </div>

              {/* Node 2: Koala + Bayora Shield Gate */}
              <div className="flex flex-col items-center text-center">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-full border-2 transition-all duration-300 sm:h-20 sm:w-20 ${
                    shieldEnabled
                      ? blocked
                        ? "border-emerald-400 bg-emerald-500/20 text-emerald-300 shadow-[0_0_38px_rgba(16,185,129,0.55)]"
                        : "border-emerald-400/70 bg-emerald-500/10 text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.22)]"
                      : "border-dashed border-white/20 bg-white/[0.02] text-zinc-600"
                  }`}
                >
                  {shieldEnabled ? (
                    <ShieldCheck className="h-8 w-8" />
                  ) : (
                    <ShieldOff className="h-7 w-7" />
                  )}
                </div>
                <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-200">
                  {shieldEnabled ? scenario.savedBy : "No Shield"}
                </span>
                <span className="hidden font-mono text-[9px] text-zinc-500 sm:block">
                  {shieldEnabled ? scenario.shieldLayer : "Bypassed"}
                </span>
              </div>

              {/* Node 3: AI Core */}
              <div className="flex flex-col items-center text-center">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-full border-2 font-mono text-xs font-semibold transition-all duration-300 sm:h-16 sm:w-16 ${
                    breached
                      ? "attack-tremor border-red-500 bg-red-500/25 text-red-200 shadow-[0_0_36px_rgba(239,68,68,0.6)]"
                      : blocked
                      ? "border-[#c8b07a] bg-[#c8b07a]/10 text-[#f0dfb4]"
                      : "border-white/25 bg-black text-zinc-200"
                  }`}
                >
                  AI
                </div>
                <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-300">
                  {breached ? "Compromised" : blocked ? "Protected" : "Your Model"}
                </span>
              </div>
            </div>
          </div>

          {/* Live Outcome & Telemetry Panel */}
          <div className="grid gap-6 border-t border-white/10 bg-black/40 p-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                <Terminal className="h-3.5 w-3.5" />
                <span>Live Interception Trace</span>
              </div>
              <ul className="mt-3 space-y-2 font-mono text-xs">
                {phase === "idle" ? (
                  <li className="text-zinc-500">
                    Awaiting launch&hellip; Press &ldquo;Launch Attack&rdquo; above to simulate.
                  </li>
                ) : shieldEnabled ? (
                  scenario.trace.slice(0, visibleLogs).map((line, i) => (
                    <li
                      key={i}
                      className={
                        i === visibleLogs - 1 && blocked
                          ? "text-emerald-300"
                          : "text-zinc-300"
                      }
                    >
                      <span className="mr-2 text-zinc-600">0{i + 1}</span>
                      {line}
                    </li>
                  ))
                ) : (
                  <>
                    <li className="text-red-300">
                      01 Payload bypassed disabled perimeter
                    </li>
                    {visibleLogs >= 2 && (
                      <li className="text-red-300">
                        02 Foreign instructions entered AI execution core
                      </li>
                    )}
                    {visibleLogs >= 3 && (
                      <li className="font-semibold text-red-400">
                        03 BREACH — {scenario.unprotectedOutcome.headline}
                      </li>
                    )}
                  </>
                )}
              </ul>
            </div>

            <div className="lg:col-span-6 lg:border-l lg:border-white/10 lg:pl-6">
              {breached ? (
                <div>
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-red-400">
                    Impact without shield
                  </p>
                  <p className="mt-2 rounded border border-red-500/30 bg-red-500/10 p-3 font-mono text-xs text-red-200">
                    {scenario.unprotectedOutcome.leakedSnippet}
                  </p>
                  <p className="mt-2 text-xs text-zinc-400">
                    {scenario.unprotectedOutcome.impact}
                  </p>
                </div>
              ) : blocked ? (
                <div>
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-emerald-400">
                    Saved in {scenario.interceptTimeMs} ms by {scenario.shieldLayer}
                  </p>
                  <p className="mt-2 rounded border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-100">
                    {scenario.protectedOutcome.cleanResponse}
                  </p>
                  <p className="mt-2 text-xs text-zinc-400">
                    {scenario.protectedOutcome.actionTaken}
                  </p>
                </div>
              ) : (
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#c8b07a]">
                    Why this matters
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    Flip between <strong className="text-zinc-200">Shield OFF</strong> and{" "}
                    <strong className="text-zinc-200">Koala + Bayora ON</strong> to see how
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
