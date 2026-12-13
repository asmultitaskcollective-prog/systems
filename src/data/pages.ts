// One registry of every indexable page: title, description and share-image text.
// Pages read their own entry from here; the sitemap, llms.txt, Open Graph images and the
// GoHighLevel SEO sheet are all generated from the same list, so they never drift apart.
import { SERVICES } from "./services";
import { INDUSTRIES } from "./industries";
import { CASES } from "./cases";
import { INSIGHTS } from "./insights";
import { SHOWCASES } from "./showcases";

export interface PageMeta {
  path: string;
  title: string; // the <title>, without the brand suffix
  description: string;
  og: { kicker: string; title: string };
  section: "core" | "solution" | "service" | "industry" | "case" | "insight" | "product" | "legal";
  priority?: number;
}

const core: PageMeta[] = [
  {
    path: "/",
    title: "CRM & GoHighLevel Automation for Trade Businesses",
    description:
      "CRM, GoHighLevel and automation that carry a lead from enquiry to paid job, for home-improvement, trade, rental and home-service firms in the UK, US and Australia.",
    og: { kicker: "For trade, rental and home-service businesses", title: "Connected systems. Automated workflows. Better-run businesses." },
    section: "core",
    priority: 1,
  },
  {
    path: "/solutions/",
    title: "Solutions: Connected CRM, Automation and Reporting Systems",
    description:
      "Six connected systems ASMC builds for service businesses, from a GoHighLevel CRM to integrations, reporting and AI-assisted admin, with each part's maturity shown.",
    og: { kicker: "Solutions", title: "Systems you can see before you buy them" },
    section: "solution",
    priority: 0.95,
  },
  {
    path: "/research/",
    title: "How We Research Platforms Before Building on Them",
    description:
      "ASMC's research method: platform atlases, documentation checks, read-only inspection, made-up test data and five evidence levels, so claims never outrun proof.",
    og: { kicker: "Research and development", title: "We study a platform before we build on it" },
    section: "solution",
    priority: 0.6,
  },
  {
    path: "/services/",
    title: "Services: CRM, GoHighLevel, Automation and Operations",
    description:
      "CRM implementation, GoHighLevel setup and management, workflow automation, speed-to-lead marketing systems and operations systems for trade and home-service businesses.",
    og: { kicker: "Services", title: "Systems from first enquiry to paid job" },
    section: "core",
    priority: 0.9,
  },
  {
    path: "/industries/",
    title: "Industries: Home Improvement, Trades, Rentals and Home Services",
    description:
      "CRM and automation for home-improvement and trade businesses, property rentals and home services in the UK, the US and Australia: built around jobs, not just leads.",
    og: { kicker: "Industries", title: "Built for businesses that run on jobs" },
    section: "core",
    priority: 0.8,
  },
  {
    path: "/case-studies/",
    title: "Case Studies: CRM and GoHighLevel Work",
    description:
      "CRM, GoHighLevel and operations work for home-improvement, installation and property rental businesses in the UK and the US, plus a working speed-to-lead demo.",
    og: { kicker: "Case studies", title: "What we built, and what's true today" },
    section: "core",
    priority: 0.8,
  },
  {
    path: "/process/",
    title: "How We Work: Call, Scope, Build, Handover",
    description:
      "How an ASMC project runs: a free discovery call, a written scope and quote, a build tested with sample records, a documented handover, and optional managed support.",
    og: { kicker: "Process", title: "Call, scope, build, handover" },
    section: "core",
    priority: 0.7,
  },
  {
    path: "/about/",
    title: "About ASMC and Aaron Suarez",
    description:
      "ASMC is a small CRM and automation practice led by Aaron Suarez, built on more than ten years in technical support, payments operations and CRM work.",
    og: { kicker: "About", title: "A small practice that does the work itself" },
    section: "core",
    priority: 0.7,
  },
  {
    path: "/faq/",
    title: "FAQ: Working with ASMC",
    description:
      "Answers about working with ASMC: who does the work, which businesses we help, pricing, access to your systems, ownership, ads and lead guarantees, and how we use AI.",
    og: { kicker: "FAQ", title: "Straight answers before you book" },
    section: "core",
    priority: 0.6,
  },
  {
    path: "/health-check/",
    title: "Free Business Systems Health Check",
    description:
      "A free health check of how leads and jobs move through your business: enquiries, follow-up, CRM ownership, handoffs and reporting, with a written reply from ASMC.",
    og: { kicker: "Free health check", title: "Where are your leads and jobs slipping?" },
    section: "core",
    priority: 0.8,
  },
  {
    path: "/contact/",
    title: "Contact ASMC and Book a Free Call",
    description:
      "Book a free discovery call with ASMC or send a message about your CRM, GoHighLevel account, automation or operations systems.",
    og: { kicker: "Contact", title: "Book a free call" },
    section: "core",
    priority: 0.8,
  },
  {
    path: "/insights/",
    title: "Insights: CRM, GoHighLevel and Automation Guides",
    description:
      "Short, practical guides from ASMC on CRM after the sale, speed to lead, GoHighLevel audits and choosing automation tools, for trade and home-service businesses.",
    og: { kicker: "Insights", title: "Practical guides from the work" },
    section: "core",
    priority: 0.6,
  },
  {
    path: "/dworkbench/",
    title: "D'Workbench: the Job-Centred System for Trades (Alpha)",
    description:
      "D'Workbench is ASMC's job-centred system for trade businesses: every email, call and note on the right job. An alpha, with demos on practice data.",
    og: { kicker: "D'Workbench · alpha", title: "Every email, call and note, on the right job" },
    section: "product",
    priority: 0.5,
  },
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
    title: "Your Call Is Booked",
    description:
      "Thanks for booking a call with ASMC. Your confirmation email has the time and the video link. Here is how to get the most from the call.",
    og: { kicker: "Booked", title: "Your call is booked" },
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
