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

// Google Analytics (added 27 December 2026) is loaded by src/scripts/analytics.ts after a visitor accepts.
// The page's own HTML must never load it (whether the script waits for a yes is tested in a browser), and the policy must let it through once accepted, or it fails online only.
const pages = files.map((file) => ({ rel: "/" + path.relative(dist, file).replace(/\\/g, "/"), html: fs.readFileSync(file, "utf8") }));
for (const { rel, html } of pages) {
  if (/<(script|link|img|iframe)\b[^>]*(googletagmanager|google-analytics)/i.test(html)) errors.push(`${rel}: loads Google Analytics before the visitor accepts`);
}
if (pages.some(({ html }) => html.includes('id="consent"'))) {
  const connectSrc = (csp.match(/connect-src ([^;]+)/) || [])[1] || "";
  if (!scriptSrc.includes("https://www.googletagmanager.com")) errors.push("script-src blocks Google Analytics");
  if (!connectSrc.includes("https://*.google-analytics.com")) errors.push("connect-src blocks Google Analytics");
  // Only the policy itself counts: the cookie question on every page names Google Analytics too.
  const privacy = pages.find(({ rel }) => rel === "/privacy/index.html")?.html.match(/<main\b[\s\S]*?<\/main>/)?.[0] ?? "";
  if (!privacy.includes("Google Analytics")) errors.push("/privacy/: Google Analytics is on but not mentioned");
}

const unique = [...new Set(errors)];
if (unique.length) {
  console.error(unique.map((e) => `ERROR ${e}`).join("\n"));
  console.error(`\n${unique.length} CSP problem(s) in ${files.length} pages.`);
  process.exit(1);
}
console.log(`Checked ${files.length} pages. No inline scripts the CSP would block.`);
