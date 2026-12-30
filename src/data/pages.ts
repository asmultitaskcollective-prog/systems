// One registry of every indexable page: title, description and share-image text.
// Pages read their own entry from here; the sitemap, llms.txt, Open Graph images and the
// GoHighLevel SEO sheet are all generated from the same list, so they never drift apart.
import { SERVICES } from "./services";
import { INDUSTRIES } from "./industries";
import { CASES } from "./cases";
import { INSIGHTS } from "./insights";
import { DW_ROUTES, dwPath } from "./dworkbench";
import { SHOWCASES } from "./showcases";
import { TRADES, estimatorHub, estimatorTradeMeta } from "./estimator";

export interface PageMeta {
  path: string;
  title: string; // the <title>, without the brand suffix
  description: string;
  og: { kicker: string; title: string };
  section: "core" | "solution" | "service" | "industry" | "case" | "insight" | "product" | "tool" | "legal";
  priority?: number;
}

const core: PageMeta[] = [
  {
    path: "/",
    title: "Business Systems, CRM and Automation for Service Businesses",
    description:
      "ASMC builds CRM and workflow systems for trades and service businesses, from quote follow-up and job handoffs to reporting and getting paid.",
    og: { kicker: "Business systems and technical implementation", title: "Connected systems. Automated workflows. Better-run businesses." },
    section: "core",
    priority: 1,
  },
  {
    path: "/solutions/",
    title: "Solutions: Connected CRM, Automation and Reporting Systems",
    description:
      "Seven connected systems ASMC builds for service businesses: GoHighLevel CRM, integrations, marketing to revenue, reporting, modernisation, AI-assisted administration and knowledge capture.",
    og: { kicker: "Solutions", title: "Business infrastructure solutions" },
    section: "solution",
    priority: 0.95,
  },
  {
    path: "/research/",
    title: "Research and Development: The Business Systems Intelligence Library",
    description:
      "ASMC's research programme: platform architecture atlases, vendor documentation analysis, authorised inspection, capability mapping, test fixtures and independent quality assurance.",
    og: { kicker: "Research and development", title: "Research and development" },
    section: "solution",
    priority: 0.6,
  },
  {
    path: "/services/",
    title: "Services: CRM, GoHighLevel, Shopify and Automation",
    description:
      "CRM implementation and migration, GoHighLevel, Shopify shops, automation, marketing infrastructure, reporting, payments and ongoing technical management.",
    og: { kicker: "Services", title: "Business systems and technical implementation" },
    section: "core",
    priority: 0.9,
  },
  {
    path: "/industries/",
    title: "Industries: Home Improvement, Trades, Rentals and Home Services",
    description:
      "CRM and workflow solutions for trades, property rentals, home services, dental practices and retail businesses in the UK, US and Australia.",
    og: { kicker: "Industries", title: "Industry-specific solutions" },
    section: "core",
    priority: 0.8,
  },
  {
    path: "/case-studies/",
    title: "Selected Projects: CRM, GoHighLevel and Migration Work",
    description:
      "Selected ASMC projects: GoHighLevel builds, a CRM migration, marketing infrastructure, a payments knowledge base, a Shopify demonstration shop and ASMC's own ERP.",
    og: { kicker: "Our work", title: "Selected projects" },
    section: "core",
    priority: 0.8,
  },
  {
    path: "/process/",
    title: "Our Implementation Process",
    description:
      "How ASMC delivers a project: business and systems assessment, solution design, implementation and integration, testing and deployment, documentation and training, and technical management.",
    og: { kicker: "Process", title: "Our implementation process" },
    section: "core",
    priority: 0.7,
  },
  {
    path: "/about/",
    title: "About AS Multi-Task Collective",
    description:
      "AS Multi-Task Collective (ASMC) designs, builds and connects the systems behind service businesses: CRM, GoHighLevel, automation, marketing infrastructure, reporting and operations.",
    og: { kicker: "About", title: "Business systems implementation and technical consultancy" },
    section: "core",
    priority: 0.7,
  },
  {
    path: "/faq/",
    title: "FAQ: Working with ASMC",
    description:
      "Answers about working with ASMC: engagements, proposals and pricing, platforms, access to your systems, ownership, support and how we use AI.",
    og: { kicker: "FAQ", title: "Frequently asked questions" },
    section: "core",
    priority: 0.6,
  },
  {
    path: "/business-needs/",
    title: "What Does My Business Need? Free Systems Quiz",
    description: "Take ASMC's free small business systems quiz. Get practical recommendations for finding customers, managing enquiries and jobs, taking payment and running your team.",
    og: { kicker: "Free business systems quiz", title: "What does your business need?" },
    section: "tool",
    priority: 0.75,
  },
  {
    path: "/health-check/",
    title: "Free Business Systems Health Check",
    description:
      "A free assessment of how enquiries and jobs move through your business systems: capture, response, ownership, follow-up, handoffs, payment and reporting, with a written review.",
    og: { kicker: "Free health check", title: "Business systems health check" },
    section: "core",
    priority: 0.8,
  },
  {
    path: "/free-setup/",
    title: "Free GoHighLevel Setup with Monthly Upkeep",
    description:
      "Get your full GoHighLevel setup free with ASMC's $275 a month upkeep plan. Leads, bookings, follow-up and reports, built and looked after for you. Cancel anytime.",
    og: { kicker: "First five clients on the plan · US$275 a month", title: "Your GoHighLevel setup, free." },
    section: "core",
    priority: 0.9,
  },
  {
    path: "/contact/",
    title: "Contact ASMC and Book a Consultation",
    description:
      "Contact ASMC about stalled enquiries, quoting or job handoffs, or book a consultation about your CRM and operations systems.",
    og: { kicker: "Contact", title: "Book a consultation" },
    section: "core",
    priority: 0.8,
  },
  {
    path: "/insights/",
    title: "Insights: CRM, GoHighLevel and Automation Guides",
    description:
      "Guides from ASMC on CRM after the sale, speed to lead, GoHighLevel audits and choosing automation tools, for service businesses.",
    og: { kicker: "Insights", title: "Insights" },
    section: "core",
    priority: 0.6,
  },
  {
    path: "/dworkbench/",
    title: "D'Workbench: Customers, Jobs and Invoices in One System",
    description:
      "D'Workbench brings customers, jobs, calendar, messages and money together. Available now for trades, with shops, salons and restaurants launching next.",
    og: { kicker: "D'Workbench", title: "Stop running your business from six different places" },
    section: "product",
    priority: 0.9,
  },
  ...DW_ROUTES.map((route): PageMeta => ({
    path: dwPath(route),
    title: route.seoTitle,
    description: route.description,
    og: { kicker: "D'Workbench", title: route.h1 },
    section: "product",
    priority: 0.8,
  })),
  {
    path: "/privacy/",
    title: "Privacy Policy",
    description: "How AS Multi-Task Collective (ASMC) collects, uses and protects the information you send through this website.",
    og: { kicker: "Privacy", title: "Privacy policy" },
    section: "legal",
    priority: 0.2,
  },
  {
    path: "/terms/",
    title: "Terms of Business",
    description:
      "How ASMC works with clients: a written scope and quote, access to your systems, who owns what is built, consent for messaging, and ending the work.",
    og: { kicker: "Terms", title: "Terms of business" },
    section: "legal",
    priority: 0.2,
  },
];

