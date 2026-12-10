import { LIBRARY } from "./site";
import type { Link } from "./services";

// Case studies. Clients are never named. No customer names, prices or figures.
export interface CaseStudy {
  slug: string;
  client: string;
  kicker: string;
  title: string;
  seoTitle: string;
  description: string;
  summary: string;
  challenge: string[];
  built: string[];
  how: string[];
  tools: string[];
  role: string;
  status: string;
  outcome: string[];
  services: string[];
  industry: string;
  further: Link[];
}

export const CASES: CaseStudy[] = [
  {
    slug: "uk-glazing-installer",
    client: "A UK glazing installer",
    kicker: "Trades · UK · ongoing since May 2026",
    title: "One owner and one dated next step for every job",
    seoTitle: "Case Study: CRM and Operations for a UK Glazing Installer",
    description:
      "How ASMC rebuilt a UK window and door installer's CRM pipeline with SOP chains, end-of-day reports and supplier tracking: one owner per job, always.",
    summary:
      "A CRM pipeline rebuild for a window and door installer, with SOP chains, daily end-of-day reporting and supplier order tracking.",
    challenge: [
      "Jobs move from enquiry to survey, quotation, supplier order, installation and payment, with several people handling each one.",
      "The business had already moved CRM once, from Tradify to Business Pilot, with ASMC's support in 2024 and 2025. In May 2026 it asked ASMC back to modernise its operations infrastructure.",
      "The aim was simple to say and hard to keep: every live job always shows who owns it and what happens next, by when.",
    ],
    built: [
      "A rebuilt pipeline where every job has exactly one owner and one dated next step.",
      "SOP chains that connect each stage to the next, so a handoff is a documented step rather than a memory.",
      "A daily end-of-day report covering what moved, what is waiting and what is overdue.",
      "Supplier purchase-order and invoice tracking tied back to the job it belongs to.",
    ],
    how: [
      "Wrote the ownership and stage rules down, then rebuilt the pipeline around them.",
      "Connected each stage to the next with an SOP, so handoffs are written steps.",
      "Made overdue work visible every day in the end-of-day report.",
    ],
    tools: ["Business Pilot", "CRM pipeline design", "SOPs", "Google Workspace", "Reporting"],
    role: "Embedded with the office team, working remotely, to run and modernise its operations infrastructure.",
    status: "Ongoing engagement.",
    outcome: [
      "Every live job carries one owner and one dated next step.",
      "Overdue work appears in the daily end-of-day report.",
      "We don't publish customer names, prices or figures from this engagement.",
    ],
    services: ["crm-implementation", "operations-systems"],
    industry: "trades-home-improvement",
    further: [
      { href: LIBRARY.note("bespoke-glazing-workflow"), label: "Note: the glazing workflow, enquiry to aftercare" },
      { href: LIBRARY.note("admin-reliable-operations"), label: "Note: the ownership method behind it" },
    ],
  },
  {
    slug: "us-home-improvement",
    client: "A US home-improvement company",
    kicker: "GoHighLevel · US · 2025",
    title: "GoHighLevel workflows for a sunroom and home-improvement business",
    seoTitle: "Case Study: GoHighLevel for a US Home-Improvement Company",
    description:
      "GoHighLevel work for a US sunroom and home-improvement company: SMS-linked estimator forms, follow-up and escalation, reporting dashboards and a written CRM blueprint.",
    summary:
      "CRM and automation work inside GoHighLevel: field forms, follow-up and escalation, reporting, and a written CRM blueprint.",
    challenge: [
      "The company ran sales and estimating through GoHighLevel, but the CRM didn't reflect what happened in the field.",
      "Estimators worked without GoHighLevel logins, so visit details reached the office late or not at all.",
      "Nobody owned how the account was built, so naming, permissions and campaigns had drifted.",
    ],
    built: [
      "SMS-linked estimator web forms, so field estimators without logins could submit visit details, with fallback follow-ups and escalation when a form wasn't sent.",
      "Reporting dashboards, escalation paths and weekly reporting packs.",
      "A CRM blueprint covering naming conventions, permissions, calendars and campaign logic.",
      "Training for junior staff to work inside the CRM.",
    ],
    how: [
      "Worked directly with the owner on how estimating and follow-up should run.",
      "Gave estimators a form they could use without a CRM login, with escalation if it wasn't sent.",
      "Wrote the blueprint so the account stays consistent after handover.",
    ],
    tools: ["GoHighLevel workflows", "Forms and SMS", "Calendars", "Dashboards"],
    role: "Remote CRM and automation specialist, working directly with the owner.",
    status: "Completed engagement, 2025.",
    outcome: [
      "Field visit details reach the CRM through a form the estimators can use from their phones.",
      "The account has a written blueprint for naming, permissions, calendars and campaigns.",
    ],
    services: ["gohighlevel", "speed-to-lead"],
    industry: "trades-home-improvement",
    further: [
      { href: LIBRARY.ghlAdmin, label: "Manual: the GHL Admin's Build (G015)" },
      { href: LIBRARY.ghl101, label: "Manual: GHL 101 (G003)" },
    ],
  },
  {
    slug: "speed-to-lead-demo",
    client: "Demo build for a glazing business",
    kicker: "GoHighLevel demo · 2026",
    title: "Speed-to-lead and enquiry workflows, end to end",
    seoTitle: "Speed-to-Lead GoHighLevel Build: A Working Demo",
    description:
      "A working GoHighLevel demo: a web enquiry becomes a tagged contact, an opportunity, an owner task and an instant reply with a booking link.",
    summary:
      "A demo sub-account showing how a new web enquiry becomes a tagged contact, an opportunity, a task and an instant reply with a booking link.",
    challenge: [
      "For a trade business the first reply often decides who wins the job.",
      "This demo shows the whole enquiry path, built and tested inside GoHighLevel, so a business owner can see it work before anything touches their own account.",
    ],
    built: [
      "A website enquiry form that creates the contact, tags the source and opens an opportunity.",
      "An instant-response workflow with a survey booking link, and a chase sequence that stops as soon as the lead books.",
      "Staff notification and an owner task for every new enquiry.",
      "A round-robin survey calendar, with tags organised into categories for reporting.",
    ],
    how: [
      "Designed the path on paper first: what the lead receives, who owns it, when the chase stops.",
      "Built and tested it in a dedicated sub-account, with no real customers connected.",
    ],
    tools: ["GoHighLevel forms", "Workflows", "Calendars", "Pipelines", "Tags"],
    role: "Designed, built and tested the sub-account.",
    status: "Working demo. Nothing is connected to real customers.",
    outcome: [
      "A reference build to adapt for each client, rather than starting from nothing.",
      "On a call we can walk through it live, using sample data.",
    ],
    services: ["speed-to-lead", "gohighlevel"],
    industry: "trades-home-improvement",
    further: [{ href: LIBRARY.note("pipeline-stages-that-lie"), label: "Note: why pipeline stages lie" }],
  },
  {
    slug: "ai-operations-pilot",
    client: "Supervised pilot with a UK glazing installer",
    kicker: "AI in operations · UK · 2026",
    title: "AI-assisted operations with human approval gates",
    seoTitle: "Case Study: AI-Assisted Operations with Human Approval",
    description:
      "A supervised pilot using Claude Code and Codex for operations work at a UK installer, where nothing is sent or changed without a person's approval.",
    summary:
      "A supervised pilot using AI agents for operations work, where nothing reaches a customer or a system of record without a person approving it.",
    challenge: [
      "AI agents can draft, check and prepare operations work quickly, but a small business can't afford a confident mistake.",
      "The pilot tests where AI helps and where a person must stay in charge.",
    ],
    built: [
      "Agent-prepared drafts and checks for routine operations tasks.",
      "Approval checkpoints before anything is sent or changed.",
      "An evidence trail for what the agent proposed and what a person approved.",
    ],
    how: [
      "Kept every send and every change behind a person's approval.",
      "Recorded what the agent proposed and what a person approved.",
    ],
    tools: ["Claude Code", "Codex", "Approval checkpoints", "Audit trail"],
    role: "Designed and supervised the pilot.",
    status: "Supervised pilot, in progress.",
    outcome: [
      "So far, useful for preparing and checking work; not yet reliable enough to run unattended.",
      "The approval-gate pattern now shapes every AI step we build for clients.",
    ],
    services: ["workflow-automation", "operations-systems"],
    industry: "trades-home-improvement",
    further: [
      { href: LIBRARY.aiAuditLab, label: "Lab demo: AI approval audit guard (synthetic data)" },
      { href: LIBRARY.note("structured-data-before-ai"), label: "Note: structured data before AI" },
    ],
  },
];

export const caseBySlug = (slug: string) => CASES.find((c) => c.slug === slug)!;
