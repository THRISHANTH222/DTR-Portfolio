"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { NAV_ITEMS, SITE_METADATA } from "@/data/navigation";
import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/cn";

/**
 * Streamlined HUD navigation bar matching Sequences 1 & 2 while keeping mobile accessibility.
 */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-subtle/70 bg-bg-primary/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="group inline-flex items-center gap-3 font-display text-base font-bold tracking-[0.16em] text-text-primary sm:text-lg"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 items-center justify-center border border-border-accent bg-accent/10 font-mono text-[10px] text-accent transition-colors group-hover:bg-accent group-hover:text-bg-primary"
          >
            {SITE_METADATA.brand.slice(0, 1)}
          </span>
          <span>{SITE_METADATA.brand}</span>
          <span className="hidden font-mono text-[10px] font-normal tracking-[0.2em] text-text-muted sm:inline">
            {"//"} {PROFILE.role.toUpperCase()}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="group inline-flex items-center gap-1.5 px-2 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary transition-colors hover:text-text-primary xl:px-3"
            >
              <span className="text-[10px] text-text-muted transition-colors group-hover:text-accent">
                {item.code}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            href={PROFILE.resume.href}
            download={PROFILE.resume.fileName}
            variant="secondary"
            size="sm"
            className="hidden sm:inline-flex"
          >
            {PROFILE.resume.label}
          </Button>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 items-center gap-2 border border-border-strong bg-bg-elevated px-3 font-mono text-xs uppercase tracking-[0.16em] text-text-primary transition-colors hover:border-accent hover:text-accent lg:hidden"
          >
            <span>{menuOpen ? "CLOSE" : "MENU"}</span>
            <span aria-hidden="true" className="text-accent">
              {menuOpen ? "[×]" : "[≡]"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile & tablet navigation drawer */}
      <div
        id="mobile-nav-drawer"
        className={cn(
          "border-t border-border-subtle bg-bg-elevated lg:hidden",
          menuOpen ? "block" : "hidden",
        )}
      >
        <nav
          aria-label="Mobile navigation"
          className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4 sm:px-8"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between border border-transparent px-3 py-3 font-mono text-xs uppercase tracking-[0.16em] text-text-secondary transition-colors hover:border-border-subtle hover:bg-bg-surface hover:text-text-primary"
            >
              <span>{item.label}</span>
              <span className="text-accent">{item.code}</span>
            </a>
          ))}
          <div className="mt-3 border-t border-border-subtle pt-3">
            <Button
              href={PROFILE.resume.href}
              download={PROFILE.resume.fileName}
              variant="primary"
              size="md"
              className="w-full"
            >
              {PROFILE.resume.label}
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
