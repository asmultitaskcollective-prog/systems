// Turns the built prototype (dist/) into paste-ready pieces for GoHighLevel's site builder.
// Run `npm run ghl` (it builds first). Output goes to ghl-export/ (not committed; CI uploads
// it as a build artifact). How to use it: docs/GHL-BUILD-GUIDE.md.
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const out = path.resolve("ghl-export");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, "pages"), { recursive: true });

const read = (rel) => fs.readFileSync(path.join(dist, rel), "utf8");
const home = read("index.html");

// 1. CSS: every <style> block from a page, scoped under .asmc so it can't touch GHL's own
//    builder styles. Self-hosted font files are replaced by Google Fonts' Inter.
const rawCss = [...home.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n");
function scope(css) {
  let outCss = "";
  let i = 0;
  while (i < css.length) {
    if (/\s/.test(css[i])) { i++; continue; }
    const brace = css.indexOf("{", i);
    if (brace < 0) break;
    const head = css.slice(i, brace).trim();
    let depth = 1, j = brace + 1;
    while (j < css.length && depth) { if (css[j] === "{") depth++; else if (css[j] === "}") depth--; j++; }
    const body = css.slice(brace + 1, j - 1);
    if (head.startsWith("@font-face")) { /* dropped: Inter comes from Google Fonts */ }
    else if (head.startsWith("@media") || head.startsWith("@supports") || head.startsWith("@container")) outCss += `${head}{${scope(body)}}`;
    else if (head.startsWith("@")) outCss += `${head}{${body}}`;
    else {
      const sel = head.split(",").map((s) => {
        s = s.trim();
        if (/^(:root|html|body)$/.test(s)) return ".asmc";
        if (/^(:root|html)\[/.test(s)) return s.replace(/^(:root|html)/, ".asmc");
        if (/^\*/.test(s) && !/^\*\s*\w/.test(s)) return `.asmc ${s}, .asmc`.replace(/, \.asmc$/, "") ;
        return `.asmc ${s}`;
      }).join(",");
      outCss += `${sel}{${body}}`;
    }
    i = j;
  }
  return outCss;
}
const css = `@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400..800&display=swap");\n` +
  `/* ASMC site styles, scoped to .asmc. Paste into Website → Settings → Custom CSS. */\n` + scope(rawCss) +
  `\n.asmc{font-family:"Inter",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}` +
  `\n.asmc h1,.asmc h2,.asmc h3,.asmc p,.asmc li,.asmc a,.asmc blockquote,.asmc summary{font-family:inherit}`;
fs.writeFileSync(path.join(out, "site.css"), css);

// Pages and their GoHighLevel paths. GHL website pages live at one-segment paths, so
// /services/gohighlevel/ becomes /services-gohighlevel; the home page stays at /.
// Set GHL_PATHS=nested to keep the prototype's nested paths instead.
const pages = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name === "index.html") pages.push(p);
  }
})(dist);
const relOf = (file) => "/" + path.relative(dist, file).replace(/\\/g, "/").replace(/index\.html$/, "");
const keyOf = (rel) => rel.replace(/^\/|\/$/g, "").replace(/\//g, "-") || "home";
const nested = process.env.GHL_PATHS === "nested";
const ghlPath = (rel) => (nested || rel === "/" ? rel : `/${keyOf(rel)}`);
const rels = pages.map(relOf).sort((a, b) => b.length - a.length); // longest first
const origin = new URL(home.match(/<link rel="canonical" href="([^"]*)"/)[1]).origin;

// Optional ghl-media.json in the repo root: { "og-home.png": "https://…", "inbox.jpg": "https://…" }
// filled in after uploading ghl-export/media/ to GHL's media library. Unmapped images are
// left out of the structured data rather than pointing at files GHL doesn't serve.
const mediaFile = path.resolve("ghl-media.json");
const media = fs.existsSync(mediaFile) ? JSON.parse(fs.readFileSync(mediaFile, "utf8")) : {};
const mediaName = (url) => {
  const p = new URL(url, origin).pathname;
  if (p.startsWith("/og/")) return `og-${p.slice(4)}`;
  return p.split("/").pop();
};

const relink = (html) =>
  html.replace(/href="(\/[^"#?]*)([#?][^"]*)?"/g, (m, p, rest = "") => (rels.includes(p) ? `href="${ghlPath(p)}${rest}"` : m))
      .replace(/src="\/screens\/([^"]+)"/g, (m, f) => (media[f] ? `src="${media[f]}"` : m));
const relinkUrls = (text) => {
  for (const rel of rels) if (rel !== "/") text = text.split(`${origin}${rel}`).join(`${origin}${ghlPath(rel)}`);
  return text;
};
function fixImages(node) {
  if (Array.isArray(node)) return node.forEach(fixImages);
  if (!node || typeof node !== "object") return;
  for (const k of ["image", "logo", "primaryImageOfPage"]) {
    if (typeof node[k] === "string") {
      const mapped = media[mediaName(node[k])];
      if (mapped) node[k] = mapped; else delete node[k];
    }
  }
  Object.values(node).forEach(fixImages);
}

// 2. Global header and footer, as their own blocks.
const header = home.match(/<header class="site-header">[\s\S]*?<\/header>/)[0];
const footer = home.match(/<footer class="site-footer">[\s\S]*?<\/footer>/)[0];
fs.writeFileSync(path.join(out, "global-header.html"), `<div class="asmc">${relink(header)}</div>\n`);
fs.writeFileSync(path.join(out, "global-footer.html"), `<div class="asmc">${relink(footer)}</div>\n`);

// 3. One folder per page: body.html (the page content) and head.html (structured data).
const rows = [["page", "GHL path", "title", "description", "h1", "social image file", "canonical", "embeds to paste"]];
const esc = (s) => `"${String(s).replace(/"/g, '""')}"`;
const decode = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
for (const file of pages.sort()) {
  const rel = relOf(file);
  const key = keyOf(rel);
  const html = fs.readFileSync(file, "utf8");
  const crumbs = html.match(/<nav class="crumbs"[\s\S]*?<\/nav>/)?.[0] ?? "";
  let main = html.match(/<main id="main">([\s\S]*?)<\/main>/)[1];
  const slots = [];
  // Forms and calendars stay inside the same Custom HTML element as GHL embed code. If the
  // widget URLs were set in src/data/site.ts the iframe is already here; if not, the email
  // fallback stays and a marker shows where to paste GHL's embed code.
  main = main.replace(/<div class="ghl-fallback"[^>]*data-ghl-slot="(\w+)"[\s\S]*?<\/div>/g, (m, kind) => {
    const label = { contact: "ASMC contact form", booking: "ASMC discovery-call calendar", health: "ASMC systems health check survey" }[kind];
    slots.push(`embed code: ${label}`);
    return `<!-- GHL-EMBED: replace the next block with the embed code of the ${label} (docs/GHL-BUILD-GUIDE.md, step 6) -->${m}`;
  });
  const ldText = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "{}";
  const ld = JSON.parse(relinkUrls(ldText));
  fixImages(ld);
  const title = decode(html.match(/<title>([^<]*)<\/title>/)[1]);
  const desc = decode(html.match(/<meta name="description" content="([^"]*)"/)[1]);
  const canonical = relinkUrls(html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? "");
  const og = mediaName(html.match(/<meta property="og:image" content="([^"]*)"/)?.[1] ?? "/og/home.png");
  const h1 = decode((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "").replace(/<[^>]+>/g, "").trim());
  const dir = path.join(out, "pages", key);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "body.html"), `<div class="asmc">\n${relink(crumbs)}\n${relink(main.trim())}\n</div>\n`);
  fs.writeFileSync(
    path.join(dir, "head.html"),
    `<!-- ${title} — paste into this page's settings: Custom code → Head. -->\n<script type="application/ld+json">${JSON.stringify(ld)}</script>\n`,
  );
  rows.push([key, ghlPath(rel), title, desc, h1, media[og] || og, canonical, slots.join("; ")]);
}
fs.writeFileSync(path.join(out, "seo-sheet.csv"), rows.map((r) => r.map(esc).join(",")).join("\n") + "\n");

// 4. Files to upload to GHL's media library, and text for its domain settings.
fs.mkdirSync(path.join(out, "media"), { recursive: true });
for (const f of fs.readdirSync(path.join(dist, "og"))) fs.copyFileSync(path.join(dist, "og", f), path.join(out, "media", `og-${f}`));
for (const f of fs.readdirSync(path.join(dist, "screens"))) fs.copyFileSync(path.join(dist, "screens", f), path.join(out, "media", f));
for (const f of ["favicon.png", "apple-touch-icon.png", "favicon.svg"]) fs.copyFileSync(path.join(dist, f), path.join(out, "media", f));
fs.copyFileSync(path.join(dist, "robots.txt"), path.join(out, "robots.txt"));
fs.writeFileSync(path.join(out, "llms.txt"), relinkUrls(fs.readFileSync(path.join(dist, "llms.txt"), "utf8")));
console.log(`GHL export: ${pages.length} pages, ${nested ? "nested" : "one-segment"} paths, ${Object.keys(media).length} mapped media files → ghl-export/`);
