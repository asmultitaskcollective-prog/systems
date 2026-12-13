// Checks the built site (dist/) against the Content-Security-Policy in public/_headers.
// Run after `npm run build`: `npm run check:csp`. Exits non-zero on any failure.
//
// Correction, 13 December 2026: the solutions map's script was inlined by the build, and the
// live CSP (script-src 'self' ..., no 'unsafe-inline') blocked it. Local previews send no CSP,
// so it only failed online. This check fails on any inline executable script.
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const headers = fs.readFileSync(path.resolve("public/_headers"), "utf8");
const csp = (headers.match(/Content-Security-Policy:\s*(.+)/) || [])[1] || "";
const scriptSrc = (csp.match(/script-src ([^;]+)/) || [])[1] || "";
const allowsInline = /'unsafe-inline'/.test(scriptSrc);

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
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = m[1];
    const body = m[2].trim();
    if (/\bsrc=/.test(attrs)) continue;
    if (/type=["']?application\/(ld\+)?json/i.test(attrs)) continue;
    if (!body) continue;
    if (!allowsInline) errors.push(`${rel}: inline <script${attrs}> is blocked by the live CSP (script-src ${scriptSrc.trim()})`);
  }
}

const unique = [...new Set(errors)];
if (unique.length) {
  console.error(unique.map((e) => `ERROR ${e}`).join("\n"));
  console.error(`\n${unique.length} CSP problem(s) in ${files.length} pages.`);
  process.exit(1);
}
console.log(`Checked ${files.length} pages. No inline scripts the CSP would block.`);
