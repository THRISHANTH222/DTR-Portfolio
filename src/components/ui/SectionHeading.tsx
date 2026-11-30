import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  headingId?: string;
  className?: string;
};

/**
 * Standardized editorial-meets-telemetry heading used across all portfolio sections.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  headingId,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl space-y-3", className)}>
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
        <span className="text-accent">[{index}]</span>
        <span aria-hidden="true" className="h-px w-6 bg-border-strong" />
        <span>{eyebrow}</span>
      </div>
      <h2
        id={headingId}
        className="font-display text-2xl font-semibold tracking-tight text-text-primary sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]"
      >
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
