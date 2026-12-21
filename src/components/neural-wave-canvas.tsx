"use client";

import { useEffect, useRef } from "react";

/**
 * Minimal subtle silver horizon sheen rendered behind the hero headline.
 * Calm, institutional, DPR-aware, zero loud neon particles or grids.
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

    const resizeAndDraw = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.clearRect(0, 0, width, height);

      // Soft upper-right architectural wash
      const wash = ctx.createRadialGradient(
        width * 0.78,
        height * 0.25,
        0,
        width * 0.78,
        height * 0.25,
        Math.max(width, height) * 0.6
      );
      wash.addColorStop(0, "rgba(255, 255, 255, 0.045)");
      wash.addColorStop(0.55, "rgba(255, 255, 255, 0.012)");
      wash.addColorStop(1, "rgba(10, 10, 11, 0)");
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, width, height);

      // Quiet curved horizon line in bottom third
      const lineCount = 5;
      for (let i = 0; i < lineCount; i++) {
        const yBase = height * (0.68 + i * 0.055);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.06 - i * 0.009})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, yBase);
        ctx.bezierCurveTo(
          width * 0.3,
          yBase - 34 + i * 6,
          width * 0.68,
          yBase + 28 - i * 4,
          width,
          yBase - 14
        );
        ctx.stroke();
      }
    };

    resizeAndDraw();
    const ro = new ResizeObserver(resizeAndDraw);
    ro.observe(container);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
