"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { StatusIndicator } from "@/components/ui/StatusIndicator";
import { PROFILE } from "@/data/profile";
import { CONNECT_META, CONTACT_EMAIL, SOCIAL_PROFILES } from "@/data/socials";
import { registerGsapPlugins, ScrollTrigger } from "@/lib/gsap";
import { observeSectionActivation } from "@/lib/sectionObserver";
import { useMediaQuery } from "@/lib/useMediaQuery";
import type { SocialPlatform } from "@/types/portfolio";

/**
 * Clean vector icons for verified social & direct-contact channels (no extra dependencies).
 */
function PlatformIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.94V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.07 12.11 17.07 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.23C2 16.75 4.87 20.57 8.84 21.92C9.34 22.01 9.52 21.7 9.52 21.43C9.52 21.19 9.51 20.38 9.51 19.51C7 19.98 6.35 18.88 6.15 18.31C6.04 18.02 5.55 17.11 5.12 16.87C4.77 16.68 4.27 16.21 5.11 16.2C5.9 16.19 6.47 16.94 6.66 17.25C7.57 18.81 9.02 18.37 9.6 18.1C9.69 17.43 9.95 16.98 10.24 16.72C8.02 16.46 5.69 15.58 5.69 11.67C5.69 10.56 6.08 9.64 6.72 8.93C6.62 8.67 6.27 7.61 6.82 6.19C6.82 6.19 7.66 5.92 9.57 7.24C10.37 7.01 11.22 6.9 12.07 6.9C12.92 6.9 13.77 7.01 14.57 7.24C16.48 5.91 17.32 6.19 17.32 6.19C17.87 7.61 17.52 8.67 17.42 8.93C18.06 9.64 18.45 10.55 18.45 11.67C18.45 15.59 16.11 16.46 13.88 16.72C14.25 17.04 14.57 17.66 14.57 18.63C14.57 20.01 14.56 21.12 14.56 21.43C14.56 21.7 14.74 22.02 15.24 21.92C19.2 20.57 22.06 16.74 22.06 12.23C22.06 6.58 17.55 2 12 2Z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
        </svg>
      );
    case "email":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7L12 13L21 7" />
        </svg>
      );
  }
}

/**
 * SECTION 09 — LET'S CONNECT
 * Developer contact hub featuring oversized typography, resume download CTA,
 * verified social network grid, and direct email with clipboard copy confirmation.
 */
