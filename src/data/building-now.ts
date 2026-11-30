import type { BuildingNowItem, BuildingNowMeta } from "@/types/portfolio";

export const BUILDING_NOW_META: BuildingNowMeta = {
  index: "04",
  eyebrow: "BUILDING NOW // ACTIVE WORKSPACE",
  backdropWord: "BUILDING NOW",
  title: "ACTIVE ENGINEERING BUILDS.",
  subtitle:
    "Live systems currently in active architecture, iteration, and validation — presented directly from the engineering workbench before public release.",
  statusBanner: "02 ACTIVE WORKSTREAMS // IN PROGRESS",
};

export const BUILDING_NOW: BuildingNowItem[] = [
  {
    id: "bn-01",
    number: "01",
    workspaceTag: "LAB // EDTECH-PWA",
    title: "TriMath",
    status: "In Progress",
    category: "EdTech / Mathematics / PWA",
    tagline: "Making mathematics a daily habit.",
    description:
      "A gamified mathematics learning platform that encourages consistent daily practice through challenges, progress tracking, streaks and rewards.",
    features: [
      "Daily challenges",
      "Two questions per day",
      "Instant feedback",
      "Streak tracking",
      "Rewards",
      "Certification countdown",
      "Custom question banks",
    ],
    technologies: [
      "PWA",
      "EdTech",
      "Interactive Challenges",
      "Streak Tracking",
      "Custom Question Banks",
    ],
    variant: "practice-loop",
    architectureLabel: "DAILY HABIT ENGINE // LOOP TOPOLOGY",
    stages: [
      { code: "01", label: "02 Questions / Day" },
      { code: "02", label: "Instant Feedback" },
      { code: "03", label: "Streaks & Rewards" },
      { code: "04", label: "Cert Countdown" },
    ],
    workspaceNote: "Active iteration — habit loop, bank engine & PWA workflows in development.",
  },
  {
    id: "bn-02",
    number: "02",
    workspaceTag: "LAB // RAG-SYSTEM",
    title: "Project ATLAS",
    status: "In Progress",
    category: "AI / RAG / Edge AI / Backend Engineering",
    tagline: "Your organization's knowledge. One intelligent assistant.",
    description:
      "An AI-powered knowledge assistant that processes organizational documents and knowledge sources to deliver accurate, context-aware answers using LLMs and Retrieval-Augmented Generation.",
    features: [
      "Document ingestion",
      "Text extraction",
      "Chunking",
      "Embeddings",
      "Vector search",
      "Grounded responses",
      "FastAPI backend",
      "Edge AI capabilities",
    ],
    technologies: [
      "FastAPI",
      "LLMs",
      "RAG",
      "Embeddings",
      "Vector Search",
      "Edge AI",
    ],
    variant: "rag-pipeline",
    architectureLabel: "KNOWLEDGE PIPELINE // RETRIEVAL TOPOLOGY",
    stages: [
      { code: "INGEST", label: "Docs & Extract" },
      { code: "INDEX", label: "Chunk & Embed" },
      { code: "QUERY", label: "Vector Search" },
      { code: "OUTPUT", label: "Grounded LLM" },
    ],
    workspaceNote: "Active build — ingestion pipeline, FastAPI retrieval services & Edge AI runtime.",
  },
];
