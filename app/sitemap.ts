import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

const PAGES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/pro/", priority: 0.9 },
  { path: "/junior/", priority: 0.9 },
  { path: "/soccer-ryugaku/", priority: 0.85 },
  { path: "/overseas-intern/", priority: 0.85 },
  { path: "/company/", priority: 0.6 },
  { path: "/privacy/", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((page) => ({
    url: absoluteUrl(page.path),
    changeFrequency: page.path === "/" ? "weekly" : "monthly",
    priority: page.priority,
  }));
}
