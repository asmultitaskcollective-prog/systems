import type { APIRoute } from "astro";
import { PAGES } from "../data/pages";
import { OFFER, SITE } from "../data/site";

// llms.txt (https://llmstxt.org): a plain summary for AI answer engines. Same facts as the pages.
export const GET: APIRoute = ({ site }) => {
  const link = (path: string) => new URL(path, site).href;
  const group = (section: string) =>
    PAGES.filter((p) => p.section === section).map((p) => `- [${p.title}](${link(p.path)}): ${p.description}`).join("\n");
  const body = `# ${SITE.name} (${SITE.short})

> ${SITE.name} is a business systems implementation and technical consultancy. It designs, builds and connects CRM, GoHighLevel, automation, marketing infrastructure, migration, reporting and AI-assisted operations for service businesses in the UK, the US and Australia. GoHighLevel is its flagship platform; its approach is tool-agnostic.

Key facts:
- ${SITE.status}
- Based in the ${SITE.location} (${SITE.timezone}). ${SITE.hours}.
- Pricing: ${SITE.pricing}${OFFER.open ? ` One published plan: GoHighLevel upkeep at US$${OFFER.monthly} a month, with the setup free for the first five clients on it (${link("/free-setup/")}).` : ""}
- Clients are never named in public case studies.
- Contact: ${SITE.email}, or book a consultation at ${link("/contact/")}.

## Core pages
${group("core")}

## Solutions (example systems, each part labelled with its maturity)
${group("solution")}

## Services
${group("service")}

## Industries
${group("industry")}

## Selected projects
${group("case")}

## Insights
${group("insight")}

## Free tools
${group("tool")}

## Optional
${group("product")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
