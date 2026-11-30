"use client";

import { useEffect, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";

type SmoothScrollProviderProps = {
  children: ReactNode;
};

/**
 * Lazily synchronizes Lenis smooth wheel scrolling with GSAP ScrollTrigger
 * after initial page load without blocking mobile hydration or native touch scroll.
 */
export default function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    // Native browser momentum scrolling is already optimal on coarse-pointer touch screens;
    // keep Lenis dedicated to fine-pointer desktop wheel smoothing.
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFinePointer) {
      return;
    }

    let cancelled = false;
    let teardown: (() => void) | undefined;

    const initSmoothScroll = async () => {
      const [{ default: Lenis }, { registerGsapPlugins, ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("@/lib/gsap"),
      ]);
      if (cancelled) return;

      const gsap = registerGsapPlugins();
      const lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
      });

      lenis.on("scroll", ScrollTrigger.update);

      const onTick = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);

      teardown = () => {
        gsap.ticker.remove(onTick);
        lenis.destroy();
      };
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const scheduleId = win.requestIdleCallback
      ? win.requestIdleCallback(() => void initSmoothScroll(), { timeout: 1500 })
      : window.setTimeout(() => void initSmoothScroll(), 600);

    return () => {
      cancelled = true;
      if (win.cancelIdleCallback && typeof scheduleId === "number") {
        win.cancelIdleCallback(scheduleId);
      } else {
        window.clearTimeout(scheduleId);
      }
      teardown?.();
    };
  }, []);

  return <>{children}</>;
}
