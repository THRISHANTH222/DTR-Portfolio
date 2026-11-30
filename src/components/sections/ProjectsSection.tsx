"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PROJECTS, PROJECTS_META } from "@/data/projects";
import { cn } from "@/lib/cn";
import { registerGsapPlugins, ScrollTrigger } from "@/lib/gsap";
import { observeSectionActivation } from "@/lib/sectionObserver";
import { useMediaQuery } from "@/lib/useMediaQuery";
import type { ProjectCategory } from "@/types/portfolio";

type FilterOption = "ALL" | ProjectCategory;

const FILTER_OPTIONS: { value: FilterOption; label: string }[] = [
  { value: "ALL", label: PROJECTS_META.allFilterLabel },
  { value: "Agentic Applications", label: "Agentic Applications" },
  { value: "AI Applications", label: "AI Applications" },
];

/**
 * Signed circular offset in [-floor(len/2), +ceil(len/2)] for endless 3D deck rotation.
 */
function getCircularOffset(index: number, activeIndex: number, length: number): number {
  if (length <= 1) return 0;
  let diff = index - activeIndex;
  const half = length / 2;
  if (diff > half) diff -= length;
  if (diff < -half) diff += length;
  return diff;
}

/**
 * Reference-faithful 3D stacked project showcase with layered scroll entrance,
 * perspective depth, left/right navigation, keyboard arrows, and mobile swipe.
 */
