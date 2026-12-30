import type { APIRoute, GetStaticPaths } from "astro";
import sharp from "sharp";
import { readFileSync } from "node:fs";
import { PAGES, ogKey } from "../../data/pages";

// The logo drawn by scripts/make-icons.mjs (npm run icons).
const LOGO = readFileSync("public/favicon.svg", "utf8");
const DW_MARK = readFileSync("public/brand/dworkbench-on-dark.svg", "utf8");

// 1200 x 630 share images, one per page, rendered from the page registry at build time.
export const getStaticPaths: GetStaticPaths = () =>
  PAGES.map((p) => ({ params: { key: ogKey(p.path) }, props: { kicker: p.og.kicker, title: p.og.title, product: p.path.startsWith("/dworkbench/") } }));

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function wrap(text: string, max: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    if ((line + " " + word).trim().length > max && line) { lines.push(line); line = word; }
    else line = (line + " " + word).trim();
  }
  if (line) lines.push(line);
  return lines;
}

export const GET: APIRoute = async ({ props }) => {
  const { kicker, title, product } = props as { kicker: string; title: string; product: boolean };
  let size = 68, max = 26;
  let lines = wrap(title, max);
  if (lines.length > 3) { size = 56; max = 32; lines = wrap(title, max); }
  if (lines.length > 4) lines = [...lines.slice(0, 3), lines.slice(3).join(" ")];
  const font = "Inter, 'Segoe UI', 'Helvetica Neue', 'DejaVu Sans', Arial, sans-serif";
  const lh = Math.round(size * 1.12);
  const top = Math.max(290 - ((lines.length - 1) * lh) / 2, 176 + lh);
  // The ASMC brand, as on the Facebook cover: dark slate gradient, faint 40px grid, teal,
  // the logo from public/favicon.svg, and the four-stop path from enquiry to paid.
  const mark = LOGO.replace(/<svg[^>]*>/, '<svg x="80" y="64" width="64" height="64" viewBox="0 0 64 64">');
  const stops = ["Enquiry", "Follow-up", "Booked", "Paid"];
  const x0 = 140, span = 920, py = 540;
  const grid = [
    ...Array.from({ length: 31 }, (_, i) => `<path d="M${i * 40} 0 V630"/>`),
    ...Array.from({ length: 16 }, (_, i) => `<path d="M0 ${i * 40} H1200"/>`),
  ].join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="0.6"><stop offset="0" stop-color="#0b1220"/><stop offset="1" stop-color="#11243a"/></linearGradient>
    <radialGradient id="glow" cx="0.92" cy="0" r="0.8"><stop offset="0" stop-color="#2dd4bf" stop-opacity="0.18"/><stop offset="1" stop-color="#2dd4bf" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <g stroke="#ffffff" stroke-opacity="0.055" stroke-width="1">${grid}</g>
  <rect width="1200" height="630" fill="url(#glow)"/>
  ${mark}
  ${product ? DW_MARK.replace(/<svg[^>]*viewBox="([^"]+)"[^>]*>/, '<svg x="800" y="56" width="320" height="88" preserveAspectRatio="xMaxYMid meet" viewBox="$1">') : ""}
  <text x="162" y="94" font-family="${font}" font-weight="700" font-size="26" fill="#f1f5f9">AS Multi-Task Collective</text>
  <text x="162" y="122" font-family="${font}" font-weight="600" font-size="16" fill="#2dd4bf" letter-spacing="1.5">CRM · AUTOMATION · MARKETING AND SALES OPERATIONS</text>
  <text x="80" y="${top - lh}" font-family="${font}" font-weight="600" font-size="24" fill="#2dd4bf" letter-spacing="1">${esc(kicker.toUpperCase())}</text>
  ${lines.map((l, i) => `<text x="80" y="${top + i * lh}" font-family="${font}" font-weight="800" font-size="${size}" fill="#f1f5f9">${esc(l)}</text>`).join("\n  ")}
  <path d="M${x0} ${py} H${x0 + span}" stroke="#2dd4bf" stroke-opacity="0.65" stroke-width="3"/>
  ${stops.map((label, i) => {
    const cx = x0 + (span / 3) * i;
    const last = i === stops.length - 1;
    return `<circle cx="${cx}" cy="${py}" r="11" fill="${last ? "#2dd4bf" : "#0b1220"}" stroke="#2dd4bf" stroke-width="3"/>
  <text x="${cx}" y="${py + 40}" text-anchor="middle" font-family="${font}" font-weight="600" font-size="20" fill="#cbd5e1">${label}</text>`;
  }).join("\n  ")}
</svg>`;
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
