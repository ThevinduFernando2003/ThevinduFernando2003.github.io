import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { marked } from "marked";

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  cover?: string;
  minutes: number;
  html: string;
  draft: boolean;
  /** Optional pin: lower numbers are listed first. */
  order: number;
};

const read = (dir: string, draft: boolean): Post[] => {
  const root = join(process.cwd(), "content", dir);
  if (!existsSync(root)) return [];
  return readdirSync(root)
    .filter((f) => f.endsWith(".md") && f !== "README.md")
    .map((file) => {
      const raw = readFileSync(join(root, file), "utf8").replace(/\r\n/g, "\n");
      const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
      if (!m) throw new Error(`${dir}/${file}: missing the --- header block`);
      const meta: Record<string, string> = {};
      for (const line of m[1].split("\n")) {
        const i = line.indexOf(":");
        if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
      }
      if (!meta.title || !meta.description || Number.isNaN(Date.parse(meta.date)))
        throw new Error(`${dir}/${file}: title, description and a valid date are required`);
      if (!draft && m[2].includes("[ADD:")) throw new Error(`${dir}/${file}: still has an [ADD: ...] note to fill in`);
      return {
        slug: file.slice(0, -3),
        title: meta.title,
        description: meta.description,
        date: meta.date,
        updated: meta.updated || undefined,
        tags: (meta.tags ?? "").split(",").map((t) => t.trim()).filter(Boolean),
        cover: meta.cover || undefined,
        minutes: Math.max(1, Math.round(m[2].split(/\s+/).length / 220)),
        html: marked.parse(m[2], { async: false }),
        draft,
        order: Number(meta.order) || 999,
      };
    });
};

/** Published posts, newest first. Drafts are included only under `npm run dev`. */
export const getPosts = (): Post[] =>
  [...read("blog", false), ...(process.env.NODE_ENV === "development" ? read("drafts", true) : [])].sort(
    (a, b) => a.order - b.order || b.date.localeCompare(a.date) || a.title.localeCompare(b.title),
  );

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
