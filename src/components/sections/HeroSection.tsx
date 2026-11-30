"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useIntro } from "@/components/intro/IntroContext";
import { HeroParticles } from "@/components/sections/HeroParticles";
import { HeroPortraitStage } from "@/components/sections/HeroPortraitStage";
import { Button } from "@/components/ui/Button";
import { StatusIndicator } from "@/components/ui/StatusIndicator";
import { PROFILE } from "@/data/profile";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Reference-faithful Hero composition combining:
 * - Sequence 1: Giant outlined AI DEVELOPER display backdrop & bold DTR block
 * - Sequence 2: Ambient stardust particles
 * - Sequence 3: Large central open portrait with moving DONDAPATI THRISHANTH REDDY behind it
 *               and localized robotic cursor reveal on the portrait.
 */
export function HeroSection() {
  const { phase } = useIntro();
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const hasAnimatedEntranceRef = useRef(false);

  const { availability, hero, identity, resume, role } = PROFILE;

  // Synchronized Hero entrance transition out of the Intro curtain
  useEffect(() => {
    if (phase === "playing" || hasAnimatedEntranceRef.current) {
      return;
    }

    hasAnimatedEntranceRef.current = true;
    if (prefersReducedMotion()) {
      return;
    }

    const section = sectionRef.current;
    if (!section) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-outline]",
        { yPercent: -18, autoAlpha: 0 },
        {
          yPercent: 0,
          autoAlpha: 1,
          duration: 0.95,
          ease: "power4.out",
          clearProps: "transform",
        },
      );

      gsap.fromTo(
        "[data-hero-portrait]",
        { y: 42, scale: 0.95, autoAlpha: 0 },
        {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 0.95,
          ease: "power4.out",
          clearProps: "transform",
        },
      );

      gsap.fromTo(
        "[data-hero-marquee-wrap]",
        { autoAlpha: 0, scale: 0.97 },
        {
          autoAlpha: 1,
          scale: 1,
          duration: 0.85,
          delay: 0.12,
          ease: "power3.out",
        },
      );

      gsap.fromTo(
        "[data-hero-stagger]",
        { y: 24, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.72,
          stagger: 0.08,
          delay: 0.1,
          ease: "power3.out",
          clearProps: "transform",
        },
      );
    }, section);

    return () => ctx.revert();
  }, [phase]);

  // Continuous horizontal motion for DONDAPATI THRISHANTH REDDY behind the portrait + scroll parallax
  useEffect(() => {
    if (phase === "playing" || prefersReducedMotion()) {
      return;
    }

    const section = sectionRef.current;
    const track = marqueeTrackRef.current;
    if (!section || !track) {
      return;
    }

    let cancelled = false;
    let ctx: gsap.Context | undefined;

    void import("@/lib/gsap").then(({ registerGsapPlugins, ScrollTrigger }) => {
      if (cancelled) return;
      registerGsapPlugins();

      ctx = gsap.context(() => {
        const marqueeTween = gsap.to(track, {
          xPercent: -50,
          duration: 24,
          ease: "none",
          repeat: -1,
        });

        gsap.to("[data-hero-outline]", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });

        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom top",
          onUpdate: (self) => {
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 600, 2.2);
            marqueeTween.timeScale(boost);
          },
        });
      }, section);

      if (phase === "complete") {
        ScrollTrigger.refresh();
      }
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [phase]);

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-heading"
      className="cyber-grid-bg relative flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between overflow-hidden bg-bg-primary px-4 pt-3 pb-6 sm:px-8 sm:pt-8 sm:pb-12 lg:px-12"
    >
      {/* Ambient Sequence 2 particle field */}
      <HeroParticles />

      {/* Giant Outlined Backdrop Word (Sequence 1 reference) */}
      <div
        data-hero-outline
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-12 z-[2] flex justify-center overflow-hidden select-none sm:top-6"
      >
        <span className="cyber-outline-text font-display text-[clamp(3.2rem,14.5vw,13.5rem)] font-bold uppercase tracking-[-0.04em] leading-[0.84] whitespace-nowrap">
          {hero.backdropTitle}
        </span>
      </div>

      {/* Top Corner Floating Micro-Copy (Sequence 3 reference) */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl items-start justify-between gap-4">
        <div data-hero-stagger className="space-y-1">
          <StatusIndicator label={`${availability.label} // ${role.toUpperCase()}`} status={availability.status} />
          <p className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted sm:block">
            {hero.cornerLeft.join(" ")}
          </p>
        </div>

        <div
          data-hero-stagger
          className="hidden text-right font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary sm:block"
        >
          <p className="text-accent">{hero.cornerRightDesktop[0]}</p>
          <p>{hero.cornerRightDesktop[1]}</p>
        </div>
      </div>

      {/* Central Stage: Giant Moving Full Name Behind Open Portrait */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-7xl flex-col items-center justify-center pt-4 pb-2 lg:pt-2">
        {/* Moving Full Name Band Behind Portrait (Sequence 3) */}
        <div
          data-hero-marquee-wrap
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[36%] z-[3] -translate-y-1/2 overflow-hidden select-none sm:top-[38%]"
        >
          <div ref={marqueeTrackRef} className="flex w-max items-center">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center">
                <span className="hero-marquee-text font-display text-[clamp(3rem,10.5vw,8.5rem)] font-bold uppercase tracking-[-0.03em] leading-none whitespace-nowrap">
                  {hero.marqueeText}
                </span>
                <span className="mx-6 font-display text-[clamp(2.5rem,8vw,6rem)] text-accent sm:mx-10">
                  ✦
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Central Open Portrait with Localized Robotic Cursor Reveal */}
        <div className="relative z-10 w-full">
          <HeroPortraitStage />
        </div>

        {/* Touch device scan hint */}
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-accent sm:hidden">
          {hero.cornerRightTouch.join(" ")}
        </p>
      </div>

      {/* Bottom Foreground Editorial & Action Anchor */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col justify-between gap-4 border-t border-border-subtle/80 pt-3.5 sm:gap-6 sm:pt-5 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-2 sm:space-y-3">
          <div data-hero-stagger className="flex flex-wrap items-center gap-3">
            <span className="bg-accent px-2.5 py-0.5 font-display text-sm font-bold tracking-[0.12em] text-bg-primary uppercase sm:text-base">
              {identity}.
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
              {PROFILE.fullName}
            </span>
          </div>

          <h1
            id="hero-heading"
            data-hero-stagger
            className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-[3.5rem] lg:leading-[0.98]"
          >
            {hero.headlineLines.map((line, index) => (
              <span
                key={line}
                className={
                  index === hero.headlineLines.length - 1 ? "text-accent" : "text-text-primary"
                }
              >
                {line}
                {index < hero.headlineLines.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>

          <p
            data-hero-stagger
            className="max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base"
          >
            {hero.summary}
          </p>
        </div>

        <div
          data-hero-stagger
          className="flex flex-col gap-3 sm:flex-row sm:items-center lg:shrink-0"
        >
          <Button href={hero.primaryCta.href} variant="primary" size="lg">
            {hero.primaryCta.label}
            <span aria-hidden="true">→</span>
          </Button>
          <Button
            href={resume.href}
            download={resume.fileName}
            variant="secondary"
            size="lg"
          >
            {hero.secondaryCta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