export function ConnectSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)", false);

  const [copiedEmail, setCopiedEmail] = useState(false);

  const { resume } = PROFILE;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    return observeSectionActivation(section, () => {
      const gsap = registerGsapPlugins();
      const ctx = gsap.context(() => {
        gsap.fromTo(
          "[data-connect-reveal]",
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

        gsap.fromTo(
          "[data-connect-social]",
          { y: 20, autoAlpha: 0, scale: 0.97 },
          {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            duration: 0.52,
            delay: 0.12,
            stagger: 0.05,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              once: true,
            },
          },
        );

        gsap.to("[data-connect-backdrop]", {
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

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch {
      // Fallback copy via temporary input for restricted contexts
      const input = document.createElement("textarea");
      input.value = CONTACT_EMAIL;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }

    setCopiedEmail(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedEmail(false);
    }, 2400);
  };

  return (
    <section
      ref={sectionRef}
      id="connect"
      aria-labelledby="connect-heading"
      className="cyber-grid-bg section-defer relative w-full scroll-mt-20 overflow-hidden border-t border-border-subtle bg-bg-primary px-4 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32"
    >
      {/* Outlined Architectural Watermark */}
      <div
        data-connect-backdrop
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-0 z-0 flex w-max select-none sm:top-12"
      >
        <span className="cyber-outline-text font-display text-[clamp(3.8rem,13vw,11.5rem)] font-bold uppercase tracking-[-0.04em] leading-[0.85] whitespace-nowrap">
          {CONNECT_META.backdropWord} {"//"} {CONNECT_META.backdropWord}
        </span>
      </div>

      {/* Atmospheric Accent Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-[340px] w-[340px] rounded-full bg-accent/[0.08] blur-[130px] sm:h-[480px] sm:w-[480px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="cyber-clip relative overflow-hidden border border-border-strong/85 bg-bg-elevated/95 p-6 shadow-[0_28px_90px_rgba(0,0,0,0.75)] sm:p-10 lg:p-14">
          {/* Corner Brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 h-3.5 w-3.5 border-t border-l border-accent/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 h-3.5 w-3.5 border-r border-b border-accent/70"
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left Primary Column: Hero Content, Resume CTA & Direct Email */}
            <div className="space-y-8 lg:col-span-6">
              <div className="space-y-4">
                <div
                  data-connect-reveal
                  className="flex flex-wrap items-center justify-between gap-3"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                    {CONNECT_META.eyebrow}
                  </p>
                  <StatusIndicator label="SIGNAL READY" status="online" />
                </div>

                <h2
                  id="connect-heading"
                  data-connect-reveal
                  className="font-display text-4xl font-bold tracking-tight uppercase sm:text-5xl lg:text-6xl lg:leading-[0.94]"
                >
                  <span className="block text-text-primary">{CONNECT_META.headingLines[0]}</span>
                  <span className="block text-text-primary">{CONNECT_META.headingLines[1]}</span>
                  <span className="block text-accent">{CONNECT_META.headingLines[2]}</span>
                </h2>

                <div data-connect-reveal aria-hidden="true" className="h-0.5 w-14 bg-accent" />

                <p
                  data-connect-reveal
                  className="max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base"
                >
                  {CONNECT_META.description}
                </p>
              </div>

              {/* Prominent Neon-Lime Resume Download CTA */}
              <div data-connect-reveal className="flex flex-wrap items-center gap-4">
                <Button
                  href={resume.href}
                  download={resume.fileName}
                  variant="primary"
                  size="lg"
                  className="group whitespace-nowrap transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_32px_rgba(198,244,50,0.34)]"
                >
                  <span>DOWNLOAD RESUME</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                </Button>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-muted">
                  PDF {"//"} {resume.fileName}
                </span>
              </div>

              {/* Contact Email Block + Copy Interaction */}
              <div
                data-connect-reveal
                className="border border-border-strong bg-bg-primary/85 p-4 transition-colors hover:border-border-accent/80 sm:p-5"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                    <PlatformIcon platform="email" />
                    {CONNECT_META.emailLabel}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                    DIRECT CHANNEL
                  </span>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="truncate font-mono text-sm font-medium text-text-primary transition-colors hover:text-accent hover:underline sm:text-base"
                  >
                    {CONTACT_EMAIL}
                  </a>

                  <button
                    type="button"
                    onClick={() => void handleCopyEmail()}
                    data-copy-email-btn
                    aria-label={copiedEmail ? "Email copied to clipboard" : "Copy email address"}
                    className="cyber-clip-sm shrink-0 cursor-pointer border border-border-strong bg-bg-elevated px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-text-primary transition-all duration-200 hover:border-accent hover:text-accent"
                  >
                    {copiedEmail ? (
                      <span className="text-accent">✓ COPIED</span>
                    ) : (
                      <span>COPY EMAIL</span>
                    )}
                  </button>
                </div>

                <p
                  role="status"
                  aria-live="polite"
                  data-copy-email-status
                  className="mt-2 min-h-[1rem] font-mono text-[10px] uppercase tracking-[0.14em] text-accent"
                >
                  {copiedEmail ? `Copied ${CONTACT_EMAIL} to clipboard` : ""}
                </p>
              </div>
            </div>

            {/* Right Column: Social Connections Grid */}
            <div className="space-y-4 lg:col-span-6">
              <div
                data-connect-reveal
                className="flex items-center justify-between border-b border-border-subtle pb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary"
              >
                <span>SOCIAL CHANNELS // 06 ENDPOINTS</span>
                <span className="text-accent">VERIFIED LINKS</span>
              </div>

              <div
                data-connect-social-grid
                className="grid grid-cols-1 gap-3.5 sm:grid-cols-2"
              >
                {SOCIAL_PROFILES.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-connect-social={link.id}
                    className="cyber-clip-sm group relative flex items-center justify-between gap-3 border border-border-strong/75 bg-bg-primary/80 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent/[0.05] hover:shadow-[0_0_28px_rgba(198,244,50,0.12)]"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-border-strong bg-bg-elevated text-text-primary transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-bg-primary">
                        <PlatformIcon platform={link.platform} />
                      </span>

                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-text-primary transition-colors group-hover:text-accent">
                            {link.label}
                          </span>
                          {link.tag ? (
                            <span className="border border-border-subtle bg-bg-elevated px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-text-muted">
                              {link.tag}
                            </span>
                          ) : null}
                        </div>
                        <p className="truncate font-mono text-xs text-text-secondary">
                          {link.handle}
                        </p>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className="shrink-0 font-mono text-sm text-text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    >
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
