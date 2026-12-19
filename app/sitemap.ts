import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = ["/", "/courses", "/about", "/contact", "/privacy", "/terms"];
  return [
    ...staticPaths.map((p) => ({
      url: SITE_URL + p,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: p === "/" ? 1 : 0.7,
    })),
  ];
}
