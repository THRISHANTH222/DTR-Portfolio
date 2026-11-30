import { cn } from "@/lib/cn";

type DividerProps = {
  label?: string;
  className?: string;
};

/**
 * Precision hairline rule with optional centered monospace telemetry marker.
 */
export function Divider({ label, className }: DividerProps) {
  return (
    <div className={cn("relative flex items-center gap-4", className)} aria-hidden={!label}>
      <div className="h-px flex-1 bg-border-subtle" />
      {label ? (
        <>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
            {label}
          </span>
          <div className="h-px flex-1 bg-border-subtle" />
        </>
      ) : null}
    </div>
  );
}
