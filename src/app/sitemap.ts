import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");

  return [
    {
      url: siteUrl ? `${siteUrl}/` : "/",
      lastModified: "2026-11-30",
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
