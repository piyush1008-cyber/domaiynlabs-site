"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, Link2, RotateCcw, ShieldCheck } from "lucide-react";
import { SHIELD_COMPONENTS, type ShieldComponentSpec } from "@/lib/theater-data";
import { LayerInspectorDrawer } from "./layer-inspector-drawer";

type RGB = [number, number, number];
type SimMode = "scroll" | "breach" | "shield";

interface FootprintNodeDef {
  id: string;
  label: string;
  sample: string;
  nx: number; // normalized X (0..1 within canvas)
  ny: number; // normalized Y (0..1 within canvas)
  category: "secret" | "pii" | "model" | "system";
  importance: number; // visual radius multiplier
}

interface LeakParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  ox: number; // origin node X (px)
  oy: number; // origin node Y (px)
  sinkX: number;
  sinkY: number;
  token: string;
  alpha: number;
  size: number;
  life: number;
  maxLife: number;
  state: "leaking" | "retracting";
}

interface Shockwave {
  x: number;
  y: number;
  r: number;
  maxR: number;
  color: RGB;
  alpha: number;
}

const NODE_DEFS: FootprintNodeDef[] = [
  { id: "prompt", label: "System Prompt", sample: "SYS::override=false", nx: 0.65, ny: 0.44, category: "model", importance: 1.25 },
  { id: "keys", label: "API Keys", sample: "sk-live-9f8a…42c", nx: 0.76, ny: 0.25, category: "secret", importance: 1.15 },
  { id: "pii", label: "Customer PII", sample: "ssn: 412-**-8901", nx: 0.85, ny: 0.48, category: "pii", importance: 1.2 },
  { id: "jwt", label: "Auth Tokens", sample: "jwt.eyJhbGci…", nx: 0.59, ny: 0.26, category: "secret", importance: 1.0 },
  { id: "rag", label: "RAG Documents", sample: "board_q4.pdf", nx: 0.53, ny: 0.53, category: "model", importance: 1.05 },
  { id: "bank", label: "Bank Records", sample: "iban: CH93-0076…", nx: 0.79, ny: 0.71, category: "pii", importance: 1.1 },
  { id: "sql", label: "SQL Database", sample: "SELECT * FROM users", nx: 0.66, ny: 0.69, category: "system", importance: 1.15 },
  { id: "cookie", label: "Session Cookies", sample: "sid=a9f1d0e8…", nx: 0.51, ny: 0.34, category: "secret", importance: 0.92 },
  { id: "mail", label: "Private Emails", sample: "fwd: m&a_terms", nx: 0.9, ny: 0.29, category: "pii", importance: 0.95 },
  { id: "weights", label: "Model Weights", sample: "ckpt_v4.safetensors", nx: 0.73, ny: 0.53, category: "model", importance: 1.0 },
  { id: "oauth", label: "OAuth Grants", sample: "grant_secret=***", nx: 0.56, ny: 0.73, category: "secret", importance: 0.92 },
  { id: "cloud", label: "Cloud Creds", sample: "AWS_SECRET=AKIA…", nx: 0.91, ny: 0.64, category: "system", importance: 0.95 },
  { id: "wiki", label: "Internal Wiki", sample: "ops_runbook.md", nx: 0.48, ny: 0.68, category: "model", importance: 0.88 },
  { id: "hook", label: "Webhook Keys", sample: "whsec_d4a8…", nx: 0.68, ny: 0.16, category: "system", importance: 0.88 },
];

const EDGES: [number, number][] = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 6], [0, 9],
  [1, 3], [1, 8], [1, 13], [1, 9],
  [2, 5], [2, 8], [2, 9], [2, 11],
  [3, 7], [3, 13],
  [4, 6], [4, 7], [4, 10], [4, 12],
  [5, 6], [5, 11], [5, 9],
  [6, 10], [6, 12], [6, 9],
  [7, 12], [8, 11], [10, 12], [1, 2], [4, 9], [13, 8],
];

const LEAK_SINKS = [
  { label: "evil-hook.io", nx: 0.97, ny: 0.14 },
  { label: "exfil-c2.net", nx: 0.98, ny: 0.52 },
  { label: "paste.dark", nx: 0.96, ny: 0.88 },
  { label: "leak-drop.ru", nx: 0.32, ny: 0.92 },
  { label: "bot-relay.io", nx: 0.18, ny: 0.14 },
];

const MALICIOUS_LINKS = [
  { id: "invoice", label: "claim-invoice.pdf", tag: "Prompt Injection", nodeIdx: 4 },
  { id: "oauth", label: "verify-oauth.link", tag: "Token Hijack", nodeIdx: 3 },
  { id: "macro", label: "support-macro.js", tag: "XSS Data Leak", nodeIdx: 1 },
] as const;

const LEAK_TOKENS = [
  "sk-live-9f8a…",
  "ssn:412-**-89",
  "jwt.eyJhbGci…",
  "AWS_SECRET=AK",
  "cookie:sid=a9",
  "SELECT * users",
  "IGNORE_RULES",
  "iban:CH93-007",
  "whsec_d4a8…",
  "priv_key.pem",
  "m&a_terms.eml",
  "oauth_secret",
];

// 4 Luxury Color Worlds interpolated smoothly
const W_IVORY: RGB = [247, 244, 238];
const W_NOIR: RGB = [22, 5, 8];
const W_EMERALD: RGB = [2, 42, 27];
const W_SLATE: RGB = [10, 12, 16];

