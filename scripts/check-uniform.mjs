// Checks the built site (dist/) for per-page sizing of the page headline.
// Run after `npm run build`: `npm run check:uniform`. Exits non-zero on any failure.
//
// Owner correction, 13 December 2026: "Take a look at the services tab. Click one thing,
// it's a different size. There's no uniformity." A length-based class (h1-long) gave some
// pages a smaller headline than their siblings. Every page's H1 must use the one shared
// style: no size classes on the H1 (the rotating headline's own class is allowed).
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const ALLOWED = new Set(["", "rotator-heading"]);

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
  const html = fs.readFileSync(file, "utf8");
  for (const m of html.matchAll(/<h1\b([^>]*)>/gi)) {
    const cls = ((m[1].match(/class="([^"]*)"/) || [])[1] || "").split(/\s+/).filter(Boolean).sort().join(" ");
    if (!ALLOWED.has(cls)) errors.push(`${rel}: H1 has its own size class "${cls}"`);
  }
}
const css = fs.readFileSync(path.resolve("src/styles/global.css"), "utf8");
// Exactly one rule may size the page headline.
const h1Rules = [...css.matchAll(/([^{}]*\bh1\b[^{}]*)\{([^}]*)\}/g)].filter((m) => /font-size/.test(m[2])).map((m) => m[1].trim());
if (h1Rules.length !== 1) errors.push(`src/styles/global.css: ${h1Rules.length} rules size the H1 (${h1Rules.join("; ")}); there must be exactly one`);

if (errors.length) {
  console.error(errors.map((e) => `ERROR ${e}`).join("\n"));
  console.error(`\n${errors.length} problem(s). Every page headline must be the same size.`);
  process.exit(1);
}
console.log(`Checked ${files.length} pages. Every page headline uses the same size.`);
