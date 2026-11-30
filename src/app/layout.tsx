import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";
import { PROFILE } from "@/data/profile";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_TITLE = "D. Thrishanth Reddy | AI Developer & Full-Stack Builder";
const SITE_DESCRIPTION =
  "Explore the portfolio of D. Thrishanth Reddy — AI developer, full-stack builder and hackathon enthusiast building practical AI-powered applications.";

function resolveMetadataBase(): URL | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return undefined;
  try {
    return new URL(raw);
  } catch {
    return undefined;
  }
}

const metadataBase = resolveMetadataBase();

export const metadata: Metadata = {
  ...(metadataBase ? { metadataBase, alternates: { canonical: "/" } } : {}),
  title: {
    default: SITE_TITLE,
    template: `%s | ${PROFILE.identity}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: `${PROFILE.identity} Portfolio`,
  authors: [{ name: "D. Thrishanth Reddy", url: "https://github.com/THRISHANTH222" }],
  keywords: [
    "D. Thrishanth Reddy",
    "DTR",
    "AI Developer",
    "Full-Stack Builder",
    "Agentic AI",
    "RAG",
    "Next.js",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "DTR Portfolio",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "D. Thrishanth Reddy — AI Developer & Full-Stack Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0C",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg-primary text-text-primary flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-bg-primary"
        >
          SKIP TO MAIN CONTENT
        </a>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
