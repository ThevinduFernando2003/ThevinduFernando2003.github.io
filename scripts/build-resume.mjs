// Prints the built /resume page to public/resume/Thevindu_Fernando_Resume.pdf.
// Run `npm run build` first, then `npm run resume`, then commit the PDF.
import { createServer } from "node:http";
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const PHONE = "+94 789962155";
const root = fileURLToPath(new URL("..", import.meta.url));
const out = join(root, "out");
const pdf = join(root, "public/resume/Thevindu_Fernando_Resume.pdf");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };

const server = createServer((req, res) => {
  let file = join(out, new URL(req.url, "http://localhost").pathname);
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
  res.end(readFileSync(file));
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));

const browser = await chromium.launch().catch(() => chromium.launch({ channel: "chrome" })).catch(() => chromium.launch({ channel: "msedge" }));
try {
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${server.address().port}/resume/`, { waitUntil: "networkidle" });
  await page.evaluate(async (phone) => {
    const el = document.querySelector("[data-phone]");
    el.textContent = phone;
    el.hidden = false;
    await document.fonts.ready;
  }, PHONE);
  mkdirSync(join(root, "public/resume"), { recursive: true });
  await page.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true, tagged: true });
  mkdirSync(join(out, "resume"), { recursive: true });
  copyFileSync(pdf, join(out, "resume/Thevindu_Fernando_Resume.pdf"));
  console.log("resume: saved", pdf);
} finally {
  await browser.close();
  server.close();
}
