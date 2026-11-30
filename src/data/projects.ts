import type { ProjectItem, ProjectsShowcaseMeta } from "@/types/portfolio";

export const PROJECTS_META: ProjectsShowcaseMeta = {
  index: "03",
  eyebrow: "SELECTED SYSTEMS // STACKED DECK",
  title: "PROJECTS.",
  subtitle:
    "AI applications and agentic systems built to solve real problems. Navigate the deck or swipe horizontally.",
  swipeHint: "SWIPE OR USE ARROWS",
  allFilterLabel: "All Systems",
};

/**
 * Editable verified project showcase records backed by /public/projects/ screenshots.
 * Live Demo and GitHub buttons render only when `liveDemoUrl` or `githubUrl` is provided.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-01",
    index: "01",
    slug: "agroguard",
    title: "AgroGuard",
    category: "Agentic Applications",
    domain: "AI Farming Agent",
    status: "Completed / Available",
    image: "/projects/AgroGuard.png",
    imageAlt: "AgroGuard — Climate-smart AI farming agent showcase",
    summary:
      "AI farming agent that predicts agricultural risks and guides farmers with crop recommendations, disease detection, irrigation insights, smart alerts, and market intelligence.",
    highlight: "Top 40 of 373 teams — WitchHunt National-Level Hackathon",
    stack: ["AI Agent", "Disease Detection", "Risk Prediction", "Smart Alerts"],
    liveDemoUrl: "https://agroguard24.lovable.app",
    githubUrl: "https://github.com/THRISHANTH222/agroguard24",
  },
  {
    id: "proj-02",
    index: "02",
    slug: "medico",
    title: "Medico",
    category: "AI Applications",
    domain: "Multilingual AI Health Assistant",
    status: "Completed / Available",
    image: "/projects/Medico.png",
    imageAlt: "Medico — Voice-first multilingual AI health assistant showcase",
    summary:
      "Voice-first AI health assistant supporting English, Telugu, and Hindi — providing accessible health guidance grounded in trusted medical knowledge.",
    highlight: "Voice-First & Multilingual (EN / TE / HI)",
    stack: ["Voice AI", "Multilingual NLP", "MOSS Knowledge", "Health Guidance"],
    liveDemoUrl: "https://medico-50u5.onrender.com",
    githubUrl: "https://github.com/THRISHANTH222/Medico",
  },
  {
    id: "proj-03",
    index: "03",
    slug: "cinemetrics-ai",
    title: "CineMetrics-AI",
    category: "AI Applications",
    domain: "AI Film & Sentiment Analytics",
    status: "Completed / Available",
    image: "/projects/CineMetricsAI.png",
    imageAlt: "CineMetrics-AI — AI-powered movie sentiment analytics showcase",
    summary:
      "AI-powered movie intelligence platform delivering real-time review insights, audience sentiment breakdowns, and trending film analytics.",
    stack: ["Sentiment Analysis", "Review Insights", "Analytics Dashboard", "AI"],
    liveDemoUrl: "https://cinemetrics-ai-2.onrender.com",
    githubUrl: "https://github.com/THRISHANTH222/CineMetrics-AI",
  },
  {
    id: "proj-04",
    index: "04",
    slug: "dtr-bg-remover",
    title: "DTR BG Remover",
    category: "AI Applications",
    domain: "Computer Vision Utility",
    status: "Completed / Available",
    image: "/projects/DTR Background Remover.png",
    imageAlt: "DTR BG Remover — Instant image background removal showcase",
    summary:
      "Fast AI-powered background removal utility with drag-and-drop upload and instant clean foreground isolation.",
    stack: ["Computer Vision", "Image Segmentation", "Drag & Drop UI", "Web App"],
    liveDemoUrl: "https://dtr222bgremover.created.app",
  },
  {
    id: "proj-05",
    index: "05",
    slug: "studymate-x",
    title: "StudyMate-X",
    category: "AI Applications",
    domain: "Document-Grounded AI Study Assistant",
    image: "/projects/StudyMate-X.png",
    imageAlt: "StudyMate-X — Document-grounded AI study assistant showcase",
    summary:
      "StudyMate-X is a document-grounded AI study assistant that lets users upload learning materials, ask questions, and get answers from the uploaded content. It combines local retrieval, a FastAPI backend, and a Next.js frontend, with extra tools for quizzes, revision notes, and chat history.",
    stack: ["Next.js", "FastAPI", "Local Retrieval", "Quizzes & Notes"],
  },
  {
    id: "proj-06",
    index: "06",
    slug: "trimath",
    title: "TRIMATH",
    category: "AI Applications",
    domain: "Interactive Math Learning",
    status: "In Progress",
    image: "/projects/TriMath.png",
    imageAlt: "TRIMATH — Interactive mathematics learning application in development",
    summary:
      "TRIMATH is an interactive mathematics learning application currently being developed, focused on structured problem practice, quizzes, and progressive skill building.",
    stack: ["Interactive Quizzes", "Math Practice", "EdTech"],
  },
  {
    id: "proj-07",
    index: "07",
    slug: "other-ai-applications",
    title: "Other AI Applications",
    category: "Agentic Applications",
    domain: "Upcoming Agentic & AI Work",
    status: "In Progress",
    image: "/projects/DTR Agentic AI.png",
    imageAlt: "Other AI Applications — Upcoming agentic AI work in progress",
    summary:
      "Upcoming agentic workflows and applied AI applications currently in progress, exploring autonomous task orchestration, workflow automation, and intelligent assistants.",
    highlight: "Upcoming Work — In Progress",
    stack: ["Agentic AI", "Workflow Automation", "Intelligent Assistants"],
  },
];
