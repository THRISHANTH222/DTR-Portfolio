"use client";

import { useEffect, useRef } from "react";
import { AboutIdCard } from "@/components/sections/AboutIdCard";
import { PROFILE } from "@/data/profile";
import { registerGsapPlugins, ScrollTrigger } from "@/lib/gsap";
import { observeSectionActivation } from "@/lib/sectionObserver";
import { useMediaQuery } from "@/lib/useMediaQuery";

/**
 * Reference-aligned About section combining oversized layered typography,
 * verified builder narrative, and the suspended interactive 3D ID card.
 */
export function AboutSection() {
  const { about } = PROFILE;
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)", false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) {
      return;
    }

    return observeSectionActivation(section, () => {
      const gsap = registerGsapPlugins();
      const ctx = gsap.context(() => {
        gsap.fromTo(
          "[data-about-reveal]",
          { y: 28, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.78,
            stagger: 0.08,
            ease: "power4.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: section,
              start: "top 78%",
              once: true,
            },
          },
        );

        gsap.fromTo(
          "[data-about-pillar]",
          { x: -18, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.62,
            stagger: 0.075,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: "[data-about-pillars]",
              start: "top 84%",
              once: true,
            },
          },
        );

        gsap.fromTo(
          "[data-about-card-entry]",
          { y: 36, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            ease: "power4.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: section,
              start: "top 76%",
              once: true,
            },
          },
        );

        gsap.to("[data-about-backdrop]", {
          xPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9,
          },
        });
      }, section);

      ScrollTrigger.refresh();
      return () => ctx.revert();
    });
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="cyber-grid-bg section-defer relative w-full scroll-mt-20 overflow-hidden border-t border-border-subtle bg-bg-primary px-4 py-14 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      {/* Oversized Outlined Backdrop Typography continuing Hero language */}
      <div
        data-about-backdrop
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-0 z-0 flex w-max select-none sm:top-12"
      >
        <span className="cyber-outline-text font-display text-[clamp(4.2rem,14vw,12rem)] font-bold uppercase tracking-[-0.04em] leading-[0.85] whitespace-nowrap">
          {about.backdropWord} {"//"} {about.backdropWord}
        </span>
      </div>

      {/* Atmospheric lime ambient lighting behind right ID card stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[-8%] h-[360px] w-[360px] -translate-y-1/2 rounded-full bg-accent/[0.08] blur-[120px] sm:h-[520px] sm:w-[520px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 sm:gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Narrative & Minimal Focus Pillars */}
        <div className="space-y-8 lg:col-span-7">
          <div className="space-y-4">
            <p
              data-about-reveal
              className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary"
            >
              <span className="text-accent">[{about.index}]</span> {"//"} {about.eyebrow}
            </p>

            <h2
              id="about-heading"
              data-about-reveal
              className="font-display text-5xl font-bold tracking-tight uppercase sm:text-6xl lg:text-7xl lg:leading-[0.92]"
            >
              <span className="block text-text-primary">{about.headingLines[0]}</span>
              <span className="block text-accent">{about.headingLines[1]}</span>
            </h2>

            <div data-about-reveal aria-hidden="true" className="h-0.5 w-14 bg-accent" />

            <p
              data-about-reveal
              className="pt-1 font-display text-lg font-medium text-text-primary sm:text-xl"
            >
              {about.title}
            </p>
          </div>

          <div
            data-about-reveal
            className="max-w-2xl space-y-4 text-sm leading-relaxed text-text-secondary sm:text-base"
          >
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {/* Minimalist Horizontal Hairline Pillars */}
          <dl
            data-about-pillars
            className="max-w-2xl divide-y divide-border-subtle border-y border-border-subtle"
          >
            {about.pillars.map((pillar) => (
              <div
                key={pillar.label}
                data-about-pillar
                className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-12 sm:items-center sm:gap-4"
              >
                <dt className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-accent sm:col-span-4">
                  <span aria-hidden="true" className="h-1.5 w-1.5 bg-accent" />
                  <span>{pillar.label}</span>
                </dt>
                <dd className="text-xs leading-relaxed text-text-primary sm:col-span-8 sm:text-sm">
                  {pillar.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Suspended Interactive 3D ID Card */}
        <div data-about-card-entry className="lg:col-span-5">
          <AboutIdCard />
        </div>
      </div>
    </section>
  );
}
