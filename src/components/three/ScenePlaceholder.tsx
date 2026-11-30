"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ScenePlaceholderProps = {
  label: string;
  coordinates?: string;
  children?: ReactNode;
  className?: string;
};

/**
 * SSR-safe viewport boundary reserved for Three.js / React Three Fiber canvases in Phase 2+.
 */
export function ScenePlaceholder({
  label,
  coordinates,
  children,
  className,
}: ScenePlaceholderProps) {
  return (
    <div
      className={cn(
        "cyber-clip relative flex min-h-[320px] w-full flex-col justify-between overflow-hidden border border-border-strong bg-bg-elevated p-5 sm:min-h-[420px]",
        className,
      )}
    >
      <div className="cyber-scanlines pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative z-10 flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary">
        <span className="text-accent">{label}</span>
        {coordinates ? <span className="text-text-muted">{coordinates}</span> : null}
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center justify-center py-8 text-center">
        {children ?? (
          <div className="space-y-2">
            <div className="mx-auto flex h-20 w-20 items-center justify-center border border-border-accent bg-accent/5 font-mono text-xs text-accent">
              R3F // 3D
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-text-secondary">
              WebGL Portrait Viewport Ready
            </p>
            <p className="max-w-xs text-xs text-text-muted">
              Shader &amp; point-cloud module mounts in Phase 2 without layout shift.
            </p>
          </div>
        )}
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-border-subtle pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
        <span>FRAME: 16:10 // GPU LAYER</span>
        <span className="text-accent">STANDBY</span>
      </div>
    </div>
  );
}
