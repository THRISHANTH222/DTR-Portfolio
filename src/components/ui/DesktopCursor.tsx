"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useIntro } from "@/components/intro/IntroContext";
import { useMediaQuery } from "@/lib/useMediaQuery";

/**
 * Subtle desktop-only HUD reticle follower active after the intro completes.
 * Yields automatically inside portrait scan zones where the dedicated biometric reticle runs.
 */
export function DesktopCursor() {
  const { isComplete } = useIntro();
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)", false);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)", false);
  const ringRef = useRef<HTMLDivElement>(null);

  const enabled = isComplete && isFinePointer && !reducedMotion;

  useEffect(() => {
    if (!enabled || !ringRef.current) {
      return;
    }

    const ring = ringRef.current;

    const xTo = gsap.quickTo(ring, "x", { duration: 0.16, ease: "power3.out" });
    const yTo = gsap.quickTo(ring, "y", { duration: 0.16, ease: "power3.out" });

    let revealed = false;

    const onMove = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const insidePortrait = Boolean(target?.closest("[data-portrait-scan-zone]"));

      if (insidePortrait) {
        if (revealed) {
          revealed = false;
          gsap.to(ring, { autoAlpha: 0, duration: 0.15, overwrite: "auto" });
        }
        return;
      }

      if (!revealed) {
        revealed = true;
        gsap.to(ring, { autoAlpha: 1, duration: 0.2, overwrite: "auto" });
      }

      xTo(event.clientX);
      yTo(event.clientY);

      const isInteractive = Boolean(target?.closest("a, button, [role='button']"));
      gsap.to(ring, {
        scale: isInteractive ? 1.45 : 1,
        borderColor: isInteractive ? "rgba(198, 244, 50, 0.9)" : "rgba(198, 244, 50, 0.45)",
        duration: 0.18,
        overwrite: "auto",
      });
    };

    const onLeave = () => {
      revealed = false;
      gsap.to(ring, { autoAlpha: 0, duration: 0.2 });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-40 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/45 opacity-0 mix-blend-difference"
    />
  );
}
