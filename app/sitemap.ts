import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getPosts } from "@/lib/blog";
import { demos } from "@/data/demos";
import gallery from "@/data/gallery.json";
import media from "@/data/project-media.json";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const projectImages = Object.values(media as Record<string, { src: string }[]>)
    .flat()
    .map((s) => s.src);
  const photos = (gallery as { type: string; url: string }[])
    .filter((g) => g.type === "image")
    .map((g) => g.url);

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${SITE_URL}/images/profile/thevindu-fernando.jpg`,
        ...[...projectImages, ...photos].map((u) => `${SITE_URL}${u}`),
      ],
    },
    ...["about", "experience", "projects", "research", "open-source", "achievements", "contact"].map((p) => ({
      url: `${SITE_URL}/${p}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p === "achievements" || p === "projects" ? 0.9 : 0.8,
    })),
    { url: `${SITE_URL}/demos/`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...demos.map((d) => ({
      url: `${SITE_URL}/demos/${d.slug}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    { url: `${SITE_URL}/blog/`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    ...getPosts().map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}/`,
      lastModified: new Date(p.updated ?? p.date),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/resume/`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/cv/Thevindu_Fernando_CV.pdf`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/papers/cyclone-ditwah-cse-event-study.pdf`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
  ];
}
