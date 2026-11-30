export type NavItem = {
  id: string;
  label: string;
  code: string;
  href: string;
};

export type SocialPlatform =
  | "github"
  | "x"
  | "linkedin"
  | "instagram"
  | "youtube"
  | "email";

export type SocialLink = {
  id: string;
  label: string;
  handle: string;
  href: string;
  platform: SocialPlatform;
  tag?: string;
};

export type ProfileData = {
  identity: string;
  fullName: string;
  role: string;
  tagline: string;
  secondaryMessage: string;
  availability: {
    status: "online" | "building" | "selective";
    label: string;
    location: string;
  };
  intro: {
    title: string;
    role: string;
    secondary: string;
    skipLabel: string;
    wireframeLabels: string[];
  };
  hero: {
    eyebrow: string;
    backdropTitle: string;
    marqueeText: string;
    headlineLines: string[];
    summary: string;
    cornerLeft: string[];
    cornerRightDesktop: string[];
    cornerRightTouch: string[];
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
    portrait: {
      src: string;
      alt: string;
      scanLabel: string;
      telemetryTags: string[];
    };
  };
  about: {
    index: string;
    eyebrow: string;
    backdropWord: string;
    headingLines: string[];
    title: string;
    paragraphs: string[];
    pillars: {
      label: string;
      value: string;
    }[];
    portraitCaption: string;
  };
  resume: {
    label: string;
    fileName: string;
    href: string;
    updatedAt: string;
  };
};

export type JourneyMediaType = "Certificate" | "Recognition Poster";

export type JourneyMediaItem = {
  id: string;
  milestoneId: string;
  milestoneIndex: string;
  milestoneTitle: string;
  title: string;
  imagePath: string;
  imageAlt: string;
  mediaType: JourneyMediaType;
  actionLabel: string;
  caption: string;
  width: number;
  height: number;
};

export type JourneyMilestone = {
  id: string;
  index: string;
  eventTitle: string;
  recognition: string;
  monogram: string;
  organizer?: string;
  eventSubtitle?: string;
  associatedTeam?: string;
  associatedProject?: {
    name: string;
    imagePath?: string;
    href?: string;
  };
  description: string;
  eventLogoPath?: string;
  eventPhotoPath?: string;
  certificateUrl?: string;
  assetStatusNote: string;
};

export type JourneySectionMeta = {
  sectionLabel: string;
  eyebrow: string;
  backdropWord: string;
  title: string;
  subtitle: string;
};

export type ProjectCategory = "Agentic Applications" | "AI Applications";

export type ProjectStatus = "Completed / Available" | "In Progress";

export type ProjectItem = {
  id: string;
  index: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  domain: string;
  status?: ProjectStatus;
  image: string;
  imageAlt: string;
  summary: string;
  highlight?: string;
  stack: string[];
  liveDemoUrl?: string;
  githubUrl?: string;
};

export type ProjectsShowcaseMeta = {
  index: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  swipeHint: string;
  allFilterLabel: string;
};

export type BuildingNowStage = {
  code: string;
  label: string;
};

export type BuildingNowItem = {
  id: string;
  number: string;
  workspaceTag: string;
  title: string;
  status: "In Progress";
  category: string;
  tagline: string;
  description: string;
  features: string[];
  technologies: string[];
  variant: "practice-loop" | "rag-pipeline";
  architectureLabel: string;
  stages: BuildingNowStage[];
  workspaceNote: string;
};

export type BuildingNowMeta = {
  index: string;
  eyebrow: string;
  backdropWord: string;
  title: string;
  subtitle: string;
  statusBanner: string;
};

export type GitHubConfig = {
  index: string;
  eyebrow: string;
  backdropWord: string;
  title: string;
  subtitle: string;
  username: string;
  profileUrl: string;
};

export type GitHubContributionLevel = 0 | 1 | 2 | 3 | 4;

export type GitHubContributionDay = {
  date: string;
  count: number;
  level: GitHubContributionLevel;
  tooltip: string;
};

export type GitHubContributionWeek = {
  days: (GitHubContributionDay | null)[];
};

export type GitHubContributionMonth = {
  label: string;
  weekIndex: number;
};

export type GitHubLanguageShare = {
  name: string;
  repoCount: number;
  percentage: number;
};

export type GitHubStats = {
  publicRepos: number;
  totalStars: number;
  followers: number;
  following: number;
  totalContributions: number | null;
};

export type GitHubActivityPayload = {
  username: string;
  profileUrl: string;
  fetchedAt: string;
  cached: boolean;
  stats: GitHubStats;
  languages: GitHubLanguageShare[];
  detectedLanguageRepoCount: number;
  contributionsAvailable: boolean;
  contributionWeeks: GitHubContributionWeek[];
  contributionMonths: GitHubContributionMonth[];
};

export type SiteMetadata = {
  brand: string;
  copyrightYear: string;
  buildVersion: string;
  footerStatement: string;
};
