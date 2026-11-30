import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionShellProps = {
  id: string;
  labelledBy?: string;
  children: ReactNode;
  className?: string;
  withTopDivider?: boolean;
};

/**
 * Responsive structural section container providing consistent guttering, vertical cadence, and anchor spacing.
 */
export function SectionShell({
  id,
  labelledBy,
  children,
  className,
  withTopDivider = true,
}: SectionShellProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "relative w-full scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28",
        withTopDivider && "border-t border-border-subtle",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-7xl">{children}</div>
    </section>
  );
}
