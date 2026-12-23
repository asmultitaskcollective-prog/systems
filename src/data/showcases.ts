// Infrastructure showcases: seven complete systems ASMC builds, shown as connected layers.
// Each layer says whether it has been delivered for clients, built and tested, is in
// development or is built to order (see STATUS). Every record shown is demonstration data. No client is named, and no
// client's own software is named. Sources for each status are listed in docs/SHOWCASES.md.

export type Status = "live" | "tested" | "prototype" | "proposed";

/** How far each part has got. Shown as a badge wherever a part is listed. */
export const STATUS: Record<Status, { label: string; detail: string }> = {
  live: { label: "Delivered", detail: "Built for clients in real projects, or running in ASMC's own business." },
  tested: { label: "Built and tested", detail: "Built and tested end to end, and ready to deploy." },
  prototype: { label: "In development", detail: "ASMC's own product or feature, currently in development." },
  proposed: { label: "Built to order", detail: "Platform mapped and design prepared; built to your requirements." },
};

export type Tier = "in" | "core" | "engine" | "out" | "oversight";

/** The rows of the architecture map, top to bottom. */
export const TIERS: Record<Tier, string> = {
  in: "Inputs and sources",
  core: "System of record",
  engine: "Automation and integration",
  out: "Operations and outputs",
  oversight: "Monitoring and governance",
};

export interface Layer {
  id: string;
  tier: Tier;
  name: string;
  platforms: string;
  role: string;
  status: Status;
}

export interface Showcase {
  slug: string;
  name: string;
  kicker: string;
  flagship: boolean;
  /** One line for cards. */
  summary: string;
  seoTitle: string;
  description: string;
  h1: string;
  /** Optional rotating headline (see ProblemRotator); h1 stays the fixed text screen readers hear. */
  rotate?: { lead: string; tail: string };
  /** Optional short line under the headline. */
  sub?: string;
  lede: string;
  problem: string[];
  lifecycle: string[];
  layers: Layer[];
  preview: {
    title: string;
    meta: string;
    rows: { dot: "red" | "amber" | "green" | "blue"; label: string; sub: string; tag: string }[];
    foot: string;
  };
  sequence: { trigger: string; steps: { system: string; action: string }[] };
  approvals: string[];
  receive: string[];
  alternatives: { layer: string; flagship: string; options: string }[];
  services: string[];
  cases: string[];
}

