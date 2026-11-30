"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import type { JourneyMediaItem } from "@/types/portfolio";

type CertificateLightboxProps = {
  items: JourneyMediaItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
};

const ZOOM_STEPS = [1, 1.5, 2, 2.5] as const;

/**
 * Full-screen responsive lightbox for inspecting Journey certificates and recognition posters.
 * Locks background scroll when open and portals to document.body to clear section transforms.
 */
export function CertificateLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: CertificateLightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [isOpen]);

  if (!isOpen || !activeItem || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <LightboxDialogContent
      key={activeItem.id}
      items={items}
      activeIndex={activeIndex}
      activeItem={activeItem}
      onClose={onClose}
      onChangeIndex={onChangeIndex}
    />,
    document.body,
  );
}

type LightboxDialogContentProps = {
  items: JourneyMediaItem[];
  activeIndex: number;
  activeItem: JourneyMediaItem;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
};

function LightboxDialogContent({
  items,
  activeIndex,
  activeItem,
  onClose,
  onChangeIndex,
}: LightboxDialogContentProps) {
  const [zoomStepIdx, setZoomStepIdx] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const zoom = ZOOM_STEPS[zoomStepIdx] ?? 1;
  const positionText = `${String(activeIndex + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;

  const goPrev = useCallback(() => {
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  const goNext = useCallback(() => {
    onChangeIndex((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  const zoomIn = useCallback(() => {
    setZoomStepIdx((prev) => Math.min(prev + 1, ZOOM_STEPS.length - 1));
  }, []);

  const zoomOut = useCallback(() => {
    setZoomStepIdx((prev) => Math.max(prev - 1, 0));
  }, []);

  const resetZoom = useCallback(() => {
    setZoomStepIdx(0);
  }, []);

  useEffect(() => {
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        zoomIn();
      } else if (event.key === "-") {
        event.preventDefault();
        zoomOut();
      } else if (event.key === "0") {
        event.preventDefault();
        resetZoom();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [goNext, goPrev, onClose, resetZoom, zoomIn, zoomOut]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (zoom > 1) return;
    swipeStartRef.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!swipeStartRef.current || zoom > 1) return;
    const dx = event.clientX - swipeStartRef.current.x;
    const dy = event.clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-milestone-title"
      aria-describedby="lightbox-caption"
      data-certificate-lightbox
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#070709]/92 p-3 backdrop-blur-md sm:p-6"
    >
      {/* Top HUD Bar: Milestone Context, Zoom Controls & Close */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto flex w-full max-w-6xl flex-col gap-2.5 border border-border-subtle bg-bg-elevated/95 px-3.5 py-2.5 shadow-[0_16px_50px_rgba(0,0,0,0.65)] sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-5"
      >
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
              MILESTONE // {activeItem.milestoneIndex}
            </span>
            <Badge
              tone={activeItem.mediaType === "Recognition Poster" ? "outline" : "accent"}
              className="whitespace-nowrap"
            >
              {activeItem.mediaType}
            </Badge>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
              ARCHIVE {positionText}
            </span>
          </div>
          <h3
            id="lightbox-milestone-title"
            className="truncate font-display text-sm font-bold tracking-tight text-text-primary uppercase sm:text-base"
          >
            {activeItem.milestoneTitle}
          </h3>
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-between gap-1.5 sm:justify-end sm:gap-2">
          {/* Zoom Controls */}
          <div
            role="group"
            aria-label="Image zoom controls"
            className="inline-flex items-center border border-border-strong bg-bg-primary"
          >
            <button
              type="button"
              onClick={zoomOut}
              disabled={zoomStepIdx === 0}
              aria-label="Zoom out"
              className="cursor-pointer px-2.5 py-1.5 font-mono text-xs text-text-primary transition-colors hover:bg-bg-surface hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
            >
              −
            </button>
            <button
              type="button"
              onClick={resetZoom}
              aria-label="Reset zoom to 100%"
              className="cursor-pointer border-x border-border-subtle px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-accent transition-colors hover:bg-bg-surface"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={zoomIn}
              disabled={zoomStepIdx === ZOOM_STEPS.length - 1}
              aria-label="Zoom in"
              className="cursor-pointer px-2.5 py-1.5 font-mono text-xs text-text-primary transition-colors hover:bg-bg-surface hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
            >
              +
            </button>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate viewer"
            className="cyber-clip-sm cursor-pointer border border-border-strong bg-bg-primary px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-text-primary transition-colors hover:border-accent hover:text-accent"
          >
            CLOSE [ESC]
          </button>
        </div>
      </div>

      {/* Central Interactive Media Stage (Click Outside Image Dismisses) */}
      <div
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative mx-auto my-3 flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center overflow-hidden"
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          aria-label="Previous media item"
          className="cyber-clip-sm absolute left-1 z-20 hidden h-11 w-11 cursor-pointer items-center justify-center border border-border-strong bg-bg-elevated/90 font-mono text-base text-text-primary transition-colors hover:border-accent hover:text-accent sm:inline-flex"
        >
          ←
        </button>

        <div
          onClick={(e) => e.stopPropagation()}
          className={cn(
            "relative max-h-full max-w-full border border-border-strong/80 bg-[#050507] shadow-[0_24px_90px_rgba(0,0,0,0.85)]",
            zoom > 1
              ? "h-full w-full overflow-auto p-3 sm:p-5"
              : "flex items-center justify-center overflow-hidden p-2 sm:p-4",
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={activeItem.imagePath}
            alt={activeItem.imageAlt}
            onClick={() => setZoomStepIdx((prev) => (prev === 0 ? 1 : 0))}
            style={
              zoom > 1
                ? { width: `${Math.round(zoom * 100)}%`, maxWidth: "none" }
                : undefined
            }
            className={cn(
              "h-auto select-none object-contain transition-[width] duration-200",
              zoom === 1
                ? "max-h-[calc(100dvh-14.5rem)] w-auto max-w-full cursor-zoom-in"
                : "block cursor-zoom-out",
            )}
          />
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          aria-label="Next media item"
          className="cyber-clip-sm absolute right-1 z-20 hidden h-11 w-11 cursor-pointer items-center justify-center border border-border-strong bg-bg-elevated/90 font-mono text-base text-text-primary transition-colors hover:border-accent hover:text-accent sm:inline-flex"
        >
          →
        </button>
      </div>

      {/* Bottom Caption & Prev / Next Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto flex w-full max-w-6xl flex-col gap-3 border border-border-subtle bg-bg-elevated/95 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5"
      >
        <div className="space-y-0.5">
          <p id="lightbox-caption" className="text-xs leading-relaxed text-text-primary sm:text-sm">
            {activeItem.caption}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
            Click image to toggle zoom · Scroll when zoomed · ← / → to browse
          </p>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-end">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous media item"
            className="cyber-clip-sm cursor-pointer border border-border-strong bg-bg-primary px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-text-primary transition-colors hover:border-accent hover:text-accent"
          >
            ← Prev
          </button>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
            {positionText}
          </span>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next media item"
            className="cyber-clip-sm cursor-pointer border border-border-strong bg-bg-primary px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-text-primary transition-colors hover:border-accent hover:text-accent"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
