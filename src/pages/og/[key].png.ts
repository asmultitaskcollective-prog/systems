import type { APIRoute, GetStaticPaths } from "astro";
import sharp from "sharp";
import { PAGES, ogKey } from "../../data/pages";

// 1200 x 630 share images, one per page, rendered from the page registry at build time.
export const getStaticPaths: GetStaticPaths = () =>
  PAGES.map((p) => ({ params: { key: ogKey(p.path) }, props: { kicker: p.og.kicker, title: p.og.title } }));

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
  const { kicker, title } = props as { kicker: string; title: string };
  let size = 68, max = 26;
  let lines = wrap(title, max);
  if (lines.length > 3) { size = 56; max = 32; lines = wrap(title, max); }
  if (lines.length > 4) lines = [...lines.slice(0, 3), lines.slice(3).join(" ")];
  const font = "Inter, 'Segoe UI', 'Helvetica Neue', 'DejaVu Sans', Arial, sans-serif";
  const lh = Math.round(size * 1.12);
  const top = 300 - ((lines.length - 1) * lh) / 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="g" cx="0.9" cy="0" r="0.9"><stop offset="0" stop-color="#2070d8" stop-opacity="0.45"/><stop offset="1" stop-color="#0a1120" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0a1120"/>
  <rect width="1200" height="630" fill="url(#g)"/>
  <g stroke="#7fb2ee" stroke-opacity="0.35" stroke-width="2" fill="none">
    <path d="M80 560 H1120"/>
  </g>
  ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<circle cx="${80 + i * 173.3}" cy="560" r="${i === 6 ? 9 : 6}" fill="${i === 6 ? "#4ade80" : "#7fb2ee"}"/>`).join("")}
  <rect x="80" y="70" width="56" height="56" rx="12" fill="#111111"/>
  <text x="88" y="104" font-family="Georgia, serif" font-weight="700" font-size="24" fill="#2f6de0">A</text>
  <text x="86" y="122" font-family="Georgia, serif" font-weight="700" font-size="26" fill="#2f6de0">S</text>
  <text x="106" y="112" font-family="Georgia, serif" font-weight="700" font-size="22" fill="#2f6de0">M</text>
  <text x="114" y="124" font-family="Georgia, serif" font-weight="700" font-size="16" fill="#2f6de0">C</text>
  <text x="156" y="96" font-family="${font}" font-weight="700" font-size="26" fill="#e2ebf4">AS Multi-task Collective</text>
  <text x="156" y="124" font-family="${font}" font-size="19" fill="#8ea3b8">CRM · GoHighLevel · automation</text>
  <text x="80" y="${top - lh}" font-family="${font}" font-weight="600" font-size="24" fill="#7fb2ee" letter-spacing="1">${esc(kicker.toUpperCase())}</text>
  ${lines.map((l, i) => `<text x="80" y="${top + i * lh}" font-family="${font}" font-weight="800" font-size="${size}" fill="#ffffff">${esc(l)}</text>`).join("\n  ")}
  <text x="80" y="520" font-family="${font}" font-size="22" fill="#8ea3b8">Enquiry → quote → survey → order → fitting → invoice → paid</text>
</svg>`;
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
