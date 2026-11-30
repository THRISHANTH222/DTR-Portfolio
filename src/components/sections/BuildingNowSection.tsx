"use client";

import { useEffect, useRef } from "react";
import { Badge } from "@/components/ui/Badge";
import { StatusIndicator } from "@/components/ui/StatusIndicator";
import { BUILDING_NOW, BUILDING_NOW_META } from "@/data/building-now";
import { cn } from "@/lib/cn";
import { registerGsapPlugins, ScrollTrigger } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/useMediaQuery";
import type { BuildingNowItem } from "@/types/portfolio";

/**
 * Architectural engineering blueprint inside each active build card.
 * Renders a distinct structural topology per build (habit loop vs. RAG retrieval pipeline).
 */
function WorkspaceBlueprint({ item }: { item: BuildingNowItem }) {
  if (item.variant === "practice-loop") {
    return (
      <div className="relative overflow-hidden border border-border-subtle bg-bg-primary/85 p-3.5 sm:p-4">
        <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
          <span>{item.architectureLabel}</span>
          <span className="text-accent">LOOP // 04 NODES</span>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {item.stages.map((stage, idx) => (
            <div
              key={stage.code}
              data-building-node
              className="group/node flex items-center justify-between border border-border-subtle bg-bg-elevated/90 px-3 py-2.5 transition-colors duration-200 hover:border-border-accent hover:bg-accent/[0.06]"
            >
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center border border-border-accent bg-accent/10 font-mono text-[10px] font-semibold text-accent">
                  {stage.code}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-text-primary">
                  {stage.label}
                </span>
              </div>
              <span
                aria-hidden="true"
                className="font-mono text-[10px] text-text-muted transition-transform duration-200 group-hover/node:translate-x-0.5 group-hover/node:text-accent"
              >
                {idx === item.stages.length - 1 ? "↺" : "→"}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="cyber-scanlines relative overflow-hidden border border-border-strong/70 bg-[#09090B] p-3.5 sm:p-4">
      <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
        <span>{item.architectureLabel}</span>
        <span className="text-accent">PIPE // FASTAPI + EDGE AI</span>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-4">
        {item.stages.map((stage, idx) => (
          <div
            key={stage.code}
            data-building-node
            className="group/node relative flex flex-col justify-between gap-1.5 border border-border-subtle bg-bg-elevated/85 p-2.5 transition-colors duration-200 hover:border-accent/60 hover:bg-accent/[0.05]"
          >
            <div className="flex items-center justify-between gap-1">
              <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-accent">
                {stage.code}
              </span>
              {idx < item.stages.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="font-mono text-[10px] text-text-muted transition-colors group-hover/node:text-accent"
                >
                  <span className="sm:hidden">↓</span>
                  <span className="hidden sm:inline">→</span>
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]"
                />
              )}
            </div>
            <p className="font-mono text-[11px] leading-snug text-text-primary">{stage.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Distinct active engineering build card tailored to an R&D workspace aesthetic.
 */
function ActiveBuildCard({ item }: { item: BuildingNowItem }) {
  const isPracticeLoop = item.variant === "practice-loop";

  return (
    <article
      data-building-card
      className={cn(
        "cyber-clip group relative flex h-full flex-col justify-between overflow-hidden border transition-all duration-300 md:hover:-translate-y-1",
        isPracticeLoop
          ? "border-border-strong bg-bg-elevated/95 hover:border-accent/70 hover:shadow-[0_24px_70px_rgba(0,0,0,0.75),0_0_32px_rgba(198,244,50,0.08)]"
          : "border-border-subtle border-l-2 border-l-accent bg-[#0E0F12]/95 hover:border-border-strong hover:border-l-accent hover:shadow-[0_24px_70px_rgba(0,0,0,0.8),0_0_36px_rgba(198,244,50,0.1)] lg:mt-6",
      )}
    >
      {/* Top Edge Rail / Surface Detail (distinct per card) */}
      {isPracticeLoop ? (
        <div
          aria-hidden="true"
          className="h-0.5 w-full bg-gradient-to-r from-accent via-accent/60 to-transparent"
        />
      ) : (
        <div className="flex items-center justify-between border-b border-border-subtle/80 bg-bg-primary/70 px-5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted sm:px-7">
          <span>RUNTIME // RAG + VECTOR INDEX</span>
          <span className="text-accent">SYS-DEV // {item.number}</span>
        </div>
      )}

      {/* Corner Framing Brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 border-t border-r border-accent/60 transition-colors group-hover:border-accent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-accent/60 transition-colors group-hover:border-accent"
      />

      {/* Oversized Outlined Index Number */}
      <span
        aria-hidden="true"
        className="cyber-outline-accent pointer-events-none absolute top-10 right-5 select-none font-display text-6xl font-bold leading-none opacity-45 transition-opacity duration-300 group-hover:opacity-80 sm:text-7xl"
      >
        {item.number}
      </span>

      <div className="relative z-10 flex flex-1 flex-col justify-between gap-6 p-5 sm:p-7">
        <div className="space-y-5">
          {/* Project Number, Lab Tag & Live In-Progress Status */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pr-12 sm:pr-16">
            <div className="flex flex-wrap items-center gap-2">
              <span className="border border-border-accent bg-accent/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                PROJECT // {item.number}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
                {item.workspaceTag}
              </span>
            </div>

            <span className="inline-flex items-center gap-2 border border-border-accent/80 bg-bg-primary/90 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-accent">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-65" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {item.status}
            </span>
          </div>

          {/* Category + Title + Tagline + Description */}
          <div className="space-y-2.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary">
              {item.category}
            </p>

            <h3 className="font-display text-2xl font-bold tracking-tight text-text-primary transition-colors group-hover:text-white sm:text-3xl">
              {item.title}
            </h3>

            <p className="border-l-2 border-accent pl-3 font-display text-sm font-medium tracking-tight text-accent sm:text-base">
              {item.tagline}
            </p>

            <p className="pt-1 text-sm leading-relaxed text-text-secondary">{item.description}</p>
          </div>

          {/* Distinct Workspace Schematic Blueprint */}
          <WorkspaceBlueprint item={item} />

          {/* Verified Active Capabilities / Features */}
          <div className="space-y-2.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
              Capabilities & Active Scope
            </p>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {item.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2 border border-border-subtle/80 bg-bg-primary/50 px-3 py-1.5 text-xs text-text-secondary transition-colors duration-200 hover:border-border-strong hover:text-text-primary"
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-accent/85" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Technology Tags & Honest Workspace Status Footer */}
        <div className="space-y-3 border-t border-border-subtle pt-4">
          <div className="flex flex-wrap gap-1.5">
            {item.technologies.map((tech) => (
              <Badge key={tech} tone={isPracticeLoop ? "neutral" : "outline"}>
                {tech}
              </Badge>
            ))}
          </div>

          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
            {item.workspaceNote}
          </p>
        </div>
      </div>
    </article>
  );
}

/**
 * SECTION 07 — BUILDING NOW
 * Active engineering workspace showcasing live systems currently in development.
 */
export function BuildingNowSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)", false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) {
      return;
    }

    const gsap = registerGsapPlugins();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-building-header]",
        { y: 26, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        },
      );

      gsap.to("[data-building-backdrop]", {
        xPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.9,
        },
      });

      gsap.fromTo(
        "[data-building-card]",
        { y: 34, autoAlpha: 0, scale: 0.97 },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: "power4.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "[data-building-grid]",
            start: "top 82%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        "[data-building-node]",
        { y: 12, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.48,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "[data-building-grid]",
            start: "top 76%",
            once: true,
          },
        },
      );
    }, section);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="building"
      aria-labelledby="building-heading"
      className="cyber-grid-bg relative w-full scroll-mt-20 overflow-hidden border-t border-border-subtle bg-bg-primary px-4 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* Outlined Architectural Watermark matching Hero / About / Journey language */}
      <div
        data-building-backdrop
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-0 z-0 flex w-max select-none sm:top-12"
      >
        <span className="cyber-outline-text font-display text-[clamp(3.6rem,13vw,11rem)] font-bold uppercase tracking-[-0.04em] leading-[0.85] whitespace-nowrap">
          {BUILDING_NOW_META.backdropWord} {"//"} {BUILDING_NOW_META.backdropWord}
        </span>
      </div>

      {/* Subtle Ambient Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 h-[340px] w-[340px] rounded-full bg-accent/[0.06] blur-[120px] sm:h-[460px] sm:w-[460px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl space-y-10 sm:space-y-12">
        {/* Section Identity & Engineering Workspace Banner */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-3.5">
            <p
              data-building-header
              className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary"
            >
              <span className="text-accent">[{BUILDING_NOW_META.index}]</span> {"//"}{" "}
              {BUILDING_NOW_META.eyebrow}
            </p>

            <h2
              id="building-heading"
              data-building-header
              className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-[3.25rem] lg:leading-[1.02]"
            >
              {BUILDING_NOW_META.title}
            </h2>

            <div data-building-header aria-hidden="true" className="h-0.5 w-14 bg-accent" />

            <p
              data-building-header
              className="max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base"
            >
              {BUILDING_NOW_META.subtitle}
            </p>
          </div>

          <div data-building-header className="shrink-0">
            <StatusIndicator label={BUILDING_NOW_META.statusBanner} status="building" />
          </div>
        </div>

        {/* Active Engineering Builds Grid (02 Distinct Workbench Cards) */}
        <div
          data-building-grid
          className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-8"
        >
          {BUILDING_NOW.map((item) => (
            <ActiveBuildCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
