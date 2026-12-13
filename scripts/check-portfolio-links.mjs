// Checks the built site (dist/) for links to Aaron's personal site, The Working Library.
// Run after `npm run build`: `npm run check:portfolio`. Exits non-zero on any failure.
//
// Owner correction, 13 December 2026: the ASMC site pushed visitors to the portfolio too
// hard (footer column, home, insights, every service, industry and case page). The
// portfolio may link to ASMC freely; ASMC links back only from the About page.
// Structured data (JSON-LD) is not a visible link and is ignored.
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const PORTFOLIO = /href="https?:\/\/dlibrary-omega\.vercel\.app[^"]*"/g;
const ALLOWED = new Map([["/about/index.html", 1]]); // page → most links allowed

const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith(".html")) files.push(p);
  }
})(dist);

const errors = [];
for (const file of files) {
  const rel = "/" + path.relative(dist, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8").replace(/<script\b[^>]*application\/ld\+json[^>]*>[\s\S]*?<\/script>/gi, "");
  const count = (html.match(PORTFOLIO) || []).length;
  const allowed = ALLOWED.get(rel) ?? 0;
  if (count > allowed) errors.push(`${rel}: ${count} link(s) to the portfolio, ${allowed} allowed`);
}
if (errors.length) {
  console.error(errors.map((e) => `ERROR ${e}`).join("\n"));
  console.error(`\n${errors.length} page(s) push to the portfolio. Only About may link to it, once.`);
  process.exit(1);
}
console.log(`Checked ${files.length} pages. Portfolio linked only from About.`);
