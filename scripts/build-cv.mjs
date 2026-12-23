// Prints scripts/cv.html to public/cv/Thevindu_Fernando_CV.pdf.
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const pdf = fileURLToPath(new URL("../public/cv/Thevindu_Fernando_CV.pdf", import.meta.url));
const browser = await chromium.launch().catch(() => chromium.launch({ channel: "chrome" })).catch(() => chromium.launch({ channel: "msedge" }));
try {
  const page = await browser.newPage();
  await page.goto(new URL("./cv.html", import.meta.url).href);
  await page.pdf({ path: pdf, preferCSSPageSize: true, tagged: true });
  console.log("cv: saved", pdf);
} finally {
  await browser.close();
}