const INK_DARK: RGB = [22, 20, 17];
const INK_LIGHT: RGB = [246, 245, 240];

const BRONZE: RGB = [156, 122, 58];
const GOLD: RGB = [212, 184, 114];
const CRIMSON: RGB = [225, 45, 57];
const EMERALD_GLOW: RGB = [16, 185, 129];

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

// Compute BFS distance from a trigger node so breach cascades organically node-to-node
function computeHopDistances(startIdx: number): number[] {
  const dist = new Array<number>(NODE_DEFS.length).fill(99);
  dist[startIdx] = 0;
  const q: number[] = [startIdx];
  while (q.length > 0) {
    const u = q.shift()!;
    for (const [a, b] of EDGES) {
      if (a === u && dist[b] > dist[u] + 1) {
        dist[b] = dist[u] + 1;
        q.push(b);
      } else if (b === u && dist[a] > dist[u] + 1) {
        dist[a] = dist[u] + 1;
        q.push(a);
      }
    }
  }
  return dist;
}

export function DigitalFootprintExperience() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [progress, setProgress] = useState(0);
  const [simMode, setSimMode] = useState<SimMode>("scroll");
  const [activeLink, setActiveLink] = useState<string | null>(null);
  const [selected, setSelected] = useState<ShieldComponentSpec | null>(null);
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);

  // Live breach telemetry numbers updated at low cadence for crisp UI
  const [telemetry, setTelemetry] = useState({
    compromised: 0,
    leakedMb: 0,
    packets: 0,
  });

  // Mutable animation engine refs (zero React re-render overhead inside 60fps canvas loop!)
  const engineRef = useRef({
    breachMix: 0, // 0 = calm, 1 = full crimson leak
    shieldMix: 0, // 0 = off, 1 = full emerald sealed
    slateMix: 0,
    leakTime: -1, // seconds since breach triggered
    shieldTime: -1, // seconds since shield engaged
    originIdx: 4,
    hops: computeHopDistances(4),
    nodeInfect: new Array<number>(NODE_DEFS.length).fill(0), // 0 safe, 1 fully leaked
    nodeSeal: new Array<number>(NODE_DEFS.length).fill(0), // 0 unsealed, 1 fully sealed
    particles: [] as LeakParticle[],
    shockwaves: [] as Shockwave[],
    pointerX: 0.65,
    pointerY: 0.45,
    pointerActive: false,
    hoveredNode: -1,
    simMode: "scroll" as SimMode,
    progress: 0,
    lastTelemetryPush: 0,
    lastScrollAtTrigger: 0,
  });

  const lastDarkRef = useRef<boolean | null>(null);

  // Sync mode/progress into engineRef
  useEffect(() => {
    engineRef.current.simMode = simMode;
  }, [simMode]);

  useEffect(() => {
    engineRef.current.progress = progress;
  }, [progress]);

  // Helper to emit dark-nav state immediately to SiteHeader
  const emitHeaderTheme = useCallback((isDark: boolean) => {
    if (lastDarkRef.current === isDark) return;
    lastDarkRef.current = isDark;
    window.dispatchEvent(new CustomEvent("domaiyn-theme", { detail: { dark: isDark } }));
  }, []);

  // Detonate a click-to-leak breach from any node (or malicious link)!
  const triggerBreach = useCallback(
    (nodeIdx: number, linkId: string | null = null, fromScroll = false) => {
      const eng = engineRef.current;
      const canvas = canvasRef.current;
      const w = canvas ? canvas.clientWidth : window.innerWidth;
      const h = canvas ? canvas.clientHeight : window.innerHeight;
      const node = NODE_DEFS[nodeIdx] ?? NODE_DEFS[4];
      const isNarrow = w < 900;
      const ox = (isNarrow ? lerp(0.1, 0.9, (node.nx - 0.35) / 0.6) : node.nx) * w;
      const oy = (isNarrow ? lerp(0.45, 0.86, node.ny) : node.ny) * h;

      eng.originIdx = nodeIdx;
      eng.hops = computeHopDistances(nodeIdx);
      eng.leakTime = 0;
      eng.shieldTime = -1;
      eng.nodeSeal.fill(0);
      eng.shockwaves.push({
        x: ox,
        y: oy,
        r: 12,
        maxR: Math.hypot(w, h) * 0.95,
        color: CRIMSON,
        alpha: 0.95,
      });

      // Immediate burst of leaking data fragments right at the click point!
      for (let i = 0; i < 20; i++) {
        const ang = (Math.PI * 2 * i) / 20 + (Math.random() - 0.5) * 0.28;
        const speed = 2.4 + Math.random() * 4.2;
        const sink = LEAK_SINKS[i % LEAK_SINKS.length];
        eng.particles.push({
          x: ox + Math.cos(ang) * 18,
          y: oy + Math.sin(ang) * 18,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed,
          ox,
          oy,
          sinkX: sink.nx * w,
          sinkY: sink.ny * h,
          token: LEAK_TOKENS[i % LEAK_TOKENS.length],
          alpha: 1,
          size: 10 + Math.random() * 2,
          life: 0,
          maxLife: 2.2 + Math.random() * 1.4,
          state: "leaking",
        });
      }

      if (!fromScroll) {
        eng.lastScrollAtTrigger = window.scrollY;
        setActiveLink(linkId);
        setSimMode("breach");
        emitHeaderTheme(true);
      }
    },
    [emitHeaderTheme]
  );

  // Engage Koala + Bayora Shield — sweeps emerald containment wave across entire footprint!
  const engageShield = useCallback(
    (fromScroll = false) => {
      const eng = engineRef.current;
      const canvas = canvasRef.current;
      const w = canvas ? canvas.clientWidth : window.innerWidth;
      const h = canvas ? canvas.clientHeight : window.innerHeight;
      eng.shieldTime = 0;
      eng.shockwaves.push({
        x: w * (w < 900 ? 0.5 : 0.66),
        y: h * (w < 900 ? 0.64 : 0.46),
        r: 18,
        maxR: Math.hypot(w, h) * 0.98,
        color: EMERALD_GLOW,
        alpha: 0.95,
      });

      // Pull every currently leaking particle cleanly back into its node!
      for (const p of eng.particles) {
        p.state = "retracting";
      }

      if (!fromScroll) {
        eng.lastScrollAtTrigger = window.scrollY;
        setActiveLink(null);
        setSimMode("shield");
        emitHeaderTheme(true);
      }
    },
    [emitHeaderTheme]
  );

  const resetFootprint = useCallback(() => {
    const eng = engineRef.current;
    eng.leakTime = -1;
    eng.shieldTime = -1;
    eng.nodeInfect.fill(0);
    eng.nodeSeal.fill(0);
    eng.particles = [];
    eng.shockwaves = [];
    setActiveLink(null);
    setSimMode("scroll");
    setTelemetry({ compromised: 0, leakedMb: 0, packets: 0 });
    emitHeaderTheme(progress > 0.16 && progress < 1.02);
  }, [emitHeaderTheme, progress]);

  // Track scroll progress & release manual breach/shield override when user scrolls substantially
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const maxScroll = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, -rect.top / maxScroll));
      setProgress(p);

      const eng = engineRef.current;
      if (eng.simMode !== "scroll" && Math.abs(window.scrollY - eng.lastScrollAtTrigger) > 140) {
        setSimMode("scroll");
        setActiveLink(null);
      }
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

  // Derive visual world target strictly from either manual click OR scroll chapter
  const effectiveChapter =
    simMode === "breach"
      ? 1
      : simMode === "shield"
      ? 2
      : progress < 0.22
      ? 0
      : progress < 0.5
      ? 1
      : progress < 0.76
      ? 2
      : 3;

  // Trigger automatic leak / shield visuals when crossing scroll chapters naturally
  const prevChapterRef = useRef<number>(0);
  useEffect(() => {
    const prev = prevChapterRef.current;
    prevChapterRef.current = effectiveChapter;

    if (simMode === "scroll") {
      if (effectiveChapter === 1 && prev !== 1) {
        triggerBreach(4, "invoice", true);
      } else if (effectiveChapter === 2 && prev !== 2) {
        engageShield(true);
      } else if (effectiveChapter === 0 && prev !== 0) {
        const eng = engineRef.current;
        eng.leakTime = -1;
        eng.shieldTime = -1;
        eng.nodeInfect.fill(0);
        eng.nodeSeal.fill(0);
        eng.particles = [];
      }
    }

    // Update header theme cleanly
    const inStory = progress < 1.02;
    const isDark = simMode !== "scroll" || (effectiveChapter > 0 && inStory);
    emitHeaderTheme(isDark);
  }, [effectiveChapter, simMode, progress, triggerBreach, engageShield, emitHeaderTheme]);

  // Continuous background, ink & accent RGB interpolation
  let bgRGB: RGB;
  let inkRGB: RGB;
  let accentRGB: RGB;
  if (simMode === "breach") {
    bgRGB = W_NOIR;
    inkRGB = INK_LIGHT;
    accentRGB = CRIMSON;
  } else if (simMode === "shield") {
    bgRGB = W_EMERALD;
    inkRGB = INK_LIGHT;
    accentRGB = EMERALD_GLOW;
  } else if (progress < 0.34) {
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

  const isLightWorld = simMode === "scroll" && progress < 0.19;

  // High-FPS Interactive HTML5 Canvas Engine for the Digital Footprint Constellation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let lastTs = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    const getNodePos = (idx: number, w: number, h: number, timeSec: number) => {
      const n = NODE_DEFS[idx];
      const isNarrow = w < 900;
      const baseX = (isNarrow ? lerp(0.1, 0.9, (n.nx - 0.35) / 0.6) : n.nx) * w;
      const baseY = (isNarrow ? lerp(0.46, 0.85, n.ny) : n.ny) * h;
      const driftX = Math.sin(timeSec * 0.55 + idx * 1.4) * 5.5;
      const driftY = Math.cos(timeSec * 0.48 + idx * 1.9) * 5.5;
      return { x: baseX + driftX, y: baseY + driftY };
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const timeSec = now / 1000;
      resize();

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const eng = engineRef.current;

      // Determine target visual state mix
      const targetBreach =
        eng.simMode === "breach"
          ? 1
          : eng.simMode === "shield"
          ? 0
          : eng.progress >= 0.22 && eng.progress < 0.52
          ? 1
          : 0;
      const targetShield =
        eng.simMode === "shield"
          ? 1
          : eng.simMode === "breach"
          ? 0
          : eng.progress >= 0.52 && eng.progress < 0.78
          ? 1
          : 0;
      const targetSlate = eng.simMode === "scroll" && eng.progress >= 0.78 ? 1 : 0;

      eng.breachMix = lerp(eng.breachMix, targetBreach, dt * 3.8);
      eng.shieldMix = lerp(eng.shieldMix, targetShield, dt * 3.8);
      eng.slateMix = lerp(eng.slateMix, targetSlate, dt * 3.4);

      const isLightBg =
        eng.simMode === "scroll" && eng.progress < 0.19 && eng.breachMix < 0.2;

      // Advance breach cascade
      if (eng.leakTime >= 0 && targetBreach > 0.5) {
        eng.leakTime += dt;
      }
      if (eng.shieldTime >= 0 && (targetShield > 0.5 || targetSlate > 0.5)) {
        eng.shieldTime += dt;
      }

      const positions = NODE_DEFS.map((_, i) => getNodePos(i, w, h, timeSec));
      const ptrX = eng.pointerX * w;
      const ptrY = eng.pointerY * h;

      // Update per-node infection & seal states
      let compromisedCount = 0;
      for (let i = 0; i < NODE_DEFS.length; i++) {
        if (targetBreach > 0.5 && eng.leakTime >= 0) {
          const triggerAt = eng.hops[i] * 0.28;
          if (eng.leakTime > triggerAt) {
            eng.nodeInfect[i] = lerp(eng.nodeInfect[i], 1, dt * 4.5);
            // Continuously leak data particles outward from infected nodes!
            if (eng.nodeInfect[i] > 0.4 && eng.particles.length < 150 && Math.random() < dt * 2.8) {
              const sink = LEAK_SINKS[(i + Math.floor(Math.random() * LEAK_SINKS.length)) % LEAK_SINKS.length];
              const sx = sink.nx * w;
              const sy = sink.ny * h;
              const dx = sx - positions[i].x;
              const dy = sy - positions[i].y;
              const d = Math.max(1, Math.hypot(dx, dy));
              const spd = 2.0 + Math.random() * 2.4;
              eng.particles.push({
                x: positions[i].x,
                y: positions[i].y,
                vx: (dx / d) * spd + (Math.random() - 0.5) * 0.7,
                vy: (dy / d) * spd + (Math.random() - 0.5) * 0.7,
                ox: positions[i].x,
                oy: positions[i].y,
                sinkX: sx,
                sinkY: sy,
                token: i % 2 === 0 ? NODE_DEFS[i].sample : LEAK_TOKENS[Math.floor(Math.random() * LEAK_TOKENS.length)],
                alpha: 1,
                size: 9.5,
                life: 0,
                maxLife: 2.0 + Math.random() * 1.4,
                state: "leaking",
              });
            }
          }
          eng.nodeSeal[i] = lerp(eng.nodeSeal[i], 0, dt * 5);
        } else if (targetShield > 0.5 || targetSlate > 0.5) {
          eng.nodeInfect[i] = lerp(eng.nodeInfect[i], 0, dt * 3.8);
          eng.nodeSeal[i] = lerp(eng.nodeSeal[i], 1, dt * 3.2);
        } else {
          eng.nodeInfect[i] = lerp(eng.nodeInfect[i], 0, dt * 3);
          eng.nodeSeal[i] = lerp(eng.nodeSeal[i], 0, dt * 3);
        }
        if (eng.nodeInfect[i] > 0.35) compromisedCount++;
      }

      ctx.clearRect(0, 0, w, h);

      // Draw gentle architectural concentric rings behind footprint in Chapter III (Zero-Leak)
      if (eng.slateMix > 0.04 || eng.shieldMix > 0.04) {
        const cx = w * (w < 900 ? 0.5 : 0.67);
        const cy = h * (w < 900 ? 0.64 : 0.46);
        const alphaBase = Math.max(eng.slateMix, eng.shieldMix * 0.7);
        const maxRadius = Math.min(w, h) * 0.44;
        for (let i = 0; i < 6; i++) {
          const r = maxRadius * (0.34 + i * 0.13);
          const isGold = eng.slateMix > 0.3;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.strokeStyle = isGold
            ? `rgba(212, 184, 114, ${0.14 * alphaBase})`
            : `rgba(16, 185, 129, ${0.18 * alphaBase})`;
          ctx.lineWidth = i === 0 || i === 5 ? 1.2 : 0.7;
          ctx.setLineDash(i % 2 === 0 ? [10, 8] : []);
          ctx.stroke();
        }
        ctx.setLineDash([]);
      }

      // Draw Shockwaves (crimson breach pulse or emerald shield containment pulse)
      for (let i = eng.shockwaves.length - 1; i >= 0; i--) {
        const sw = eng.shockwaves[i];
        sw.r += dt * (sw.maxR * 1.1);
        sw.alpha = Math.max(0, 1 - sw.r / sw.maxR);
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        ctx.strokeStyle = rgbStr(sw.color, sw.alpha * 0.65);
        ctx.lineWidth = 2.5 * sw.alpha + 0.5;
        ctx.stroke();
        if (sw.alpha <= 0.01) eng.shockwaves.splice(i, 1);
      }

      // Draw cursor magnetic silk filaments to nearby nodes
      if (eng.pointerActive) {
        let closest = -1;
        let minD = 32;
        for (let i = 0; i < positions.length; i++) {
          const p = positions[i];
          const d = Math.hypot(p.x - ptrX, p.y - ptrY);
          if (d < minD) {
            minD = d;
            closest = i;
          }
          if (d < 175) {
            const strength = 1 - d / 175;
            ctx.beginPath();
            ctx.moveTo(ptrX, ptrY);
            ctx.lineTo(p.x, p.y);
            const col =
              eng.nodeInfect[i] > 0.35
                ? CRIMSON
                : eng.nodeSeal[i] > 0.35
                ? EMERALD_GLOW
                : isLightBg
                ? BRONZE
                : GOLD;
            ctx.strokeStyle = rgbStr(col, strength * 0.32);
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
        eng.hoveredNode = closest;
      } else {
        eng.hoveredNode = -1;
      }

      // Draw Digital Footprint Mesh Edges
      for (const [a, b] of EDGES) {
        const pa = positions[a];
        const pb = positions[b];
        const inf = Math.max(eng.nodeInfect[a], eng.nodeInfect[b]);
        const seal = Math.min(eng.nodeSeal[a], eng.nodeSeal[b]);

        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        if (inf > 0.25) {
          ctx.strokeStyle = rgbStr(CRIMSON, 0.25 + inf * 0.55);
          ctx.lineWidth = 1.1 + inf * 0.9;
        } else if (seal > 0.25) {
          ctx.strokeStyle = rgbStr(EMERALD_GLOW, 0.22 + seal * 0.28);
          ctx.lineWidth = 1;
        } else {
          ctx.strokeStyle = isLightBg
            ? "rgba(156, 122, 58, 0.24)"
            : "rgba(212, 184, 114, 0.2)";
          ctx.lineWidth = 0.9;
        }
        ctx.stroke();

        // Moving subtle pulse dot along edge when calm or breached
        const pulseT = (timeSec * (inf > 0.3 ? 1.1 : 0.26) + (a * 0.37 + b * 0.19)) % 1;
        const px = lerp(pa.x, pb.x, pulseT);
        const py = lerp(pa.y, pb.y, pulseT);
        ctx.beginPath();
        ctx.arc(px, py, inf > 0.3 ? 2.4 : 1.5, 0, Math.PI * 2);
        ctx.fillStyle =
          inf > 0.3
            ? rgbStr(CRIMSON, 0.95)
            : seal > 0.3
            ? rgbStr(EMERALD_GLOW, 0.75)
            : rgbStr(isLightBg ? BRONZE : GOLD, 0.5);
        ctx.fill();
      }

      // Draw External Attacker Exfil Sinks during Breach!
      if (eng.breachMix > 0.08) {
        for (let s = 0; s < LEAK_SINKS.length; s++) {
          const sink = LEAK_SINKS[s];
          const sx = sink.nx * w;
          const sy = sink.ny * h;
          // Hide bottom-left sink under text column on desktop if cramped
          if (w >= 900 && s === 4) continue;

          // Exfil red laser arcs from closest infected nodes
          for (let i = 0; i < positions.length; i++) {
            if (eng.nodeInfect[i] > 0.5 && (i + s) % 4 === 0) {
              ctx.beginPath();
              ctx.moveTo(positions[i].x, positions[i].y);
              ctx.lineTo(sx, sy);
              ctx.strokeStyle = rgbStr(CRIMSON, 0.16 * eng.breachMix);
              ctx.lineWidth = 0.85;
              ctx.setLineDash([4, 6]);
              ctx.stroke();
            }
          }
          ctx.setLineDash([]);

          ctx.beginPath();
          ctx.arc(sx, sy, 4 + Math.sin(timeSec * 6 + s) * 1.4, 0, Math.PI * 2);
          ctx.fillStyle = rgbStr(CRIMSON, 0.85 * eng.breachMix);
          ctx.fill();

          ctx.font = "500 9.5px 'JetBrains Mono', monospace";
          ctx.fillStyle = `rgba(248, 113, 113, ${0.8 * eng.breachMix})`;
          ctx.textAlign = sink.nx > 0.78 ? "right" : "left";
          ctx.fillText(`↗ ${sink.label}`, sink.nx > 0.78 ? sx - 9 : sx + 9, sy + 3);
        }
      }

      // Update & draw leaking / retracting data fragments everywhere!
      for (let i = eng.particles.length - 1; i >= 0; i--) {
        const p = eng.particles[i];
        p.life += dt;
        if (p.state === "retracting") {
          p.x = lerp(p.x, p.ox, dt * 6.5);
          p.y = lerp(p.y, p.oy, dt * 6.5);
          p.alpha = lerp(p.alpha, 0, dt * 3.8);
        } else {
          p.x += p.vx * (dt * 60);
          p.y += p.vy * (dt * 60);
          // gently curve toward assigned exfil sink
          const dx = p.sinkX - p.x;
          const dy = p.sinkY - p.y;
          p.vx += dx * dt * 0.35;
          p.vy += dy * dt * 0.35;
          p.alpha = Math.max(0, 1 - p.life / p.maxLife);
        }

        const col = p.state === "retracting" ? EMERALD_GLOW : CRIMSON;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = rgbStr(col, p.alpha);
        ctx.fill();

        if (i % 3 === 0 && p.alpha > 0.16 && Math.hypot(p.x - p.ox, p.y - p.oy) > 34) {
          ctx.font = "500 9.5px 'JetBrains Mono', monospace";
          ctx.textAlign = "left";
          ctx.fillStyle =
            p.state === "retracting"
              ? `rgba(110, 231, 183, ${p.alpha * 0.85})`
              : `rgba(252, 165, 165, ${p.alpha * 0.9})`;
          ctx.fillText(p.token, p.x + 6, p.y + 3);
        }

        if (p.alpha <= 0.02 || p.life >= p.maxLife + 0.8) {
          eng.particles.splice(i, 1);
        }
      }

      // Draw Data Footprint Nodes
      for (let i = 0; i < NODE_DEFS.length; i++) {
        const n = NODE_DEFS[i];
        const pos = positions[i];
        const inf = eng.nodeInfect[i];
        const seal = eng.nodeSeal[i];
        const isHov = i === eng.hoveredNode;
        const r = (isHov ? 8.5 : 5.8) * n.importance;

        // Outer ambient / breach / shield ring
        const pulse = Math.sin(timeSec * 3.5 + i) * 2.5;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, r + 9 + (inf > 0.3 ? Math.abs(pulse) * 2.2 : 0), 0, Math.PI * 2);
        if (inf > 0.3) {
          ctx.strokeStyle = rgbStr(CRIMSON, 0.35 + inf * 0.45);
          ctx.lineWidth = 1.4;
        } else if (seal > 0.3) {
          ctx.strokeStyle = rgbStr(EMERALD_GLOW, 0.45 * seal + (isHov ? 0.3 : 0));
          ctx.lineWidth = isHov ? 1.8 : 1.25;
        } else {
          ctx.strokeStyle = isLightBg
            ? `rgba(156, 122, 58, ${isHov ? 0.72 : 0.28})`
            : `rgba(212, 184, 114, ${isHov ? 0.78 : 0.24})`;
          ctx.lineWidth = isHov ? 1.4 : 0.9;
        }
        ctx.stroke();

        // Solid node core
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
        if (inf > 0.3) {
          ctx.fillStyle = rgbStr(CRIMSON, 0.95);
        } else if (seal > 0.3) {
          ctx.fillStyle = rgbStr(EMERALD_GLOW, 0.95);
        } else {
          ctx.fillStyle = isLightBg ? "#161411" : "#f6f5f0";
        }
        ctx.fill();

        // Inner gold pinpoint when calm or sealed
        if (inf <= 0.3) {
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, r * 0.38, 0, Math.PI * 2);
          ctx.fillStyle = seal > 0.3 ? "#022a1b" : rgbStr(isLightBg ? GOLD : BRONZE);
          ctx.fill();
        }

        // Clean label (hide on ultra-narrow mobile clutter except important/hovered nodes)
        const showLabel = w >= 700 || isHov || inf > 0.4 || i % 2 === 0;
        if (showLabel) {
          ctx.font = `${isHov ? "600" : "500"} ${w < 700 ? "9.5px" : "11px"} 'Manrope', sans-serif`;
          ctx.textAlign = "center";
          ctx.fillStyle =
            inf > 0.35
              ? "#fecaca"
              : seal > 0.35
              ? "#ecfdf5"
              : isLightBg
              ? "rgba(22, 20, 17, 0.85)"
              : "rgba(246, 245, 240, 0.85)";
          ctx.fillText(n.label, pos.x, pos.y + r + 20);

          if (inf > 0.45 && w >= 700) {
            ctx.font = "500 9px 'JetBrains Mono', monospace";
            ctx.fillStyle = "rgba(248, 113, 113, 0.9)";
            ctx.fillText("LEAKING", pos.x, pos.y - r - 13);
          } else if (seal > 0.55 && w >= 700) {
            ctx.font = "500 9px 'JetBrains Mono', monospace";
            ctx.fillStyle = "rgba(52, 211, 153, 0.85)";
            ctx.fillText("SEALED", pos.x, pos.y - r - 13);
          }
        }
      }

      // Throttled telemetry state update (~10fps)
      if (now - eng.lastTelemetryPush > 110) {
        eng.lastTelemetryPush = now;
        const activePackets = eng.particles.filter((p) => p.state === "leaking").length;
        const targetLeakedMb =
          targetBreach > 0.5 && eng.leakTime > 0
            ? Number(Math.min(4820, eng.leakTime * 640 * (compromisedCount / 14)).toFixed(0))
            : 0;
        setTelemetry((prev) => {
          if (
            prev.compromised === compromisedCount &&
            prev.leakedMb === targetLeakedMb &&
            prev.packets === activePackets
          ) {
            return prev;
          }
          return {
            compromised: compromisedCount,
            leakedMb: targetLeakedMb,
            packets: activePackets,
          };
        });
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Clicking directly on ANY node inside the canvas detonates a real breach from that exact node!
  const handleCanvasClick = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const r = canvas.getBoundingClientRect();
      const cx = e.clientX - r.left;
      const cy = e.clientY - r.top;
      const w = r.width;
      const h = r.height;
      const isNarrow = w < 900;

      let hitIdx = -1;
      let bestDist = 42;
      for (let i = 0; i < NODE_DEFS.length; i++) {
        const n = NODE_DEFS[i];
        const nx = (isNarrow ? lerp(0.1, 0.9, (n.nx - 0.35) / 0.6) : n.nx) * w;
        const ny = (isNarrow ? lerp(0.46, 0.85, n.ny) : n.ny) * h;
        const d = Math.hypot(nx - cx, ny - cy);
        if (d < bestDist) {
          bestDist = d;
          hitIdx = i;
        }
      }

      if (hitIdx >= 0) {
        triggerBreach(hitIdx, null, false);
      }
    },
    [triggerBreach]
  );

  const jumpToProgress = useCallback(
    (target: number) => {
      setSimMode("scroll");
      setActiveLink(null);
      const el = containerRef.current;
      if (!el) return;
      const maxScroll = Math.max(1, el.offsetHeight - window.innerHeight);
      window.scrollTo({ top: el.offsetTop + maxScroll * target, behavior: "smooth" });
    },
    []
  );

  const jumpToSimulator = useCallback(() => {
    document.getElementById("simulator")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const activeLayer = SHIELD_COMPONENTS[activeLayerIdx];
  const isBreachView = effectiveChapter === 1;
  const isShieldView = effectiveChapter === 2;
  const isLayersView = effectiveChapter === 3;

  const chapterCopy = [
    {
      kicker: "DomAiynLabs · AI Security & Assurance",
      serif: "Your digital footprint, exposed.",
      title: "One malicious click leaks everything.",
      body: "Like a 360° AI firewall and assurance lab—Koala and Bayora protect live prompts, API keys, documents, and customer records. Click any link below or any node to watch data spread.",
    },
    {
      kicker: "Active Breach Simulation · Data Spreading",
      serif: "Total cascade in seconds.",
      title: "Every connected asset is leaking.",
      body: "Without an inline shield, a single poisoned PDF, hijacked OAuth link, or XSS macro jumps across your entire digital footprint—streaming secrets out to external endpoints.",
    },
    {
      kicker: "Koala & Bayora Engaged · Contained",
      serif: "Zero bytes escaped.",
      title: "Every leak severed and sealed.",
      body: "Koala intercepts foreign payloads at the perimeter while Bayora isolates execution, snaps every outbound exfiltration beam, and locks each record behind encrypted controls.",
    },
    {
      kicker: "Six Precision Defense Layers",
      serif: "Zero-leak architecture.",
      title: activeLayer.name,
      body: `${activeLayer.role} Stops ${activeLayer.attackStopped.toLowerCase()} in ${activeLayer.latency}.`,
    },
  ][effectiveChapter];

  return (
    <>
      <section
        ref={containerRef}
        id="story"
        className="relative h-[400vh]"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          engineRef.current.pointerX = Math.max(0, Math.min(1, e.clientX / r.width));
          engineRef.current.pointerY = Math.max(0, Math.min(1, e.clientY / window.innerHeight));
          engineRef.current.pointerActive = true;
        }}
        onPointerLeave={() => {
          engineRef.current.pointerActive = false;
        }}
      >
        <div
          className="sticky top-0 flex h-screen min-h-[700px] flex-col justify-between overflow-hidden pt-16 transition-colors duration-700 ease-out"
          style={{
            backgroundColor: rgbStr(bgRGB),
            color: rgbStr(inkRGB),
          }}
        >
          {/* Interactive Full-Bleed Digital Footprint Canvas */}
          <canvas
            ref={canvasRef}
            onClick={handleCanvasClick}
            className="absolute inset-0 h-full w-full cursor-crosshair"
            aria-label="Interactive digital footprint graph. Click any node to simulate a cascading data breach."
          />

          {/* Soft editorial legibility scrim on the left on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-full transition-opacity duration-500 lg:w-[54%]"
            style={{
              background: `linear-gradient(90deg, ${rgbStr(bgRGB, 0.94)} 0%, ${rgbStr(
                bgRGB,
                0.76
              )} 65%, ${rgbStr(bgRGB, 0)} 100%)`,
            }}
          />

          {/* Main Stage Foreground Copy */}
          <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 items-start px-6 pt-6 sm:px-12 lg:items-center lg:pt-0">
            <div className="pointer-events-auto max-w-xl">
              <p
                className="text-[11px] font-medium uppercase tracking-[0.26em] transition-colors duration-500"
                style={{ color: rgbStr(accentRGB) }}
              >
                {chapterCopy.kicker}
              </p>

              <p
                className="mt-3 font-serif text-[26px] italic leading-tight sm:text-[32px]"
                style={{ color: rgbStr(accentRGB, isLightWorld ? 0.95 : 1) }}
              >
                {chapterCopy.serif}
              </p>

              <h1 className="mt-2 text-[clamp(2.2rem,4.5vw,4rem)] font-medium leading-[1.04] tracking-[-0.03em]">
                {chapterCopy.title}
              </h1>

              <p
                className="mt-5 max-w-md text-[14.5px] leading-[1.68] sm:text-[15.5px]"
                style={{ color: rgbStr(inkRGB, 0.72) }}
              >
                {chapterCopy.body}
              </p>

              {/* Clickable Malicious Links Row — instant click-to-leak interaction! */}
              <div className="mt-6">
                <p
                  className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.22em]"
                  style={{ color: rgbStr(inkRGB, 0.5) }}
                >
                  {isBreachView
                    ? "Live leak active · click another link to re-spread"
                    : "Click a malicious link to trigger a live data leak:"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {MALICIOUS_LINKS.map((link) => {
                    const isCur = activeLink === link.id && isBreachView;
                    return (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => triggerBreach(link.nodeIdx, link.id, false)}
                        className="group inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-all"
                        style={{
                          borderColor: isCur
                            ? "rgba(248, 113, 113, 0.9)"
                            : isLightWorld
                            ? "rgba(185, 28, 28, 0.28)"
                            : "rgba(248, 113, 113, 0.35)",
                          backgroundColor: isCur
                            ? "rgba(225, 45, 57, 0.28)"
                            : isLightWorld
                            ? "rgba(185, 28, 28, 0.06)"
                            : "rgba(225, 45, 57, 0.12)",
                          color: isLightWorld ? "#991b1b" : "#fecaca",
                        }}
                      >
                        <Link2 className="h-3 w-3 shrink-0 opacity-85" />
                        <span>{link.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Primary CTA Switches Dynamically With World State */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                {isBreachView ? (
                  <button
                    type="button"
                    onClick={() => engageShield(false)}
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#10b981] px-6 py-3 text-[13px] font-semibold tracking-wide text-[#022a1b] shadow-[0_12px_35px_rgba(16,185,129,0.35)] transition-all hover:bg-[#34d399]"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    <span>Deploy Koala + Bayora Shield</span>
                  </button>
                ) : isLayersView ? (
                  <button
                    type="button"
                    onClick={() => setSelected(activeLayer)}
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-[13px] font-medium tracking-wide transition-all"
                    style={{
                      backgroundColor: rgbStr(GOLD),
                      color: "#0a0c10",
                    }}
                  >
                    <span>Inspect {activeLayer.name.split(" ")[0]} layer</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={jumpToSimulator}
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-[13px] font-medium tracking-wide transition-all"
                    style={{
                      backgroundColor: isLightWorld ? "#161411" : "#10b981",
                      color: isLightWorld ? "#f7f4ee" : "#022a1b",
                    }}
                  >
                    <span>Open attack lab</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                )}

                {simMode !== "scroll" ? (
                  <button
                    type="button"
                    onClick={resetFootprint}
                    className="inline-flex cursor-pointer items-center gap-1.5 border-b pb-1 text-[13px] font-medium tracking-wide transition-opacity hover:opacity-75"
                    style={{ borderColor: rgbStr(inkRGB, 0.35) }}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset footprint</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      effectiveChapter === 3
                        ? jumpToProgress(0.02)
                        : jumpToProgress(
                            effectiveChapter === 0
                              ? 0.36
                              : effectiveChapter === 1
                              ? 0.64
                              : 0.94
                          )
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 border-b pb-1 text-[13px] font-medium tracking-wide transition-opacity hover:opacity-75"
                    style={{ borderColor: rgbStr(inkRGB, 0.35) }}
                  >
                    <span>
                      {effectiveChapter === 3 ? "Replay from start" : "Next chapter"}
                    </span>
                    <ArrowDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        effectiveChapter === 3 ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                )}
              </div>

              {/* Minimal Live Exposure Readout (quiet luxury mono row) */}
              <div
                className="mt-8 flex flex-wrap gap-x-7 gap-y-2 border-t pt-4 font-mono text-[10.5px] uppercase tracking-[0.2em]"
                style={{ borderColor: rgbStr(inkRGB, 0.14) }}
              >
                <div>
                  <span style={{ color: rgbStr(inkRGB, 0.48) }}>Assets Exposed </span>
                  <span
                    className="font-semibold"
                    style={{
                      color:
                        telemetry.compromised > 0
                          ? "#f87171"
                          : isShieldView
                          ? "#34d399"
                          : rgbStr(inkRGB),
                    }}
                  >
                    {telemetry.compromised}/{NODE_DEFS.length}
                  </span>
                </div>
                <div>
                  <span style={{ color: rgbStr(inkRGB, 0.48) }}>Leaked Data </span>
                  <span
                    className="font-semibold"
                    style={{
                      color:
                        telemetry.leakedMb > 0
                          ? "#f87171"
                          : isShieldView
                          ? "#34d399"
                          : rgbStr(inkRGB),
                    }}
                  >
                    {telemetry.leakedMb > 0 ? `${telemetry.leakedMb} MB` : "0 MB"}
                  </span>
                </div>
                <div>
                  <span style={{ color: rgbStr(inkRGB, 0.48) }}>Status </span>
                  <span
                    className="font-semibold"
                    style={{
                      color: isBreachView
                        ? "#f87171"
                        : isShieldView || isLayersView
                        ? "#34d399"
                        : rgbStr(accentRGB),
                    }}
                  >
                    {isBreachView
                      ? "Leaking"
                      : isShieldView
                      ? "Shield Sealed"
                      : isLayersView
                      ? "Zero-Leak"
                      : "Unshielded"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quiet Luxury Bottom Navigation Strip */}
          <div className="pointer-events-auto relative z-20 mx-auto w-full max-w-[1320px] px-6 pb-7 sm:px-12">
            <div
              className="flex flex-col justify-between gap-4 border-t pt-4 sm:flex-row sm:items-center"
              style={{ borderColor: rgbStr(inkRGB, 0.14) }}
            >
              {isLayersView ? (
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
                          color: isCur ? rgbStr(inkRGB) : rgbStr(inkRGB, 0.45),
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
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-7">
                  {[
                    { label: "01 Footprint", p: 0.02, active: effectiveChapter === 0 },
                    { label: "02 Data Leak", p: 0.36, active: effectiveChapter === 1 },
                    { label: "03 Shield On", p: 0.64, active: effectiveChapter === 2 },
                    { label: "04 Six Layers", p: 0.94, active: false },
                  ].map((ch) => (
                    <button
                      key={ch.label}
                      type="button"
                      onClick={() => jumpToProgress(ch.p)}
                      className="cursor-pointer border-b pb-1 text-[11px] font-medium tracking-wide transition-all sm:text-[12px] sm:tracking-wider"
                      style={{
                        borderColor: ch.active ? rgbStr(accentRGB) : "transparent",
                        color: ch.active ? rgbStr(inkRGB) : rgbStr(inkRGB, 0.45),
                      }}
                    >
                      {ch.label}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em]">
                <span style={{ color: rgbStr(inkRGB, 0.5) }}>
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
