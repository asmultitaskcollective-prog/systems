// Checks the built site (dist/) for defensive, apologetic or slogan-style sales copy.
// Run after `npm run build`: `npm run check:voice`. Exits non-zero on any failure.
//
// Owner correction, 13 December 2026: the copy read as AI-polished and defensive
// ("hugas kamay"): repeated disclaimers, emphasis on being small, justifying the
// location, explaining what we won't do, and slogan-like fragments. This is a sales
// website. Contractual limits belong in the proposal, the terms and the FAQ answers
// that are asked for, not in the body. Terms and privacy pages are legal documents
// and are not checked.
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const SKIP = new Set(["/terms/index.html", "/privacy/index.html"]);

const RULES = [
  // Size and location framed as something to explain.
  [/small practice/i, "describes ASMC as small"],
  [/does the work (him|it)self|the person (on the call|doing the work)/i, "defensive reassurance about who does the work"],
  [/by arrangement/i, "frames working hours as a concession"],
  // Volunteered limits and guarantees.
  [/don.t (guarantee|promise)|no guaranteed|we won.t promise/i, "volunteers what we don't promise"],
  [/(never|not) (be )?dependent on us|dependent on us/i, "talks about leaving before being hired"],
  [/not the right fit/i, "invites the customer to doubt the fit"],
  [/what we don.t do|clear boundaries|ground rules|honest about limits|isn.t our strength/i, "limits talk"],
  // Announcing honesty instead of showing it.
  [/\bhonest(ly)?\b|plainly|we.d rather|look bigger/i, "announces honesty"],
  // Slogans and manufactured lines.
  [/nothing slips|described honestly|call, scope, build, handover|simple to say and hard to keep|stop meaning anything|five ways we help/i, "slogan"],
  // Explaining who is behind ASMC instead of showing the work (owner, 14 December 2026).
  [/group of friends|the name says|run as a collective|a collective based|who is behind asmc|we reply personally/i, "explains who we are; lead with services, work and proof"],
  // Sales wording.
  [/free call/i, "say 'consultation', not 'free call'"],
  [/made-up/i, "say 'demonstration data'"],
  // Owner, 30 December 2026: the location is the country only.
  [/\bcity,? *(ph\b|philippines)|addressLocality/i, "names a city; the location is only 'Philippines'"],
];

const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(html|txt)$/.test(e.name)) files.push(p);
  }
})(dist);

const visible = (html) =>
  html
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#39;|&rsquo;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");

const errors = [];
for (const file of files) {
  const rel = "/" + path.relative(dist, file).replace(/\\/g, "/");
  if (SKIP.has(rel)) continue;
  const raw = fs.readFileSync(file, "utf8");
  // Visible text, plus the page title and meta description (they're sales copy too).
  const meta = [...raw.matchAll(/<(?:title)>([^<]*)<\/title>|<meta name="description" content="([^"]*)"/g)].map((m) => m[1] || m[2]).join(" ");
  const text = (rel.endsWith(".html") ? visible(raw) : raw) + " " + meta;
  for (const [re, why] of RULES) {
    const m = text.match(re);
    if (m) errors.push(`${rel}: ${why}: "${m[0]}"`);
  }
}
if (errors.length) {
  console.error(errors.map((e) => `ERROR ${e}`).join("\n"));
  console.error(`\n${errors.length} problem(s) in the sales copy.`);
  process.exit(1);
}
console.log(`Checked ${files.length} files. No defensive or slogan copy.`);
