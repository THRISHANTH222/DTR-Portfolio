import dynamic from "next/dynamic";
import { IntroProvider } from "@/components/intro/IntroContext";
import { IntroSequence } from "@/components/intro/IntroSequence";
import { Navbar } from "@/components/layout/Navbar";
import { BuildingNowSection } from "@/components/sections/BuildingNowSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PROFILE } from "@/data/profile";
import { CONTACT_EMAIL, SOCIAL_PROFILES } from "@/data/socials";

const DesktopCursor = dynamic(() =>
  import("@/components/ui/DesktopCursor").then((mod) => mod.DesktopCursor),
);
const AboutSection = dynamic(() =>
  import("@/components/sections/AboutSection").then((mod) => mod.AboutSection),
);
const JourneySection = dynamic(() =>
  import("@/components/sections/JourneySection").then((mod) => mod.JourneySection),
);
const ProjectsSection = dynamic(() =>
  import("@/components/sections/ProjectsSection").then((mod) => mod.ProjectsSection),
);
const GitHubSection = dynamic(() =>
  import("@/components/sections/GitHubSection").then((mod) => mod.GitHubSection),
);
const ConnectSection = dynamic(() =>
  import("@/components/sections/ConnectSection").then((mod) => mod.ConnectSection),
);
const Footer = dynamic(() =>
  import("@/components/layout/Footer").then((mod) => mod.Footer),
);

export default function Home() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.fullName,
    alternateName: PROFILE.identity,
    jobTitle: PROFILE.role,
    email: `mailto:${CONTACT_EMAIL}`,
    sameAs: SOCIAL_PROFILES.map((s) => s.href),
  };

  return (
    <IntroProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <IntroSequence />
      <DesktopCursor />
      <div className="flex min-h-screen flex-col bg-bg-primary text-text-primary">
        <Navbar />
        <main id="main-content" className="flex-1">
          <HeroSection />
          <AboutSection />
          <JourneySection />
          <ProjectsSection />
          <BuildingNowSection />
          <GitHubSection />
          <ConnectSection />
        </main>
        <Footer />
      </div>
    </IntroProvider>
  );
}
