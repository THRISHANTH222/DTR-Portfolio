"use client";

import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { useIntro } from "@/components/intro/IntroContext";
import { PROFILE } from "@/data/profile";
import { prefersReducedMotion } from "@/lib/motion";

const INTRO_PARTICLES = [
  { x: -240, y: -130, size: 3, accent: true },
  { x: -180, y: -195, size: 2, accent: false },
  { x: -110, y: -155, size: 2.5, accent: false },
  { x: -25, y: -210, size: 3, accent: true },
  { x: 65, y: -175, size: 2, accent: false },
  { x: 150, y: -190, size: 3, accent: true },
  { x: 230, y: -120, size: 2, accent: false },
  { x: 260, y: -35, size: 2.5, accent: false },
  { x: 215, y: 85, size: 3, accent: true },
  { x: 135, y: 150, size: 2, accent: false },
  { x: 40, y: 185, size: 2.5, accent: true },
  { x: -70, y: 170, size: 2, accent: false },
  { x: -175, y: 135, size: 3, accent: false },
  { x: -250, y: 55, size: 2.5, accent: true },
  { x: -205, y: -45, size: 2, accent: false },
  { x: 110, y: -95, size: 2, accent: false },
  { x: -120, y: 75, size: 2, accent: true },
  { x: 185, y: 15, size: 2.5, accent: false },
];

/**
 * Full-screen ~5s cursor-driven website construction intro (Sequence 1 + Sequence 2).
 * Draws wireframe layout frames via a desktop pointer cursor, converges into a radial sweep
 * revealing PORTFOLIO OF DTR and AI DEVELOPER, then transitions seamlessly into the Hero.
 */
