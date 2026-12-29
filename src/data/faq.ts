import { OFFER } from "./site";
import type { QA } from "./services";

// Site-wide questions for /faq/ and the home page. Answers are visible on the page,
// word for word, wherever FAQPage markup is used.
// FAQ_GROUPS[1] is also shown on /process/, so keep "How projects run" second.
export const FAQ_GROUPS: { title: string; items: QA[] }[] = [
  {
    title: "Working with ASMC",
    items: [
      { q: "What services does ASMC provide?", a: "CRM implementation and migration, GoHighLevel implementation and management, Shopify shops, automation and software integration, marketing infrastructure, and administration, operations and technical management. Projects can also cover data migration, business reporting, payments integration, AI-assisted operations, and SOPs and knowledge management." },
      { q: "Which businesses do you work with?", a: "Trade and home-improvement businesses, property rental and letting businesses, and home-service businesses are ASMC's main sectors, with industry-specific systems for each. For shops and online retailers, we build, take over and run Shopify. The same approach applies to other businesses that need a reliable CRM, connected tools and documented processes." },
      { q: "Where is ASMC based, and which hours do you cover?", a: "ASMC is based in Valencia City, Philippines, and works with businesses in the UK and the US. We welcome Australian businesses, and cover UK, US and Australian business hours." },
      { q: "How is a project priced?", a: "Every project is scoped after an initial consultation and set out in a written proposal covering the deliverables, timeline and fees before work begins." + (OFFER.open ? ` The GoHighLevel upkeep plan has a set price of US$${OFFER.monthly} a month, and the first five clients on it get their setup free.` : "") },
      { q: "Are you taking on new projects?", a: "Yes. Book a consultation to discuss your systems and requirements, and we will follow up with a written proposal." },
    ],
  },
  {
    title: "How projects run",
    items: [
      { q: "What happens in the initial consultation?", a: "We discuss what you sell, how leads and jobs move through the business, which systems you use, and where improvements would have the greatest effect. We then prepare a written proposal with the scope, deliverables and timeline." },
      { q: "Do we need to give you access to our systems?", a: "For an audit, read-only access is usually sufficient. For a build, we request the access the work requires and agree it with you at the start." },
      { q: "Who owns what you build?", a: "You do. ASMC builds inside your own accounts, so the data, workflows and documentation belong to your business." },
      { q: "Do you offer ongoing support?", a: "Yes. Ongoing technical management is available after any project, with a monthly scope agreed in writing covering maintenance, changes, data checks and reporting." },
    ],
  },
  {
    title: "Services and technology",
    items: [
      { q: "Which platforms do you work with?", a: "GoHighLevel is ASMC's flagship implementation platform for service businesses, and Shopify is what we use for shops. We also work with trade job-management systems, other CRMs, Zapier, Make, n8n and Google Workspace, and we assess the tools you already use before recommending any change." },
      { q: "Do you build marketing systems?", a: "Yes. ASMC builds marketing infrastructure connected to your CRM: funnels and landing pages, lead capture, instant response and booking, tracking and attribution, email and SMS automation, and marketing reporting." },
      { q: "How do you use AI?", a: "For drafting, summarising and checking work within your systems. AI steps run behind approval checkpoints, so a person reviews anything before it is sent to a customer or changes a record, and each decision is logged." },
    ],
  },
];

export const HOME_FAQ: QA[] = [
  FAQ_GROUPS[0].items[0],
  FAQ_GROUPS[0].items[1],
  FAQ_GROUPS[0].items[2],
  FAQ_GROUPS[0].items[4],
  FAQ_GROUPS[2].items[0],
];
