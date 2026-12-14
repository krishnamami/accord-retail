// After `vite build`: write dist/<path>/index.html for each page in PAGE_ROUTES, a copy of
// dist/index.html with that page's title, description, canonical URL and link-preview tags.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PAGE_ROUTES } from "../src/page-routes.js";

const SITE = "https://www.accordretail.io";
const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const base = readFileSync(join(dist, "index.html"), "utf-8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const [path, page] of Object.entries(PAGE_ROUTES)) {
  const url = SITE + path;
  const tags = [
    `<meta name="description" content="${esc(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Accord Retail" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta name="twitter:card" content="summary" />`,
  ].join("\n    ");
  if (!/<title>[^<]*<\/title>/.test(base)) throw new Error("dist/index.html has no <title>");
  const html = base.replace(/<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>\n    ${tags}`);
  mkdirSync(join(dist, path), { recursive: true });
  writeFileSync(join(dist, path, "index.html"), html);
  console.log(`prerendered ${path}`);
}
