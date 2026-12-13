import type { APIRoute } from "astro";
import { PAGES } from "../data/pages";
import { SITE, LIBRARY } from "../data/site";

// llms.txt (https://llmstxt.org): a plain summary for AI answer engines. Same facts as the pages.
export const GET: APIRoute = ({ site }) => {
  const link = (path: string) => new URL(path, site).href;
  const group = (section: string) =>
    PAGES.filter((p) => p.section === section).map((p) => `- [${p.title}](${link(p.path)}): ${p.description}`).join("\n");
  const body = `# ${SITE.name} (${SITE.short})

> ${SITE.name} builds CRM, GoHighLevel and workflow automation systems that carry a lead from first enquiry to paid job, for home-improvement, trade, property rental and home-service businesses in the UK, the US and Australia.

Key facts:
- ${SITE.status}
- Led by ${SITE.founder}, working remotely from ${SITE.location} (${SITE.timezone}), ${SITE.hours}.
- Pricing: ${SITE.pricing} No prices are published.
- Does not run ads or social media, does not resell software, and does not guarantee lead volume.
- Clients are never named in public case studies.
- Contact: ${SITE.email}, or book a call at ${link("/contact/")}.

## Core pages
${group("core")}

## Solutions (example systems, each part labelled with its maturity)
${group("solution")}

## Services
${group("service")}

## Industries
${group("industry")}

## Case studies
${group("case")}

## Insights
${group("insight")}

## Optional
${group("product")}
- [Work with Aaron, on The Working Library](${LIBRARY.work}): Aaron Suarez's personal site, with field guides, manuals and notes behind ASMC's methods.
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
