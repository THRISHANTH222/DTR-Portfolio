"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { PROFILE } from "@/data/profile";
import { useMediaQuery } from "@/lib/useMediaQuery";

const PROXIMITY_PADDING_PX = 240;
const MAX_ROTATE_Y_DEG = 16;
const MAX_ROTATE_X_DEG = 13;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Suspended 3D physical identity card featuring cursor proximity detection,
 * smooth X/Y 3D tilt, internal layer parallax, dynamic specular lighting,
 * reactive shadow casting, and mobile touch tilt with smooth rest recovery.
 */
export function AboutIdCard() {
  const { about, fullName, hero, identity, role } = PROFILE;

  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const portraitLayerRef = useRef<HTMLDivElement>(null);
  const badgeLayerRef = useRef<HTMLDivElement>(null);

  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)", false);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)", false);

  const interactionRef = useRef({
    inView: false,
    proximity: 0,
    targetRotX: 0,
    targetRotY: 0,
    targetShiftX: 0,
    targetShiftY: 0,
    targetLightX: 50,
    targetLightY: 32,
    targetLightOpacity: 0.22,
    currRotX: 0,
    currRotY: 0,
    currShiftX: 0,
    currShiftY: 0,
    currLightX: 50,
    currLightY: 32,
    currLightOpacity: 0.22,
    touchActive: false,
  });

  // Pause 60fps requestAnimationFrame loop cleanly whenever the ID card is off-screen
  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const container = containerRef.current;
    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const state = interactionRef.current;
      const card = cardRef.current;

      if (!state.inView || !card) {
        rafId = 0;
        return;
      }

      const lerp = 0.095;
      state.currRotX += (state.targetRotX - state.currRotX) * lerp;
      state.currRotY += (state.targetRotY - state.currRotY) * lerp;
      state.currShiftX += (state.targetShiftX - state.currShiftX) * lerp;
      state.currShiftY += (state.targetShiftY - state.currShiftY) * lerp;
      state.currLightX += (state.targetLightX - state.currLightX) * lerp;
      state.currLightY += (state.targetLightY - state.currLightY) * lerp;
      state.currLightOpacity += (state.targetLightOpacity - state.currLightOpacity) * lerp;

      const elapsedSec = (now - startTime) * 0.001;
      const activeFactor = Math.max(state.proximity, state.touchActive ? 1 : 0);
      const idleWeight = 1 - activeFactor * 0.85;
      const idleFloatY = Math.sin(elapsedSec * 1.15) * 4.5 * idleWeight;
      const idleSwingZ = Math.sin(elapsedSec * 0.8) * 1.35 * idleWeight;

      const totalY = state.currShiftY + idleFloatY;

      card.style.transform = `perspective(1200px) translate3d(${state.currShiftX.toFixed(2)}px, ${totalY.toFixed(2)}px, 0px) rotateX(${state.currRotX.toFixed(2)}deg) rotateY(${state.currRotY.toFixed(2)}deg) rotateZ(${idleSwingZ.toFixed(2)}deg)`;

      if (portraitLayerRef.current) {
        const px = (state.currRotY * 0.42).toFixed(2);
        const py = (-state.currRotX * 0.42).toFixed(2);
        portraitLayerRef.current.style.transform = `translate3d(${px}px, ${py}px, 14px)`;
      }

      if (badgeLayerRef.current) {
        const bx = (state.currRotY * 0.65).toFixed(2);
        const by = (-state.currRotX * 0.65).toFixed(2);
        badgeLayerRef.current.style.transform = `translate3d(${bx}px, ${by}px, 24px)`;
      }

      if (sheenRef.current) {
        sheenRef.current.style.background = `radial-gradient(circle 220px at ${state.currLightX.toFixed(1)}% ${state.currLightY.toFixed(1)}%, rgba(255, 255, 255, ${(0.15 * state.currLightOpacity).toFixed(3)}), rgba(198, 244, 50, ${(0.1 * state.currLightOpacity).toFixed(3)}) 42%, transparent 74%)`;
      }

      if (shadowRef.current) {
        const sx = (-state.currRotY * 1.7).toFixed(2);
        const sy = (24 + state.currRotX * 1.3 + idleFloatY * 0.4).toFixed(2);
        const shadowOpacity = clamp(0.68 + activeFactor * 0.18, 0.5, 0.9);
        shadowRef.current.style.transform = `translate3d(${sx}px, ${sy}px, 0px) scale(${(0.92 + activeFactor * 0.05).toFixed(3)})`;
        shadowRef.current.style.opacity = shadowOpacity.toFixed(2);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    if (!container || typeof IntersectionObserver === "undefined") {
      interactionRef.current.inView = true;
      startLoop();
      return stopLoop;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        interactionRef.current.inView = visible;
        if (visible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      stopLoop();
    };
  }, [reducedMotion]);

  // Desktop cursor proximity tracking (begins reacting within 240px outside card bounds)
  useEffect(() => {
    if (!isFinePointer || reducedMotion) {
      return;
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") {
        return;
      }

      const card = cardRef.current;
      const state = interactionRef.current;
      if (!card || !state.inView) {
        return;
      }

      const rect = card.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        return;
      }

      const px = event.clientX;
      const py = event.clientY;

      // Shortest distance from pointer to card bounding box (0 when directly over card)
      const dxBox = Math.max(rect.left - px, 0, px - rect.right);
      const dyBox = Math.max(rect.top - py, 0, py - rect.bottom);
      const edgeDistance = Math.hypot(dxBox, dyBox);

      if (edgeDistance >= PROXIMITY_PADDING_PX) {
        state.proximity = 0;
        state.targetRotX = 0;
        state.targetRotY = 0;
        state.targetShiftX = 0;
        state.targetShiftY = 0;
        state.targetLightX = 50;
        state.targetLightY = 32;
        state.targetLightOpacity = 0.22;
        return;
      }

      const proximity = 1 - smoothstep(0, PROXIMITY_PADDING_PX, edgeDistance);
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const maxSpanX = rect.width * 0.5 + PROXIMITY_PADDING_PX * 0.75;
      const maxSpanY = rect.height * 0.5 + PROXIMITY_PADDING_PX * 0.75;

      const nx = clamp((px - cx) / maxSpanX, -1, 1);
      const ny = clamp((py - cy) / maxSpanY, -1, 1);

      state.proximity = proximity;
      state.targetRotY = nx * MAX_ROTATE_Y_DEG * proximity;
      state.targetRotX = -ny * MAX_ROTATE_X_DEG * proximity;
      state.targetShiftX = nx * 10 * proximity;
      state.targetShiftY = ny * 8 * proximity;

      state.targetLightX = clamp(((px - rect.left) / rect.width) * 100, 0, 100);
      state.targetLightY = clamp(((py - rect.top) / rect.height) * 100, 0, 100);
      state.targetLightOpacity = 0.22 + 0.72 * proximity;
    };

    const resetToRest = () => {
      const state = interactionRef.current;
      state.proximity = 0;
      state.targetRotX = 0;
      state.targetRotY = 0;
      state.targetShiftX = 0;
      state.targetShiftY = 0;
      state.targetLightX = 50;
      state.targetLightY = 32;
      state.targetLightOpacity = 0.22;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", resetToRest);
    window.addEventListener("blur", resetToRest);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", resetToRest);
      window.removeEventListener("blur", resetToRest);
    };
  }, [isFinePointer, reducedMotion]);

  // Mobile touch pointer tilt (preserves vertical page scroll via touch-pan-y)
  const updateTouchTilt = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" || reducedMotion) {
      return;
    }

    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const nx = clamp(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
    const ny = clamp(((event.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);

    const state = interactionRef.current;
    state.touchActive = true;
    state.proximity = 1;
    state.targetRotY = nx * 14;
    state.targetRotX = -ny * 11;
    state.targetShiftX = nx * 6;
    state.targetShiftY = ny * 5;
    state.targetLightX = clamp(((event.clientX - rect.left) / rect.width) * 100, 0, 100);
    state.targetLightY = clamp(((event.clientY - rect.top) / rect.height) * 100, 0, 100);
    state.targetLightOpacity = 0.92;
  };

  const endTouchTilt = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") {
      return;
    }
    const state = interactionRef.current;
    state.touchActive = false;
    state.proximity = 0;
    state.targetRotX = 0;
    state.targetRotY = 0;
    state.targetShiftX = 0;
    state.targetShiftY = 0;
    state.targetLightX = 50;
    state.targetLightY = 32;
    state.targetLightOpacity = 0.22;
  };

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-center py-4 select-none"
    >
      {/* Lanyard Strap & Metallic Clasp Assembly */}
      <div aria-hidden="true" className="relative z-20 flex flex-col items-center">
        <div className="relative h-14 w-9 overflow-hidden border-x border-white/15 bg-gradient-to-b from-[#0B0B0C] via-[#18181d] to-[#121216] shadow-lg sm:h-16">
          <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-accent/35" />
          <span className="absolute inset-x-0 bottom-2 text-center font-mono text-[8px] font-semibold tracking-[0.22em] text-accent/80">
            {identity}
          </span>
        </div>
        <div className="h-3.5 w-6 rounded-t-sm border border-white/25 bg-[#202026] shadow-md" />
        <div className="-mt-0.5 h-2 w-10 rounded-sm border border-accent/55 bg-[#16161b]" />
      </div>

      {/* Perspective Card Wrapper */}
      <div
        className="relative -mt-1 w-full max-w-[295px] touch-pan-y sm:max-w-[325px] lg:max-w-[350px]"
        onPointerDown={updateTouchTilt}
        onPointerMove={updateTouchTilt}
        onPointerUp={endTouchTilt}
        onPointerCancel={endTouchTilt}
      >
        {/* Dynamic Reactive Cast Shadow */}
        <div
          ref={shadowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-2xl bg-black/85 blur-2xl"
          style={{ transform: "translate3d(0px, 24px, 0px) scale(0.92)", opacity: 0.68 }}
        />

        {/* Suspended 3D Physical Identity Card */}
        <div
          ref={cardRef}
          data-about-id-card
          className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#16161b] via-[#101014] to-[#0b0b0d] p-4 shadow-[0_24px_65px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.16)]"
          style={{
            transformStyle: "preserve-3d",
            transformOrigin: "50% 18%",
          }}
        >
          {/* Physical Lanyard Punch Slot */}
          <div
            aria-hidden="true"
            className="mx-auto mb-3.5 h-2 w-12 rounded-full border border-white/20 bg-[#070708] shadow-inner"
          />

          {/* Top Identity Strip */}
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5 font-mono text-[10px] uppercase tracking-[0.18em]">
            <span className="flex items-center gap-2 text-text-primary">
              <span className="inline-block h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
              <strong className="font-semibold tracking-[0.2em]">{identity}</strong>
            </span>
            <span className="text-text-secondary">{role}</span>
          </div>

          {/* Portrait Layer with Depth Parallax */}
          <div
            ref={portraitLayerRef}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-white/12 bg-[#060607]"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(198,244,50,0.15),transparent_68%)]"
            />
            <Image
              src={hero.portrait.src}
              alt={hero.portrait.alt}
              fill
              sizes="(max-width: 640px) 295px, (max-width: 1024px) 325px, 350px"
              className="object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#09090b] via-[#09090b]/45 to-transparent"
            />
          </div>

          {/* Foreground Badge Identity Plate with Elevated Parallax */}
          <div
            ref={badgeLayerRef}
            className="mt-3.5 space-y-1.5 border-t border-white/10 pt-3"
            style={{ transformStyle: "preserve-3d" }}
          >
            <p className="font-display text-sm font-bold tracking-[0.04em] text-text-primary uppercase sm:text-base">
              {fullName}
            </p>
            <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
              <span className="text-text-secondary">B.TECH CSE (AI &amp; ML)</span>
              <span className="text-accent">{about.portraitCaption}</span>
            </div>
          </div>

          {/* Dynamic Specular Light Reflection Following Cursor / Touch */}
          <div
            ref={sheenRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 rounded-2xl mix-blend-screen"
            style={{
              background:
                "radial-gradient(circle 220px at 50% 32%, rgba(255, 255, 255, 0.03), rgba(198, 244, 50, 0.02) 42%, transparent 74%)",
            }}
          />

          {/* Subtle Precision Corner Rim Highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-accent/15"
          />
        </div>
      </div>

      {/* Subtle Touch / Proximity Hint */}
      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
        {isFinePointer ? "APPROACH CARD TO INTERACT" : "DRAG CARD TO TILT"}
      </p>
    </div>
  );
}
