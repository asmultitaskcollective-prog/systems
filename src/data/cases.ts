import { LIBRARY } from "./site";
import type { Link } from "./services";

// Case studies. Clients are never named, and nothing here should let a past client
// recognise their own set-up: no dates, no names of the client's own systems, no customer
// names, prices or figures. The order sets the home page's three proof cards.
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
  /** The industry page this case belongs to, if any. */
  industry?: string;
  further: Link[];
}

export const CASES: CaseStudy[] = [
  {
    slug: "us-home-improvement",
    client: "A US home-improvement company",
    kicker: "Home improvement · US",
    title: "Field visits that reach the CRM, and an account that stays tidy",
    seoTitle: "Case Study: GoHighLevel for a US Home-Improvement Company",
    description:
      "An end-to-end GoHighLevel build for a US home-improvement company: pipelines, estimator forms, follow-up and escalation, Zapier connections, reporting and a blueprint.",
    summary:
      "An end-to-end GoHighLevel build: phone-friendly field forms, follow-up and escalation, Zapier connections, reporting, and a written blueprint for the account.",
    challenge: [
      "Sales and estimating ran through the CRM, but it didn't always reflect what happened on site visits.",
      "Visit details could reach the office late, which slowed quotes and follow-up.",
      "As the account grew, naming, permissions and campaigns needed a shared set of rules.",
    ],
    built: [
      "An end-to-end GoHighLevel build: pipelines, forms, calendars, follow-up and reporting, with Zapier connecting it to the business's other tools.",
      "Simple estimator forms that work from a phone, with a gentle reminder and escalation if a form isn't sent.",
      "Reporting dashboards and a short weekly summary for the owner.",
      "A CRM blueprint covering naming, permissions, calendars and campaign logic.",
      "Training so newer team members could work confidently inside the CRM.",
    ],
    how: [
      "Worked directly with the owner on how estimating and follow-up should run.",
      "Made the field step as easy as possible, so it actually gets done.",
      "Wrote the blueprint so the account stays consistent after handover.",
    ],
    tools: ["GoHighLevel", "Zapier", "Forms and SMS", "Calendars", "Dashboards"],
    role: "Remote CRM and automation support, working directly with the owner.",
    status: "Completed engagement.",
    outcome: [
      "Visit details reach the CRM through a form estimators can use on site.",
      "The account has written rules for naming, permissions, calendars and campaigns.",
    ],
    services: ["gohighlevel", "speed-to-lead"],
    industry: "trades-home-improvement",
    further: [
      { href: LIBRARY.ghlAdmin, label: "Manual: the GHL Admin's Build (G015)" },
      { href: LIBRARY.ghl101, label: "Manual: GHL 101 (G003)" },
    ],
  },
  {
    slug: "uk-property-rentals",
    client: "A UK property management company",
    kicker: "Property rentals · UK",
    title: "Landlord enquiries captured, sorted and followed up",
    seoTitle: "Case Study: Landlord Enquiry Systems for a UK Rental Business",
    description:
      "CRM and marketing systems for a UK property management company winning new landlords: enquiry funnels, stage-based follow-up, source tracking and reporting.",
    summary:
      "Systems for winning new landlords: enquiry funnels, stage-based follow-up, source tracking and simple reporting.",
    challenge: [
      "A rental business needs new landlords and new renters at the same time, and each side needs its own message and its own follow-up.",
      "Landlord enquiries arrived through several channels, so it was hard to see which ones turned into real conversations.",
    ],
    built: [
      "Enquiry funnels for landlords, feeding straight into the CRM.",
      "Contacts grouped by stage, from first interest to ready to talk, so follow-up matched where each landlord was.",
      "Source tracking, so every enquiry carried the channel and campaign it came from.",
      "Reporting on where landlord enquiries came from and how far they got.",
      "Plain, personal emails to landlords, written to UK consent rules.",
    ],
    how: [
      "Kept the landlord and renter journeys separate, so neither waited on the other.",
      "Tracked the source of every enquiry from the first form onwards.",
    ],
    tools: ["CRM funnels", "Pipelines and tags", "Source tracking", "Reporting"],
    role: "Marketing systems and CRM support, working remotely with the team.",
    status: "Completed engagement.",
    outcome: [
      "Each landlord enquiry carries its source and its stage.",
      "Source tracking and reporting were set up so channels could be compared.",
      "We don't publish figures from this engagement.",
    ],
    services: ["gohighlevel", "speed-to-lead"],
    industry: "property-rentals",
    further: [{ href: LIBRARY.note("local-seo-beats-national"), label: "Note: local SEO beats national" }],
  },
  {
    slug: "uk-glazing-installer",
    client: "A UK window and door installer",
    kicker: "Installers · UK",
    title: "One owner and one dated next step for every job",
    seoTitle: "Case Study: CRM and Operations for a UK Window and Door Installer",
    description:
      "How ASMC helped a UK window and door installer give every job one owner and one dated next step, with clear handoffs, daily reporting and supplier tracking.",
    summary:
      "Operations support for a window and door installer: clear job ownership, written handoffs, daily reporting and supplier tracking.",
    challenge: [
      "Jobs move from enquiry to survey, quotation, supplier order, installation and payment, with several people handling each one.",
      "ASMC had supported the business before, and was welcomed back to help modernise how its operations run.",
      "The aim was simple to say and hard to keep: every live job always shows who owns it and what happens next, by when.",
    ],
    built: [
      "A pipeline where every job has one owner and one dated next step.",
      "Written handoffs that connect each stage to the next, so nothing relies on memory.",
      "A daily end-of-day summary of what moved, what is waiting and what is overdue.",
      "Supplier order and invoice tracking tied back to the job it belongs to.",
    ],
    how: [
      "Agreed the ownership and stage rules with the team, then shaped the pipeline around them.",
      "Turned each handoff into a short written step.",
      "Made overdue work visible every day.",
    ],
    tools: ["CRM pipeline design", "SOPs", "Daily reporting", "Supplier tracking"],
    role: "Working remotely alongside the office team.",
    status: "Ongoing engagement.",
    outcome: [
      "Every live job carries one owner and one dated next step.",
      "Overdue work shows up in the daily summary instead of being found late.",
      "We don't publish customer names, prices or figures from this engagement.",
    ],
    services: ["crm-implementation", "operations-systems"],
    industry: "trades-home-improvement",
    further: [{ href: LIBRARY.note("admin-reliable-operations"), label: "Note: the ownership method behind it" }],
  },
  {
    slug: "uk-installer-migrations",
    client: "A UK installation business",
    kicker: "CRM migration · UK",
    title: "Two system moves, and no job lost on the way",
    seoTitle: "Case Study: CRM Migration and GoHighLevel Rebuild for a UK Installer",
    description:
      "How ASMC moved a UK installer between two trade job-management systems, then rebuilt the operation in GoHighLevel: quote flows, job stages, ownership and history mapped.",
    summary:
      "A migration between two trade job-management systems, then a rebuild of the whole operation in GoHighLevel, tested end to end before handover.",
    challenge: [
      "The business had outgrown its first job-management system, and moving meant carrying live quotes, jobs and history across without dropping any.",
      "Later, it wanted the sales and follow-up strengths of GoHighLevel without losing how its jobs actually run.",
    ],
    built: [
      "The move between job-management systems: quote flows, job stages and folder logic rebuilt, with statuses, task ownership and exception paths mapped across.",
      "A rebuild of the operation in GoHighLevel: sales and delivery pipelines, enquiry replies, survey booking, quote to deposit, and alerts when something stalls.",
      "Every change logged with how to undo it, and a plain-English user manual.",
    ],
    how: [
      "Mapped how the business really ran before moving anything.",
      "Moved stage by stage, checking old against new.",
      "Tested the GoHighLevel rebuild end to end with made-up customers who behave like real ones.",
    ],
    tools: ["CRM migration", "GoHighLevel", "n8n", "SOPs and user manual"],
    role: "Led the mapping, migration and rebuild, working remotely with the office team.",
    status: "Migration completed. GoHighLevel rebuild built and tested.",
    outcome: [
      "Live work moved between systems with its statuses, owners and history intact.",
      "The GoHighLevel rebuild is designed to replace reminders people had to remember with tasks, emails and alerts the system sends itself.",
      "We don't publish customer names, prices or figures from this engagement.",
    ],
    services: ["crm-implementation", "gohighlevel"],
    industry: "trades-home-improvement",
    further: [{ href: LIBRARY.ghlAdmin, label: "Manual: the GHL Admin's Build (G015)" }],
  },
  {
    slug: "payments-knowledge-base",
    client: "A payments company",
    kicker: "Knowledge capture · payments",
    title: "What experienced staff knew, turned into a knowledge base",
    seoTitle: "Case Study: Knowledge Base and SOPs for a Payments Company",
    description:
      "Knowledge capture for a payment processing company: processor guides, troubleshooting, onboarding and escalation workflows written into one internal knowledge base.",
    summary:
      "An internal knowledge base for a payments support team: processor guides, troubleshooting, onboarding and escalation paths, written up from what experienced staff knew.",
    challenge: [
      "Support answers depended on a few experienced people and scattered notes.",
      "New team members learned by shadowing, and escalations were handled differently each time.",
    ],
    built: [
      "Processor guides covering what the team needs to know about each payment provider.",
      "Troubleshooting guides that walk through common problems step by step.",
      "Onboarding material for new team members.",
      "Escalation workflows saying who handles what, and when.",
    ],
    how: [
      "Captured knowledge from the people doing the work and from the cases they handled.",
      "Wrote it plainly, organised around the questions people actually ask.",
      "Kept sensitive details out of shared pages.",
    ],
    tools: ["Knowledge base", "SOPs", "Troubleshooting guides", "Escalation paths"],
    role: "Wrote and organised the knowledge base as part of the company's support team.",
    status: "Completed project.",
    outcome: [
      "The team has one place to look for procedures, troubleshooting and escalation.",
      "New starters learn from written guides instead of relying on one person.",
    ],
    services: ["operations-systems"],
    further: [{ href: LIBRARY.note("structured-data-before-ai"), label: "Note: structured data before AI" }],
  },
  {
    slug: "dworkbench-erp",
    client: "ASMC's own product",
    kicker: "Own product · trades",
    title: "D'Workbench: a job-centred ERP for trade businesses",
    seoTitle: "D'Workbench: Building a Job-Centred ERP for Trade Businesses",
    description:
      "How ASMC is building D'Workbench, a job-centred ERP for trades: a shared inbox and CRM where every conversation lands on its job, and an AI assistant follows your rules.",
    summary:
      "Our own job-centred ERP for trade businesses, built after seeing how many trades run their jobs across spreadsheets and separate tools.",
    challenge: [
      "Trade businesses we worked with kept running jobs across spreadsheets, inboxes and separate tools, with nothing tying a conversation to its job.",
      "Systematising one business's spreadsheets and separate tools was the push to turn the idea into a real build.",
    ],
    built: [
      "A shared inbox and CRM where every email, call and note lands on its customer and job.",
      "Job history imported from a legacy CRM, so the system starts with the past, not a blank page.",
      "An AI assistant that works inside the business's rules, with a person approving what it sends.",
    ],
    how: [
      "Designed around the job, not the contact, because that's how trades think.",
      "Tested alongside real trade work before offering it more widely.",
    ],
    tools: ["Job-centred CRM", "Shared inbox", "Supabase", "AI assistant"],
    role: "Designed and built by ASMC.",
    status: "Alpha, in development. Demos on practice data.",
    outcome: [
      "Proves we can design and build a custom system from scratch, not only configure existing platforms.",
      "Not for sale yet: we recommend proven tools to clients first.",
    ],
    services: ["operations-systems", "crm-implementation"],
    industry: "trades-home-improvement",
    further: [{ href: "/dworkbench/", label: "About D'Workbench" }, { href: LIBRARY.dworkbenchManual, label: "Manual: the job-centred ERP (G019)" }],
  },
  {
    slug: "speed-to-lead-demo",
    client: "Demo build for a trade business",
    kicker: "GoHighLevel demo",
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
      "An instant-response workflow with a booking link, and a chase sequence that stops as soon as the lead books.",
      "Staff notification and an owner task for every new enquiry.",
      "A round-robin booking calendar, with tags organised into categories for reporting.",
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
    client: "Supervised AI work with a UK installer",
    kicker: "AI in operations · UK",
    title: "AI-assisted operations with human approval gates",
    seoTitle: "Case Study: AI-Assisted Operations with Human Approval",
    description:
      "Supervised use of AI agents for operations work at a UK installer, where nothing is sent or changed without a person's approval.",
    summary:
      "AI agents helping with operations work, where nothing reaches a customer or a system of record without a person approving it.",
    challenge: [
      "AI agents can draft, check and prepare operations work quickly, but a small business can't afford a confident mistake.",
      "The work tests where AI helps and where a person must stay in charge.",
    ],
    built: [
      "Agent-prepared drafts and checks for routine operations tasks.",
      "Approval checkpoints before anything is sent or changed.",
      "A record of what the agent proposed and what a person approved.",
    ],
    how: [
      "Kept every send and every change behind a person's approval.",
      "Recorded what the agent proposed and what a person approved.",
    ],
    tools: ["AI agents", "Approval checkpoints", "Audit trail"],
    role: "Designed and supervised the work.",
    status: "In progress, under supervision.",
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
