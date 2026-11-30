import type { ProfileData } from "@/types/portfolio";

export const PROFILE: ProfileData = {
  identity: "DTR",
  fullName: "DONDAPATI THRISHANTH REDDY",
  role: "AI Developer",
  tagline: "I BUILD THINGS THAT MATTER.",
  secondaryMessage: "TURNING IDEAS INTO REALITY.",
  availability: {
    status: "online",
    label: "SYSTEMS ONLINE",
    location: "AI DEVELOPER",
  },
  intro: {
    title: "PORTFOLIO OF DTR",
    role: "AI DEVELOPER",
    secondary: "TURNING IDEAS INTO REALITY.",
    skipLabel: "Skip Intro",
    wireframeLabels: [
      "NAV // DTR",
      "DISPLAY // AI DEVELOPER",
      "PORTRAIT // STAGE",
      "ACTIONS // CTA",
    ],
  },
  hero: {
    eyebrow: "AI DEVELOPER",
    backdropTitle: "AI DEVELOPER",
    marqueeText: "DONDAPATI THRISHANTH REDDY",
    headlineLines: ["I BUILD THINGS", "THAT MATTER."],
    summary:
      "Building intelligent applications, AI agents and meaningful digital experiences.",
    cornerLeft: ["TURNING IDEAS", "INTO REALITY."],
    cornerRightDesktop: ["MOVE CURSOR OVER", "PORTRAIT TO SCAN"],
    cornerRightTouch: ["TAP PORTRAIT", "TO RUN SCAN"],
    primaryCta: {
      label: "Explore Projects",
      href: "#projects",
    },
    secondaryCta: {
      label: "Download Resume",
      href: "/resume/DTR-Resume.pdf",
    },
    portrait: {
      src: "/images/dtr-portrait.webp",
      alt: "Portrait of Dondapati Thrishanth Reddy (DTR), AI Developer",
      scanLabel: "BIOMETRIC // MECH-SCAN",
      telemetryTags: ["OCULAR.LOCK", "CERVICAL.SERVO", "EXOSHELL.ALIGN"],
    },
  },
  about: {
    index: "01",
    eyebrow: "ABOUT // THE BUILDER BEHIND DTR",
    backdropWord: "ABOUT DTR",
    headingLines: ["ABOUT", "DTR."],
    title: "BTech CSE (AI & ML) Student Building Real AI Systems.",
    paragraphs: [
      "I am Dondapati Thrishanth Reddy (DTR), currently pursuing a Bachelor of Technology in Artificial Intelligence and Machine Learning at JNTUA CEA (2025–2029).",
      "My journey into AI and software development started from a drive to turn ideas into working products—learning through hands-on experimentation, hackathons, and shipping real applications from scratch.",
      "Across AI agents, full-stack engineering, and entrepreneurship, I focus on building tools that solve tangible problems and move beyond prototypes into purposeful digital experiences.",
    ],
    pillars: [
      {
        label: "Academic Path",
        value: "B.Tech in CSE (AI & ML) — JNTUA CEA (2025–2029)",
      },
      {
        label: "Learning Philosophy",
        value: "Learn by building & shipping real-world applications",
      },
      {
        label: "Core Focus",
        value: "AI Agents, Full-Stack Development & Applied ML",
      },
      {
        label: "Mindset",
        value: "Entrepreneurship — Turning Ideas Into Reality",
      },
    ],
    portraitCaption: "DTR // AI DEVELOPER",
  },
  resume: {
    label: "Download Resume",
    fileName: "DTR-Resume.pdf",
    href: "/resume/DTR-Resume.pdf",
    updatedAt: "Updated 2026",
  },
};
