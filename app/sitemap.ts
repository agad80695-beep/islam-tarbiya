import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { courses } from "@/data/courses";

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
    ...courses.map((c) => ({
      url: `${SITE_URL}/course/${c.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
