// Blog helper. See content/blog/README.md.
//   npm run blog new "Post title"     create a draft
//   npm run blog publish <slug>       move a draft to content/blog, dated today
//   npm run blog crosspost <slug>     export a copy for Dev.to / Hashnode
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";

const SITE = "https://thevindufernando2003.github.io";
const [cmd, ...rest] = process.argv.slice(2);
const arg = rest.join(" ").trim();
const now = new Date();
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
const die = (msg) => {
  console.error(msg);
  process.exit(1);
};
const file = (dir, slug) => `content/${dir}/${slug}.md`;

if (!arg || !["new", "publish", "crosspost"].includes(cmd))
  die('Usage: npm run blog new "Title" | npm run blog publish <slug> | npm run blog crosspost <slug>');
if (cmd !== "new" && !/^[a-z0-9-]+$/.test(arg)) die(`"${arg}" is not a slug (use the file name without .md)`);

if (cmd === "new") {
  const slug = arg.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (!slug) die("The title needs at least one letter or number.");
  const path = file("drafts", slug);
  if (existsSync(path) || existsSync(file("blog", slug))) die(`${slug} already exists`);
  mkdirSync("content/drafts", { recursive: true });
  writeFileSync(path, `---\ntitle: ${arg}\ndescription: One sentence for Google and the post list.\ndate: ${today}\ntags: software\n---\n\nWrite here.\n`);
  console.log(`Created ${path}. Preview: npm run dev, then http://localhost:3000/blog/${slug}/`);
}

if (cmd === "publish") {
  const from = file("drafts", arg);
  if (!existsSync(from)) die(`${from} not found`);
  if (existsSync(file("blog", arg))) die(`${file("blog", arg)} already exists`);
  const raw = readFileSync(from, "utf8");
  const notes = raw.match(/\[ADD:[^\]]*\]/g);
  if (notes) die(`Fill in these notes first:\n${notes.join("\n")}`);
  writeFileSync(from, raw.replace(/^date:.*$/m, `date: ${today}`));
  renameSync(from, file("blog", arg));
  console.log(`Moved to ${file("blog", arg)}. Commit and push to put it online.`);
}

if (cmd === "crosspost") {
  if (!existsSync(file("blog", arg))) die(`${arg} is not published yet`);
  const raw = readFileSync(file("blog", arg), "utf8").replace(/\r\n/g, "\n");
  const [, head, body] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const get = (k) => (head.match(new RegExp(`^${k}:\\s*(.*)$`, "m"))?.[1] ?? "").replace(/^"(.*)"$/, "$1");
  const url = `${SITE}/blog/${arg}/`;
  // Dev.to accepts up to four tags, letters and numbers only.
  const tags = get("tags").split(",").map((t) => t.toLowerCase().replace(/[^a-z0-9]/g, "")).filter(Boolean).slice(0, 4);
  const cover = get("cover");
  const out = [
    "---",
    `title: ${JSON.stringify(get("title"))}`,
    "published: false",
    `description: ${JSON.stringify(get("description"))}`,
    `tags: ${tags.join(", ")}`,
    `canonical_url: ${url}`,
    ...(cover ? [`cover_image: ${SITE}${cover}`] : []),
    "---",
    body.replace(/\]\(\//g, `](${SITE}/`).trimEnd(),
    "",
    `*Originally published at [${url.replace("https://", "")}](${url}).*`,
    "",
  ].join("\n");
  mkdirSync("content/crosspost", { recursive: true });
  writeFileSync(file("crosspost", arg), out);
  console.log(`Dev.to:   paste ${file("crosspost", arg)} into https://dev.to/new (the header sets the canonical URL)
Hashnode: paste the text below the header, then set the original URL in the draft's settings to ${url}
Medium:   https://medium.com/p/import and enter ${url} (the import sets the canonical URL)`);
}
