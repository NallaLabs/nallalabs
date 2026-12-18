import type { MetadataRoute } from "next";
import { weeks } from "@/lib/academy/courses/zero-to-hero";
import { sessions } from "@/lib/academy/courses/ai-at-work";
import { ACADEMY_URL } from "@/lib/academy/site";

// Served as academy.nallalabs.xyz/sitemap.xml via the rewrite in next.config.ts.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: ACADEMY_URL, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${ACADEMY_URL}/ai-at-work`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    ...sessions.map((s) => ({
      url: `${ACADEMY_URL}/ai-at-work/session/${s.number}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    { url: `${ACADEMY_URL}/zero-to-hero`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    ...weeks.flatMap((w) => [
      {
        url: `${ACADEMY_URL}/zero-to-hero/week/${w.number}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      },
      ...w.days.map((_, i) => ({
        url: `${ACADEMY_URL}/zero-to-hero/week/${w.number}/day/${i + 1}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.5,
      })),
    ]),
  ];
}