/** Pages that exist but stay out of search, the sitemap and llms.txt (noindex). */
export const UNLISTED: PageMeta[] = [
  {
    path: "/thank-you/",
    title: "Your Consultation Is Booked",
    description:
      "Your consultation with ASMC is booked. We'll email you the video link before the call.",
    og: { kicker: "Booked", title: "Your consultation is booked" },
    section: "core",
  },
];

export const PAGES: PageMeta[] = [
  ...core,
  ...SHOWCASES.map((s): PageMeta => ({
    path: `/solutions/${s.slug}/`,
    title: s.seoTitle,
    description: s.description,
    og: { kicker: `Solution · ${s.kicker}`, title: s.name },
    section: "solution",
    priority: 0.9,
  })),
  ...SERVICES.map((s): PageMeta => ({
    path: `/services/${s.slug}/`,
    title: s.seoTitle,
    description: s.description,
    og: { kicker: "Service", title: s.name },
    section: "service",
    priority: 0.9,
  })),
  ...INDUSTRIES.map((i): PageMeta => ({
    path: `/industries/${i.slug}/`,
    title: i.seoTitle,
    description: i.description,
    og: { kicker: "Industry", title: i.name },
    section: "industry",
    priority: 0.8,
  })),
  ...CASES.map((c): PageMeta => ({
    path: `/case-studies/${c.slug}/`,
    title: c.seoTitle,
    description: c.description,
    og: { kicker: `Case study · ${c.client}`, title: c.title },
    section: "case",
    priority: 0.7,
  })),
  { ...estimatorHub, section: "tool", priority: 0.8 },
  ...TRADES.map((t): PageMeta => ({ ...estimatorTradeMeta(t), section: "tool", priority: 0.6 })),
  ...INSIGHTS.map((n): PageMeta => ({
    path: `/insights/${n.slug}/`,
    title: n.seoTitle,
    description: n.description,
    og: { kicker: "Insight", title: n.title },
    section: "insight",
    priority: 0.6,
  })),
];

export const pageMeta = (path: string): PageMeta => {
  const meta = PAGES.find((p) => p.path === path) ?? UNLISTED.find((p) => p.path === path);
  if (!meta) throw new Error(`No page registry entry for ${path}`);
  return meta;
};

/** The share image for a page: /og/home.png, /og/services-gohighlevel.png, ... */
export const ogKey = (path: string) => path.replace(/^\/|\/$/g, "").replace(/\//g, "-") || "home";
