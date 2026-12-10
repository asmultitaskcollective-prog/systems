import type { APIRoute } from "astro";
import { PAGES } from "../data/pages";
import { INSIGHTS } from "../data/insights";

export const GET: APIRoute = ({ site }) => {
  const lastmod = (path: string) => INSIGHTS.find((n) => `/insights/${n.slug}/` === path)?.published;
  const urls = PAGES.map((p) => {
    const mod = lastmod(p.path);
    return `  <url><loc>${new URL(p.path, site)}</loc>${mod ? `<lastmod>${mod}</lastmod>` : ""}</url>`;
  }).join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
