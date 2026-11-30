import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeTone = "neutral" | "accent" | "outline";

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: "bg-bg-surface text-text-secondary border-border-subtle",
  accent: "bg-accent/12 text-accent border-border-accent",
  outline: "bg-transparent text-text-secondary border-border-strong",
};

type BadgeProps = {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
};

/**
 * Compact monospace telemetry badge for domains, stack tags, and status flags.
 */
export function Badge({ children, tone = "neutral", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em]",
        TONE_CLASSES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
