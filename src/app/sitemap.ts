import type { MetadataRoute } from "next";
import { works } from "@/content/work";
import { experiments } from "@/content/experiments";

const base = "https://photographer-personal-portfolio-website.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    { path: "", priority: 1 },
    { path: "/work", priority: 0.9 },
    { path: "/play", priority: 0.7 },
    { path: "/film", priority: 0.8 },
    { path: "/experiments", priority: 0.7 },
    { path: "/contact", priority: 0.6 },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route.path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: route.priority,
    })),
    ...works.map((work) => ({
      url: `${base}/work/${work.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
    ...experiments.map((experiment) => ({
      url: `${base}/experiments/${experiment.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
