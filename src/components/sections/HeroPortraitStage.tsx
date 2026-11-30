"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import gsap from "gsap";
import { PROFILE } from "@/data/profile";
import { useMediaQuery } from "@/lib/useMediaQuery";

/**
 * Large open central portrait stage aligned to /images/dtr-portrait.webp (1199 x 1312).
 * Reveals accurately positioned face-scanning, cervical neck hydraulics, and shoulder
 * exoskeleton graphics strictly inside a localized radial spotlight around the cursor.
 */
export function HeroPortraitStage() {
  const { portrait } = PROFILE.hero;
  preload(portrait.src, { as: "image", fetchPriority: "high" });
  const stageRef = useRef<HTMLDivElement>(null);
  const overlayLayerRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);
  const scanReadoutRef = useRef<HTMLSpanElement>(null);

  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)", false);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)", false);
  const [touchScanActive, setTouchScanActive] = useState(false);

  // Desktop cursor-localized robotic reveal
  useEffect(() => {
    const stage = stageRef.current;
    const overlayLayer = overlayLayerRef.current;
    if (!stage || !overlayLayer || !isFinePointer || reducedMotion) {
      return;
    }

    const proxy = { x: 51, y: 28, opacity: 0 };

    const applyMaskVars = () => {
      overlayLayer.style.setProperty("--scan-x", `${proxy.x.toFixed(2)}%`);
      overlayLayer.style.setProperty("--scan-y", `${proxy.y.toFixed(2)}%`);
      overlayLayer.style.opacity = String(proxy.opacity);

      if (reticleRef.current) {
        reticleRef.current.style.left = `${proxy.x.toFixed(2)}%`;
        reticleRef.current.style.top = `${proxy.y.toFixed(2)}%`;
        reticleRef.current.style.opacity = String(proxy.opacity);
      }
    };

    const xTo = gsap.quickTo(proxy, "x", {
      duration: 0.22,
      ease: "power3.out",
      onUpdate: applyMaskVars,
    });
    const yTo = gsap.quickTo(proxy, "y", {
      duration: 0.22,
      ease: "power3.out",
      onUpdate: applyMaskVars,
    });

    const updateZoneReadout = (pctY: number) => {
      if (!scanReadoutRef.current) return;
      if (pctY < 41) {
        scanReadoutRef.current.textContent = portrait.telemetryTags[0];
      } else if (pctY < 56) {
        scanReadoutRef.current.textContent = portrait.telemetryTags[1];
      } else {
        scanReadoutRef.current.textContent = portrait.telemetryTags[2];
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const pctX = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
      const pctY = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));

      xTo(pctX);
      yTo(pctY);
      updateZoneReadout(pctY);

      if (proxy.opacity < 0.99) {
        gsap.to(proxy, {
          opacity: 1,
          duration: 0.24,
          ease: "power2.out",
          onUpdate: applyMaskVars,
        });
      }
    };

    const onPointerLeave = () => {
      gsap.to(proxy, {
        opacity: 0,
        duration: 0.3,
        ease: "power2.out",
        onUpdate: applyMaskVars,
      });
    };

    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerleave", onPointerLeave);

    return () => {
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [isFinePointer, portrait.telemetryTags, reducedMotion]);

  // Mobile/touch tap-to-inspect scan handler (no desktop cursor displayed)
  const handleTouchTap = (event: React.MouseEvent<HTMLDivElement>) => {
    if (isFinePointer || reducedMotion) {
      return;
    }

    const stage = stageRef.current;
    const overlayLayer = overlayLayerRef.current;
    if (!stage || !overlayLayer) {
      return;
    }

    const rect = stage.getBoundingClientRect();
    const pctX = Math.max(12, Math.min(88, ((event.clientX - rect.left) / rect.width) * 100));
    const pctY = Math.max(12, Math.min(88, ((event.clientY - rect.top) / rect.height) * 100));

    overlayLayer.style.setProperty("--scan-x", `${pctX.toFixed(1)}%`);
    overlayLayer.style.setProperty("--scan-y", `${pctY.toFixed(1)}%`);
    overlayLayer.style.opacity = touchScanActive ? "0" : "1";
    setTouchScanActive((prev) => !prev);
  };

  return (
    <div
      ref={stageRef}
      data-portrait-scan-zone
      data-hero-portrait
      onClick={handleTouchTap}
      className="relative mx-auto aspect-[1199/1312] w-full max-w-[255px] min-[390px]:max-w-[285px] select-none sm:max-w-[410px] lg:max-w-[465px]"
    >
      {/* Subtle rim backlight behind silhouette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[12%] left-1/2 h-[66%] w-[72%] -translate-x-1/2 rounded-full bg-accent/[0.11] blur-3xl"
      />

      {/* Base preserved portrait masked smoothly to silhouette so full-name typography glides cleanly behind */}
      <div className="relative h-full w-full overflow-hidden">
        <div
          className="relative h-full w-full"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 78%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, black 0%, black 78%, transparent 100%)",
          }}
        >
          <svg
            viewBox="0 0 1199 1312"
            className="h-full w-full overflow-visible"
            role="img"
            aria-label={portrait.alt}
          >
            <defs>
              <filter id="dtr-silhouette-feather">
                <feGaussianBlur stdDeviation="8" />
              </filter>
              <mask id="dtr-silhouette-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1199" height="1312">
                <rect width="1199" height="1312" fill="black" />
                <path
                  d="M 600 72 C 675 72 740 108 768 175 C 782 212 782 260 778 292 C 796 308 796 385 752 418 C 736 452 730 515 736 558 C 820 584 950 630 1030 700 C 1068 780 1060 950 1042 1140 C 1020 1205 975 1265 935 1312 L 265 1312 C 218 1262 152 1245 126 1125 C 122 1030 155 895 190 735 C 212 652 330 608 485 562 C 498 518 498 462 475 420 C 436 392 434 312 456 286 C 452 240 448 185 480 132 C 510 88 552 72 600 72 Z"
                  fill="white"
                  filter="url(#dtr-silhouette-feather)"
                />
              </mask>
            </defs>
            <image
              href={portrait.src}
              width="1199"
              height="1312"
              mask="url(#dtr-silhouette-mask)"
              preserveAspectRatio="xMidYMid meet"
            />
          </svg>
        </div>
      </div>

      {/* Localized Robotic / Mechanical & Face-Scanning Layer (strictly masked around cursor position) */}
      <div
        ref={overlayLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-150"
        style={{
          WebkitMaskImage:
            "radial-gradient(circle 128px at var(--scan-x, 51%) var(--scan-y, 28%), rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 50%, rgba(0,0,0,0) 100%)",
          maskImage:
            "radial-gradient(circle 128px at var(--scan-x, 51%) var(--scan-y, 28%), rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 50%, rgba(0,0,0,0) 100%)",
        }}
      >
        <svg viewBox="0 0 1199 1312" className="h-full w-full">
          <defs>
            <pattern id="dtr-mech-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="rgba(198, 244, 50, 0.14)"
                strokeWidth="1"
              />
            </pattern>
            <linearGradient id="dtr-scan-glow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C6F432" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#C6F432" stopOpacity="0.45" />
            </linearGradient>
          </defs>

          {/* Subtle biometric blueprint fill constrained to subject silhouette */}
          <g mask="url(#dtr-silhouette-mask)">
            <rect width="1199" height="1312" fill="rgba(8, 12, 10, 0.42)" />
            <rect width="1199" height="1312" fill="url(#dtr-mech-grid)" />

            {/* === FACE LANDMARK & OCULAR SCANNING SYSTEM === */}
            {/* Forehead neural bus & brow bridge */}
            <path
              d="M 498 250 L 554 264 L 610 256 L 665 266 L 722 252"
              fill="none"
              stroke="#C6F432"
              strokeWidth="2"
            />
            <path
              d="M 520 198 L 560 226 L 610 220 L 660 226 L 698 198"
              fill="none"
              stroke="rgba(255,255,255,0.65)"
              strokeWidth="1.4"
              strokeDasharray="6 4"
            />

            {/* Left Eye Ocular Lock (554, 290) */}
            <g transform="translate(554, 290)">
              <circle r="24" fill="none" stroke="#C6F432" strokeWidth="1.8" />
              <circle
                r="13"
                fill="rgba(198, 244, 50, 0.14)"
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <circle r="3.5" fill="#C6F432" />
              <line x1="-32" y1="0" x2="-16" y2="0" stroke="#C6F432" strokeWidth="1.5" />
              <line x1="16" y1="0" x2="32" y2="0" stroke="#C6F432" strokeWidth="1.5" />
            </g>

            {/* Right Eye Ocular Lock (665, 293) */}
            <g transform="translate(665, 293)">
              <circle r="24" fill="none" stroke="#C6F432" strokeWidth="1.8" />
              <circle
                r="13"
                fill="rgba(198, 244, 50, 0.14)"
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <circle r="3.5" fill="#C6F432" />
              <line x1="-32" y1="0" x2="-16" y2="0" stroke="#C6F432" strokeWidth="1.5" />
              <line x1="16" y1="0" x2="32" y2="0" stroke="#C6F432" strokeWidth="1.5" />
            </g>

            {/* Nasal bridge & facial triangulation mesh */}
            <path
              d="M 610 256 L 611 352 M 554 290 L 611 352 L 665 293 M 554 290 L 512 378 L 611 352 L 708 380 L 665 293"
              fill="none"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="1.4"
            />
            <circle cx="611" cy="352" r="5" fill="#C6F432" />

            {/* Articulated jawline exoskeleton & rotary jaw hinges */}
            <path
              d="M 488 332 L 505 436 L 609 502 L 712 436 L 730 334"
              fill="none"
              stroke="#C6F432"
              strokeWidth="2.4"
            />
            <path
              d="M 512 378 L 542 454 L 609 472 L 676 454 L 708 380"
              fill="none"
              stroke="rgba(198,244,50,0.6)"
              strokeWidth="1.4"
              strokeDasharray="5 4"
            />
            <circle cx="505" cy="436" r="10" fill="#0B0B0C" stroke="#C6F432" strokeWidth="2.2" />
            <circle cx="712" cy="436" r="10" fill="#0B0B0C" stroke="#C6F432" strokeWidth="2.2" />
            <rect x="585" y="494" width="48" height="14" rx="2" fill="#0B0B0C" stroke="#C6F432" strokeWidth="1.8" />

            {/* === NECK & CERVICAL ROBOTIC HYDRAULICS === */}
            {/* Central cervical spine core & segmented plates */}
            <line x1="612" y1="508" x2="612" y2="634" stroke="#C6F432" strokeWidth="3" />
            <rect x="594" y="520" width="36" height="12" rx="2" fill="#121215" stroke="#FFFFFF" strokeWidth="1.5" />
            <rect x="592" y="542" width="40" height="12" rx="2" fill="#121215" stroke="#C6F432" strokeWidth="1.5" />
            <rect x="594" y="564" width="36" height="12" rx="2" fill="#121215" stroke="#FFFFFF" strokeWidth="1.5" />
            <rect x="596" y="586" width="32" height="12" rx="2" fill="#121215" stroke="#C6F432" strokeWidth="1.5" />

            {/* Left & Right hydraulic neck struts */}
            <line x1="546" y1="496" x2="522" y2="610" stroke="url(#dtr-scan-glow)" strokeWidth="5" />
            <line x1="678" y1="496" x2="702" y2="608" stroke="url(#dtr-scan-glow)" strokeWidth="5" />
            <circle cx="546" cy="496" r="7" fill="#C6F432" />
            <circle cx="678" cy="496" r="7" fill="#C6F432" />

            {/* Collarbone / Crewneck actuator ring */}
            <path
              d="M 488 576 Q 614 662 742 572"
              fill="none"
              stroke="#C6F432"
              strokeWidth="3.2"
            />
            <path
              d="M 505 592 Q 614 676 725 588"
              fill="none"
              stroke="rgba(255,255,255,0.68)"
              strokeWidth="1.6"
              strokeDasharray="8 5"
            />
            <circle cx="495" cy="580" r="11" fill="#0B0B0C" stroke="#C6F432" strokeWidth="2.4" />
            <circle cx="735" cy="576" r="11" fill="#0B0B0C" stroke="#C6F432" strokeWidth="2.4" />

            {/* === SHOULDER EXOSKELETON & SERVO JOINTS === */}
            {/* Left shoulder mechanical linkage */}
            <path
              d="M 495 580 L 328 648 L 222 728"
              fill="none"
              stroke="#C6F432"
              strokeWidth="2.8"
            />
            <path
              d="M 480 618 L 352 676 L 246 775"
              fill="none"
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="1.6"
            />
            <g transform="translate(328, 648)">
              <circle r="30" fill="#0B0B0C" fillOpacity="0.65" stroke="#C6F432" strokeWidth="2.5" />
              <circle r="17" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="6 4" />
              <circle r="6" fill="#C6F432" />
            </g>

            {/* Right shoulder mechanical linkage */}
            <path
              d="M 735 576 L 892 645 L 994 726"
              fill="none"
              stroke="#C6F432"
              strokeWidth="2.8"
            />
            <path
              d="M 750 614 L 872 674 L 972 772"
              fill="none"
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="1.6"
            />
            <g transform="translate(892, 645)">
              <circle r="30" fill="#0B0B0C" fillOpacity="0.65" stroke="#C6F432" strokeWidth="2.5" />
              <circle r="17" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="6 4" />
              <circle r="6" fill="#C6F432" />
            </g>

            {/* Chest telemetry arc & power core node */}
            <path
              d="M 425 718 L 545 776 L 680 776 L 795 716"
              fill="none"
              stroke="rgba(198,244,50,0.45)"
              strokeWidth="1.8"
            />
            <polygon
              points="612,728 638,744 638,774 612,790 586,774 586,744"
              fill="rgba(198,244,50,0.12)"
              stroke="#C6F432"
              strokeWidth="2"
            />
          </g>
        </svg>
      </div>

      {/* Desktop-only dedicated scan reticle cursor over portrait */}
      {isFinePointer && !reducedMotion ? (
        <div
          ref={reticleRef}
          aria-hidden="true"
          className="pointer-events-none absolute z-30 h-20 w-20 -translate-x-1/2 -translate-y-1/2 opacity-0"
        >
          <div className="relative flex h-full w-full items-center justify-center rounded-full border border-accent/85 shadow-[0_0_24px_rgba(198,244,50,0.28)]">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-bg-primary/90 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
              <span ref={scanReadoutRef}>{portrait.telemetryTags[0]}</span>
            </span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