export const SHOWCASES: Showcase[] = [
  {
    slug: "service-business-crm",
    name: "The connected service business",
    kicker: "Flagship · GoHighLevel",
    flagship: true,
    summary:
      "A GoHighLevel CRM that carries every enquiry through to a paid job: lead capture, instant reply, booking, quote, deposit, delivery and follow-up, with an owner at every stage.",
    seoTitle: "Connected Service Business CRM on GoHighLevel",
    description:
      "A complete GoHighLevel CRM for service businesses: lead capture, booking, quotes, deposits, delivery and follow-up in one connected system, with an owner at every stage.",
    h1: "A connected GoHighLevel CRM, from first enquiry to paid job",
    lede:
      "Service businesses typically receive enquiries by web form, phone, message and ad lead form, then manage quotes, jobs and payments in separate tools. This system brings those stages into one GoHighLevel account. Each enquiry is captured with its source, answered within a minute, booked, quoted and carried through delivery and payment, with a named owner and a dated next step at every stage.",
    problem: [
      "Enquiries arrive through forms, calls, messages and ad platforms, and are handled in different places.",
      "Quotes are sent without a clear owner or follow-up date.",
      "Deposits, supplier orders and installation dates are tracked outside the CRM.",
      "The CRM supports sales but not delivery once a job is won.",
    ],
    lifecycle: ["Enquiry", "Reply", "Booked", "Quoted", "Deposit", "Delivered", "Paid", "Reviewed"],
    layers: [
      { id: "web", tier: "in", name: "Website and forms", platforms: "Your site, GoHighLevel forms", role: "Every form submission creates a contact, records its source and opens an opportunity in the pipeline.", status: "live" },
      { id: "ads", tier: "in", name: "Ad and listing leads", platforms: "Meta lead forms, Google, directories", role: "Leads from campaigns and listings enter the same pipeline with their source attached.", status: "live" },
      { id: "calls", tier: "in", name: "Calls and messages", platforms: "Phone, SMS, email, chat", role: "Conversations are stored on the customer's record, so anyone picking up the job can see the full history.", status: "live" },
      { id: "crm", tier: "core", name: "GoHighLevel CRM", platforms: "Contacts, pipelines, calendars, conversations", role: "The single record of every customer and job, with one owner and one dated next step on each, from enquiry to payment.", status: "live" },
      { id: "flows", tier: "engine", name: "Workflows and rules", platforms: "GoHighLevel workflows, Zapier, n8n", role: "Instant replies, follow-up that stops when the customer books, round-robin survey allocation, deposit requests on a stage change, and checks for stalled jobs.", status: "live" },
      { id: "book", tier: "out", name: "Booking and scheduling", platforms: "GoHighLevel calendars", role: "A booking link in every reply. Each booking moves the opportunity forward and respects team availability.", status: "live" },
      { id: "quote", tier: "out", name: "Quotes and deposits", platforms: "GoHighLevel estimates, agreements, invoices", role: "Quote, signature and deposit request in one flow, with automatic reminders if the customer does not respond.", status: "tested" },
      { id: "jobs", tier: "out", name: "Delivery and aftercare", platforms: "Operations pipeline", role: "Orders, installation dates, remedials and aftercare managed as pipeline stages with owners, through to job completion.", status: "live" },
      { id: "watch", tier: "oversight", name: "Exceptions and reporting", platforms: "Dashboards, daily digest, AI-assisted checks", role: "A daily list of items that need attention, alongside dashboards for pipeline and delivery.", status: "live" },
    ],
    preview: {
      title: "Sales pipeline · this week",
      meta: "demonstration data",
      rows: [
        { dot: "red", label: "New enquiry, roof repair", sub: "web form 19:42 · auto-reply sent · no owner yet", tag: "assign" },
        { dot: "blue", label: "Survey booked from the reply link", sub: "follow-up sequence stopped", tag: "booked" },
        { dot: "amber", label: "Quote signed, deposit not paid", sub: "reminder sent day 3 · call due today", tag: "chase" },
        { dot: "amber", label: "Supplier has not confirmed the order", sub: "installation booked Thursday", tag: "blocked" },
        { dot: "green", label: "Job finished, invoice paid", sub: "review request queued", tag: "done" },
      ],
      foot: "Every record has one owner and one dated next step.",
    },
    sequence: {
      trigger: "A homeowner submits the website form at 19:42",
      steps: [
        { system: "GoHighLevel", action: "Creates the contact and an opportunity, tags the source and checks for duplicates" },
        { system: "GoHighLevel", action: "Sends a personalised reply with a booking link within a minute" },
        { system: "GoHighLevel", action: "Assigns an owner and creates a same-day task" },
        { system: "GoHighLevel", action: "Follows up at set intervals until the customer books, then stops" },
        { system: "n8n", action: "Lists any opportunity that has not moved for a week in the morning digest" },
      ],
    },
    approvals: [
      "Quotes and prices are reviewed and sent by your team.",
      "Cancellations and refunds are routed to the owner on the same day.",
      "Every automation is documented, with instructions for pausing it.",
    ],
    receive: [
      "Sales and delivery pipelines, with documented stage rules",
      "Forms, calendars and booking links connected to the pipeline",
      "Reply, follow-up and deposit automations, tested with demonstration data",
      "A change log with rollback steps for every change",
      "A user manual written in plain English, and a handover session",
    ],
    alternatives: [
      { layer: "CRM", flagship: "GoHighLevel", options: "Your current CRM or trade job-management system, where it meets the requirements" },
      { layer: "Automation", flagship: "GoHighLevel workflows, Zapier", options: "n8n, Make" },
      { layer: "Payments", flagship: "GoHighLevel invoices", options: "Your existing payment and accounting tools" },
    ],
    services: ["gohighlevel", "crm-implementation", "speed-to-lead"],
    cases: ["us-home-improvement", "uk-property-rentals", "uk-installer-migrations"],
  },
  {
    slug: "connected-systems",
    name: "Connected business systems",
    kicker: "Zapier · n8n · APIs",
    flagship: false,
    summary:
      "Integrations between the CRM, accounting, messaging and job tools a business already uses, with data validation, task routing and failure alerts.",
    seoTitle: "Software Integration with Zapier, n8n, APIs and Webhooks",
    description:
      "Connect the CRM, accounting, messaging and job tools you already use with Zapier, n8n, APIs and webhooks: validated data, automatic task routing and failure alerts.",
    h1: "Software integration for the tools your business already uses",
    lede:
      "Many businesses already run capable software, and the work lies in connecting it. We build integrations that pass information between systems automatically: enquiries into the CRM, supplier updates to the office, paid invoices onto the job. Each integration validates and de-duplicates data on the way in, and raises an alert if a run fails.",
    problem: [
      "Customer and job details are entered by hand in more than one system.",
      "Duplicate and incomplete records build up in the CRM.",
      "Supplier updates arrive by email and are not linked to the job.",
      "Automation failures are not reported to anyone.",
    ],
    lifecycle: ["Event happens", "Data cleaned", "Rules applied", "Right system updated", "Person told", "Failure caught"],
    layers: [
      { id: "events", tier: "in", name: "Events and imports", platforms: "Webhooks, spreadsheets, form posts", role: "A form submission, a status change or an imported file starts the flow.", status: "live" },
      { id: "crm", tier: "core", name: "System of record", platforms: "GoHighLevel, or the CRM you already use", role: "The single record for each customer and job. Other systems read from it or write back to it.", status: "live" },
      { id: "n8n", tier: "engine", name: "Orchestration", platforms: "Zapier, Make, n8n, GoHighLevel workflows", role: "Standardises names, phone numbers and emails, removes duplicates, updates existing records rather than copying them, and routes work by rule.", status: "live" },
      { id: "api", tier: "engine", name: "APIs and webhooks", platforms: "REST APIs, private integrations", role: "Least-privilege connections, so each tool can access only the data it needs.", status: "tested" },
      { id: "tasks", tier: "out", name: "Tasks and alerts", platforms: "CRM tasks, email", role: "A supplier issue becomes an office task within seconds, linked to the job.", status: "tested" },
      { id: "finance", tier: "out", name: "Accounting and payments", platforms: "Your accounting software, such as Xero or QuickBooks", role: "Paid invoices and deposits recorded against the job, so payment status is visible in the CRM.", status: "proposed" },
      { id: "errors", tier: "oversight", name: "Error watch", platforms: "Central error workflow", role: "Any failed run creates a task due the same day, so the connection is repaired promptly.", status: "tested" },
    ],
    preview: {
      title: "Lead import · run log",
      meta: "demonstration data",
      rows: [
        { dot: "green", label: "4 contacts added or updated", sub: "names and phone numbers standardised", tag: "upsert" },
        { dot: "amber", label: "1 duplicate merged", sub: "same email, different spelling of the name", tag: "merged" },
        { dot: "red", label: "1 row rejected", sub: "no phone number or email address", tag: "rejected" },
        { dot: "blue", label: "Second run: same 4 updated", sub: "no new duplicates", tag: "safe" },
      ],
      foot: "Re-running a flow updates existing records and does not create duplicates.",
    },
    sequence: {
      trigger: "A supplier marks an order as delayed",
      steps: [
        { system: "Webhook", action: "Sends the change to n8n within seconds" },
        { system: "n8n", action: "Finds the job and the installation date it affects" },
        { system: "GoHighLevel", action: "Creates an office task, due today, linked to the job" },
        { system: "n8n", action: "Creates a separate task if any step fails" },
      ],
    },
    approvals: [
      "Customer-facing messages are reviewed and approved before an integration goes live.",
      "New connections are built and tested on test data before going live.",
      "Access keys are held in your own accounts, not in shared documents.",
    ],
    receive: [
      "A data map showing which system owns which data",
      "Tested flows, with exported copies for backup and re-import",
      "Error alerting on every flow",
      "Access notes for each connection, including how to revoke it",
    ],
    alternatives: [
      { layer: "Orchestration", flagship: "Zapier, n8n", options: "Make, Google Apps Script, Power Automate" },
      { layer: "System of record", flagship: "GoHighLevel", options: "Your existing CRM or database" },
      { layer: "Accounting", flagship: "Your current accounting software", options: "Xero, QuickBooks" },
    ],
    services: ["workflow-automation", "operations-systems"],
    cases: ["us-home-improvement", "uk-glazing-installer"],
  },
  {
    slug: "management-reporting",
    name: "Management reporting hub",
    kicker: "Dashboards · Excel · Power BI",
    flagship: false,
    summary:
      "Management reporting built from the CRM and spreadsheets a business already uses: pipeline, jobs and cash in one view, with a daily exceptions summary.",
    seoTitle: "Management Reporting and KPI Dashboards for Service Businesses",
    description:
      "Management reporting for service businesses: pipeline, jobs and cash in one view, built from your CRM and spreadsheets, with a daily summary of work that needs attention.",
    h1: "Management reporting and KPI dashboards for service businesses",
    lede:
      "The data an owner needs usually exists already, spread across a CRM, several spreadsheets and job tools. We consolidate it into one view of pipeline, jobs and money, built on agreed definitions, and add a daily exceptions summary that lists the work needing attention and who owns it.",
    problem: [
      "Weekly figures are compiled by hand from several sources.",
      "Different tools report different numbers for the same measure.",
      "Stalled jobs are identified late.",
      "Marketing spend is not linked to jobs won.",
    ],
    lifecycle: ["Data collected", "Cleaned and joined", "Measured", "Exceptions flagged", "Reviewed weekly"],
    layers: [
      { id: "sources", tier: "in", name: "Your data", platforms: "CRM, spreadsheets, job tools", role: "Data is read where it already lives, with no re-keying for reports.", status: "live" },
      { id: "model", tier: "core", name: "One set of definitions", platforms: "Google Sheets, Excel, a structured database", role: "Agreed definitions for terms such as “lead”, “won” and “late”, so each figure is measured consistently.", status: "live" },
      { id: "refresh", tier: "engine", name: "Scheduled refresh", platforms: "n8n, scheduled exports", role: "Data refreshed automatically on a set schedule.", status: "tested" },
      { id: "digest", tier: "out", name: "Daily exceptions summary", platforms: "Email or CRM task", role: "A daily summary of what moved, what is waiting and what is overdue, with the owner of each item.", status: "live" },
      { id: "dash", tier: "out", name: "Owner dashboard", platforms: "GoHighLevel dashboards, Looker Studio", role: "Pipeline, conversion by source, jobs in progress and money due, on one screen.", status: "live" },
      { id: "bi", tier: "out", name: "Deeper analysis", platforms: "Power BI, Excel", role: "For larger teams: trends, margins and forecasting in Power BI or a structured Excel workbook.", status: "proposed" },
      { id: "review", tier: "oversight", name: "Weekly review", platforms: "Weekly reporting pack", role: "A concise written summary of what changed, what is at risk and what needs a decision.", status: "live" },
    ],
    preview: {
      title: "Needs attention · Monday 07:30",
      meta: "demonstration data",
      rows: [
        { dot: "red", label: "3 opportunities with no activity for 7+ days", sub: "owners named · oldest 12 days", tag: "stuck" },
        { dot: "amber", label: "2 deposits overdue", sub: "reminders sent · calls due today", tag: "money" },
        { dot: "blue", label: "Enquiries by source this week", sub: "website 9 · listings 4 · referrals 3", tag: "source" },
        { dot: "green", label: "5 jobs finished, 4 invoices paid", sub: "1 awaiting sign-off", tag: "done" },
      ],
      foot: "A daily exceptions list, delivered each weekday morning.",
    },
    sequence: {
      trigger: "Every weekday at 07:30",
      steps: [
        { system: "n8n", action: "Reads open opportunities and jobs from the CRM" },
        { system: "n8n", action: "Identifies anything that has not moved in seven days, with its owner" },
        { system: "Email", action: "Sends the owner a short list of items that need attention" },
      ],
    },
    approvals: [
      "Measures and definitions are agreed with you before reporting begins.",
      "Every reported figure can be traced back to its source records.",
    ],
    receive: [
      "Documented measures, with a definition for each",
      "The daily exceptions summary and an owner dashboard",
      "An Excel workbook or Power BI file owned by your business, where appropriate",
      "A guide to reading and maintaining the reports",
    ],
    alternatives: [
      { layer: "Dashboards", flagship: "GoHighLevel dashboards, Looker Studio", options: "Power BI, Excel" },
      { layer: "Data", flagship: "Google Sheets", options: "Excel, or a database such as Supabase" },
      { layer: "Refresh", flagship: "n8n", options: "Scheduled exports, Power Automate" },
    ],
    services: ["operations-systems", "crm-implementation"],
    cases: ["us-home-improvement", "uk-glazing-installer"],
  },
  {
    slug: "marketing-to-revenue",
    name: "Marketing to revenue",
    kicker: "Lead sources · tracking · CRM",
    flagship: false,
    summary:
      "Lead source tracking from the first click or call to a paid job, with fast follow-up and reporting on which channels produce revenue.",
    seoTitle: "Lead Tracking and Attribution from Ads to Paid Jobs",
    description:
      "Connect ads, listings and your website to the CRM so every lead carries its source through to a paid job: source tracking, speed-to-lead follow-up and revenue-by-source reporting.",
    h1: "Lead source tracking and revenue reporting",
    lede:
      "Standard marketing reports stop at clicks and form submissions. We build the infrastructure that connects each lead source to the CRM, records the channel and campaign on every contact, replies to new leads within a minute, and carries the source through to the booked job and the invoice. The result is reporting on which channels produce paid work.",
    problem: [
      "Leads from ads, listings and the website arrive in different inboxes.",
      "Response times to new leads vary from minutes to days.",
      "Reports count leads rather than booked jobs or revenue.",
      "Channel performance cannot be compared on revenue.",
    ],
    lifecycle: ["Click or call", "Lead captured", "Source recorded", "Fast reply", "Booked", "Won", "Paid", "Reported by source"],
    layers: [
      { id: "channels", tier: "in", name: "Channels", platforms: "Website, Meta lead forms, listings, referrals", role: "Every channel feeds one pipeline.", status: "live" },
      { id: "tracking", tier: "in", name: "Source tracking", platforms: "UTM tags, hidden form fields, GA4", role: "Each lead retains the campaign and channel it came from.", status: "live" },
      { id: "crm", tier: "core", name: "CRM pipeline", platforms: "GoHighLevel", role: "The source stays on the contact and the opportunity through to won or lost.", status: "live" },
      { id: "speed", tier: "engine", name: "Speed to lead", platforms: "GoHighLevel workflows", role: "An automatic reply within a minute, a booking link, and follow-up that stops when the lead books.", status: "live" },
      { id: "nurture", tier: "out", name: "Nurture and reviews", platforms: "Email and SMS sequences", role: "Relevant follow-up for leads who are not ready yet, and a review request when a job is finished.", status: "live" },
      { id: "report", tier: "out", name: "Revenue by source", platforms: "Dashboards, Looker Studio", role: "Leads, bookings and won jobs reported by channel.", status: "live" },
      { id: "feedback", tier: "oversight", name: "Feedback to ad platforms", platforms: "Conversion imports", role: "Confirmed outcomes sent back to the ad platforms as conversion data.", status: "proposed" },
    ],
    preview: {
      title: "Results by source · last 30 days",
      meta: "demonstration data",
      rows: [
        { dot: "green", label: "Website: 18 leads → 7 booked → 3 won", sub: "median first reply under 1 minute", tag: "site" },
        { dot: "blue", label: "Lead forms: 22 leads → 5 booked → 1 won", sub: "lower contact rate on follow-up calls", tag: "ads" },
        { dot: "amber", label: "Listings: 6 leads → 3 booked → 2 won", sub: "low volume, high conversion", tag: "listings" },
        { dot: "red", label: "4 leads with no source recorded", sub: "came in by phone · call tracking being added", tag: "gap" },
      ],
      foot: "Illustrative figures. Your report shows your own channels.",
    },
    sequence: {
      trigger: "Someone submits a lead form on a Facebook ad",
      steps: [
        { system: "Meta", action: "Passes the lead and campaign to the CRM" },
        { system: "GoHighLevel", action: "Creates the contact with its source and opens an opportunity" },
        { system: "GoHighLevel", action: "Replies with a booking link and starts follow-up" },
        { system: "Dashboard", action: "Records the lead, booking, win and payment against that campaign" },
      ],
    },
    approvals: [
      "Messages follow consent rules, and opt-outs are applied automatically.",
      "Source data is captured at first contact and kept unchanged through the pipeline.",
      "Reports show recorded outcomes by source, from lead to payment.",
    ],
    receive: [
      "Every lead source connected to one pipeline",
      "Source tracking carried through to the invoice",
      "Speed-to-lead replies and follow-up sequences",
      "A revenue-by-source report",
    ],
    alternatives: [
      { layer: "Lead capture", flagship: "GoHighLevel forms and calendars", options: "Your website forms, other CRMs" },
      { layer: "Analytics", flagship: "Google Analytics 4", options: "Your current analytics" },
      { layer: "Reporting", flagship: "Looker Studio", options: "Power BI, GoHighLevel dashboards" },
    ],
    services: ["speed-to-lead", "gohighlevel"],
    cases: ["uk-property-rentals", "speed-to-lead-demo"],
  },
  {
    slug: "systems-modernisation",
    name: "Business systems modernisation",
    kicker: "Migration · lock-in · scattered tools",
    flagship: false,
    summary:
      "Discovery, process mapping, data clean-up and staged migration from spreadsheets, disconnected tools or legacy software into one working system.",
    seoTitle: "Business Systems Modernisation and CRM Migration",
    description:
      "Move from spreadsheets and disconnected tools to one working system: discovery, process mapping, data clean-up and staged migration, with a written recommendation before anything changes.",
    h1: "From scattered tools, lock-in or an old system you keep meaning to leave, to one working system.",
    rotate: { lead: "From", tail: "to one working system." },
    sub: "We do the technical part.",
    lede:
      "Many established businesses run on spreadsheets and group chats, software that no longer fits, or a CRM that is only partly used. We document how the work flows today, recommend whether to keep, improve or replace each tool, and then migrate, rebuild or connect the systems. ASMC has completed a migration between two trade job-management systems, carrying quote flows, job stages, statuses and ownership across.",
    problem: [
      "Jobs are agreed in group chats and tracked in spreadsheets.",
      "The current software no longer fits how the business works.",
      "Key procedures are known by individuals but not documented.",
      "Features in the current system are paid for but not configured.",
      "A migration needs planning and capacity the team does not have.",
    ],
    lifecycle: ["Discover", "Map", "Decide", "Clean", "Build or improve", "Migrate", "Hand over"],
    layers: [
      { id: "current", tier: "in", name: "What you have now", platforms: "Spreadsheets, current CRM, job tools, inboxes", role: "An inventory of every tool and how it is used, carried out with read-only access.", status: "live" },
      { id: "map", tier: "core", name: "Process map", platforms: "Written stages, owners and rules", role: "How an enquiry becomes a paid job today, step by step, including the workarounds.", status: "live" },
      { id: "decide", tier: "engine", name: "Keep, improve or replace", platforms: "A written recommendation", role: "A recommendation for each tool, based on whether it meets the business's requirements.", status: "live" },
      { id: "clean", tier: "engine", name: "Data clean-up", platforms: "n8n, spreadsheets", role: "Duplicates merged, fields standardised and unusable rows set aside before migration.", status: "live" },
      { id: "build", tier: "out", name: "New or improved system", platforms: "GoHighLevel, or your existing platform", role: "Built around your business processes and tested with demonstration data before go-live.", status: "live" },
      { id: "migrate", tier: "out", name: "Staged migration", platforms: "Parallel running, checklists", role: "Statuses, stages, ownership and history mapped across, old and new systems checked side by side, then the old system retired.", status: "live" },
      { id: "docs", tier: "oversight", name: "Documentation", platforms: "SOPs, user manual, change log", role: "Written so a new team member can operate the system and a developer can rebuild it.", status: "live" },
    ],
    preview: {
      title: "Systems inventory · discovery",
      meta: "demonstration data",
      rows: [
        { dot: "amber", label: "Job tracker spreadsheet", sub: "4 versions · updated by two people", tag: "merge" },
        { dot: "red", label: "Quotes in email drafts", sub: "no record of what was sent", tag: "gap" },
        { dot: "blue", label: "CRM: half the features unused", sub: "pipelines could replace two spreadsheets", tag: "improve" },
        { dot: "green", label: "Accounting software", sub: "meets requirements · keep and connect", tag: "keep" },
      ],
      foot: "Each tool is assessed as keep, improve or replace.",
    },
    sequence: {
      trigger: "A spreadsheet of past customers is ready to migrate",
      steps: [
        { system: "n8n", action: "Standardises names, phone numbers and emails and identifies duplicates" },
        { system: "n8n", action: "Sets aside rows with no contact details for review" },
        { system: "GoHighLevel", action: "Adds or updates each customer without creating duplicates" },
        { system: "Checklist", action: "Reconciles record counts before and after the import" },
      ],
    },
    approvals: [
      "You approve the recommendation before the build begins.",
      "Records remain in the old system until the new one has been checked.",
      "The migration is rehearsed on a copy of the data first.",
    ],
    receive: [
      "A systems inventory and a documented process map",
      "A keep, improve or replace recommendation, with reasons",
      "Cleaned data and a tested migration plan",
      "SOPs and a user manual for the new system",
    ],
    alternatives: [
      { layer: "Destination", flagship: "GoHighLevel", options: "Your current platform improved, or another CRM that fits better" },
      { layer: "Data work", flagship: "n8n", options: "Spreadsheets, Make, scripts" },
      { layer: "Job management", flagship: "GoHighLevel pipelines", options: "Trade job-management systems, ServiceTitan" },
    ],
    services: ["crm-implementation", "operations-systems"],
    cases: ["uk-installer-migrations", "us-home-improvement"],
  },
  {
    slug: "ai-assisted-admin",
    name: "AI-assisted administration",
    kicker: "SOPs · knowledge base · supervised AI",
    flagship: false,
    summary:
      "Documented procedures an AI assistant can follow, daily record checks and drafted replies, with AI governance and approval controls on anything sent or changed.",
    seoTitle: "AI-Assisted Administration with Approval Controls",
    description:
      "AI-assisted administration for service businesses: written SOPs, a knowledge base, daily record checks and drafted replies, with approval controls and an audit trail.",
    h1: "AI-assisted administration with approval controls",
    lede:
      "AI assistants handle the repetitive parts of administration well: reading incoming messages, checking records against procedure and drafting replies. We build these operations on written procedures, with an approval queue for anything sent to a customer or changed in a system of record, and an audit trail of every action.",
    problem: [
      "Administration depends on one person's knowledge of how things are done.",
      "Procedures are not documented, which makes delegation difficult.",
      "Incoming email has to be sorted before anyone can act on it.",
      "AI tools are in use without defined procedures or approval controls.",
    ],
    lifecycle: ["Written procedure", "AI reads and checks", "Draft prepared", "Person approves", "Action logged", "Daily audit"],
    layers: [
      { id: "inbox", tier: "in", name: "What comes in", platforms: "Email, CRM records, job updates", role: "The day's messages and record changes, read in one place.", status: "tested" },
      { id: "kb", tier: "core", name: "Knowledge base and SOPs", platforms: "Notion, written procedures", role: "How each task is done, documented clearly enough for a new starter or an AI assistant to follow.", status: "live" },
      { id: "sort", tier: "engine", name: "Sorting and drafting", platforms: "Claude, n8n", role: "Enquiries classified as quote, repair, complaint, invoice or spam, with replies drafted for review.", status: "prototype" },
      { id: "audit", tier: "engine", name: "Daily checks", platforms: "Supervised AI sessions", role: "Records checked against the procedure each day: missing owners, overdue steps and inconsistent notes.", status: "live" },
      { id: "approve", tier: "out", name: "Approval queue", platforms: "Drafts, tasks", role: "Drafts and proposed changes held for approval before anything is sent or updated.", status: "live" },
      { id: "dwb", tier: "out", name: "Job-centred workspace", platforms: "D'Workbench (alpha)", role: "ASMC's own job-centred ERP, where every conversation is linked to its customer and job and the assistant works within your rules.", status: "prototype" },
      { id: "log", tier: "oversight", name: "Audit trail", platforms: "Change log, notes on the record", role: "A record of what was done, by whom and why, stored where you can review it.", status: "live" },
    ],
    preview: {
      title: "Morning check · approval queue",
      meta: "demonstration data",
      rows: [
        { dot: "amber", label: "Reply drafted: survey reschedule", sub: "awaiting approval", tag: "approve" },
        { dot: "red", label: "Job missing a next step", sub: "flagged against the SOP · owner notified", tag: "flag" },
        { dot: "blue", label: "Supplier invoice filed to the job", sub: "matched by order number", tag: "filed" },
        { dot: "green", label: "Spam and duplicates set aside", sub: "nothing deleted", tag: "sorted" },
      ],
      foot: "Drafts and flagged items are held in the approval queue.",
    },
    sequence: {
      trigger: "A customer emails to reschedule their survey",
      steps: [
        { system: "Assistant", action: "Reads the email and finds the customer's job" },
        { system: "Assistant", action: "Checks the calendar and drafts a reply with new times" },
        { system: "Person", action: "Approves or edits the draft" },
        { system: "CRM", action: "Sends the reply, moves the booking and logs the action" },
      ],
    },
    approvals: [
      "Customer messages are approved by a person before sending.",
      "Payments, cancellations and complaints are routed to a named owner.",
      "The assistant works within documented procedures.",
      "Every action is logged and can be reversed.",
    ],
    receive: [
      "Documented SOPs for the supported tasks",
      "A knowledge base shared by the team and the assistant",
      "Daily checks with an approval queue",
      "An audit trail, with controls to pause any part of the process",
    ],
    alternatives: [
      { layer: "AI assistant", flagship: "Claude", options: "ChatGPT, or other models your business already uses" },
      { layer: "Knowledge base", flagship: "Notion", options: "Google Workspace, SharePoint" },
      { layer: "Workspace", flagship: "Your CRM", options: "D'Workbench, once it leaves alpha" },
    ],
    services: ["workflow-automation", "operations-systems"],
    cases: ["ai-operations-pilot", "payments-knowledge-base"],
  },
  {
    slug: "knowledge-capture",
    name: "Knowledge capture",
    kicker: "SOPs · knowledge base · training",
    flagship: false,
    summary:
      "Procedures, troubleshooting guides, onboarding material and escalation paths documented in one knowledge base, ready for new starters and AI assistants.",
    seoTitle: "Knowledge Capture: SOPs, Knowledge Bases and Training",
    description:
      "Knowledge capture for growing teams: SOPs, troubleshooting guides, onboarding material and escalation paths, written and organised into a knowledge base your team can use.",
    h1: "Knowledge capture: SOPs, knowledge bases and training material",
    lede:
      "Operational knowledge often sits with a few experienced people, in chat threads and in old emails. We interview the team, observe how the work is done and document it in a structured knowledge base that staff and AI tools can both use. ASMC has delivered this for a payments company's support team: processor guides, troubleshooting, onboarding and escalation workflows.",
    problem: [
      "The same questions are asked repeatedly.",
      "New starters learn by shadowing a busy colleague.",
      "Escalations are handled differently depending on who is available.",
      "AI tools have no documented procedures to work from.",
    ],
    lifecycle: ["Interview", "Observe", "Write", "Organise", "Review", "Train", "Keep current"],
    layers: [
      { id: "sources", tier: "in", name: "Where the knowledge lives", platforms: "People, chats, emails, old documents", role: "Gathered from the people who do the work, and from the messages and files they rely on.", status: "live" },
      { id: "kb", tier: "core", name: "Knowledge base", platforms: "Notion, Google Workspace, help-centre platforms", role: "One searchable home for procedures, guides and answers, organised the way your team looks for information.", status: "live" },
      { id: "sops", tier: "engine", name: "SOPs and decision paths", platforms: "Written procedures, checklists", role: "Step-by-step procedures, troubleshooting guides and escalation paths, written in clear, practical language.", status: "live" },
      { id: "onboard", tier: "out", name: "Onboarding and training", platforms: "Guides, walkthroughs, handover sessions", role: "New starters work from the guides from their first day.", status: "live" },
      { id: "ai", tier: "out", name: "AI-ready answers", platforms: "Claude, ChatGPT", role: "The same knowledge base gives an AI assistant the context to draft answers within your rules.", status: "tested" },
      { id: "upkeep", tier: "oversight", name: "Keeping it current", platforms: "Owners, review dates, change log", role: "Each page has an owner and a review date, keeping the content accurate.", status: "proposed" },
    ],
    preview: {
      title: "Knowledge base · support team",
      meta: "demonstration data",
      rows: [
        { dot: "green", label: "Onboarding: first week checklist", sub: "owner: team lead · reviewed this month", tag: "guide" },
        { dot: "blue", label: "Troubleshooting: payment declined", sub: "decision path · 6 steps", tag: "sop" },
        { dot: "amber", label: "Escalation: urgent customer issue", sub: "who to contact, in what order", tag: "escalate" },
        { dot: "red", label: "Supplier returns process", sub: "review overdue · owner reminded", tag: "review" },
      ],
      foot: "Every page has an owner and a review date.",
    },
    sequence: {
      trigger: "A new starter meets an unusual customer problem",
      steps: [
        { system: "Knowledge base", action: "They search and find the troubleshooting guide" },
        { system: "Guide", action: "A decision path leads them to the likely fix" },
        { system: "Escalation path", action: "If the issue is not resolved, it names who to contact" },
        { system: "Owner", action: "Any gaps found are added to the guide" },
      ],
    },
    approvals: [
      "Procedures are reviewed by the people who do the work before publication.",
      "Sensitive details are kept out of shared pages.",
      "Each page has a named owner.",
    ],
    receive: [
      "A knowledge base organised around how your team works",
      "Written SOPs, troubleshooting guides and escalation paths",
      "Onboarding material for new starters",
      "A review schedule for keeping it current",
    ],
    alternatives: [
      { layer: "Knowledge base", flagship: "Notion", options: "Google Workspace, SharePoint, Confluence, help-centre platforms" },
      { layer: "Training", flagship: "Written guides and walkthroughs", options: "Recorded videos, your learning platform" },
      { layer: "AI assistant", flagship: "Claude", options: "ChatGPT, your existing assistant" },
    ],
    services: ["operations-systems", "workflow-automation"],
    cases: ["payments-knowledge-base", "us-home-improvement"],
  },
];

