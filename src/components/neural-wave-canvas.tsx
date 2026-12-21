"use client";

import { useEffect, useRef } from "react";

/**
 * Restrained architectural contour/signal canvas in monochrome slate.
 * DPR-aware with ResizeObserver so it never stretches or distorts on resize,
 * and respects prefers-reduced-motion.
 */
export function NeuralWaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let rafId = 0;
    let phase = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle cool steel radial highlight positioned right-of-center
      const grad = ctx.createRadialGradient(
        width * 0.72,
        height * 0.42,
        0,
        width * 0.72,
        height * 0.42,
        Math.max(width, height) * 0.55
      );
      grad.addColorStop(0, "rgba(148, 163, 184, 0.085)");
      grad.addColorStop(0.5, "rgba(59, 91, 219, 0.035)");
      grad.addColorStop(1, "rgba(9, 10, 12, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Precision isometric horizon contour lines (monochrome silver-slate)
      const lines = 14;
      const startY = height * 0.34;
      const spread = height * 0.56;
      const steps = Math.max(60, Math.floor(width / 18));

      for (let i = 0; i < lines; i++) {
        const t = i / (lines - 1);
        const baseY = startY + t * spread;
        const alpha = 0.028 + Math.sin(t * Math.PI) * 0.055;
        ctx.strokeStyle = `rgba(203, 213, 225, ${alpha})`;
        ctx.lineWidth = i === Math.floor(lines / 2) ? 1.15 : 0.75;
        ctx.beginPath();

        for (let s = 0; s <= steps; s++) {
          const xNorm = s / steps;
          const x = xNorm * width;
          const envelope = Math.sin(xNorm * Math.PI);
          const yOffset =
            Math.sin(xNorm * 5.2 + t * 2.4 + phase) * (18 + t * 14) * envelope +
            Math.cos(xNorm * 2.6 - t * 1.8 - phase * 0.6) * 10 * envelope;
          const y = baseY + yOffset;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const tick = () => {
      phase += 0.004;
      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    resize();
    drawFrame();

    const ro = new ResizeObserver(() => {
      resize();
      if (reducedMotion) drawFrame();
    });
    ro.observe(container);

    if (!reducedMotion) rafId = window.requestAnimationFrame(tick);

    return () => {
      ro.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="arch-grid absolute inset-0" />
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
