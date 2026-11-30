import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-bg-primary hover:bg-[#d5f85a] border border-accent shadow-[0_0_24px_rgba(198,244,50,0.18)]",
  secondary:
    "bg-bg-elevated text-text-primary border border-border-strong hover:border-accent hover:text-accent",
  ghost:
    "bg-transparent text-text-secondary border border-transparent hover:border-border-subtle hover:text-text-primary",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-xs",
  md: "px-5 py-2.5 text-xs sm:text-sm",
  lg: "px-6 py-3.5 text-sm",
};

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
};

type AnchorButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
    external?: never;
  };

export type ButtonProps = AnchorButtonProps | NativeButtonProps;

/**
 * Cyberpunk kinetic action primitive supporting Next.js links, external/download anchors, and native buttons.
 */
export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    children,
    className,
    ...rest
  } = props;

  const hasHiddenClass = /(?:^|\s)hidden(?:\s|$)/.test(className ?? "");

  const classes = cn(
    "cyber-clip-sm items-center justify-center gap-2 font-mono uppercase tracking-[0.14em] font-medium transition-colors duration-200 select-none cursor-pointer disabled:opacity-50 disabled:pointer-events-none",
    !hasHiddenClass && "inline-flex",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  );

  if (typeof props.href === "string") {
    const { href, external, ...anchorProps } = rest as Omit<
      AnchorButtonProps,
      keyof BaseProps
    >;
    const isInternalRoute = href.startsWith("/") && !anchorProps.download && !external;

    if (isInternalRoute) {
      return (
        <Link href={href} className={classes} {...anchorProps}>
          {children}
        </Link>
      );
    }

    return (
      <a
        href={href}
        className={classes}
        target={external ? "_blank" : anchorProps.target}
        rel={external ? "noopener noreferrer" : anchorProps.rel}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const buttonProps = rest as Omit<NativeButtonProps, keyof BaseProps>;
  return (
    <button type={buttonProps.type ?? "button"} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