export const showcaseBySlug = (slug: string) => SHOWCASES.find((s) => s.slug === slug)!;

/** Showcases that point at a service, for the service pages' "see it working" links. */
export const showcasesForService = (service: string) => SHOWCASES.filter((s) => s.services.includes(service));

/** The tool-agnostic capability matrix on /solutions/. */
export const PLATFORM_MATRIX: { layer: string; flagship: string[]; used: string[]; researched: string[] }[] = [
  { layer: "CRM and pipelines", flagship: ["GoHighLevel"], used: ["Keap", "Salesforce Sales Cloud", "Trade job-management systems (including a migration between two)"], researched: [] },
  { layer: "Automation and integration", flagship: ["GoHighLevel workflows", "Zapier", "n8n"], used: ["Make", "Google Apps Script", "Webhooks and APIs"], researched: [] },
  { layer: "Lead sources and tracking", flagship: ["GoHighLevel forms and calendars"], used: ["Google Analytics 4", "Meta lead forms"], researched: ["Meta Ads Manager"] },
  { layer: "Online shop", flagship: ["Shopify"], used: [], researched: [] },
  { layer: "Reporting", flagship: ["GoHighLevel dashboards", "Looker Studio"], used: ["Google Sheets", "Excel"], researched: ["Power BI"] },
  { layer: "Data", flagship: ["Supabase"], used: ["Google Sheets", "Excel"], researched: [] },
  { layer: "Finance and payments", flagship: ["GoHighLevel invoices and payments"], used: ["Xero"], researched: [] },
  { layer: "Job and operations management", flagship: ["GoHighLevel pipelines", "D'Workbench (alpha)"], used: ["Trade job-management systems"], researched: ["ServiceTitan"] },
  { layer: "ERP", flagship: ["D'Workbench, our own job-centred ERP (alpha, in use at ASMC)"], used: [], researched: ["SAP"] },
  { layer: "Knowledge and procedures", flagship: ["Notion"], used: ["Google Workspace", "Obsidian", "Help-centre platforms"], researched: [] },
  { layer: "AI-assisted work", flagship: ["Claude, with approval checkpoints"], used: ["Claude Code", "ChatGPT", "Codex"], researched: [] },
];
