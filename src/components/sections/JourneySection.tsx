"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CertificateLightbox } from "@/components/ui/CertificateLightbox";
import { JOURNEY_META, JOURNEY_MILESTONES } from "@/data/journey";
import { getJourneyMediaByMilestone, JOURNEY_MEDIA } from "@/data/journey-media";
import { cn } from "@/lib/cn";
import { registerGsapPlugins, ScrollTrigger } from "@/lib/gsap";
import { observeSectionActivation } from "@/lib/sectionObserver";
import { useMediaQuery } from "@/lib/useMediaQuery";

/**
 * SECTION 04 — MY JOURNEY
 * Achievement-focused vertical animated timeline powered by GSAP & ScrollTrigger.
 */
export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineWrapRef = useRef<HTMLDivElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)", false);

  const openMediaById = (mediaId: string) => {
    const idx = JOURNEY_MEDIA.findIndex((item) => item.id === mediaId);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    const timelineWrap = timelineWrapRef.current;
    const lineFill = lineFillRef.current;

    if (!section || !timelineWrap || !lineFill || reducedMotion) {
      return;
    }

    return observeSectionActivation(section, () => {
      const gsap = registerGsapPlugins();
      const ctx = gsap.context(() => {
      // Section header & backdrop drift
      gsap.fromTo(
        "[data-journey-header]",
        { y: 28, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power4.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        },
      );

      gsap.to("[data-journey-backdrop]", {
        xPercent: -9,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.9,
        },
      });

      // Progressive vertical timeline line scrubbed to scroll
      gsap.fromTo(
        lineFill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineWrap,
            start: "top 72%",
            end: "bottom 75%",
            scrub: 0.5,
          },
        },
      );

      // Per-milestone card, node, recognition badge & image parallax animations
      const items = gsap.utils.toArray<HTMLElement>("[data-journey-item]");
      items.forEach((item, index) => {
        const card = item.querySelector<HTMLElement>("[data-journey-card]");
        const node = item.querySelector<HTMLElement>("[data-journey-node]");
        const badge = item.querySelector<HTMLElement>("[data-journey-badge]");
        const media = item.querySelector<HTMLElement>("[data-journey-parallax]");
        const isLeft = index % 2 === 0;

        if (card) {
          gsap.fromTo(
            card,
            {
              x: isLeft ? -28 : 28,
              y: 28,
              rotateY: isLeft ? 5 : -5,
              autoAlpha: 0,
            },
            {
              x: 0,
              y: 0,
              rotateY: 0,
              autoAlpha: 1,
              duration: 0.8,
              ease: "power4.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: item,
                start: "top 82%",
                once: true,
              },
            },
          );
        }

        if (node) {
          gsap.fromTo(
            node,
            { scale: 0.7, borderColor: "rgba(255,255,255,0.22)" },
            {
              scale: 1,
              borderColor: "#C6F432",
              duration: 0.45,
              ease: "back.out(1.8)",
              scrollTrigger: {
                trigger: item,
                start: "top 76%",
                once: true,
              },
            },
          );
        }

        if (badge) {
          gsap.fromTo(
            badge,
            { scale: 0.86, autoAlpha: 0 },
            {
              scale: 1,
              autoAlpha: 1,
              duration: 0.5,
              delay: 0.14,
              ease: "back.out(1.7)",
              clearProps: "transform",
              scrollTrigger: {
                trigger: item,
                start: "top 82%",
                once: true,
              },
            },
          );
        }

        if (media) {
          gsap.fromTo(
            media,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: item,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            },
          );
        }
      });
    }, section);

      ScrollTrigger.refresh();
      return () => ctx.revert();
    });
  }, [reducedMotion]);

  const jumpToMilestone = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "center",
    });
    target.focus({ preventScroll: true });
  };

  return (
    <section
      ref={sectionRef}
      id="journey"
      aria-labelledby="journey-heading"
      className="cyber-grid-bg section-defer relative w-full scroll-mt-20 overflow-hidden border-t border-border-subtle bg-bg-primary px-4 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      {/* Oversized Outlined Backdrop Typography */}
      <div
        data-journey-backdrop
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-0 z-0 flex w-max select-none sm:top-12"
      >
        <span className="cyber-outline-text font-display text-[clamp(4rem,14vw,12rem)] font-bold uppercase tracking-[-0.04em] leading-[0.85] whitespace-nowrap">
          {JOURNEY_META.backdropWord} {"//"} {JOURNEY_META.backdropWord}
        </span>
      </div>

      {/* Subtle atmospheric lime glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-[140px] sm:h-[560px] sm:w-[560px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl space-y-14">
        {/* Section Identity Header */}
        <div className="mx-auto max-w-3xl space-y-4 text-center">
          <p
            data-journey-header
            className="font-mono text-xs uppercase tracking-[0.22em] text-accent"
          >
            {JOURNEY_META.sectionLabel}
          </p>

          <p
            data-journey-header
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-muted"
          >
            {JOURNEY_META.eyebrow}
          </p>

          <h2
            id="journey-heading"
            data-journey-header
            className="font-display text-3xl font-bold tracking-tight text-text-primary uppercase sm:text-5xl lg:text-6xl lg:leading-[0.98]"
          >
            {JOURNEY_META.title}
          </h2>

          <div data-journey-header aria-hidden="true" className="mx-auto h-0.5 w-14 bg-accent" />

          <p
            data-journey-header
            className="mx-auto max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base"
          >
            {JOURNEY_META.subtitle}
          </p>

          {/* Accessible Quick Milestone Jump Strip */}
          <nav
            data-journey-header
            aria-label="Jump to milestone"
            className="flex flex-wrap items-center justify-center gap-2 pt-2"
          >
            {JOURNEY_MILESTONES.map((milestone) => (
              <button
                key={milestone.id}
                type="button"
                onClick={() => jumpToMilestone(milestone.id)}
                className="cyber-clip-sm cursor-pointer border border-border-strong bg-bg-elevated px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary transition-colors hover:border-accent hover:text-accent"
              >
                {milestone.index}
              </button>
            ))}
          </nav>
        </div>

        {/* Vertical Animated Achievement Timeline */}
        <div ref={timelineWrapRef} className="relative">
          {/* Base Timeline Track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-2 left-4 w-px bg-white/10 sm:left-6 lg:left-1/2 lg:-translate-x-1/2"
          />

          {/* Scroll-Driven Progressive Lime Fill Line */}
          <div
            ref={lineFillRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-2 left-4 w-[2px] -translate-x-[0.5px] origin-top bg-accent shadow-[0_0_16px_var(--accent)] sm:left-6 lg:left-1/2 lg:-translate-x-1/2"
            style={{ transform: reducedMotion ? "scaleY(1)" : undefined }}
          />

          <ol className="relative space-y-10 sm:space-y-14 lg:space-y-16">
            {JOURNEY_MILESTONES.map((milestone, index) => {
              const isLeft = index % 2 === 0;
              const milestoneMedia = getJourneyMediaByMilestone(milestone.id);
              const primaryMedia = milestoneMedia[0] ?? null;

              return (
                <li
                  key={milestone.id}
                  id={milestone.id}
                  tabIndex={-1}
                  data-journey-item
                  className="relative grid grid-cols-1 items-center pl-11 outline-none sm:pl-14 lg:grid-cols-2 lg:gap-16 lg:pl-0"
                  style={{ perspective: "1000px" }}
                >
                  {/* Central / Rail Milestone Node */}
                  <div
                    data-journey-node
                    aria-hidden="true"
                    className="absolute top-6 left-4 z-20 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-2 border-border-strong bg-bg-primary font-mono text-[10px] font-bold tracking-[0.1em] text-accent shadow-[0_0_20px_rgba(11,11,12,0.95)] sm:left-6 lg:top-1/2 lg:left-1/2 lg:h-10 lg:w-10 lg:-translate-y-1/2 lg:text-xs"
                  >
                    {milestone.index}
                  </div>

                  {/* Opposite-Side Oversized Editorial Index (Desktop Balance) */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "hidden select-none lg:flex lg:flex-col",
                      isLeft
                        ? "lg:col-start-2 lg:items-start lg:pl-8"
                        : "lg:col-start-1 lg:row-start-1 lg:items-end lg:pr-8",
                    )}
                  >
                    <span className="cyber-outline-accent font-display text-7xl font-bold leading-none tracking-tighter">
                      {milestone.index}
                    </span>
                    <span className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-text-muted">
                      {milestone.recognition}
                    </span>
                  </div>

                  {/* Achievement Card */}
                  <div
                    data-journey-card
                    className={cn(
                      "relative",
                      isLeft
                        ? "lg:col-start-1 lg:row-start-1 lg:pr-8"
                        : "lg:col-start-2 lg:pl-8",
                    )}
                  >
                    {/* Desktop Horizontal Connector Tick */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute top-1/2 hidden h-px w-8 -translate-y-1/2 bg-border-accent/60 lg:block",
                        isLeft ? "right-0" : "left-0",
                      )}
                    />

                    <article className="cyber-clip group relative overflow-hidden border border-border-strong/75 bg-gradient-to-b from-[#15151a] via-[#101014] to-[#0c0c0f] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.72)] transition-colors duration-300 hover:border-accent/65 sm:p-7">
                      {/* Top-right subtle radial highlight */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-accent/[0.06] blur-3xl transition-opacity duration-300 group-hover:bg-accent/[0.11]"
                      />

                      <div className="relative z-10 space-y-5">
                        {/* Header: Event Logo / Fallback Emblem + Prominent Recognition Badge */}
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            {milestone.eventLogoPath ? (
                              <div className="relative h-11 w-11 overflow-hidden border border-border-strong bg-bg-primary p-1.5">
                                <Image
                                  src={milestone.eventLogoPath}
                                  alt={`${milestone.eventTitle} logo`}
                                  fill
                                  sizes="44px"
                                  className="object-contain"
                                />
                              </div>
                            ) : (
                              <div
                                aria-hidden="true"
                                className="flex h-11 w-11 items-center justify-center border border-border-accent/60 bg-bg-primary font-mono text-xs font-bold tracking-[0.14em] text-accent"
                              >
                                {milestone.monogram}
                              </div>
                            )}
                            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
                              MILESTONE // {milestone.index}
                            </div>
                          </div>

                          <span
                            data-journey-badge
                            className="cyber-clip-sm inline-flex items-center border border-accent bg-accent px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-bg-primary shadow-[0_0_24px_rgba(198,244,50,0.25)]"
                          >
                            {milestone.recognition}
                          </span>
                        </div>

                        {/* Oversized Event Title & Verified Metadata */}
                        <div className="space-y-2.5">
                          <h3 className="font-display text-xl font-bold tracking-tight text-text-primary uppercase sm:text-2xl lg:text-[1.65rem] lg:leading-[1.12]">
                            {milestone.eventTitle}
                          </h3>

                          {(milestone.organizer ||
                            milestone.eventSubtitle ||
                            milestone.associatedTeam ||
                            milestone.associatedProject) && (
                            <div className="flex flex-wrap gap-2">
                              {milestone.organizer ? (
                                <Badge tone="outline">Organizer: {milestone.organizer}</Badge>
                              ) : null}
                              {milestone.eventSubtitle ? (
                                <Badge tone="outline">Event: {milestone.eventSubtitle}</Badge>
                              ) : null}
                              {milestone.associatedTeam ? (
                                <Badge tone="accent">Team: {milestone.associatedTeam}</Badge>
                              ) : null}
                              {milestone.associatedProject ? (
                                <Badge tone="accent">
                                  Project: {milestone.associatedProject.name}
                                </Badge>
                              ) : null}
                            </div>
                          )}
                        </div>

                        {/* Concise Verified Event Description */}
                        <p className="text-sm leading-relaxed text-text-secondary">
                          {milestone.description}
                        </p>

                        {/* Event Photograph / Associated Project Preview */}
                        {milestone.eventPhotoPath ? (
                          <div className="cyber-clip-sm relative aspect-[16/9] w-full overflow-hidden border border-border-subtle bg-[#070708]">
                            <div data-journey-parallax className="relative h-[114%] w-full -top-[7%]">
                              <Image
                                src={milestone.eventPhotoPath}
                                alt={`${milestone.eventTitle} photograph`}
                                fill
                                sizes="(max-width: 1024px) 90vw, 520px"
                                className="object-cover"
                              />
                            </div>
                          </div>
                        ) : milestone.associatedProject?.imagePath ? (
                          <div className="flex flex-col gap-3 border border-border-subtle bg-bg-primary/70 p-3 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-3.5">
                              <div className="relative h-16 w-12 shrink-0 overflow-hidden border border-border-strong bg-[#070708]">
                                <div data-journey-parallax className="relative h-[112%] w-full -top-[6%]">
                                  <Image
                                    src={milestone.associatedProject.imagePath}
                                    alt={milestone.associatedProject.name}
                                    fill
                                    sizes="48px"
                                    className="object-cover"
                                  />
                                </div>
                              </div>
                              <div>
                                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                                  Associated Project
                                </p>
                                <p className="font-display text-sm font-semibold text-text-primary">
                                  {milestone.associatedProject.name}
                                </p>
                              </div>
                            </div>

                            {milestone.associatedProject.href ? (
                              <a
                                href={milestone.associatedProject.href}
                                className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary transition-colors hover:text-accent"
                              >
                                View in Projects ↗
                              </a>
                            ) : null}
                          </div>
                        ) : null}

                        {/* Integrated Milestone Media Archive */}
                        {primaryMedia ? (
                          <div
                            data-journey-media-archive={milestone.id}
                            className="border border-border-strong/75 bg-bg-primary/75 p-3 transition-colors duration-200 hover:border-border-accent/70 sm:p-3.5"
                          >
                            <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-border-subtle/80 pb-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                              <span className="text-text-secondary">
                                MEDIA ARCHIVE <span className="text-accent">{"//"} {milestone.index}</span>
                              </span>
                              <span className="border border-border-accent/60 bg-accent/10 px-2 py-0.5 text-accent">
                                {String(milestoneMedia.length).padStart(2, "0")}{" "}
                                {milestoneMedia.length === 1 ? "ITEM" : "ITEMS"}
                              </span>
                            </div>

                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                              <div className="flex min-w-0 items-center gap-3">
                                <button
                                  type="button"
                                  onClick={() => openMediaById(primaryMedia.id)}
                                  aria-label={`Open ${primaryMedia.caption} in lightbox`}
                                  className="group/thumb relative h-16 w-24 shrink-0 cursor-pointer overflow-hidden border border-border-strong bg-[#070708] p-1 transition-colors hover:border-accent sm:h-[4.25rem] sm:w-28"
                                >
                                  <Image
                                    src={primaryMedia.imagePath}
                                    alt={primaryMedia.imageAlt}
                                    width={primaryMedia.width}
                                    height={primaryMedia.height}
                                    loading="lazy"
                                    sizes="112px"
                                    className="h-full w-full object-contain transition-transform duration-300 group-hover/thumb:scale-[1.04]"
                                  />
                                </button>

                                <div className="min-w-0 space-y-1">
                                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent">
                                    {primaryMedia.mediaType}
                                  </p>
                                  <p className="line-clamp-2 text-xs leading-snug text-text-primary">
                                    {primaryMedia.title}
                                  </p>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => openMediaById(primaryMedia.id)}
                                className="cyber-clip-sm shrink-0 cursor-pointer border border-border-strong bg-bg-elevated px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-text-primary transition-colors hover:border-accent hover:bg-accent hover:text-bg-primary"
                              >
                                {primaryMedia.actionLabel} ↗
                              </button>
                            </div>
                          </div>
                        ) : milestone.id !== "journey-05" ? (
                          <div className="flex items-center justify-between gap-3 border border-dashed border-white/12 bg-bg-primary/45 px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
                            <span>MEDIA ARCHIVE // {milestone.index} · 00 ITEMS</span>
                            <span className="truncate text-right">{milestone.assetStatusNote}</span>
                          </div>
                        ) : null}

                        {/* Verified Certificate Link (rendered strictly when URL exists) */}
                        {milestone.certificateUrl ? (
                          <div className="pt-1">
                            <Button
                              href={milestone.certificateUrl}
                              external
                              variant="secondary"
                              size="sm"
                            >
                              View Certificate ↗
                            </Button>
                          </div>
                        ) : null}
                      </div>
                    </article>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <CertificateLightbox
        items={JOURNEY_MEDIA}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
