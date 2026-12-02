import { featuredProjects, liveProjects, moreProjects, type Project } from "./projects";

export type DemoInfo = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
  /** Pages inside the demo, in tour order. */
  pages: string[];
};

const all: Project[] = [...featuredProjects, ...liveProjects, ...moreProjects];
const from = (slug: string, pages: string[]): DemoInfo => {
  const p = all.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown project ${slug}`);
  return { slug, title: p.title, tagline: p.tagline, description: p.description, tags: p.tags, github: p.github, live: p.live, pages };
};

/** Every project that has an interactive demo at /demos/<slug>. */
export const demos: DemoInfo[] = [
  from("learnmate-ai", ["Library", "Upload", "Ask", "Quiz", "Key points", "Model lab"]),
  from("ceylonguide-ai", ["Plan", "Itinerary", "Crowds", "Marketplace", "Admin"]),
];

export const demoSlugs = new Set(demos.map((d) => d.slug));
export const getDemo = (slug: string) => demos.find((d) => d.slug === slug);