export function IntroSequence() {
  const { phase, startExit, finishIntro } = useIntro();
  const overlayRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const isExitingRef = useRef(false);

  const handleSkip = useCallback(() => {
    if (isExitingRef.current) {
      return;
    }
    isExitingRef.current = true;

    timelineRef.current?.kill();

    const overlay = overlayRef.current;
    if (!overlay || prefersReducedMotion()) {
      startExit();
      finishIntro();
      return;
    }

    startExit();
    gsap.to(overlay, {
      clipPath: "inset(0% 0% 100% 0%)",
      autoAlpha: 0,
      duration: 0.42,
      ease: "power3.inOut",
      onComplete: finishIntro,
    });
  }, [finishIntro, startExit]);

  useEffect(() => {
    if (prefersReducedMotion()) {
      isExitingRef.current = true;
      startExit();
      finishIntro();
      return;
    }

    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // Prevent scroll via wheel/touch without mutating root html/body overflow (avoids 1000-node document reflow)
    const preventWheel = (event: WheelEvent) => {
      event.preventDefault();
    };
    window.addEventListener("wheel", preventWheel, { passive: false });

    // Safety failsafe on mobile/throttled devices so the overlay can never remain stuck
    const failsafeTimer = window.setTimeout(() => {
      if (!isExitingRef.current) {
        handleSkip();
      }
    }, isFinePointer ? 7200 : 4800);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleSkip();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    const overlay = overlayRef.current;
    if (!overlay) {
      window.clearTimeout(failsafeTimer);
      window.removeEventListener("wheel", preventWheel);
      return;
    }

    let cancelled = false;
    let ctx: gsap.Context | undefined;

    const rafId = window.requestAnimationFrame(() => {
      if (cancelled) return;
      ctx = gsap.context(() => {
      const boxes = gsap.utils
        .toArray<HTMLElement>("[data-wf-box]")
        .filter((el) => getComputedStyle(el).display !== "none");
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const stepDur = isFinePointer ? 0.38 : 0.2;
      const staggerOverlap = isFinePointer ? "-=0.12" : "-=0.14";

      const getBoxTarget = (el: HTMLElement | undefined, fallbackX: number, fallbackY: number) => {
        if (!el) return { x: fallbackX, y: fallbackY };
        const rect = el.getBoundingClientRect();
        return {
          x: rect.left + rect.width * 0.72,
          y: rect.top + rect.height * 0.45,
        };
      };

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });
      timelineRef.current = tl;

      // 1. Initial black screen + desktop cursor entry (0.00s -> 0.45s)
      if (isFinePointer && cursorRef.current) {
        const firstTarget = getBoxTarget(boxes[0], vw * 0.25, vh * 0.12);
        gsap.set(cursorRef.current, {
          x: vw * 0.78,
          y: vh * 0.78,
          autoAlpha: 0,
          scale: 0.75,
        });

        tl.to(cursorRef.current, {
          x: firstTarget.x,
          y: firstTarget.y,
          autoAlpha: 1,
          scale: 1,
          duration: 0.48,
          ease: "power4.out",
        });
      } else {
        tl.to({}, { duration: 0.22 });
      }

      // 2. Cursor sweeps across wireframe layout slots and constructs UI bounding boxes (0.45s -> 2.30s)
      boxes.forEach((box, idx) => {
        const target = getBoxTarget(box, vw * 0.5, vh * 0.4);
        const handles = box.querySelectorAll("[data-wf-handle]");
        const pill = box.querySelector("[data-wf-pill]");

        if (isFinePointer && cursorRef.current && idx > 0) {
          tl.to(
            cursorRef.current,
            {
              x: target.x,
              y: target.y,
              duration: 0.36,
              ease: "power3.inOut",
            },
            "-=0.14",
          );
        }

        if (isFinePointer && cursorRef.current) {
          tl.to(cursorRef.current, {
            scale: 0.82,
            duration: 0.08,
            yoyo: true,
            repeat: 1,
          });
        }

        tl.fromTo(
          box,
          { opacity: 1, visibility: "hidden", scale: 0.94, clipPath: "inset(0% 100% 0% 0%)" },
          {
            opacity: 1,
            visibility: "visible",
            scale: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: stepDur,
            ease: "power3.out",
          },
          isFinePointer ? "-=0.12" : idx === 0 ? ">" : staggerOverlap,
        );

        if (handles.length > 0) {
          tl.fromTo(
            handles,
            { scale: 0, autoAlpha: 0 },
            {
              scale: 1,
              autoAlpha: 1,
              duration: 0.22,
              stagger: 0.03,
              ease: "back.out(2.2)",
            },
            "-=0.22",
          );
        }

        if (pill) {
          tl.fromTo(
            pill,
            { opacity: 1, visibility: "hidden", clipPath: "inset(0% 100% 0% 0%)" },
            { opacity: 1, visibility: "visible", clipPath: "inset(0% 0% 0% 0%)", duration: 0.2 },
            "-=0.18",
          );
        }
      });

      // 3. Wireframe blueprint converges into Sequence 2 radial sweep & particle burst (2.30s -> 3.05s)
      if (isFinePointer && cursorRef.current) {
        tl.to(cursorRef.current, {
          x: vw * 0.5,
          y: vh * 0.5,
          duration: 0.32,
          ease: "power3.inOut",
        });
      }

      tl.to(
        boxes,
        {
          scale: 0.9,
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.34,
          stagger: 0.04,
          ease: "power3.in",
        },
        "-=0.1",
      ).set(boxes, { visibility: "hidden" });

      if (isFinePointer && cursorRef.current) {
        tl.to(
          cursorRef.current,
          {
            autoAlpha: 0,
            scale: 0.4,
            duration: 0.2,
          },
          "<",
        );
      }

      tl.fromTo(
        "[data-intro-beam]",
        { autoAlpha: 0, scale: 0.4, rotation: -120 },
        {
          autoAlpha: 1,
          scale: 1,
          rotation: 45,
          duration: 0.55,
          ease: "power4.out",
        },
        "-=0.12",
      ).to(
        "[data-intro-beam]",
        {
          autoAlpha: 0,
          scale: 1.5,
          rotation: 160,
          duration: 0.42,
          ease: "power2.in",
        },
        "+=0.05",
      );

      tl.fromTo(
        "[data-intro-particle]",
        { x: 0, y: 0, scale: 0, autoAlpha: 0 },
        {
          x: (_i: number, el: HTMLElement) => Number(el.dataset.px ?? 0),
          y: (_i: number, el: HTMLElement) => Number(el.dataset.py ?? 0),
          scale: 1,
          autoAlpha: 0.85,
          duration: 0.9,
          stagger: 0.018,
          ease: "power3.out",
        },
        "-=0.8",
      );

      // 4. Reveal PORTFOLIO OF DTR & AI DEVELOPER (2.95s -> 4.30s)
      tl.fromTo(
        "[data-intro-title-word]",
        { yPercent: 120, skewY: 6, autoAlpha: 0 },
        {
          yPercent: 0,
          skewY: 0,
          autoAlpha: 1,
          duration: 0.62,
          stagger: 0.075,
          ease: "power4.out",
        },
        "-=0.65",
      )
        .fromTo(
          "[data-intro-role]",
          { clipPath: "inset(0% 50% 0% 50%)", autoAlpha: 0, letterSpacing: "0.4em" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            autoAlpha: 1,
            letterSpacing: "0.24em",
            duration: 0.55,
            ease: "power3.out",
          },
          "-=0.22",
        )
        .fromTo(
          "[data-intro-secondary]",
          { y: 12, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.4,
            ease: "power3.out",
          },
          "-=0.28",
        );

      // Hold identity lockup cleanly before handoff
      tl.to({}, { duration: isFinePointer ? 0.48 : 0.35 });

      // 5. Smooth transition into the Hero (4.35s -> 5.10s)
      tl.add(() => {
        isExitingRef.current = true;
        startExit();
      });

      tl.to("[data-intro-center]", {
        scale: 1.05,
        autoAlpha: 0,
        duration: isFinePointer ? 0.45 : 0.32,
        ease: "power3.in",
      }).to(
        overlay,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          autoAlpha: 0,
          duration: isFinePointer ? 0.72 : 0.48,
          ease: "power4.inOut",
          onComplete: finishIntro,
        },
        "-=0.25",
      );
    }, overlay);
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(failsafeTimer);
      timelineRef.current?.kill();
      ctx?.revert();
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("wheel", preventWheel);
    };
  }, [finishIntro, handleSkip, startExit]);

  if (phase === "complete") {
    return null;
  }

  const titleTokens = PROFILE.intro.title.split(" ");
  const wfLabels = PROFILE.intro.wireframeLabels;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio introduction sequence"
      style={{ clipPath: "inset(0% 0% 0% 0%)", contain: "layout style size" }}
      className="fixed inset-0 z-50 flex touch-none overscroll-none flex-col justify-between overflow-hidden bg-[#080809] p-4 text-text-primary select-none sm:p-8 lg:p-10"
    >
      {/* Top Bar with Skip Intro button */}
      <div className="relative z-30 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary">
          <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]" />
          <span>{PROFILE.identity} {"//"} BUILD.SEQ</span>
        </div>

        <button
          type="button"
          data-intro-skip
          onClick={handleSkip}
          className="cyber-clip-sm inline-flex min-h-[42px] cursor-pointer items-center gap-2 border border-border-accent bg-bg-elevated/95 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-accent transition-colors hover:bg-accent hover:text-bg-primary"
        >
          <span>{PROFILE.intro.skipLabel}</span>
          <span aria-hidden="true" className="hidden text-[10px] opacity-80 sm:inline">
            [ESC]
          </span>
        </button>
      </div>

      {/* Sequence 1 Wireframe Website Construction Blueprint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-20 bottom-14 mx-auto grid max-w-6xl grid-cols-12 grid-rows-6 gap-3 sm:inset-x-8 sm:top-24 sm:gap-4"
      >
        {/* Box 1: Top Navbar Slot */}
        <div
          data-wf-box
          className="wireframe-box relative col-span-12 row-span-1 flex items-center justify-between px-4 opacity-0"
        >
          <WireframeHandles />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
            {wfLabels[0]}
          </span>
          <div data-wf-pill className="flex items-center gap-1.5 opacity-0">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="h-2 w-2 rounded-full bg-white/70" />
            <span className="h-2 w-8 rounded-full bg-white/20" />
          </div>
        </div>

        {/* Box 2: Giant Outlined Display Header Slot */}
        <div
          data-wf-box
          className="wireframe-box relative col-span-12 row-span-2 flex items-center justify-center px-4 opacity-0"
        >
          <WireframeHandles />
          <span className="cyber-outline-text font-display text-2xl font-bold tracking-tight sm:text-5xl">
            {PROFILE.hero.backdropTitle}
          </span>
          <span
            data-wf-pill
            className="absolute top-2 right-3 bg-accent px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-bg-primary opacity-0"
          >
            {wfLabels[1]}
          </span>
        </div>

        {/* Box 3: Central Portrait Stage Slot */}
        <div
          data-wf-box
          className="wireframe-box relative col-span-12 row-span-2 flex items-center justify-center sm:col-span-5 sm:col-start-8 sm:row-span-3 opacity-0"
        >
          <WireframeHandles />
          <div className="h-16 w-16 rounded-full border border-dashed border-accent/60 sm:h-28 sm:w-28" />
          <span
            data-wf-pill
            className="absolute bottom-2 left-3 border border-border-accent bg-bg-primary/90 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-accent opacity-0"
          >
            {wfLabels[2]}
          </span>
        </div>

        {/* Box 4: Left Hero Headline & CTA Slot */}
        <div
          data-wf-box
          className="wireframe-box relative col-span-12 row-span-1 flex flex-col justify-between p-3 sm:col-span-6 sm:row-span-2 sm:row-start-4 sm:p-4 opacity-0"
        >
          <WireframeHandles />
          <div className="space-y-2">
            <div className="h-3 w-28 bg-accent/40" />
            <div className="h-5 w-4/5 bg-white/15" />
            <div className="h-3 w-3/5 bg-white/10" />
          </div>
          <div data-wf-pill className="flex gap-2 opacity-0">
            <span className="h-6 w-24 bg-accent/70" />
            <span className="h-6 w-24 border border-white/30" />
          </div>
          <span className="absolute top-2 right-3 font-mono text-[9px] uppercase tracking-[0.14em] text-text-muted">
            {wfLabels[3]}
          </span>
        </div>
      </div>

      {/* Sequence 2 Radial Sweep, Stardust Particles & Typography Reveal */}
      <div
        data-intro-center
        className="relative z-20 my-auto flex flex-col items-center justify-center text-center"
      >
        {/* Radial orbiting beam */}
        <div
          data-intro-beam
          aria-hidden="true"
          className="pointer-events-none absolute flex h-44 w-44 items-center justify-center opacity-0"
        >
          <div className="h-full w-full rounded-full border border-white/15" />
          <div className="absolute h-0.5 w-24 origin-left translate-x-12 bg-gradient-to-r from-accent to-transparent" />
          <span className="h-3 w-3 rounded-full bg-white shadow-[0_0_24px_rgba(255,255,255,0.9)]" />
        </div>

        {/* Stardust particles */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {INTRO_PARTICLES.map((p, index) => (
            <span
              key={index}
              data-intro-particle
              data-px={p.x}
              data-py={p.y}
              style={{ width: p.size, height: p.size }}
              className={
                p.accent
                  ? "absolute rounded-full bg-accent opacity-0 shadow-[0_0_8px_var(--accent)]"
                  : "absolute rounded-full bg-white/80 opacity-0"
              }
            />
          ))}
        </div>

        <h2 className="relative z-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-display text-4xl font-bold tracking-tight sm:gap-x-5 sm:text-6xl lg:text-7xl">
          {titleTokens.map((word) => (
            <span key={word} className="inline-block overflow-hidden py-1">
              <span
                data-intro-title-word
                className={
                  word === PROFILE.identity
                    ? "inline-block text-accent opacity-0"
                    : "inline-block text-text-primary opacity-0"
                }
              >
                {word}
              </span>
            </span>
          ))}
        </h2>

        <div className="relative z-10 mt-5 flex flex-col items-center gap-3">
          <p
            data-intro-role
            className="border border-border-accent bg-accent/12 px-5 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-accent opacity-0 sm:text-sm"
          >
            {PROFILE.intro.role}
          </p>
          <p
            data-intro-secondary
            className="font-mono text-[11px] uppercase tracking-[0.22em] text-text-secondary opacity-0 sm:text-xs"
          >
            {PROFILE.intro.secondary}
          </p>
        </div>
      </div>

      {/* Subtle Bottom Status */}
      <div className="relative z-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
        <span>{PROFILE.fullName}</span>
        <span>00:05 // INIT</span>
      </div>

      {/* Desktop-only pointer cursor constructing the interface */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-40 hidden -translate-x-1 -translate-y-1 opacity-0 [@media(hover:hover)_and_(pointer:fine)]:block"
      >
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path
            d="M4 3L23 12L14.5 14.8L11.5 23L4 3Z"
            fill="#C6F432"
            stroke="#0B0B0C"
            strokeWidth="1.5"
          />
        </svg>
        <span className="mt-0.5 ml-4 inline-block border border-border-accent bg-bg-primary/95 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
          DTR.CUR
        </span>
      </div>
    </div>
  );
}

function WireframeHandles() {
  return (
    <>
      <span
        data-wf-handle
        className="absolute -top-1 -left-1 h-2 w-2 border border-bg-primary bg-accent opacity-0"
      />
      <span
        data-wf-handle
        className="absolute -top-1 -right-1 h-2 w-2 border border-bg-primary bg-accent opacity-0"
      />
      <span
        data-wf-handle
        className="absolute -bottom-1 -left-1 h-2 w-2 border border-bg-primary bg-accent opacity-0"
      />
      <span
        data-wf-handle
        className="absolute -right-1 -bottom-1 h-2 w-2 border border-bg-primary bg-accent opacity-0"
      />
    </>
  );
}
