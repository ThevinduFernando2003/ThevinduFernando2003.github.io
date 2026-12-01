import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import gallery from "@/data/gallery.json";
import { featuredProjects, liveProjects, moreProjects } from "@/data/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const projectImages = [...featuredProjects, ...liveProjects, ...moreProjects]
    .map((p) => p.image)
    .filter((x): x is string => Boolean(x));
  const photos = (gallery as { type: string; url: string }[])
    .filter((g) => g.type === "image")
    .map((g) => g.url);

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${SITE_URL}/images/profile/thevindu-fernando.jpg`,
        ...[...projectImages, ...photos].map((u) => `${SITE_URL}${u}`),
      ],
    },
    { url: `${SITE_URL}/cv/Thevindu_Fernando_CV.pdf`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/papers/cyclone-ditwah-cse-event-study.pdf`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
  ];
}
