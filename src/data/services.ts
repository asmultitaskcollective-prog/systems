import { LIBRARY } from "./site";

export interface QA { q: string; a: string; }
export interface Link { href: string; label: string; }

export interface Service {
  slug: string;
  name: string;
  short: string;
  seoTitle: string;
  description: string;
  h1: string;
  lede: string;
  pattern: string;
  patternDetail: string;
  forWho: string[];
  includes: { title: string; detail: string }[];
  deliverables: string[];
  approach: string[];
  boundary: string;
  tools: string[];
  cases: string[];
  faq: QA[];
  further: Link[];
}

export const SERVICES: Service[] = [
  {
    slug: "crm-implementation",
    name: "CRM implementation and migration",
    short: "Pipelines, ownership rules and clean data, set up or rebuilt around how your business really sells and delivers.",
    seoTitle: "CRM Implementation & Migration for Service Businesses",
    description:
      "CRM setup, rebuilds and migrations for trade and home-service businesses: pipelines with one owner and one dated next step on every record, clean data and written SOPs.",
    h1: "A CRM where every lead and job has an owner and a next step.",
    lede:
      "We set up, rebuild and migrate CRMs for service businesses that have outgrown spreadsheets, memory and the tool somebody configured three years ago. The aim is simple to say and hard to keep: every live record shows who owns it, what happens next, and by when.",
    pattern: "Nothing breaks. The records just stop meaning anything.",
    patternDetail:
      "A CRM fails quietly. Stages get reused for different meanings, tasks lapse, and the report keeps counting. The deal marked “Quote sent” might be waiting on the customer, on a supplier, or on nobody at all.",
    forWho: [
      "You have a CRM, but nobody trusts what the pipeline says.",
      "You are moving from one CRM to another, or from spreadsheets to a CRM.",
      "Several people touch each lead or job and handoffs go missing.",
    ],
    includes: [
      { title: "Pipeline design", detail: "Stages that each mean one thing, written down, with entry and exit rules everyone agrees." },
      { title: "Ownership rules", detail: "One owner and one dated next step on every open record, and a check that finds the ones without." },
      { title: "Fields, tags and lists", detail: "Custom fields and tags that reporting can rely on, with a register of what each one is for." },
      { title: "Migration", detail: "Moving records, statuses and history between systems with a backup, a sample check and your sign-off first." },
      { title: "SOPs and training", detail: "Step-by-step procedures for each stage, so a new starter can follow the system without a trainer beside them." },
    ],
    deliverables: ["A tested pipeline and field set", "A written stage and ownership guide", "Migration log and checks, where relevant", "SOPs and a handover session"],
    approach: [
      "Walk one real lead or job through the business before touching the CRM.",
      "Write the ownership and stage rules down and agree them with you.",
      "Build and test with sample records; migrate only after a sample check.",
      "Hand over with documentation your team can follow.",
    ],
    boundary: "No mass deletion or migration without a backup, a sample check and your written approval.",
    tools: ["GoHighLevel", "Business Pilot", "Tradify", "Keap", "Salesforce Sales Cloud", "Google Sheets"],
    cases: ["uk-glazing-installer", "us-home-improvement"],
    faq: [
      { q: "Why do CRM pipelines stop being accurate?", a: "Because nothing forces a record to have an owner and a next step. Stages get reused for different meanings, tasks lapse and the report keeps counting. We fix the rules first, then let automation enforce them." },
      { q: "Can you move us from one CRM to another?", a: "Yes, carefully. Aaron has supported a move from Tradify to Business Pilot for a UK installer, rebuilding quote flows, job stages and ownership rules. Every migration gets a backup, a sample check and your sign-off before anything old is switched off." },
      { q: "Do we have to change CRM?", a: "Usually not. Most CRMs can be made trustworthy with clearer stages, ownership rules and a little automation. We only recommend a move when the system can't model how your work actually runs." },
      { q: "How much does it cost?", a: "Every project is scoped and quoted after a free call, once we know what you have and what needs to change. The quote lists deliverables and boundaries before any work starts." },
    ],
    further: [
      { href: LIBRARY.crm, label: "Field guide: CRM pipelines and workflow automation" },
      { href: LIBRARY.note("pipeline-stages-that-lie"), label: "Note: why pipeline stages lie" },
      { href: LIBRARY.crmEngine, label: "Manual: the ASMC full-stack CRM engine (G001)" },
    ],
  },
  {
    slug: "gohighlevel",
    name: "GoHighLevel setup and management",
    short: "GoHighLevel accounts set up, audited, repaired and looked after, with the business logic written down.",
    seoTitle: "GoHighLevel Setup, Audit & Management",
    description:
      "GoHighLevel setup, audits, repairs and ongoing management for service businesses: pipelines, workflows, forms, calendars and reporting your team can run.",
    h1: "GoHighLevel, built around how you actually sell.",
    lede:
      "GoHighLevel can do almost anything, which is exactly the problem. We set up new accounts, audit and repair existing ones, and look after them month to month, so the platform follows your business rather than the other way round.",
    pattern: "The tool is configured. The system isn't.",
    patternDetail:
      "The gap is rarely a missing feature. It is missing business logic: stages nobody agrees on, workflows nobody remembers building, and leads that sit untouched because nobody owns them.",
    forWho: [
      "You bought GoHighLevel and it is still half set up.",
      "Your account works, but nobody knows which of its workflows still fire.",
      "You want someone to look after the account each month without hiring a full-time admin.",
    ],
    includes: [
      { title: "New account setup", detail: "Pipelines, custom fields, tags, forms, surveys, calendars and notifications, built for your sales process." },
      { title: "Audit and repair", detail: "Which workflows fire, which stages are used, where leads stall, and a prioritised list of fixes, then the fixes themselves." },
      { title: "Workflows", detail: "Speed-to-lead replies, chase sequences that stop on booking, reminders, review requests and internal tasks." },
      { title: "Reporting", detail: "Dashboards built on fields and tags that mean one thing, so the numbers can be trusted." },
      { title: "Managed support", detail: "An agreed monthly scope for changes, checks, data hygiene and a written summary of what changed." },
    ],
    deliverables: ["A configured, tested sub-account", "A workflow register (what fires, when, and why)", "Handover notes and SOPs", "Monthly change summary, on managed support"],
    approach: [
      "Map how a lead moves through the business before touching the account.",
      "Agree what each stage, tag and field means, in writing.",
      "Build in a test path with sample contacts, then switch it on.",
      "Leave a workflow register so the next person can run it.",
    ],
    boundary: "We build the CRM and automation side. We don't run ads, and we don't promise lead volume.",
    tools: ["GoHighLevel workflows", "Forms and surveys", "Calendars", "SMS and email", "Dashboards", "Webhooks"],
    cases: ["us-home-improvement", "speed-to-lead-demo"],
    faq: [
      { q: "Can you fix an existing GoHighLevel account instead of rebuilding it?", a: "Usually, yes. We start with an audit of which workflows fire, which stages are used and where leads stall. Most accounts need fewer, clearer workflows rather than a fresh start; a rebuild is only worth it when the data model itself is wrong." },
      { q: "Where does your GoHighLevel experience come from?", a: "Building and running workflows for a US home-improvement company in 2025, building a speed-to-lead demo sub-account for a glazing business, and more than a year of Aaron's own notes, published as a free manual." },
      { q: "Do you run ads or guarantee leads?", a: "No. We build the system that handles leads once they arrive. Ad management and lead volume stay with you or your ad agency, and we're happy to work alongside them." },
      { q: "Do you resell GoHighLevel?", a: "No. You keep your own GoHighLevel subscription and own your account and data. We work inside it with the access you give us." },
    ],
    further: [
      { href: LIBRARY.ghl, label: "Field guide: GoHighLevel, built around how you sell" },
      { href: LIBRARY.ghl101, label: "Manual: GHL 101, button to button (G003)" },
      { href: LIBRARY.ghlAdmin, label: "Manual: the GHL Admin's Build (G015)" },
    ],
  },
  {
    slug: "workflow-automation",
    name: "Workflow automation",
    short: "Zapier, Make, webhooks and AI-assisted steps that move work between your tools, documented so they can be repaired.",
    seoTitle: "Workflow Automation with Zapier, Make & Webhooks",
    description:
      "Workflow automation with Zapier, Make, webhooks and GoHighLevel for service businesses, plus AI steps with human approval. Tested and documented.",
    h1: "Automation that enforces a good process, not one that hides a broken one.",
    lede:
      "We connect the tools you already use, so a form, a booking or a status change moves work on without someone copying it across. Every automation is written down, tested and built to be repaired by whoever comes next.",
    pattern: "Automating a broken process just breaks it faster.",
    patternDetail:
      "The fix is rarely another integration. It is deciding who owns each step and what “done” means, then letting automation enforce that, with exception checks for the records that fall through.",
    forWho: [
      "Your team re-types the same details into two or three systems.",
      "You have Zaps or scenarios that nobody fully understands any more.",
      "You want to try AI in your operations without letting it act unchecked.",
    ],
    includes: [
      { title: "Integrations", detail: "Zapier, Make, webhooks and native GoHighLevel connections between forms, CRM, calendar, accounts and email." },
      { title: "Exception checks", detail: "Daily checks for unowned, overdue and conflicting records, so problems surface before a customer notices." },
      { title: "Reporting automations", detail: "End-of-day and weekly summaries that tell you what moved, what is waiting and what is late." },
      { title: "AI with approval gates", detail: "AI-drafted replies, summaries and checks, with a person approving anything that is sent or changed." },
      { title: "Documentation", detail: "An automation register: trigger, steps, owner, and what to do when it fails." },
    ],
    deliverables: ["Tested automations", "An automation register", "Failure alerts and a runbook", "A handover session"],
    approach: [
      "Understand the work and the handoffs before choosing the tool.",
      "Automate only the steps that are already stable.",
      "Test every path, including the failure paths.",
      "Report on exceptions, not just totals.",
    ],
    boundary: "Nothing sends to a customer or changes a system of record without a test first, and AI steps always keep a person in the approval loop.",
    tools: ["Zapier", "Make", "Webhooks", "GoHighLevel workflows", "Google Apps Script", "Claude Code"],
    cases: ["ai-operations-pilot", "uk-glazing-installer"],
    faq: [
      { q: "Zapier, Make or n8n: which should a small business use?", a: "The one your team can repair. Zapier is the quickest to hand over, Make handles branching and data shaping well, and n8n suits teams that want self-hosting and code. We build in Zapier and Make, and we're still learning n8n, so we'll say so if it's the better fit." },
      { q: "Where does AI fit in?", a: "In drafting and checking, with a person approving anything that is sent or changed. Our own supervised pilot found it useful for preparing work, but not yet reliable enough to run unattended." },
      { q: "What happens when an automation breaks?", a: "It should tell someone. We build failure alerts into each automation and leave a runbook that says what the automation does and how to fix the usual faults." },
    ],
    further: [
      { href: LIBRARY.crm, label: "Field guide: CRM pipelines and workflow automation" },
      { href: LIBRARY.note("automation-trap"), label: "Note: the automation trap" },
      { href: LIBRARY.automations101, label: "Manual: Automations 101 (G006)" },
      { href: LIBRARY.aiAuditLab, label: "Lab demo: AI approval audit guard (synthetic data)" },
    ],
  },
  {
    slug: "speed-to-lead",
    name: "Marketing systems and speed to lead",
    short: "Lead capture, instant replies, booking and follow-up, so every enquiry you pay for gets answered and tracked.",
    seoTitle: "Speed to Lead & Marketing Automation Systems",
    description:
      "Speed-to-lead replies, lead source tracking, booking and follow-up for service businesses: the systems side of marketing, built to answer every enquiry.",
    h1: "Every enquiry answered, booked and tracked.",
    lede:
      "Marketing is usually judged on the leads it brings in. What happens in the next hour matters as much: whether someone replies, whether the lead can book, and whether anyone can tell which campaign it came from. That hour is a systems problem, and it is the part we build.",
    pattern: "The lead arrived. Nobody answered in time.",
    patternDetail:
      "For a trade or home-service business the first useful reply often decides who wins the job. A lead that waits books with someone else, and the campaign that paid for it gets the blame.",
    forWho: [
      "Enquiries arrive while you're on a job, and some never get a reply.",
      "You can't tell which ads, listings or referrals turn into booked work.",
      "Your follow-up depends on someone remembering to do it.",
    ],
    includes: [
      { title: "Lead capture", detail: "Website forms, surveys and listings that create the contact, tag the source and open an opportunity in one go." },
      { title: "Instant response", detail: "An immediate, useful reply with a booking link, and a named owner for the follow-up." },
      { title: "Booking", detail: "Survey or consultation calendars, round-robin where it helps, with reminders before each visit." },
      { title: "Follow-up sequences", detail: "Chase sequences that stop the moment a lead books or replies, and respect consent and opt-outs." },
      { title: "Source reporting", detail: "Leads, bookings and jobs reported by source, not just lead counts." },
    ],
    deliverables: ["A tested enquiry-to-booking path", "Source and campaign tagging rules", "Follow-up sequences", "A source report"],
    approach: [
      "Trace one real enquiry from click to booked call.",
      "Close the gaps where a lead can wait or vanish.",
      "Tag the source once, at the start, and never overwrite it.",
      "Measure response and booking, not only volume.",
    ],
    boundary: "We don't manage ad campaigns or social media, and we don't guarantee lead volume.",
    tools: ["GoHighLevel forms and calendars", "SMS and email", "Google Analytics 4", "Meta lead forms", "Looker Studio"],
    cases: ["speed-to-lead-demo", "us-home-improvement"],
    faq: [
      { q: "What is speed to lead?", a: "The time between an enquiry arriving and a real reply. The first job is an instant, useful reply with a way to book, and a named owner for the follow-up." },
      { q: "How do you track which campaign a lead came from?", a: "Record the source and campaign once, when the contact is created, and never overwrite it. Then report bookings and jobs by that source, not only lead counts." },
      { q: "Is automated follow-up allowed?", a: "Yes, with consent. Keep replies to an enquiry separate from marketing, honour opt-outs straight away, and follow the SMS and email rules of each country you market to. We build those rules into the workflows." },
      { q: "Will this get us more leads?", a: "Not directly; it makes sure the leads you already get are answered, booked and counted. We don't promise lead volume." },
    ],
    further: [
      { href: LIBRARY.marketing, label: "Field guide: marketing systems that answer every enquiry" },
      { href: LIBRARY.note("local-seo-beats-national"), label: "Note: local SEO beats national" },
      { href: LIBRARY.ghlAdmin, label: "Manual: the GHL Admin's Build (G015)" },
    ],
  },
  {
    slug: "operations-systems",
    name: "Operations systems and managed support",
    short: "What happens after the sale: job stages, supplier orders, SOPs, reporting, and ongoing support to keep it all current.",
    seoTitle: "Operations Systems & Managed CRM Support",
    description:
      "Operations systems for trade and home-service firms: job stages after the sale, supplier tracking, SOPs, end-of-day reports and managed CRM support.",
    h1: "The sale closed. Now the job needs to run.",
    lede:
      "Most CRM work stops at “Won”. For a trade or home-service business that is where the real work starts: a survey to book, materials to order, a fitting slot to hold, a snag to come back for, and an invoice that depends on all of it. We build the systems that carry the job through, and can keep them running for you.",
    pattern: "The sale closed. Then the job went quiet.",
    patternDetail:
      "After the sale, work passes between office, surveyors, suppliers and fitters. Each handoff is a chance for a job to stall without anyone noticing until the customer calls.",
    forWho: [
      "Jobs stall between sale, survey, order and installation.",
      "Supplier orders and invoices live in someone's inbox, not on the job.",
      "You want an outside team to keep your CRM and processes in order each month.",
    ],
    includes: [
      { title: "Job stages after the sale", detail: "A stage for every step from accepted quote to final invoice, each with an owner and a due date." },
      { title: "Supplier and invoice tracking", detail: "Purchase orders, deliveries and supplier invoices tied back to the job they hold up." },
      { title: "SOP chains", detail: "Procedures that connect each stage to the next, so a handoff is a documented step rather than a memory." },
      { title: "End-of-day reporting", detail: "A daily summary of what moved, what is waiting and what is overdue." },
      { title: "Managed support", detail: "An agreed monthly scope: maintenance, small changes, data checks, reporting and a list of agreed improvements." },
    ],
    deliverables: ["Job stages and ownership rules", "Supplier and invoice tracking", "SOPs for each stage", "Daily or weekly reporting", "Monthly summary, on managed support"],
    approach: [
      "Walk one real job from enquiry to final invoice before changing anything.",
      "Name an owner and a due date for every stage after the sale.",
      "Use the software you already have before adding another tool.",
      "Write each step down, so new staff can follow it.",
    ],
    boundary: "Managed support covers an agreed monthly scope, in writing. Larger builds are quoted separately.",
    tools: ["Business Pilot", "Tradify", "GoHighLevel", "Google Workspace", "Notion", "Looker Studio"],
    cases: ["uk-glazing-installer", "ai-operations-pilot"],
    faq: [
      { q: "Can GoHighLevel run the whole job, not just the lead?", a: "It handles enquiries, follow-up, booking and review requests well. Surveys, orders, fitting diaries and remedials usually need a job-management tool beside it, or careful custom design inside it. We'll tell you which suits your business." },
      { q: "What does managed support include?", a: "An agreed monthly scope, in writing: workflow maintenance, small changes, data hygiene checks, reporting, and a summary of what changed. Larger builds are scoped and quoted separately." },
      { q: "Do you do admin work, like answering our customers?", a: "Our focus is the systems. Day-to-day operator cover is something we're exploring with D'Workbench, our job-centred system, which is in an alpha shadow pilot; we'll only offer it once it's proven." },
    ],
    further: [
      { href: LIBRARY.note("handoffs-die-here"), label: "Note: where handoffs die" },
      { href: LIBRARY.note("crm-to-erp"), label: "Note: from CRM to ERP" },
      { href: LIBRARY.tradesCrmLab, label: "Lab: trades CRM architecture" },
    ],
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug)!;
