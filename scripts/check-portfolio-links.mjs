// Checks the built site (dist/) reads as the collective's site, not a personal portfolio.
// Run after `npm run build`: `npm run check:portfolio`. Exits non-zero on any failure.
//
// Owner corrections:
// - 13 December 2026: the site pushed visitors to the portfolio too hard.
// - 14 December 2026: ASMC (AS Multi-Task Collective) is a group of friends' effort, and the
//   site was focused on one person. So: no links to or mentions of the personal site
//   anywhere (structured data included), no founder framing, no he/his, and no personal name
//   on any page, the privacy and terms pages included ("that belongs to the portfolio").
// Text is read from the page body AND from attribute values (alt, title, aria-label, meta
// descriptions, og: tags), with HTML entities decoded, so a name can't hide in either.
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");

// The personal site, at any address it's deployed to (dlibrary-*.vercel.app and so on).
const PORTFOLIO = /\bdlibrary[\w-]*\.[a-z.]+/gi;
const MENTION = /working library|aaron's own site|his own site|personal site/gi;
// The full name counts once; either part on its own also counts.
const NAME = /\baaron(?:\s+(?:roy\s+)?suarez)?\b|\bsuarez\b/gi;
// "founder-led businesses" describes clients, so it's allowed.
const FOUNDER = /\b(co-?)?founders?\b(?!-led)|\bfounded by\b|technical lead/gi;
// One person behind ASMC, in the third person.
const PRONOUN = /\b(he|his|him|himself)\b/gi;

const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(html|txt|xml)$/.test(e.name)) files.push(p);
  }
})(dist);

const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "'", lsquo: "'", ldquo: '"', rdquo: '"', hellip: "…", ndash: "–", mdash: "—" };
const decode = (t) =>
  t
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => NAMED[n.toLowerCase()] ?? (/^([a-z])(acute|grave|circ|uml|tilde)$/i.test(n) ? n[0] : m))
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
// Page text plus every attribute value, scripts and styles left out.
const visible = (html) => {
  const body = html.replace(/<script\b[\s\S]*?<\/script>/gi, " ").replace(/<style\b[\s\S]*?<\/style>/gi, " ");
  const attrs = [...body.matchAll(/\s[\w:-]+\s*=\s*("([^"]*)"|'([^']*)')/g)].map((m) => m[2] ?? m[3]);
  return decode(body.replace(/<[^>]+>/g, " ") + " " + attrs.join(" "));
};
const jsonLd = (html) => (html.match(/<script\b[^>]*application\/ld\+json[^>]*>[\s\S]*?<\/script>/gi) || []).join("\n");

const errors = [];
for (const file of files) {
  const rel = "/" + path.relative(dist, file).replace(/\\/g, "/");
  const raw = fs.readFileSync(file, "utf8");
  const text = visible(raw);
  const markup = jsonLd(raw);

  const links = (raw.match(PORTFOLIO) || []).length;
  if (links) errors.push(`${rel}: ${links} reference(s) to the personal site (none allowed)`);
  const mentions = (text.match(MENTION) || []).length;
  if (mentions) errors.push(`${rel}: the personal site is mentioned ${mentions} time(s) (none allowed)`);

  const names = (text.match(NAME) || []).length;
  if (names) errors.push(`${rel}: the personal name appears ${names} time(s) (none allowed)`);
  if ((decode(markup).match(NAME) || []).length) errors.push(`${rel}: the personal name is in the structured data`);
  if (/"@type"\s*:\s*"Person"|"founder"\s*:/.test(markup)) errors.push(`${rel}: structured data has a founder or Person entity`);

  const founder = text.match(FOUNDER) || [];
  if (founder.length) errors.push(`${rel}: founder framing ("${founder[0]}"); ASMC is presented as a collective`);
  const pronoun = text.match(PRONOUN) || [];
  if (pronoun.length) errors.push(`${rel}: "${pronoun[0]}" describes one person; write as the collective ("we")`);
}

if (errors.length) {
  console.error(errors.map((e) => `ERROR ${e}`).join("\n"));
  console.error(`\n${errors.length} problem(s) in ${files.length} file(s).`);
  process.exit(1);
}
console.log(`OK ${files.length} file(s): no personal-site links or mentions, no founder framing, no personal name.`);
