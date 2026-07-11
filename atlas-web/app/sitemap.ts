import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getVerticals } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/how-it-works", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/results", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/security", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/roi-estimator", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/company", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/book", priority: 0.9, changeFrequency: "monthly" as const },
  ];

  const verticalRoutes = getVerticals().map((v) => ({
    path: `/solutions/${v.slug}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  }));

  return [...staticRoutes, ...verticalRoutes].map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
