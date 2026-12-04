// Pulls the Medium RSS feed into data/medium.json at build time.
// The story HTML is reduced to an allow-list of tags and attributes so it can be
// rendered on the site safely. If the feed can't be reached, the existing file is kept.
import { writeFileSync, existsSync, readdirSync, readFileSync } from "node:fs";

const FEED = "https://medium.com/feed/@thevindufernando0315";
const OUT = new URL("../data/medium.json", import.meta.url);

const ALLOWED = new Set([
  "p", "h1", "h2", "h3", "h4", "strong", "em", "b", "i", "a", "ul", "ol", "li",
  "blockquote", "pre", "code", "figure", "figcaption", "img", "br", "hr",
]);
const VOID = new Set(["img", "br", "hr"]);

const decode = (s) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'").replace(/&amp;/g, "&");

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i"));
  return m ? (m[2] ?? m[3] ?? "") : null;
};
const safeUrl = (u) => (u && /^https:\/\//i.test(u.trim()) ? u.trim().replace(/"/g, "%22") : null);

function sanitize(html) {
  // Drop elements whose content must never render.
  html = html.replace(/<(script|style|iframe|object|embed|noscript)[\s\S]*?<\/\1\s*>/gi, "");
  return html.replace(/<\/?([a-zA-Z0-9]+)([^>]*)>/g, (tag, rawName) => {
    const name = rawName.toLowerCase();
    if (!ALLOWED.has(name)) return "";
    if (tag.startsWith("</")) return VOID.has(name) ? "" : `</${name}>`;
    if (name === "a") {
      const href = safeUrl(attr(tag, "href"));
      return href ? `<a href="${href}" target="_blank" rel="noopener noreferrer nofollow">` : "<a>";
    }
    if (name === "img") {
      const src = safeUrl(attr(tag, "src"));
      if (!src || src.includes("/_/stat")) return ""; // skip Medium's tracking pixel
      const alt = (attr(tag, "alt") ?? "").replace(/[<>"]/g, "");
      return `<img src="${src}" alt="${alt}" loading="lazy">`;
    }
    return `<${name}>`;
  });
}

const text = (html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const pick = (item, tag) => {
  const m = item.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return m ? decode(m[1]).trim() : "";
};

// Titles published on this site's own blog, so their Medium copies are not listed twice.
const BLOG = new URL("../content/blog/", import.meta.url);
const key = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const own = new Set(
  (existsSync(BLOG) ? readdirSync(BLOG) : [])
    .filter((f) => f.endsWith(".md"))
    .map((f) => key(readFileSync(new URL(f, BLOG), "utf8").match(/^title:(.*)$/m)?.[1] ?? "")),
);

try {
  const res = await fetch(FEED, { headers: { "User-Agent": "portfolio-build" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const xml = await res.text();
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]);
  const all = items.map((item) => {
    const raw = pick(item, "content:encoded");
    const content = sanitize(raw);
    const title = pick(item, "title");
    let plain = text(content);
    if (plain.startsWith(title)) plain = plain.slice(title.length).trim();
    const link = pick(item, "link").split("?")[0];
    return {
      id: link.split("-").pop(),
      title,
      link,
      date: new Date(pick(item, "pubDate")).toISOString(),
      tags: [...item.matchAll(/<category>([\s\S]*?)<\/category>/g)].map((m) => decode(m[1])),
      cover: safeUrl(raw.match(/<img[^>]+src="([^"]+)"/)?.[1] ?? null),
      excerpt: plain.slice(0, 220).replace(/\s\S*$/, "") + "…",
      minutes: Math.max(1, Math.round(plain.split(" ").length / 220)),
      content,
    };
  });
  if (!all.length) throw new Error("feed had no items");
  const posts = all.filter((p) => !own.has(key(p.title)));
  writeFileSync(OUT, JSON.stringify(posts, null, 2) + "\n");
  console.log(`medium: saved ${posts.length} stories`);
} catch (e) {
  if (!existsSync(OUT)) writeFileSync(OUT, "[]\n");
  console.warn(`medium: feed unavailable (${e.message}); keeping existing data`);
}
