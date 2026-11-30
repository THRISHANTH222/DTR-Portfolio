"use client";

import { useEffect, useRef } from "react";
import { useIntro } from "@/components/intro/IntroContext";
import { useMediaQuery } from "@/lib/useMediaQuery";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  accent: boolean;
};

/**
 * Lightweight ambient particle field echoing Sequence 2's glowing stardust atmosphere.
 * Starts once the intro overlay exits so no canvas loop runs invisibly at startup.
 */
export function HeroParticles() {
  const { phase } = useIntro();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)", false);

  useEffect(() => {
    if (reducedMotion || phase === "playing") {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    let width = 0;
    let height = 0;
    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = width < 640 ? 28 : 54;
    const particles: Particle[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * Math.max(width, 320),
      y: Math.random() * Math.max(height, 320),
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.12 - Math.random() * 0.24,
      size: 0.9 + Math.random() * 1.6,
      alpha: 0.14 + Math.random() * 0.42,
      accent: idx % 5 === 0,
    }));

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -8) {
          p.y = height + 8;
          p.x = Math.random() * width;
        }
        if (p.x < -8) p.x = width + 8;
        if (p.x > width + 8) p.x = -8;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.accent
          ? `rgba(198, 244, 50, ${p.alpha})`
          : `rgba(255, 255, 255, ${p.alpha * 0.7})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [phase, reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full opacity-75"
    />
  );
}