export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const didSwipeRef = useRef(false);
  const hasEnteredRef = useRef(false);

  const [filter, setFilter] = useState<FilterOption>("ALL");
  const [activeIndex, setActiveIndex] = useState(0);

  const isDesktop = useMediaQuery("(min-width: 768px)", true);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)", false);

  const visibleProjects = useMemo(() => {
    if (filter === "ALL") return PROJECTS;
    return PROJECTS.filter((project) => project.category === filter);
  }, [filter]);

  const safeActiveIndex =
    visibleProjects.length > 0 ? activeIndex % visibleProjects.length : 0;

  const goPrev = useCallback(() => {
    if (visibleProjects.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + visibleProjects.length) % visibleProjects.length);
  }, [visibleProjects.length]);

  const goNext = useCallback(() => {
    if (visibleProjects.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % visibleProjects.length);
  }, [visibleProjects.length]);

  const handleFilterChange = (nextFilter: FilterOption) => {
    setFilter(nextFilter);
    setActiveIndex(0);
  };

  // Helper returning target 3D deck transform for a given offset
  const getCardPose = useCallback(
    (offset: number) => {
      const abs = Math.abs(offset);
      const sign = offset === 0 ? 0 : offset > 0 ? 1 : -1;

      if (offset === 0) {
        return {
          x: 0,
          y: 0,
          z: 60,
          rotateY: 0,
          rotateZ: 0,
          scale: 1,
          opacity: 1,
          zIndex: 40,
        };
      }

      if (abs === 1) {
        return isDesktop
          ? {
              x: sign * 300,
              y: 12,
              z: -140,
              rotateY: -sign * 20,
              rotateZ: sign * 2,
              scale: 0.85,
              opacity: 0.5,
              zIndex: 30,
            }
          : {
              x: sign * 24,
              y: 14,
              z: -120,
              rotateY: -sign * 10,
              rotateZ: sign * 2,
              scale: 0.93,
              opacity: 0.28,
              zIndex: 30,
            };
      }

      if (abs === 2) {
        return isDesktop
          ? {
              x: sign * 510,
              y: 26,
              z: -280,
              rotateY: -sign * 28,
              rotateZ: sign * 3.5,
              scale: 0.7,
              opacity: 0.22,
              zIndex: 20,
            }
          : {
              x: sign * 42,
              y: 24,
              z: -220,
              rotateY: -sign * 16,
              rotateZ: sign * 3,
              scale: 0.86,
              opacity: 0.12,
              zIndex: 20,
            };
      }

      return {
        x: sign * (isDesktop ? 620 : 120),
        y: 32,
        z: -380,
        rotateY: -sign * 34,
        rotateZ: sign * 4,
        scale: 0.58,
        opacity: 0,
        zIndex: 10,
      };
    },
    [isDesktop],
  );

  // Layered overlapping card entrance on scroll into viewport
  useEffect(() => {
    const section = sectionRef.current;
    const deck = deckRef.current;
    if (!section || !deck || reducedMotion) {
      hasEnteredRef.current = true;
      return;
    }

    return observeSectionActivation(
      section,
      () => {
        const gsap = registerGsapPlugins();
        const ctx = gsap.context(() => {
          const cards = gsap.utils.toArray<HTMLElement>("[data-project-card]");
          if (cards.length === 0) return;

          gsap.fromTo(
            "[data-projects-header]",
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                once: true,
              },
            },
          );

          gsap.fromTo(
            cards,
            {
              xPercent: -50,
              yPercent: -50,
              x: 0,
              y: 56,
              z: -240,
              rotateY: 0,
              rotateZ: (i: number) => (i - Math.floor(cards.length / 2)) * 3.5,
              scale: 0.8,
              opacity: 0,
            },
            {
              xPercent: -50,
              yPercent: -50,
              x: (i: number) => getCardPose(getCircularOffset(i, 0, cards.length)).x,
              y: (i: number) => getCardPose(getCircularOffset(i, 0, cards.length)).y,
              z: (i: number) => getCardPose(getCircularOffset(i, 0, cards.length)).z,
              rotateY: (i: number) => getCardPose(getCircularOffset(i, 0, cards.length)).rotateY,
              rotateZ: (i: number) => getCardPose(getCircularOffset(i, 0, cards.length)).rotateZ,
              scale: (i: number) => getCardPose(getCircularOffset(i, 0, cards.length)).scale,
              opacity: (i: number) => getCardPose(getCircularOffset(i, 0, cards.length)).opacity,
              duration: 0.9,
              stagger: 0.055,
              ease: "power4.out",
              scrollTrigger: {
                trigger: deck,
                start: "top 82%",
                once: true,
                onEnter: () => {
                  hasEnteredRef.current = true;
                },
              },
            },
          );
        }, section);

        ScrollTrigger.refresh();
        return () => ctx.revert();
      },
      "650px 0px",
    );
  }, [getCardPose, reducedMotion]);

  // Smooth GSAP 3D deck transition whenever active card, filter, or breakpoint updates
  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;
    if (!reducedMotion && !hasEnteredRef.current && safeActiveIndex === 0 && filter === "ALL") {
      return;
    }

    const gsap = registerGsapPlugins();
    const cards = deck.querySelectorAll<HTMLElement>("[data-project-card]");

    cards.forEach((card, index) => {
      const offset = getCircularOffset(index, safeActiveIndex, visibleProjects.length);
      const pose = getCardPose(offset);
      card.style.zIndex = String(pose.zIndex);

      if (reducedMotion) {
        gsap.set(card, {
          xPercent: -50,
          yPercent: -50,
          x: pose.x,
          y: pose.y,
          z: pose.z,
          rotateY: pose.rotateY,
          rotateZ: pose.rotateZ,
          scale: pose.scale,
          opacity: pose.opacity,
        });
      } else if (hasEnteredRef.current || safeActiveIndex !== 0 || filter !== "ALL") {
        gsap.to(card, {
          xPercent: -50,
          yPercent: -50,
          x: pose.x,
          y: pose.y,
          z: pose.z,
          rotateY: pose.rotateY,
          rotateZ: pose.rotateZ,
          scale: pose.scale,
          opacity: pose.opacity,
          duration: 0.62,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    });
  }, [filter, getCardPose, reducedMotion, safeActiveIndex, visibleProjects.length]);

  // Keyboard Left / Right navigation when deck region is interacted with
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  // Mobile & pointer horizontal swipe gesture
  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    didSwipeRef.current = false;
    swipeStartRef.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!swipeStartRef.current) return;
    const dx = event.clientX - swipeStartRef.current.x;
    const dy = event.clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;

    // Trigger only when horizontal swipe clearly exceeds vertical scroll intent
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      didSwipeRef.current = true;
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const activeProject = visibleProjects[safeActiveIndex] ?? visibleProjects[0];

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="section-defer relative w-full scroll-mt-20 overflow-hidden border-t border-border-subtle bg-bg-primary px-4 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* Ambient lime stage glow echoing reference depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.07] blur-[120px] sm:h-[560px] sm:w-[680px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl space-y-10">
        {/* Centered Reference-Style Section Header */}
        <div data-projects-header className="mx-auto max-w-2xl space-y-4 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary">
            <span className="text-accent">[{PROJECTS_META.index}]</span> {"//"}{" "}
            {PROJECTS_META.eyebrow}
          </p>
          <h2
            id="projects-heading"
            className="font-display text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl"
          >
            {PROJECTS_META.title}
          </h2>
          <div aria-hidden="true" className="mx-auto h-0.5 w-14 bg-accent" />
          <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
            {PROJECTS_META.subtitle}
          </p>

          {/* Category Filter Tabs (including dedicated Agentic Applications category) */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center justify-center gap-2 pt-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const count =
                option.value === "ALL"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === option.value).length;
              const isSelected = filter === option.value;

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleFilterChange(option.value)}
                  aria-pressed={isSelected}
                  className={cn(
                    "cyber-clip-sm cursor-pointer border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors",
                    isSelected
                      ? "border-accent bg-accent text-bg-primary font-semibold"
                      : "border-border-strong bg-bg-elevated text-text-secondary hover:border-accent/60 hover:text-text-primary",
                  )}
                >
                  {option.label} ({String(count).padStart(2, "0")})
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Stacked Perspective Card Deck */}
        <div
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Stacked 3D project showcase"
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          className="relative outline-none touch-pan-y"
        >
          {/* Left / Right Floating Desktop Arrows */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Prev project"
            className="cyber-clip-sm absolute top-1/2 left-0 z-50 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center border border-border-strong bg-bg-elevated/90 font-mono text-lg text-text-primary backdrop-blur-md transition-colors hover:border-accent hover:bg-accent hover:text-bg-primary lg:inline-flex"
          >
            ←
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next project"
            className="cyber-clip-sm absolute top-1/2 right-0 z-50 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center border border-border-strong bg-bg-elevated/90 font-mono text-lg text-text-primary backdrop-blur-md transition-colors hover:border-accent hover:bg-accent hover:text-bg-primary lg:inline-flex"
          >
            →
          </button>

          {/* 3D Perspective Stage */}
          <div
            ref={deckRef}
            className="relative mx-auto h-[650px] w-full max-w-5xl sm:h-[655px] md:h-[460px] lg:h-[490px]"
            style={{ perspective: "1600px", transformStyle: "preserve-3d" }}
          >
            {visibleProjects.map((project, index) => {
              const offset = getCircularOffset(index, safeActiveIndex, visibleProjects.length);
              const isActive = offset === 0;
              const isClickableSide = Math.abs(offset) === 1 || Math.abs(offset) === 2;

              return (
                <article
                  key={project.id}
                  data-project-card
                  aria-hidden={!isActive}
                  onClick={() => {
                    if (didSwipeRef.current) return;
                    if (!isActive && isClickableSide) {
                      setActiveIndex(index);
                    }
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                  className={cn(
                    "cyber-clip absolute top-1/2 left-1/2 w-[min(86vw,340px)] overflow-hidden border bg-bg-elevated transition-colors duration-300 md:w-[680px] md:bg-bg-elevated/95 lg:w-[740px]",
                    isActive
                      ? "border-accent/80 shadow-[0_28px_90px_rgba(0,0,0,0.92),0_0_45px_rgba(198,244,50,0.12)]"
                      : isClickableSide
                        ? "cursor-pointer border-border-strong/70 hover:border-accent/50"
                        : "pointer-events-none border-border-subtle",
                  )}
                >
                  <div className="grid grid-cols-1 md:grid-cols-12">
                    {/* Actual 3:4 Project Screenshot */}
                    <div className="relative h-[205px] w-full overflow-hidden border-b border-border-subtle bg-[#070708] sm:h-[230px] md:col-span-5 md:h-[458px] md:border-r md:border-b-0 lg:h-[488px]">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 639px) 190px, (max-width: 767px) 220px, 320px"
                        className="object-contain object-center p-1.5 sm:p-2 md:object-cover md:p-0"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/65 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#0B0B0C]/35"
                      />
                      <span className="absolute top-3 left-3 border border-border-accent bg-bg-primary/90 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.16em] text-accent">
                        SYS // {project.index}
                      </span>
                    </div>

                    {/* Structured Project Details */}
                    <div className="flex flex-col justify-between gap-3 p-3.5 sm:p-5 md:col-span-7 md:gap-4 md:p-7">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge
                            tone={
                              project.category === "Agentic Applications" ? "accent" : "outline"
                            }
                          >
                            {project.category}
                          </Badge>
                          {project.status ? (
                            <Badge tone={project.status === "In Progress" ? "neutral" : "outline"}>
                              {project.status}
                            </Badge>
                          ) : null}
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
                            {project.domain}
                          </span>
                        </div>

                        <h3 className="font-display text-xl font-bold tracking-tight text-text-primary sm:text-2xl lg:text-3xl">
                          {project.title}
                        </h3>

                        <p className="line-clamp-3 text-xs leading-relaxed text-text-secondary sm:text-sm md:line-clamp-none">
                          {project.summary}
                        </p>

                        {project.highlight ? (
                          <p className="border-l-2 border-accent pl-3 font-mono text-[11px] leading-snug text-accent">
                            {project.highlight}
                          </p>
                        ) : null}
                      </div>

                      <div className="space-y-4 border-t border-border-subtle pt-3.5">
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <Badge key={tech}>{tech}</Badge>
                          ))}
                        </div>

                        {project.liveDemoUrl || project.githubUrl ? (
                          <div className="flex flex-wrap items-center gap-3">
                            {project.liveDemoUrl ? (
                              <Button
                                href={project.liveDemoUrl}
                                external
                                variant="primary"
                                size="sm"
                                tabIndex={isActive ? 0 : -1}
                              >
                                Live Demo ↗
                              </Button>
                            ) : null}
                            {project.githubUrl ? (
                              <Button
                                href={project.githubUrl}
                                external
                                variant="secondary"
                                size="sm"
                                tabIndex={isActive ? 0 : -1}
                              >
                                GitHub ↗
                              </Button>
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Unified Navigation Controls, Counter & Progress Dots (Mobile + Desktop) */}
          <div className="mx-auto mt-6 flex max-w-xl flex-col items-center gap-4">
            <div className="flex w-full items-center justify-between gap-4 sm:justify-center">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Prev project"
                className="cyber-clip-sm inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-border-strong bg-bg-elevated px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-text-primary transition-colors hover:border-accent hover:text-accent"
              >
                <span aria-hidden="true">←</span>
                <span>Prev</span>
              </button>

              <div className="text-center font-mono text-xs uppercase tracking-[0.18em]">
                <span className="text-accent">
                  {String(safeActiveIndex + 1).padStart(2, "0")}
                </span>
                <span className="text-text-muted">
                  {" "}
                  / {String(visibleProjects.length).padStart(2, "0")}
                </span>
                {activeProject ? (
                  <span className="mt-0.5 block text-[10px] text-text-muted sm:hidden">
                    {PROJECTS_META.swipeHint}
                  </span>
                ) : null}
              </div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next project"
                className="cyber-clip-sm inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-border-strong bg-bg-elevated px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-text-primary transition-colors hover:border-accent hover:text-accent"
              >
                <span>Next</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>

            {/* Direct Card Selector Dots */}
            <div className="flex flex-wrap items-center justify-center gap-0.5" role="tablist" aria-label="Select project card">
              {visibleProjects.map((project, idx) => {
                const selected = idx === safeActiveIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={`Show ${project.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className="inline-flex min-h-6 min-w-6 cursor-pointer items-center justify-center p-1"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "block h-2 transition-all duration-200",
                        selected
                          ? "w-8 bg-accent shadow-[0_0_10px_var(--accent)]"
                          : "w-2 bg-white/25 hover:bg-white/55",
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
