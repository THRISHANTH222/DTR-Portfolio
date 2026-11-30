import type { SocialLink } from "@/types/portfolio";

export const CONTACT_EMAIL = "thrishanth222@gmail.com";

export const CONNECT_META = {
  eyebrow: "SECTION 06 // CONNECTION ESTABLISHED",
  backdropWord: "LET'S CONNECT",
  headingLines: ["LET'S BUILD", "SOMETHING", "TOGETHER."] as const,
  description:
    "Have an idea, an opportunity, or an interesting problem to solve? I'm always interested in connecting with builders, developers, founders and people creating meaningful technology.",
  resumeCtaLabel: "DOWNLOAD RESUME ↗",
  emailLabel: "EMAIL",
} as const;

export const SOCIAL_PROFILES: SocialLink[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/d-thrishanth-reddy",
    href: "https://www.linkedin.com/in/d-thrishanth-reddy",
    platform: "linkedin",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "@THRISHANTH222",
    href: "https://github.com/THRISHANTH222",
    platform: "github",
  },
  {
    id: "x",
    label: "X",
    handle: "@Thrishanth1351",
    href: "https://x.com/Thrishanth1351",
    platform: "x",
  },
  {
    id: "instagram-personal",
    label: "Instagram Personal",
    handle: "@d.t.r.222",
    href: "https://www.instagram.com/d.t.r.222",
    platform: "instagram",
    tag: "PERSONAL",
  },
  {
    id: "instagram-official",
    label: "Instagram Official",
    handle: "@dtr_official_222",
    href: "https://www.instagram.com/dtr_official_222",
    platform: "instagram",
    tag: "OFFICIAL",
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "@dtr_222",
    href: "https://youtube.com/@dtr_222",
    platform: "youtube",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  ...SOCIAL_PROFILES,
  {
    id: "email",
    label: "Email",
    handle: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    platform: "email",
  },
];
