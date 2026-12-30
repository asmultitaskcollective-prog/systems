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
    title: "End-to-end GoHighLevel implementation for a US home-improvement company",
    seoTitle: "Case Study: GoHighLevel for a US Home-Improvement Company",
    description:
      "An end-to-end GoHighLevel build for a US home-improvement company: pipelines, mobile estimator forms, follow-up and escalation, Zapier integrations, reporting and a CRM blueprint.",
    summary:
      "An end-to-end GoHighLevel implementation, integrated mainly through Zapier: mobile estimator forms sent by SMS link, follow-up and escalation, reporting dashboards, weekly reporting packs and a CRM blueprint.",
    challenge: [
      "The company ran sales and estimating through its CRM and needed site-visit details to reach it promptly, so quotes and follow-up could start without delay.",
      "As the account grew, it also needed consistent rules for naming, permissions, calendars and campaigns.",
    ],
    built: [
      "An end-to-end GoHighLevel build covering pipelines, forms, calendars, follow-up and reporting, connected to the company's other tools mainly through Zapier.",
      "Estimator forms designed for mobile use and sent to estimators by SMS link, with automatic reminders and escalation when a form was not submitted.",
      "Reporting dashboards and a weekly reporting pack for the owner.",
      "A CRM blueprint documenting naming conventions, permissions, calendars and campaign logic.",
      "Training for newer team members on working in the CRM.",
    ],
    how: [
      "Worked directly with the owner to define how estimating and follow-up should run.",
      "Designed the estimator forms to be completed quickly on a phone during or after a site visit.",
      "Documented the account structure in the blueprint so it stayed consistent after handover.",
    ],
    tools: ["GoHighLevel", "Zapier", "Forms and SMS", "Calendars", "Dashboards"],
    role: "CRM and automation implementation, working directly with the owner.",
    status: "Completed engagement.",
    outcome: [
      "Site-visit details reached the CRM through mobile forms completed by the estimators.",
      "Forms that were not submitted triggered reminders and escalation automatically.",
      "The owner received reporting dashboards and a weekly reporting pack.",
      "The account was handed over with documented rules for naming, permissions, calendars and campaigns.",
    ],
    services: ["gohighlevel", "speed-to-lead"],
    industry: "trades-home-improvement",
    further: [],
  },
  {
    slug: "uk-property-rentals",
    client: "A UK property management company",
    kicker: "Property rentals · UK",
    title: "Landlord enquiry funnels, follow-up and source tracking in GoHighLevel",
    seoTitle: "Case Study: Landlord Enquiry Systems for a UK Rental Business",
    description:
      "A GoHighLevel build for a UK property management company: landlord enquiry funnels, stage-based follow-up, source tracking and reporting.",
    summary:
      "A GoHighLevel build for winning new landlords: enquiry funnels, stage-based follow-up, source tracking and reporting.",
    challenge: [
      "The company needed to attract new landlords and new renters at the same time, with separate messaging and follow-up for each audience.",
      "Landlord enquiries arrived through several channels, and the business needed to see which channels produced qualified conversations.",
    ],
    built: [
      "Enquiry funnels for landlords, connected directly to the CRM.",
      "Contacts grouped by stage, from first interest to ready to talk, so follow-up matched each landlord's position.",
      "Source tracking, so every enquiry carried the channel and campaign it came from.",
      "Reporting on where landlord enquiries came from and how far they progressed.",
      "Personalised emails to landlords, written to UK consent requirements.",
    ],
    how: [
      "Kept the landlord and renter journeys separate, each with its own messaging and follow-up.",
      "Captured source data on the first form submission and preserved it through the pipeline.",
    ],
    tools: ["GoHighLevel funnels", "Pipelines and tags", "Source tracking", "Reporting"],
    role: "Marketing systems and CRM implementation, working remotely with the team.",
    status: "Completed engagement.",
    outcome: [
      "Each landlord enquiry carried its source and its current stage.",
      "Source tracking and reporting were set up so channels could be compared.",
    ],
    services: ["gohighlevel", "speed-to-lead"],
    industry: "property-rentals",
    further: [],
  },
  {
    slug: "uk-glazing-installer",
    client: "A UK window and door installer",
    kicker: "Installers · UK",
    title: "Job ownership, handoffs and daily reporting for a UK window and door installer",
    seoTitle: "Case Study: CRM and Operations for a UK Window and Door Installer",
    description:
      "Operations systems for a UK window and door installer: a pipeline with one owner and one dated next step per job, documented handoffs, a daily end-of-day summary and supplier tracking.",
    summary:
      "Operations systems for a window and door installer: clear job ownership, documented handoffs, a daily end-of-day summary and supplier order tracking.",
    challenge: [
      "Each job moved from enquiry through survey, quotation, supplier order, installation and payment, with several people handling it along the way.",
      "The business, which ASMC had supported previously, required every live job to show a single owner and a dated next step, with clear handoffs between stages and daily visibility of overdue work.",
    ],
    built: [
      "A pipeline in which every job carried one owner and one dated next step.",
      "Documented handoff procedures linking each stage to the next.",
      "A daily end-of-day summary of what moved, what was waiting and what was overdue.",
      "Supplier order and invoice tracking linked to the job each one belonged to.",
    ],
    how: [
      "Agreed the ownership and stage rules with the team, then configured the pipeline around them.",
      "Documented each handoff as a short written procedure.",
      "Set up daily reporting so overdue work was visible to the office every day.",
    ],
    tools: ["CRM pipeline design", "SOPs", "Daily reporting", "Supplier tracking"],
    role: "Operations systems implementation, working remotely with the office team.",
    status: "Delivered.",
    outcome: [
      "Every live job carried one owner and one dated next step.",
      "Overdue work appeared in the daily summary, so the office could act on it the same day.",
    ],
    services: ["crm-implementation", "operations-systems"],
    industry: "trades-home-improvement",
    further: [],
  },
  {
    slug: "uk-installer-migrations",
    client: "A UK installation business",
    kicker: "CRM migration · UK",
    title: "CRM migration and GoHighLevel rebuild for a UK installation business",
    seoTitle: "Case Study: CRM Migration and GoHighLevel Rebuild for a UK Installer",
    description:
      "A UK installer's migration between two trade job-management systems, followed by a GoHighLevel rebuild tested end to end: quote flows, job stages, ownership and history mapped across.",
    summary:
      "A migration between two trade job-management systems, followed by a rebuild of the operation in GoHighLevel, tested end to end across 19 demonstration scenarios.",
    challenge: [
      "The business had outgrown its job-management system and needed to move to a new one, carrying live quotes, jobs and history across intact.",
      "It then required the sales and follow-up capabilities of GoHighLevel, configured around the way its jobs are delivered.",
    ],
    built: [
      "The migration between job-management systems: quote flows, job stages and folder logic rebuilt, with statuses, task ownership and exception paths mapped across.",
      "A GoHighLevel rebuild of the operation: sales and delivery pipelines, enquiry replies, survey booking, quote to deposit, and alerts when a job stalls.",
      "A change log recording every change with its rollback steps, and a user manual written in plain English.",
    ],
    how: [
      "Mapped how the business operated before moving any data.",
      "Migrated stage by stage, checking the old system against the new one.",
      "Tested the GoHighLevel rebuild end to end across 19 scenarios using demonstration data, fixing and retesting every gap found.",
    ],
    tools: ["CRM migration", "GoHighLevel", "n8n", "SOPs and user manual"],
    role: "Led the process mapping, migration and rebuild, working remotely with the office team.",
    status: "Migration completed; rebuild tested.",
    outcome: [
      "Live work moved between systems with its statuses, owners and history intact.",
      "The GoHighLevel rebuild passed all 19 test scenarios after fixes and retesting.",
      "The rebuild is designed to replace manual reminders with tasks, emails and alerts generated by the system.",
    ],
    services: ["crm-implementation", "gohighlevel"],
    industry: "trades-home-improvement",
    further: [],
  },
  {
    slug: "payments-knowledge-base",
    client: "A payments company",
    kicker: "Knowledge capture · payments",
    title: "Internal knowledge base for a payments company's support team",
    seoTitle: "Case Study: Knowledge Base and SOPs for a Payments Company",
    description:
      "An internal knowledge base for a payment processing company's support team: processor guides, troubleshooting, onboarding material and escalation workflows in one place.",
    summary:
      "An internal knowledge base for a payments support team: processor guides, troubleshooting, onboarding and escalation workflows, documented from the knowledge of experienced team members.",
    challenge: [
      "The support team relied on a few experienced colleagues and scattered notes for answers about processors, troubleshooting and escalation.",
      "The company needed onboarding and escalation to follow a consistent, documented process.",
    ],
    built: [
      "Processor guides covering what the team needs to know about each payment provider.",
      "Troubleshooting guides that work through common problems step by step.",
      "Onboarding material for new team members.",
      "Escalation workflows setting out who handles each type of issue, and when.",
    ],
    how: [
      "Captured knowledge from the people doing the work and from the cases they handled.",
      "Organised the content around the questions the team asks most often.",
      "Kept sensitive details out of shared pages.",
    ],
    tools: ["Knowledge base", "SOPs", "Troubleshooting guides", "Escalation paths"],
    role: "Wrote and organised the knowledge base as part of the company's support team.",
    status: "Completed project.",
    outcome: [
      "The team gained a single reference for procedures, troubleshooting and escalation.",
      "New team members learned from written guides rather than relying on one colleague.",
    ],
    services: ["operations-systems"],
    further: [],
  },
  {
    slug: "dworkbench-erp",
    client: "ASMC's own product",
    kicker: "Own product · trades",
    title: "D'Workbench: a job-centred ERP for trade businesses",
    seoTitle: "D'Workbench: Building a Job-Centred ERP for Trade Businesses",
    description:
      "How ASMC built D'Workbench, a job-centred ERP for trades: a shared inbox and CRM where every conversation is linked to its job, and an AI assistant that works within your rules.",
    summary:
      "ASMC's own job-centred ERP for trade businesses, bringing the inbox, the CRM, quotes, invoices and the job record together around each job. ASMC's own enquiries and bookings run on it.",
    challenge: [
      "Trade businesses ASMC worked with often ran their jobs across spreadsheets, inboxes and separate tools, with no link between a conversation and the job it concerned.",
      "Systematising one business's spreadsheets and tools led ASMC to design a dedicated system built around the job.",
    ],
    built: [
      "A shared inbox and CRM where every email, call and note is linked to its customer and job.",
      "Import of job history from a legacy CRM, so the system starts with existing records.",
      "Website forms and a booking calendar that turn an enquiry into a lead with its source recorded.",
      "Quotes, proposals and invoices, each with a PDF, on the same record as the conversation.",
      "Follow-up tasks created automatically: a call tomorrow, a missed call, a lead with no call booked.",
      "An AI assistant that works within the business's rules, with approval before anything is sent.",
    ],
    how: [
      "Designed around the job rather than the contact, reflecting how trade businesses organise their work.",
      "Tested with a full demonstration project, from website enquiry to deposit.",
    ],
    tools: ["Job-centred CRM", "Shared inbox", "Supabase", "AI assistant"],
    role: "Designed and built by ASMC.",
    status: "In use at ASMC. Demonstrations open.",
    outcome: [
      "Demonstrates ASMC's ability to design and build a custom system, in addition to implementing established platforms.",
      "D'Workbench is now offered to trade businesses, with versions for shops, salons and restaurants launching next.",
    ],
    services: ["operations-systems", "crm-implementation"],
    industry: "trades-home-improvement",
    further: [{ href: "/dworkbench/", label: "About D'Workbench" }],
  },
  {
    slug: "speed-to-lead-demo",
    client: "Demonstration build for trade businesses",
    kicker: "GoHighLevel demonstration",
    title: "Speed-to-lead and enquiry workflows in GoHighLevel",
    seoTitle: "Speed-to-Lead GoHighLevel Build: A Working Demonstration",
    description:
      "A working GoHighLevel demonstration: a web enquiry becomes a tagged contact, an opportunity, an owner task and an instant reply with a booking link.",
    summary:
      "A demonstration sub-account showing how a new web enquiry becomes a tagged contact, an opportunity, an owner task and an instant reply with a booking link.",
    challenge: [
      "Trade businesses need new enquiries answered quickly and assigned to an owner, with follow-up that stops as soon as the customer books.",
      "This build demonstrates the complete enquiry path inside GoHighLevel, so a business owner can review it before it is configured in their own account.",
    ],
    built: [
      "A website enquiry form that creates the contact, tags the source and opens an opportunity.",
      "An instant-response workflow with a booking link, and a follow-up sequence that stops as soon as the lead books.",
      "Staff notification and an owner task for every new enquiry.",
      "A round-robin booking calendar, with tags organised into categories for reporting.",
    ],
    how: [
      "Designed the enquiry path before building it: what the lead receives, who owns it and when follow-up stops.",
      "Built and tested it in a dedicated sub-account using demonstration data.",
    ],
    tools: ["GoHighLevel forms", "Workflows", "Calendars", "Pipelines", "Tags"],
    role: "Designed, built and tested the sub-account.",
    status: "Built and tested.",
    outcome: [
      "A reference build that is adapted to each client's requirements.",
      "Available to walk through in an initial consultation, using demonstration data.",
    ],
    services: ["speed-to-lead", "gohighlevel"],
    industry: "trades-home-improvement",
    further: [],
  },
  {
    slug: "shopify-example-shop",
    client: "Demonstration build for small shops",
    kicker: "Shopify demonstration",
    title: "A complete Shopify clothing shop, tested from order to refund",
    seoTitle: "Shopify Example Shop: Built and Tested from Order to Refund",
    description:
      "A complete example clothing shop on Shopify: products, delivery, payment, stock and refunds, with 269 checks run and the shop rebuilt from its written plan.",
    summary:
      "An example clothing shop built on Shopify and tested from the first order to the refund, then rebuilt from its own written plan.",
    challenge: [
      "A small shop has to get products, delivery, payment, stock and refunds right before the first customer arrives.",
      "This build shows the whole shop working, so an owner can see it before theirs is started.",
    ],
    built: [
      "A clothing shop with products, sizes, collections, offers and delivery settings.",
      "Test card payments, orders, refunds, returns and stock changes.",
      "A written plan of every setting, a day-to-day guide and a handover pack.",
    ],
    how: [
      "Ran 269 checks in ASMC's Shopify test shops, 147 of them on awkward cases such as wrong entries, limits and steps out of order.",
      "Rebuilt the shop from its written plan in a second, empty shop and compared the two.",
    ],
    tools: ["Shopify", "Shopify Flow"],
    role: "Designed, built and tested the shop.",
    status: "Built and tested.",
    outcome: [
      "2,218 of 2,220 values matched when the shop was rebuilt from its written plan.",
      "The same plan and checks will be the starting point for your shop.",
    ],
    services: ["shopify"],
    industry: "retail",
    further: [],
  },
  {
    slug: "ai-operations-pilot",
    client: "A UK installer",
    kicker: "AI in operations · UK",
    title: "Supervised AI-assisted operations with approval controls and an audit trail",
    seoTitle: "Case Study: Supervised AI-Assisted Operations with Approval Controls",
    description:
      "Supervised AI-assisted operations at a UK installer: AI agents drafted and checked routine work, with approval controls before anything was sent or changed and a full audit trail.",
    summary:
      "AI agents prepared drafts and checked routine operations work, with approval controls before anything reached a customer or a system of record, and an audit trail of every action.",
    challenge: [
      "The business wanted to use AI agents to speed up routine operations work, such as drafting messages and checking records, while keeping control of anything sent to customers or changed in its systems.",
    ],
    built: [
      "Agent-prepared drafts and record checks for routine operations tasks.",
      "Approval checkpoints before any message was sent or any record was changed.",
      "An audit trail of what each agent proposed and what was approved.",
    ],
    how: [
      "Defined which tasks the agents could prepare and which steps required approval.",
      "Reviewed agent output against the business's written procedures.",
    ],
    tools: ["AI agents", "Approval checkpoints", "Audit trail"],
    role: "Designed and supervised the AI-assisted operations.",
    status: "Delivered with approval controls.",
    outcome: [
      "Agents prepared drafts and checked records against procedure, with every send and change approved by a person.",
      "This approval and audit pattern now forms the basis of every AI-assisted workflow ASMC builds for clients.",
    ],
    services: ["workflow-automation", "operations-systems"],
    industry: "trades-home-improvement",
    further: [],
  },
];

export const caseBySlug = (slug: string) => CASES.find((c) => c.slug === slug)!;
