import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type CyberCardProps = {
  children: ReactNode;
  className?: string;
  accentCorner?: boolean;
  interactive?: boolean;
};

/**
 * Signature architectural card surface with corner reticle brackets and subtle elevation.
 */
export function CyberCard({
  children,
  className,
  accentCorner = false,
  interactive = false,
}: CyberCardProps) {
  return (
    <div
      className={cn(
        "relative border border-border-subtle bg-bg-elevated/90 p-5 sm:p-6 transition-colors duration-200",
        interactive && "hover:border-border-accent hover:bg-bg-surface/95",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 border-t border-l",
          accentCorner ? "border-accent" : "border-border-strong",
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-0 right-0 h-2.5 w-2.5 border-t border-r",
          accentCorner ? "border-accent" : "border-border-strong",
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l",
          accentCorner ? "border-accent" : "border-border-strong",
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r",
          accentCorner ? "border-accent" : "border-border-strong",
        )}
      />
      {children}
    </div>
  );
}
