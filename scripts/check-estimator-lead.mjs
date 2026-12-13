// The estimator's email form posts leads to PUBLIC_ESTIMATOR_LEAD_URL (docs/ESTIMATOR.md). The CSP in
// public/_headers must allow that host in connect-src, or the browser blocks the request silently and the
// privacy page's "sent to ASMC" wording would be untrue. Run with the same environment as the build.
import fs from "node:fs";

const fromDotenv = () => {
  for (const f of [".env.production", ".env"]) {
    if (!fs.existsSync(f)) continue;
    const m = fs.readFileSync(f, "utf8").match(/^PUBLIC_ESTIMATOR_LEAD_URL=(.*)$/m);
    if (m) return m[1].trim().replace(/^["']|["']$/g, "");
  }
  return "";
};
const url = process.env.PUBLIC_ESTIMATOR_LEAD_URL || fromDotenv();
if (!url) {
  console.log("PUBLIC_ESTIMATOR_LEAD_URL is not set: the estimator sends no emails anywhere. Nothing to check.");
  process.exit(0);
}
let u;
try { u = new URL(url); } catch { console.error(`ERROR PUBLIC_ESTIMATOR_LEAD_URL is not a URL: ${url}`); process.exit(1); }
if (u.protocol !== "https:") { console.error(`ERROR PUBLIC_ESTIMATOR_LEAD_URL must be https: ${url}`); process.exit(1); }
const headers = fs.readFileSync("public/_headers", "utf8");
const connect = headers.match(/connect-src ([^;]+);/)?.[1].split(/\s+/) ?? [];
const allowed = connect.some((src) => {
  if (src === `${u.protocol}//${u.host}`) return true;
  const wild = src.match(/^https:\/\/\*\.(.+)$/);
  return !!wild && u.host.endsWith(`.${wild[1]}`);
});
if (!allowed) {
  console.error(`ERROR the CSP connect-src in public/_headers doesn't allow ${u.protocol}//${u.host}, so estimator leads would be blocked. Add it there.`);
  process.exit(1);
}
console.log(`Estimator leads go to ${u.host}, which the CSP allows.`);
