import { NAV_ITEMS, SITE_METADATA } from "@/data/navigation";
import { PROFILE } from "@/data/profile";
import { SOCIAL_LINKS } from "@/data/socials";

/**
 * Telemetry-styled portfolio footer displaying DTR identity, tagline, navigation, and verified social endpoints.
 */
export function Footer() {
  return (
    <footer className="section-defer mt-auto border-t border-border-subtle bg-bg-elevated/60 px-5 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="space-y-2.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {PROFILE.identity} © {SITE_METADATA.copyrightYear}
            </p>
            <p className="font-display text-sm font-semibold tracking-[0.14em] text-text-primary uppercase sm:text-base">
              BUILT TO CREATE. DESIGNED TO IMPACT.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="font-mono text-xs uppercase tracking-[0.14em] text-text-secondary transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-border-subtle pt-6 text-xs text-text-muted sm:flex-row sm:items-center">
          <p className="font-mono uppercase tracking-[0.12em]">
            {PROFILE.identity} {"//"} {PROFILE.fullName}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target={link.platform === "email" ? undefined : "_blank"}
                rel={link.platform === "email" ? undefined : "noopener noreferrer"}
                className="font-mono uppercase tracking-[0.12em] text-text-secondary transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
