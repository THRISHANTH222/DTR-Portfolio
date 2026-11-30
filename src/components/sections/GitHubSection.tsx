"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GitHubHeatmap } from "@/components/sections/GitHubHeatmap";
import { Button } from "@/components/ui/Button";
import { StatusIndicator } from "@/components/ui/StatusIndicator";
import { GITHUB_CONFIG } from "@/data/github";
import { registerGsapPlugins, ScrollTrigger } from "@/lib/gsap";
import { observeSectionActivation } from "@/lib/sectionObserver";
import { useMediaQuery } from "@/lib/useMediaQuery";
import type { GitHubActivityPayload } from "@/types/portfolio";

const CLIENT_CACHE_KEY = "dtr_github_activity_v2";
const CLIENT_CACHE_TTL_MS = 5 * 60 * 1000;

const LANGUAGE_SWATCHES = [
  "bg-accent",
  "bg-[#94B824]",
  "bg-white/85",
  "bg-text-secondary",
  "bg-text-muted",
  "bg-white/25",
] as const;

type FetchStatus = "loading" | "ready" | "error";

function formatSyncDate(isoDate: string): string {
  const dt = new Date(isoDate);
  if (Number.isNaN(dt.getTime())) return isoDate;
  return dt.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function readClientCache(): GitHubActivityPayload | null {
  try {
    const raw = sessionStorage.getItem(CLIENT_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { savedAt: number; data: GitHubActivityPayload };
    if (!parsed?.savedAt || !parsed?.data) return null;
    if (Date.now() - parsed.savedAt > CLIENT_CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeClientCache(data: GitHubActivityPayload): void {
  try {
    sessionStorage.setItem(
      CLIENT_CACHE_KEY,
      JSON.stringify({ savedAt: Date.now(), data }),
    );
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

/**
 * SECTION 08 — GITHUB ACTIVITY
 * Live developer telemetry dashboard displaying GitHub profile stats,
 * programming language distribution, and a native-style 12-month contribution graph.
 */
export function GitHubSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)", false);

  const [status, setStatus] = useState<FetchStatus>("loading");
  const [data, setData] = useState<GitHubActivityPayload | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadTelemetry = useCallback(async (forceRefresh = false) => {
    setStatus("loading");
    setErrorMessage(null);

    try {
      const endpoint = forceRefresh ? "/api/github?refresh=1" : "/api/github";
      const response = await fetch(endpoint);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const payload = (await response.json()) as GitHubActivityPayload;
      setData(payload);
      setStatus("ready");
      writeClientCache(payload);
    } catch {
      setStatus("error");
      setErrorMessage(
        "Could not reach live GitHub telemetry right now. You can inspect activity directly on GitHub below.",
      );
    }
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let active = true;

    async function hydrateTelemetry() {
      const local = readClientCache();
      if (local) {
        await Promise.resolve();
        if (!active) return;
        setData(local);
        setErrorMessage(null);
        setStatus("ready");
        return;
      }

      try {
        const response = await fetch("/api/github");
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const payload = (await response.json()) as GitHubActivityPayload;
        if (!active) return;
        setData(payload);
        setErrorMessage(null);
        setStatus("ready");
        writeClientCache(payload);
      } catch {
        if (!active) return;
        setStatus("error");
        setErrorMessage(
          "Could not reach live GitHub telemetry right now. You can inspect activity directly on GitHub below.",
        );
      }
    }

    const stopObserver = observeSectionActivation(
      section,
      () => {
        void hydrateTelemetry();
      },
      "900px 0px",
    );

    return () => {
      active = false;
      stopObserver();
    };
  }, []);

  // Header & backdrop animations
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    return observeSectionActivation(section, () => {
      const gsap = registerGsapPlugins();
      const ctx = gsap.context(() => {
        gsap.fromTo(
          "[data-github-header]",
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.72,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: section,
              start: "top 84%",
              once: true,
            },
          },
        );

        gsap.to("[data-github-backdrop]", {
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

  // Entrance animations for asynchronously loaded dashboard panels
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion || status !== "ready") return;

    const gsap = registerGsapPlugins();
    const ctx = gsap.context(() => {
      const rect = section.getBoundingClientRect();
      const alreadyVisible = rect.top < window.innerHeight * 0.95;

      const panels = gsap.utils.toArray<HTMLElement>("[data-github-panel]");
      if (panels.length > 0) {
        gsap.fromTo(
          panels,
          { y: 20, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.55,
            stagger: 0.07,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: alreadyVisible
              ? undefined
              : {
                  trigger: "[data-github-dashboard]",
                  start: "top 90%",
                  once: true,
                },
          },
        );
      }
    }, section);

    return () => ctx.revert();
  }, [reducedMotion, status]);

  const activeUsername = data?.username ?? GITHUB_CONFIG.username;
  const activeProfileUrl = data?.profileUrl ?? GITHUB_CONFIG.profileUrl;

  return (
    <section
      ref={sectionRef}
      id="github"
      aria-labelledby="github-heading"
      className="cyber-grid-bg section-defer relative w-full scroll-mt-20 overflow-hidden border-t border-border-subtle bg-bg-primary px-4 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* Outlined Architectural Watermark */}
      <div
        data-github-backdrop
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-0 z-0 flex w-max select-none sm:top-12"
      >
        <span className="cyber-outline-text font-display text-[clamp(4rem,14vw,12rem)] font-bold uppercase tracking-[-0.04em] leading-[0.85] whitespace-nowrap">
          {GITHUB_CONFIG.backdropWord} {"//"} {GITHUB_CONFIG.backdropWord}
        </span>
      </div>

      {/* Atmospheric Accent Orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-[-6%] h-[340px] w-[340px] rounded-full bg-accent/[0.06] blur-[120px] sm:h-[480px] sm:w-[480px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl space-y-10 sm:space-y-12">
        {/* Section Header + Prominent GitHub Profile CTA */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-3.5">
            <p
              data-github-header
              className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary"
            >
              <span className="text-accent">[{GITHUB_CONFIG.index}]</span> {"//"}{" "}
              {GITHUB_CONFIG.eyebrow}
            </p>

            <h2
              id="github-heading"
              data-github-header
              className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-[3.25rem] lg:leading-[1.02]"
            >
              {GITHUB_CONFIG.title}
            </h2>

            <div data-github-header aria-hidden="true" className="h-0.5 w-14 bg-accent" />

            <p
              data-github-header
              className="max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base"
            >
              {GITHUB_CONFIG.subtitle}
            </p>
          </div>

          {/* GitHub Profile CTA Module */}
          <div
            data-github-header
            className="cyber-clip flex flex-col gap-3 border border-border-strong bg-bg-elevated/95 p-4 sm:flex-row sm:items-center sm:gap-5 sm:px-5 sm:py-4"
          >
            <div className="space-y-1">
              <StatusIndicator
                label={status === "error" ? `OFFLINE // @${activeUsername}` : `GITHUB // @${activeUsername}`}
                status={status === "error" ? "selective" : "online"}
              />
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                {data?.fetchedAt
                  ? `Synced ${formatSyncDate(data.fetchedAt)}`
                  : "Public profile telemetry"}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                href={activeProfileUrl}
                external
                variant="primary"
                size="md"
                className="whitespace-nowrap"
              >
                Visit GitHub Profile ↗
              </Button>
            </div>
          </div>
        </div>

        {/* STATE 1: Loading Skeleton */}
        {status === "loading" ? (
          <div
            role="status"
            aria-busy="true"
            aria-label="Loading GitHub activity telemetry"
            data-github-loading
            className="space-y-6"
          >
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-7">
                {[0, 1, 2, 3].map((slot) => (
                  <div
                    key={slot}
                    className="cyber-clip-sm h-28 animate-pulse border border-border-subtle bg-bg-elevated/70 p-4"
                  />
                ))}
              </div>
              <div className="cyber-clip h-28 animate-pulse border border-border-subtle bg-bg-elevated/70 p-5 lg:col-span-5" />
            </div>

            <div className="cyber-clip h-56 animate-pulse border border-border-subtle bg-bg-elevated/70 p-6" />
          </div>
        ) : null}

        {/* STATE 2: Graceful Error State + Retry & Profile Fallback */}
        {status === "error" ? (
          <div
            role="alert"
            data-github-error
            className="cyber-clip border border-border-accent/70 bg-bg-elevated/95 p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  TELEMETRY FEED UNAVAILABLE
                </p>
                <h3 className="font-display text-xl font-semibold text-text-primary">
                  Unable to load live GitHub data for @{activeUsername}
                </h3>
                <p className="max-w-2xl text-sm leading-relaxed text-text-secondary">
                  {errorMessage}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  type="button"
                  onClick={() => void loadTelemetry(true)}
                  variant="primary"
                  size="md"
                >
                  Retry Telemetry Sync
                </Button>
                <Button href={activeProfileUrl} external variant="secondary" size="md">
                  Visit GitHub Profile ↗
                </Button>
              </div>
            </div>
          </div>
        ) : null}

        {/* STATE 3: Live Dashboard Ready */}
        {status === "ready" && data ? (
          <div data-github-dashboard className="space-y-6 sm:space-y-8">
            {/* Row 1: GitHub Statistics + Language Distribution */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div
                data-github-panel
                className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:col-span-7"
              >
                <StatTile
                  label="Public Repos"
                  value={data.stats.publicRepos}
                  code="REPOS"
                />
                <StatTile
                  label="Public Stars"
                  value={data.stats.totalStars}
                  code="STARS"
                  accent
                />
                <StatTile
                  label="Followers"
                  value={data.stats.followers}
                  code="NETWORK"
                />
                <StatTile
                  label="12M Contribs"
                  value={
                    data.stats.totalContributions !== null
                      ? data.stats.totalContributions
                      : "N/A"
                  }
                  code="CALENDAR"
                  accent={data.stats.totalContributions !== null}
                />
              </div>

              <div
                data-github-panel
                className="cyber-clip flex flex-col justify-between gap-4 border border-border-strong/80 bg-bg-elevated/95 p-5 lg:col-span-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                    LANGUAGE DISTRIBUTION
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                    {data.detectedLanguageRepoCount} TYPED REPOS
                  </span>
                </div>

                {data.languages.length > 0 ? (
                  <>
                    <div
                      aria-label="Programming language breakdown bar"
                      className="flex h-2.5 w-full overflow-hidden border border-border-subtle bg-bg-surface"
                    >
                      {data.languages.map((lang, idx) => (
                        <div
                          key={lang.name}
                          title={`${lang.name}: ${lang.percentage}% (${lang.repoCount})`}
                          style={{ width: `${lang.percentage}%` }}
                          className={LANGUAGE_SWATCHES[idx % LANGUAGE_SWATCHES.length]}
                        />
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {data.languages.map((lang, idx) => (
                        <span
                          key={lang.name}
                          className="inline-flex items-center gap-2 border border-border-subtle bg-bg-primary/80 px-2.5 py-1 font-mono text-[11px] text-text-primary"
                        >
                          <span
                            aria-hidden="true"
                            className={`h-2 w-2 rounded-full ${LANGUAGE_SWATCHES[idx % LANGUAGE_SWATCHES.length]}`}
                          />
                          <span>{lang.name}</span>
                          <span className="text-text-muted">
                            {lang.percentage}% ({lang.repoCount})
                          </span>
                        </span>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="font-mono text-xs text-text-muted">
                    No primary language metadata reported across public repositories.
                  </p>
                )}
              </div>
            </div>

            {/* Row 2: Native-Style 12-Month Contribution Calendar */}
            <GitHubHeatmap
              available={data.contributionsAvailable}
              totalContributions={data.stats.totalContributions}
              weeks={data.contributionWeeks}
              months={data.contributionMonths}
              profileUrl={activeProfileUrl}
              username={activeUsername}
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}

function StatTile({
  label,
  value,
  code,
  accent = false,
}: {
  label: string;
  value: number | string;
  code: string;
  accent?: boolean;
}) {
  return (
    <div className="cyber-clip-sm flex flex-col justify-between gap-2 border border-border-strong/75 bg-bg-elevated/95 p-4 transition-colors hover:border-accent/60">
      <div className="flex items-center justify-between gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
        <span>{code}</span>
        <span aria-hidden="true" className={accent ? "text-accent" : "text-text-muted"}>
          {"//"}
        </span>
      </div>
      <div className="space-y-0.5">
        <p
          className={
            accent
              ? "font-display text-2xl font-bold tracking-tight text-accent sm:text-3xl"
              : "font-display text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
          }
        >
          {typeof value === "number" ? value.toLocaleString() : value}
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary">
          {label}
        </p>
      </div>
    </div>
  );
}
