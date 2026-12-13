// Checks the built site (dist/) for claims the owner has ruled out. Run after
// `npm run build`: `npm run check:claims`. Exits non-zero on any failure.
//
// Each rule comes from a correction (see the Checks register in the Verification SOP):
// 1. Australia is a target market. The site may welcome Australian businesses, but must
//    never say ASMC already has Australian clients.
// 2. A past client must not recognise their own set-up: no client names, campaign names,
//    cities, or names of a client's own software on any page or in llms.txt.
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(html|txt|xml)$/.test(e.name)) files.push(p);
  }
})(dist);

// Words and links that identify a past client or their own systems.
const IDENTIFYING = [
  /AD Glazing/i,
  /Express Sunrooms/i,
  /TX Gutter/i,
  /Orange Rentals/i,
  /Dual Wing/i,
  /Liverpool/i,
  /Business Pilot/i,
  /Tradify/i,
  /landlord-list-open-rate/i,
  /shadow pilot with one installer/i,
  /built inside glazing work/i,
];

// 3. No limits or "what we don't do" talk in the body of the site (owner correction,
//    13 December 2026: "we don't talk about limits on the site body of all places").
//    Scope and terms belong in the written quote, the FAQ and the terms page.
const LIMITS = [
  /what we don.t do/i,
  /clear boundaries/i,
  /honest about limits/i,
  /<b>Boundary:<\/b>/i,
  /no overclaiming/i,
  /look bigger than we are/i,
  /isn.t our strength/i,
  /we don.t run ads/i,
];

// A sentence that mentions Australia alongside a client claim must also say "welcome"
// or "open to"; anything else reads as a claim of past Australian clients.
const CLAIM = /\b(clients?|work(?:ing)? with|worked with|with (?:businesses|clients|companies)|our [a-z ]*work)\b/i;
const OPEN = /\b(welcom\w*|open to)\b/i;

const text = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<\/(p|li|h[1-6]|dd|dt|div|td|th|summary|figcaption)>/gi, ". ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#39;|&rsquo;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");

const errors = [];
for (const file of files) {
  const rel = "/" + path.relative(dist, file).replace(/\\/g, "/");
  const raw = fs.readFileSync(file, "utf8");
  for (const re of IDENTIFYING) {
    const m = raw.match(re);
    if (m) errors.push(`${rel}: identifying text "${m[0]}"`);
  }
  for (const re of LIMITS) {
    const m = raw.match(re);
    if (m) errors.push(`${rel}: limits talk in the page body "${m[0].replace(/<[^>]+>/g, "")}"`);
  }
  for (const m of raw.matchAll(/<dt>\s*Clients\s*<\/dt>\s*<dd>([^<]*)<\/dd>/gi)) {
    if (/Australia/.test(m[1]) && !OPEN.test(m[1])) errors.push(`${rel}: "Clients" list includes Australia`);
  }
  const body = rel.endsWith(".html") ? text(raw) : raw;
  for (const sentence of body.split(/(?<=[.!?])\s+/)) {
    if (/Australia/.test(sentence) && CLAIM.test(sentence) && !OPEN.test(sentence)) {
      errors.push(`${rel}: reads as a claim of Australian clients: "${sentence.trim().slice(0, 140)}"`);
    }
  }
}

const unique = [...new Set(errors)];
if (unique.length) {
  console.error(unique.map((e) => `ERROR ${e}`).join("\n"));
  console.error(`\n${unique.length} claim problem(s) in ${files.length} files.`);
  process.exit(1);
}
console.log(`Checked ${files.length} files. No claim problems.`);
