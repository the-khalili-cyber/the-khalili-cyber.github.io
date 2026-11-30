"use client";

import { useEffect, useRef } from "react";

type PixelParticle = {
  x: number;
  y: number;
  size: number;
  life: number;
  decay: number;
  cyan: boolean;
};

const GRID_SIZE = 12;

export function GridSnapCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (reducedMotion || coarsePointer) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles: PixelParticle[] = [];
    const pointer = { x: -200, y: -200, active: false };
    let lastGridKey = "";
    let rafId = 0;

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame() {
      rafId = 0;
      if (!canvas || !ctx) return;

      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      const isLight = document.documentElement.dataset.theme === "light";

      if (pointer.active) {
        const gx = Math.floor(pointer.x / GRID_SIZE) * GRID_SIZE;
        const gy = Math.floor(pointer.y / GRID_SIZE) * GRID_SIZE;
        ctx.save();
        ctx.strokeStyle = isLight
          ? "rgba(2, 132, 199, 0.14)"
          : "rgba(56, 189, 248, 0.14)";
        ctx.lineWidth = 1;
        for (let dx = -2; dx <= 2; dx++) {
          for (let dy = -2; dy <= 2; dy++) {
            const dist = Math.hypot(dx, dy);
            if (dist > 2.3) continue;
            ctx.globalAlpha = Math.max(0.08, 1 - dist / 2.5) * 0.65;
            ctx.strokeRect(
              gx + dx * GRID_SIZE + 0.5,
              gy + dy * GRID_SIZE + 0.5,
              GRID_SIZE,
              GRID_SIZE,
            );
          }
        }
        ctx.restore();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.life -= pt.decay;
        if (pt.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const alpha = pt.life * (isLight ? 0.52 : 0.78);
        ctx.save();
        ctx.fillStyle = pt.cyan
          ? isLight
            ? `rgba(2, 132, 199, ${alpha})`
            : `rgba(56, 189, 248, ${alpha})`
          : isLight
            ? `rgba(5, 150, 105, ${alpha})`
            : `rgba(52, 211, 153, ${alpha})`;
        ctx.shadowColor = pt.cyan
          ? "rgba(56, 189, 248, 0.5)"
          : "rgba(52, 211, 153, 0.5)";
        ctx.shadowBlur = 5;
        ctx.fillRect(
          pt.x - pt.size / 2,
          pt.y - pt.size / 2,
          pt.size,
          pt.size,
        );
        ctx.restore();
      }

      if (pointer.active || particles.length > 0) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    function ensureLoop() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    function onPointerMove(e: PointerEvent) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      const gx = Math.floor(e.clientX / GRID_SIZE) * GRID_SIZE;
      const gy = Math.floor(e.clientY / GRID_SIZE) * GRID_SIZE;
      const key = `${gx},${gy}`;

      if (key !== lastGridKey) {
        lastGridKey = key;
        particles.push({
          x: gx + GRID_SIZE / 2,
          y: gy + GRID_SIZE / 2,
          size: 5,
          life: 1,
          decay: 0.042,
          cyan: Math.random() > 0.35,
        });

        if (Math.random() > 0.4) {
          const ox = (Math.random() > 0.5 ? 1 : -1) * GRID_SIZE;
          const oy = (Math.random() > 0.5 ? 1 : -1) * GRID_SIZE;
          particles.push({
            x: gx + ox + GRID_SIZE / 2,
            y: gy + oy + GRID_SIZE / 2,
            size: 3,
            life: 0.72,
            decay: 0.055,
            cyan: Math.random() > 0.5,
          });
        }

        if (particles.length > 64) {
          particles.splice(0, particles.length - 64);
        }
      }

      ensureLoop();
    }

    function onPointerLeave() {
      pointer.active = false;
      ensureLoop();
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fx-cursor-canvas"
      aria-hidden="true"
    />
  );
}
