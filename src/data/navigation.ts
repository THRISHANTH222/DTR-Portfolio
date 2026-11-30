import type { NavItem, SiteMetadata } from "@/types/portfolio";

export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About", code: "01", href: "#about" },
  { id: "journey", label: "Journey", code: "02", href: "#journey" },
  { id: "projects", label: "Systems", code: "03", href: "#projects" },
  { id: "building", label: "Building", code: "04", href: "#building" },
  { id: "github", label: "GitHub", code: "05", href: "#github" },
  { id: "connect", label: "Connect", code: "06", href: "#connect" },
];

export const SITE_METADATA: SiteMetadata = {
  brand: "DTR",
  copyrightYear: "2026",
  buildVersion: "SYS.V1.0",
  footerStatement: "Engineered with Next.js, TypeScript, GSAP, Lenis & WebGL.",
};
