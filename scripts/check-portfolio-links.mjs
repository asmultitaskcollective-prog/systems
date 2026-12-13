// Checks the built site (dist/) for links to Aaron's personal site, The Working Library.
// Run after `npm run build`: `npm run check:portfolio`. Exits non-zero on any failure.
//
// Owner correction, 13 December 2026: the ASMC site pushed visitors to the portfolio too
// hard (footer column, home, insights, every service, industry and case page). The
// portfolio may link to ASMC freely; ASMC links back only from the About page, once, as a
// passing mention: no heading or section of its own, and the name appears once.
// Structured data (JSON-LD) is not a visible link and is ignored.
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");

// The portfolio address comes from the site settings, so a move to a new domain is still caught.
const siteTs = fs.readFileSync(path.resolve("src/data/site.ts"), "utf8");
const lib = (siteTs.match(/const LIB = "([^"]+)"/) || [])[1];
if (!lib) {
  console.error("ERROR could not read LIB from src/data/site.ts");
  process.exit(1);
}
const host = new URL(lib).host.replace(/[.*+?^${}()|[\]\\]/g, (c) => "\\" + c);
// Any quote style, with or without a scheme, any case; HTML attributes and Markdown links.
const PORTFOLIO = new RegExp(`(href|src|action)\\s*=\\s*["']?(https?:)?//${host}|\\]\\((https?:)?//${host}`, "gi");
// Headings that would give the portfolio a section of its own.
const HEADING = /working library|own writing|own site|personal site/i;
// Any way of naming the portfolio counts as a mention, linked or not.
const MENTION = /working library|aaron's own site|his own site|personal site/gi;
const ALLOWED = new Map([["/about/index.html", 1]]); // page → most links allowed

const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(html|txt|xml)$/.test(e.name)) files.push(p);
  }
})(dist);

const errors = [];
for (const file of files) {
  const rel = "/" + path.relative(dist, file).replace(/\\/g, "/");
  const text = fs.readFileSync(file, "utf8").replace(/<script\b[^>]*application\/ld\+json[^>]*>[\s\S]*?<\/script>/gi, "");
  const count = (text.match(PORTFOLIO) || []).length;
  const allowed = ALLOWED.get(rel) ?? 0;
  if (count > allowed) errors.push(`${rel}: ${count} link(s) to the portfolio, ${allowed} allowed`);
  // A passing mention, never its own heading or section (owner correction, 13 December 2026).
  for (const m of text.matchAll(/<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/gi)) {
    const heading = m[1].replace(/<[^>]+>/g, "").trim();
    if (HEADING.test(heading)) errors.push(`${rel}: heading "${heading}" gives the portfolio its own section`);
  }
  const mentions = (text.replace(/<[^>]+>/g, " ").match(MENTION) || []).length;
  if (mentions > allowed) errors.push(`${rel}: the portfolio is mentioned ${mentions} time(s), ${allowed} allowed`);
  // On About, the one link must sit in the founder box, not in a section of its own.
  if (rel === "/about/index.html" && count) {
    const box = (text.match(/<div class="side-box">[\s\S]*?<\/div>\s*<\/aside>/) || [""])[0];
    if ((box.match(PORTFOLIO) || []).length !== count) errors.push(`${rel}: the portfolio link must be the passing mention in the founder box`);
  }
}
if (errors.length) {
  console.error(errors.map((e) => `ERROR ${e}`).join("\n"));
  console.error(`\n${errors.length} file(s) push to the portfolio. Only About may link to it, once.`);
  process.exit(1);
}
console.log(`Checked ${files.length} files. Portfolio linked only from About.`);
