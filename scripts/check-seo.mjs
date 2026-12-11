// Checks the built site (dist/) against the SEO rules in docs/SEO.md.
// Run after `npm run build`: `npm run check:seo`. Exits non-zero on any failure.
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith(".html")) files.push(p);
  }
})(dist);

const errors = [];
const warn = [];
const titles = new Map();
const descs = new Map();
const exists = (href) => {
  const clean = href.split("#")[0].split("?")[0];
  if (!clean || clean === "/") return fs.existsSync(path.join(dist, "index.html"));
  const p = path.join(dist, clean);
  return fs.existsSync(p) || fs.existsSync(path.join(p, "index.html"));
};

for (const file of files) {
  const rel = "/" + path.relative(dist, file).replace(/\\/g, "/").replace(/index\.html$/, "");
  const html = fs.readFileSync(file, "utf8");
  const is404 = rel === "/404.html";
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) errors.push(`${rel}: ${h1} <h1> elements (want 1)`);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  if (!title) errors.push(`${rel}: no <title>`);
  if (title.length > 70) warn.push(`${rel}: title is ${title.length} characters`);
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  if (!desc) errors.push(`${rel}: no meta description`);
  if (desc.length > 170 || desc.length < 70) warn.push(`${rel}: description is ${desc.length} characters`);
  if (!is404) {
    if (titles.has(title)) errors.push(`${rel}: duplicate title with ${titles.get(title)}`);
    titles.set(title, rel);
    if (descs.has(desc)) errors.push(`${rel}: duplicate description with ${descs.get(desc)}`);
    descs.set(desc, rel);
    const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
    if (!canonical) errors.push(`${rel}: no canonical`);
    else if (new URL(canonical).pathname !== rel) errors.push(`${rel}: canonical points to ${canonical}`);
    const og = html.match(/<meta property="og:image" content="([^"]*)"/)?.[1];
    if (!og || !exists(new URL(og).pathname)) errors.push(`${rel}: missing Open Graph image ${og}`);
  }
  if (!/<html lang="en">/.test(html)) errors.push(`${rel}: no lang attribute`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]);
      const text = JSON.stringify(data);
      if (/AggregateRating|"Review"/.test(text)) errors.push(`${rel}: review or rating markup is not allowed`);
      // FAQPage answers must be visible on the page, word for word.
      for (const node of data["@graph"] ?? [data]) {
        if (node["@type"] !== "FAQPage") continue;
        const decoded = html.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
        for (const q of node.mainEntity) {
          if (!decoded.includes(`<p>${q.acceptedAnswer.text}</p>`)) errors.push(`${rel}: FAQ answer not visible: "${q.name}"`);
        }
      }
    } catch (e) {
      errors.push(`${rel}: invalid JSON-LD (${e.message})`);
    }
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt=/.test(m[0])) errors.push(`${rel}: image without alt`);
  }
  for (const m of html.matchAll(/href="(\/[^"]*)"/g)) {
    if (!exists(m[1])) errors.push(`${rel}: broken internal link ${m[1]}`);
  }
}

for (const f of ["robots.txt", "sitemap.xml", "llms.txt"]) if (!fs.existsSync(path.join(dist, f))) errors.push(`missing ${f}`);
const sitemap = fs.readFileSync(path.join(dist, "sitemap.xml"), "utf8");
const inSitemap = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
for (const p of inSitemap) if (!exists(p)) errors.push(`sitemap lists missing page ${p}`);
const pages = files.map((f) => "/" + path.relative(dist, f).replace(/\\/g, "/").replace(/index\.html$/, "")).filter((p) => p !== "/404.html");
const noindex = (p) => /<meta name="robots" content="noindex/.test(fs.readFileSync(path.join(dist, p, "index.html"), "utf8"));
for (const p of pages) {
  if (noindex(p)) {
    if (inSitemap.includes(p)) errors.push(`noindex page in sitemap: ${p}`);
  } else if (!inSitemap.includes(p)) errors.push(`page not in sitemap: ${p}`);
}

console.log(`Checked ${files.length} pages, ${inSitemap.length} sitemap URLs.`);
warn.forEach((w) => console.log("warn:", w));
errors.forEach((e) => console.log("FAIL:", e));
if (errors.length) process.exit(1);
console.log("All SEO checks passed.");
