import { cn } from "@/lib/cn";

type StatusIndicatorProps = {
  label: string;
  status?: "online" | "building" | "selective";
  className?: string;
};

const STATUS_DOT: Record<NonNullable<StatusIndicatorProps["status"]>, string> = {
  online: "bg-accent shadow-[0_0_10px_var(--accent)]",
  building: "bg-accent/80",
  selective: "bg-white",
};

/**
 * Live telemetry indicator for availability and active system status.
 */
export function StatusIndicator({
  label,
  status = "online",
  className,
}: StatusIndicatorProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 border border-border-subtle bg-bg-elevated/80 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary",
        className,
      )}
    >
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        <span
          className={cn(
            "absolute inline-flex h-full w-full animate-ping rounded-full opacity-50",
            STATUS_DOT[status],
          )}
        />
        <span className={cn("relative inline-flex h-2 w-2 rounded-full", STATUS_DOT[status])} />
      </span>
      <span className="truncate">{label}</span>
    </div>
  );
}
