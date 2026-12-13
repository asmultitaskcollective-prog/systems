// Infrastructure showcases: seven complete systems ASMC builds, shown as connected layers.
// Each layer says whether it has been delivered for clients, built and tested, is in
// development or is built to order (see STATUS). Every record shown is made up. No client is named, and no
// client's own software is named. Sources for each status are listed in docs/SHOWCASES.md.

export type Status = "live" | "tested" | "prototype" | "proposed";

/** How far each part has got. Shown as a badge wherever a part is listed. */
export const STATUS: Record<Status, { label: string; detail: string }> = {
  live: { label: "Delivered", detail: "Built for clients in real projects, or running in ASMC's own business." },
  tested: { label: "Built and tested", detail: "Built and tested end to end, ready to deploy." },
  prototype: { label: "In development", detail: "Our own product or feature, still being developed." },
  proposed: { label: "Built to order", detail: "Platform mapped and design ready; built to your requirements." },
};

export type Tier = "in" | "core" | "engine" | "out" | "oversight";

/** The rows of the architecture map, top to bottom. */
export const TIERS: Record<Tier, string> = {
  in: "Where work comes in",
  core: "System of record",
  engine: "Rules and connections",
  out: "What it runs",
  oversight: "Oversight",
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
      "One CRM carries every enquiry to a paid job: capture, quick reply, booking, quote, deposit, delivery and follow-up, with an owner on every step.",
    seoTitle: "Connected Service Business CRM on GoHighLevel",
    description:
      "A complete GoHighLevel CRM for service businesses: lead capture, booking, quotes, deposits, delivery and follow-up in one connected system, with people approving.",
    h1: "One system from first enquiry to paid job.",
    lede:
      "Enquiries arrive by form, phone and message. Quotes live in one tool, jobs in another, money in a third, and the gaps between them are where work goes quiet. This is the system we build to close those gaps, with GoHighLevel at the centre.",
    problem: [
      "Leads wait in an inbox until someone has time to reply.",
      "Nobody can say who owns a quote once it's sent.",
      "Deposits, orders and fitting dates are chased from memory.",
      "Once a job is “Won”, the CRM stops helping.",
    ],
    lifecycle: ["Enquiry", "Reply", "Booked", "Quoted", "Deposit", "Delivered", "Paid", "Reviewed"],
    layers: [
      { id: "web", tier: "in", name: "Website and forms", platforms: "Your site, GoHighLevel forms", role: "Every form creates a contact, records where it came from and opens a deal. Nothing waits in an inbox.", status: "live" },
      { id: "ads", tier: "in", name: "Ad and listing leads", platforms: "Meta lead forms, Google, directories", role: "Leads from campaigns and listings land in the same pipeline with their source attached. We connect the ads; we don't run them.", status: "live" },
      { id: "calls", tier: "in", name: "Calls and messages", platforms: "Phone, SMS, email, chat", role: "Conversations sit on the customer's record, so whoever picks up can see the whole history.", status: "live" },
      { id: "crm", tier: "core", name: "GoHighLevel CRM", platforms: "Contacts, pipelines, calendars, conversations", role: "The single record of every customer and job: one owner and one dated next step on each, from enquiry to paid.", status: "live" },
      { id: "flows", tier: "engine", name: "Workflows and rules", platforms: "GoHighLevel workflows, Zapier, n8n", role: "Instant replies, chases that stop when someone books, round-robin surveys, deposit requests on a stage change, and checks for anything stuck.", status: "live" },
      { id: "book", tier: "out", name: "Booking and scheduling", platforms: "GoHighLevel calendars", role: "Booking links in every reply. A booking moves the deal on and skips anyone already busy.", status: "live" },
      { id: "quote", tier: "out", name: "Quotes and deposits", platforms: "GoHighLevel estimates, agreements, invoices", role: "Quote, signature and deposit request in one flow, chased automatically if nothing happens.", status: "tested" },
      { id: "jobs", tier: "out", name: "Delivery and aftercare", platforms: "Operations pipeline", role: "Orders, fitting days, remedials and aftercare as stages with owners, so a sale becomes a finished job.", status: "live" },
      { id: "watch", tier: "oversight", name: "Exceptions and reporting", platforms: "Dashboards, daily digest, AI-assisted checks", role: "One “needs attention” list each morning, and a person decides anything that matters.", status: "live" },
    ],
    preview: {
      title: "Sales pipeline · this week",
      meta: "sample data",
      rows: [
        { dot: "red", label: "New enquiry, roof repair", sub: "web form 19:42 · auto-reply sent · no owner yet", tag: "assign" },
        { dot: "blue", label: "Survey booked from the reply link", sub: "chase sequence stopped", tag: "booked" },
        { dot: "amber", label: "Quote signed, deposit not paid", sub: "reminder sent day 3 · call due today", tag: "chase" },
        { dot: "amber", label: "Supplier hasn't confirmed the order", sub: "fitting booked Thursday", tag: "blocked" },
        { dot: "green", label: "Job finished, invoice paid", sub: "review request queued", tag: "done" },
      ],
      foot: "Every record has one owner and one dated next step.",
    },
    sequence: {
      trigger: "A homeowner fills in the website form at 19:42",
      steps: [
        { system: "GoHighLevel", action: "Creates the contact and a deal, tags the source, checks for duplicates" },
        { system: "GoHighLevel", action: "Sends a personal reply with a booking link within a minute" },
        { system: "GoHighLevel", action: "Gives the deal an owner and a same-day task" },
        { system: "GoHighLevel", action: "Chases at set times until they book, then stops" },
        { system: "n8n", action: "Flags anything that hasn't moved for a week in the morning digest" },
      ],
    },
    approvals: [
      "Quotes and prices are always set and sent by a person.",
      "Cancellations and refunds go to the owner the same day.",
      "Every automation is listed with how to switch it off.",
    ],
    receive: [
      "Pipelines for sales and delivery, with stage rules written down",
      "Forms, calendars and booking links wired to the pipeline",
      "Reply, chase and deposit automations, tested with made-up customers",
      "A change log with undo steps for every change",
      "A plain-English user manual and a handover call",
    ],
    alternatives: [
      { layer: "CRM", flagship: "GoHighLevel", options: "Your current CRM or trade job-management system, if it can do the job" },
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
      "Your existing tools talking to each other: clean data in, the right task out, and an alert when anything fails, without replacing what already works.",
    seoTitle: "Software Integration with Zapier, n8n, APIs and Webhooks",
    description:
      "Connect the CRM, accounting, messaging and job tools you already use with Zapier, n8n, APIs and webhooks: clean data in, the right task out, and alerts on failure.",
    h1: "Your tools, connected. Nothing retyped.",
    lede:
      "Most businesses don't need new software. They need the software they have to pass information along: the enquiry to the CRM, the order problem to the office, the paid invoice to the job. We build those connections, and we build them to say so when they break.",
    problem: [
      "The same details are typed into three systems.",
      "Duplicates and half-filled records pile up.",
      "A supplier problem sits in an inbox until fitting day.",
      "When an automation fails, nobody notices.",
    ],
    lifecycle: ["Event happens", "Data cleaned", "Rules applied", "Right system updated", "Person told", "Failure caught"],
    layers: [
      { id: "events", tier: "in", name: "Events and imports", platforms: "Webhooks, spreadsheets, form posts", role: "A form, a status change or a file of leads starts the flow.", status: "live" },
      { id: "crm", tier: "core", name: "System of record", platforms: "GoHighLevel, or the CRM you already use", role: "The one place each customer and job lives. Everything else reads from it or writes back to it.", status: "live" },
      { id: "n8n", tier: "engine", name: "Orchestration", platforms: "Zapier, Make, n8n, GoHighLevel workflows", role: "Cleans names, phones and emails, drops duplicates, updates the record instead of copying it, and routes work by rules.", status: "live" },
      { id: "api", tier: "engine", name: "APIs and webhooks", platforms: "REST APIs, private integrations", role: "Least-privilege connections, so each tool can only touch what it needs.", status: "tested" },
      { id: "tasks", tier: "out", name: "Tasks and alerts", platforms: "CRM tasks, email", role: "A supplier problem becomes an office task in seconds, with the job attached.", status: "tested" },
      { id: "finance", tier: "out", name: "Accounting and payments", platforms: "Your accounting software, such as Xero or QuickBooks", role: "Paid invoices and deposits reflected on the job, so nobody asks “has this been paid?”", status: "proposed" },
      { id: "errors", tier: "oversight", name: "Error watch", platforms: "Central error workflow", role: "Any failed run becomes a task due today, so a broken connection is fixed before it costs a job.", status: "tested" },
    ],
    preview: {
      title: "Lead import · run log",
      meta: "sample data",
      rows: [
        { dot: "green", label: "4 contacts added or updated", sub: "names and phone numbers cleaned", tag: "upsert" },
        { dot: "amber", label: "1 duplicate merged", sub: "same email, different spelling of the name", tag: "merged" },
        { dot: "red", label: "1 row rejected", sub: "no phone or email to reach them", tag: "rejected" },
        { dot: "blue", label: "Run again: same 4 updated", sub: "no new duplicates", tag: "safe" },
      ],
      foot: "Running a flow twice never creates a second copy.",
    },
    sequence: {
      trigger: "A supplier marks an order as delayed",
      steps: [
        { system: "Webhook", action: "Sends the change to n8n within seconds" },
        { system: "n8n", action: "Finds the job and the fitting date it affects" },
        { system: "GoHighLevel", action: "Creates an office task, due today, linked to the job" },
        { system: "n8n", action: "If any step fails, raises its own task so the failure is seen" },
      ],
    },
    approvals: [
      "Nothing is sent to a customer by a connection without a person's sign-off.",
      "New connections start switched off and on test data.",
      "Access keys stay in your accounts, never in documents.",
    ],
    receive: [
      "A map of which system owns which data",
      "Tested flows with saved copies you can re-import",
      "An error alert for every flow",
      "Notes on each connection's access and how to revoke it",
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
      "The numbers an owner actually runs the business on, from the CRM and spreadsheets you already have, plus a daily list of what needs attention.",
    seoTitle: "Management Reporting and KPI Dashboards for Service Businesses",
    description:
      "Management reporting for service businesses: pipeline, jobs and cash in one view, built from your CRM and spreadsheets, with a daily list of what needs attention.",
    h1: "Know what's stuck before anyone has to ask.",
    lede:
      "Owners usually have the data. It's just spread across a CRM, a few spreadsheets and someone's memory. We pull it into one view of pipeline, jobs and money, and add the report that matters most: what needs attention today.",
    problem: [
      "Monday starts with someone building a spreadsheet by hand.",
      "Nobody trusts the numbers because each tool says something different.",
      "Stuck jobs only surface when a customer complains.",
      "Marketing spend can't be tied to jobs won.",
    ],
    lifecycle: ["Data collected", "Cleaned and joined", "Measured", "Exceptions flagged", "Reviewed weekly"],
    layers: [
      { id: "sources", tier: "in", name: "Your data", platforms: "CRM, spreadsheets, job tools", role: "Read where it already lives. Nobody re-enters anything for the report.", status: "live" },
      { id: "model", tier: "core", name: "One set of definitions", platforms: "Google Sheets, Excel, a small database", role: "Agreed meanings for “lead”, “won” and “late”, so every number means one thing.", status: "live" },
      { id: "refresh", tier: "engine", name: "Scheduled refresh", platforms: "n8n, scheduled exports", role: "Data refreshed on a timetable, not by hand.", status: "tested" },
      { id: "digest", tier: "out", name: "Daily exceptions summary", platforms: "Email or CRM task", role: "Each day: what moved, what's waiting and what's overdue, with the owner of each.", status: "live" },
      { id: "dash", tier: "out", name: "Owner dashboard", platforms: "GoHighLevel dashboards, Looker Studio", role: "Pipeline, conversion by source, jobs in progress and money due, on one screen.", status: "live" },
      { id: "bi", tier: "out", name: "Deeper analysis", platforms: "Power BI, Excel", role: "For larger teams: trends, margins and forecasting in Power BI or a well-built workbook.", status: "proposed" },
      { id: "review", tier: "oversight", name: "Weekly review", platforms: "A short written summary", role: "What changed, what's at risk and what to decide, in plain language.", status: "live" },
    ],
    preview: {
      title: "Needs attention · Monday 07:30",
      meta: "sample data",
      rows: [
        { dot: "red", label: "3 deals with no activity for 7+ days", sub: "owners named · oldest 12 days", tag: "stuck" },
        { dot: "amber", label: "2 deposits overdue", sub: "reminders sent · calls due today", tag: "money" },
        { dot: "blue", label: "Enquiries by source this week", sub: "website 9 · listings 4 · referrals 3", tag: "source" },
        { dot: "green", label: "5 jobs finished, 4 invoices paid", sub: "1 awaiting sign-off", tag: "done" },
      ],
      foot: "One list each morning instead of a Monday spreadsheet.",
    },
    sequence: {
      trigger: "Every weekday at 07:30",
      steps: [
        { system: "n8n", action: "Reads open deals and jobs from the CRM" },
        { system: "n8n", action: "Finds anything not moved in seven days, with its owner" },
        { system: "Email", action: "Sends the owner one short “needs attention” list" },
      ],
    },
    approvals: [
      "You agree the definitions before anything is measured.",
      "No figure is presented as a saving until it's been timed for real.",
    ],
    receive: [
      "A written list of the measures and what each one means",
      "The daily digest and an owner dashboard",
      "A workbook or Power BI file you own, where that suits",
      "A short guide to reading and updating it",
    ],
    alternatives: [
      { layer: "Dashboards", flagship: "GoHighLevel dashboards, Looker Studio", options: "Power BI, Excel" },
      { layer: "Data", flagship: "Google Sheets", options: "Excel, a small database such as Supabase" },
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
      "Every lead tagged with where it came from and followed to a booked, paid job, so you can see which marketing actually pays. We connect your ads; we don't run them.",
    seoTitle: "Lead Tracking and Attribution from Ads to Paid Jobs",
    description:
      "Connect ads, listings and your website to the CRM so every lead carries its source to a paid job. Source tracking, fast follow-up and honest reporting. We don't run ads.",
    h1: "See which marketing turns into paid jobs.",
    lede:
      "Most reports stop at clicks and form fills. The question that matters is which channel brought the jobs that got paid. We connect your lead sources to the CRM, make sure every lead gets a fast reply, and carry the source all the way to the invoice.",
    problem: [
      "Leads from ads and listings land in different inboxes.",
      "Slow replies waste the money spent getting the lead.",
      "Reports count leads, not jobs or revenue.",
      "Nobody can say which channel to spend more on.",
    ],
    lifecycle: ["Click or call", "Lead captured", "Source recorded", "Fast reply", "Booked", "Won", "Paid", "Reported by source"],
    layers: [
      { id: "channels", tier: "in", name: "Channels", platforms: "Website, Meta lead forms, listings, referrals", role: "Every channel feeds one pipeline. Your agency or team keeps running the ads.", status: "live" },
      { id: "tracking", tier: "in", name: "Source tracking", platforms: "UTM tags, hidden form fields, GA4", role: "Each lead keeps the campaign and channel it came from.", status: "live" },
      { id: "crm", tier: "core", name: "CRM pipeline", platforms: "GoHighLevel", role: "The source stays on the contact and the deal, all the way to won or lost.", status: "live" },
      { id: "speed", tier: "engine", name: "Speed to lead", platforms: "GoHighLevel workflows", role: "A reply in under a minute, a booking link, and follow-up that stops when they book.", status: "live" },
      { id: "nurture", tier: "out", name: "Nurture and reviews", platforms: "Email and SMS sequences", role: "Not-ready leads get useful follow-up; finished jobs get a review request.", status: "live" },
      { id: "report", tier: "out", name: "Revenue by source", platforms: "Dashboards, Looker Studio", role: "Leads, bookings and wins by channel, not just clicks.", status: "live" },
      { id: "feedback", tier: "oversight", name: "Feedback to ad platforms", platforms: "Conversion imports", role: "Sending real outcomes back to the ad platforms, where the client's agency wants it.", status: "proposed" },
    ],
    preview: {
      title: "Results by source · last 30 days",
      meta: "sample data",
      rows: [
        { dot: "green", label: "Website: 18 leads → 7 booked → 3 won", sub: "median first reply under 1 minute", tag: "site" },
        { dot: "blue", label: "Lead forms: 22 leads → 5 booked → 1 won", sub: "most never answered the phone", tag: "ads" },
        { dot: "amber", label: "Listings: 6 leads → 3 booked → 2 won", sub: "small but high quality", tag: "listings" },
        { dot: "red", label: "4 leads with no source recorded", sub: "came in by phone · fix in progress", tag: "gap" },
      ],
      foot: "Illustrative figures. Your report shows your own channels.",
    },
    sequence: {
      trigger: "Someone taps a lead form on a Facebook ad",
      steps: [
        { system: "Meta", action: "Passes the lead and campaign to the CRM" },
        { system: "GoHighLevel", action: "Creates the contact with its source and opens a deal" },
        { system: "GoHighLevel", action: "Replies with a booking link and starts follow-up" },
        { system: "Dashboard", action: "Counts the lead, booking, win and payment against that campaign" },
      ],
    },
    approvals: [
      "Your ad budget and campaigns stay with you or your agency.",
      "Messages follow consent rules, with opt-outs honoured automatically.",
      "No results are promised; the report shows what really happened.",
    ],
    receive: [
      "Every lead source connected to one pipeline",
      "Source tracking that survives to the invoice",
      "Speed-to-lead replies and follow-up",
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
      "Scattered tools, a CRM nobody uses, or software you're locked into? We map how the business really works and move it into one system for you, with nothing lost on the way.",
    seoTitle: "Business Systems Modernisation and CRM Migration",
    description:
      "Move from spreadsheets and disconnected tools to one working system: discovery, process mapping, clean-up and a careful migration, only where a change is justified.",
    h1: "From scattered tools, lock-in or a stalled migration to one working system. We do the technical part.",
    rotate: { lead: "From", tail: "to one working system." },
    sub: "We do the technical part.",
    lede:
      "Plenty of good businesses run on spreadsheets and chat groups, software that no longer fits, or a CRM nobody fully uses. Owners shouldn't have to become system builders to fix that. We find out how the work really flows, then migrate, rebuild or connect it for you, and we've moved a business between systems before.",
    problem: [
      "Jobs are agreed in chats and tracked in spreadsheets.",
      "You're locked into software that no longer fits.",
      "Key information lives in people's heads.",
      "The current system has features nobody switched on.",
      "Moving to new software feels risky, and nobody has time to do it.",
    ],
    lifecycle: ["Discover", "Map", "Decide", "Clean", "Build or improve", "Migrate", "Hand over"],
    layers: [
      { id: "current", tier: "in", name: "What you have now", platforms: "Spreadsheets, current CRM, job tools, inboxes", role: "We inventory every tool and what it's really used for, with read-only access.", status: "live" },
      { id: "map", tier: "core", name: "Process map", platforms: "Written stages, owners and rules", role: "How an enquiry becomes a paid job today, step by step, including the workarounds.", status: "live" },
      { id: "decide", tier: "engine", name: "Keep, improve or replace", platforms: "A written recommendation", role: "Improve what can be improved; recommend a move only where the current tool can't do the job.", status: "live" },
      { id: "clean", tier: "engine", name: "Data clean-up", platforms: "n8n, spreadsheets", role: "Duplicates merged, fields standardised, rows that can't be used set aside, before anything moves.", status: "live" },
      { id: "build", tier: "out", name: "New or improved system", platforms: "GoHighLevel, or your existing platform", role: "Built and tested against how your business works, with made-up customers first.", status: "live" },
      { id: "migrate", tier: "out", name: "Staged migration", platforms: "Parallel running, checklists", role: "Statuses, stages, ownership and history mapped across, old and new checked side by side, then the old one retired.", status: "live" },
      { id: "docs", tier: "oversight", name: "Documentation", platforms: "SOPs, user manual, change log", role: "Written so someone new could run it, or rebuild it.", status: "live" },
    ],
    preview: {
      title: "Systems inventory · discovery",
      meta: "sample data",
      rows: [
        { dot: "amber", label: "Job tracker spreadsheet", sub: "4 versions · updated by two people", tag: "merge" },
        { dot: "red", label: "Quotes in email drafts", sub: "no record of what was sent", tag: "gap" },
        { dot: "blue", label: "CRM: half the features unused", sub: "pipelines could replace two spreadsheets", tag: "improve" },
        { dot: "green", label: "Accounting software", sub: "works well · keep and connect", tag: "keep" },
      ],
      foot: "Keep what works. Change only what earns it.",
    },
    sequence: {
      trigger: "A spreadsheet of past customers is ready to move",
      steps: [
        { system: "n8n", action: "Cleans names, phones and emails and spots duplicates" },
        { system: "n8n", action: "Sets aside rows with no way to contact, for a person to review" },
        { system: "GoHighLevel", action: "Adds or updates each customer, never creating a second copy" },
        { system: "Checklist", action: "Counts before and after, so nothing is lost" },
      ],
    },
    approvals: [
      "You approve the recommendation before anything is built.",
      "Nothing is deleted from the old system until the new one is checked.",
      "Migration runs on a copy first.",
    ],
    receive: [
      "A systems inventory and a written process map",
      "A keep, improve or replace recommendation with reasons",
      "Cleaned data and a tested migration plan",
      "SOPs and a user manual for the new way of working",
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
      "Written procedures an AI assistant can follow, checks that catch what's slipping, and a person approving anything that's sent or changed.",
    seoTitle: "AI-Assisted Administration with Human Approval",
    description:
      "AI-assisted admin for service businesses: written SOPs, a knowledge base, daily checks and drafted replies, with a person approving anything sent or changed.",
    h1: "AI that does the checking. People who make the calls.",
    lede:
      "AI is useful for the repetitive part of admin: reading what came in, checking what's stuck, drafting the reply. It's only safe when the procedures are written down and a person approves anything that leaves the business. That's how we build it.",
    problem: [
      "Admin depends on one person remembering everything.",
      "Procedures aren't written down, so nothing can be delegated.",
      "Emails need sorting before anyone can act on them.",
      "AI tools have been tried, but nobody trusts what they send.",
    ],
    lifecycle: ["Written procedure", "AI reads and checks", "Draft prepared", "Person approves", "Action logged", "Daily audit"],
    layers: [
      { id: "inbox", tier: "in", name: "What comes in", platforms: "Email, CRM records, job updates", role: "The day's messages and changes, read in one place.", status: "tested" },
      { id: "kb", tier: "core", name: "Knowledge base and SOPs", platforms: "Notion, written procedures", role: "How each task is done, written plainly enough for a new starter or an AI assistant to follow.", status: "live" },
      { id: "sort", tier: "engine", name: "Sorting and drafting", platforms: "Claude, n8n", role: "Enquiries sorted into quote, repair, complaint, invoice or spam, and replies drafted for review.", status: "prototype" },
      { id: "audit", tier: "engine", name: "Daily checks", platforms: "Supervised AI sessions", role: "Every record checked against the procedure: missing owners, overdue steps, notes that don't match.", status: "live" },
      { id: "approve", tier: "out", name: "Approval queue", platforms: "Drafts, tasks", role: "Nothing is sent or changed until a person says yes.", status: "live" },
      { id: "dwb", tier: "out", name: "Job-centred workspace", platforms: "D'Workbench (alpha)", role: "Our own system, where every conversation lands on its customer and job and an assistant works inside your rules.", status: "prototype" },
      { id: "log", tier: "oversight", name: "Audit trail", platforms: "Change log, notes on the record", role: "What was done, by whom, and why, kept where you can check it.", status: "live" },
    ],
    preview: {
      title: "Morning check · approval queue",
      meta: "sample data",
      rows: [
        { dot: "amber", label: "Reply drafted: survey reschedule", sub: "waiting for your approval", tag: "approve" },
        { dot: "red", label: "Job missing a next step", sub: "flagged against the SOP · owner told", tag: "flag" },
        { dot: "blue", label: "Supplier invoice filed to the job", sub: "matched by order number", tag: "filed" },
        { dot: "green", label: "Spam and duplicates set aside", sub: "nothing deleted", tag: "sorted" },
      ],
      foot: "The assistant prepares. A person approves.",
    },
    sequence: {
      trigger: "A customer emails to move their survey",
      steps: [
        { system: "Assistant", action: "Reads the email and finds the customer's job" },
        { system: "Assistant", action: "Checks the calendar and drafts a reply with new times" },
        { system: "Person", action: "Approves or edits the draft" },
        { system: "CRM", action: "Sends it, moves the booking and logs what happened" },
      ],
    },
    approvals: [
      "Every message to a customer is approved by a person.",
      "Money, cancellations and complaints always go to a named owner.",
      "The assistant works only inside written procedures.",
      "Everything it does is logged and can be undone.",
    ],
    receive: [
      "Written SOPs for the tasks being supported",
      "A knowledge base the team and the assistant both use",
      "Daily checks with a clear approval queue",
      "An audit trail and a way to switch any of it off",
    ],
    alternatives: [
      { layer: "AI assistant", flagship: "Claude", options: "ChatGPT, other models your business already uses" },
      { layer: "Knowledge base", flagship: "Notion", options: "Google Workspace, SharePoint" },
      { layer: "Workspace", flagship: "Your CRM", options: "D'Workbench, once it's out of alpha" },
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
      "What your best people know, written down where everyone can find it: procedures, troubleshooting, onboarding and escalation paths, ready for a new starter or an AI assistant.",
    seoTitle: "Knowledge Capture: SOPs, Knowledge Bases and Training",
    description:
      "Turn what your best people know into a knowledge base the team can use: SOPs, troubleshooting guides, onboarding and escalation paths, written and organised for you.",
    h1: "What your best people know, written down for everyone.",
    lede:
      "In many businesses the real procedures live in one person's head, a WhatsApp group and old emails. When that person is busy or leaves, the business slows down. We interview, observe and write it up into a knowledge base your team, and your AI tools, can actually use.",
    problem: [
      "The same questions get asked every week.",
      "New starters learn by shadowing one busy person.",
      "Escalations depend on who happens to be around.",
      "AI tools can't help because nothing is written down.",
    ],
    lifecycle: ["Interview", "Observe", "Write", "Organise", "Review", "Train", "Keep current"],
    layers: [
      { id: "sources", tier: "in", name: "Where the knowledge lives", platforms: "People, chats, emails, old documents", role: "We gather it from the people who do the work, and from the messages and files they rely on.", status: "live" },
      { id: "kb", tier: "core", name: "Knowledge base", platforms: "Notion, Google Workspace, help-centre platforms", role: "One searchable home for procedures, guides and answers, organised the way your team looks for things.", status: "live" },
      { id: "sops", tier: "engine", name: "SOPs and decision paths", platforms: "Written procedures, checklists", role: "Step-by-step procedures, troubleshooting guides and escalation paths, written plainly.", status: "live" },
      { id: "onboard", tier: "out", name: "Onboarding and training", platforms: "Guides, walkthroughs, handover calls", role: "New starters work from the guides instead of waiting for someone to show them.", status: "live" },
      { id: "ai", tier: "out", name: "AI-ready answers", platforms: "Claude, ChatGPT", role: "The same knowledge base gives an AI assistant the context to draft answers inside your rules.", status: "tested" },
      { id: "upkeep", tier: "oversight", name: "Keeping it current", platforms: "Owners, review dates, change log", role: "Each page has an owner and a review date, so the knowledge base doesn't go stale.", status: "proposed" },
    ],
    preview: {
      title: "Knowledge base · support team",
      meta: "sample data",
      rows: [
        { dot: "green", label: "Onboarding: first week checklist", sub: "owner: team lead · reviewed this month", tag: "guide" },
        { dot: "blue", label: "Troubleshooting: payment declined", sub: "decision path · 6 steps", tag: "sop" },
        { dot: "amber", label: "Escalation: urgent customer issue", sub: "who to call, in what order", tag: "escalate" },
        { dot: "red", label: "Supplier returns process", sub: "review overdue · owner reminded", tag: "review" },
      ],
      foot: "Every page has an owner and a review date.",
    },
    sequence: {
      trigger: "A new starter hits an unusual customer problem",
      steps: [
        { system: "Knowledge base", action: "They search and find the troubleshooting guide" },
        { system: "Guide", action: "A decision path walks them to the likely fix" },
        { system: "Escalation path", action: "If it's not solved, it says exactly who to contact" },
        { system: "Owner", action: "Gaps found are added, so the next person finds the answer" },
      ],
    },
    approvals: [
      "The people who do the work review every procedure before it's published.",
      "Sensitive details stay out of shared pages.",
      "Each page has a named owner.",
    ],
    receive: [
      "A knowledge base organised around how your team works",
      "Written SOPs, troubleshooting guides and escalation paths",
      "Onboarding material for new starters",
      "A simple routine for keeping it current",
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
export const PLATFORM_MATRIX: { layer: string; flagship: string; used: string; researched: string }[] = [
  { layer: "CRM and pipelines", flagship: "GoHighLevel", used: "Keap, Salesforce Sales Cloud, trade job-management systems (including a migration between two)", researched: "" },
  { layer: "Automation and integration", flagship: "GoHighLevel workflows, Zapier, n8n", used: "Make, Google Apps Script, webhooks and APIs", researched: "" },
  { layer: "Lead sources and tracking", flagship: "GoHighLevel forms and calendars", used: "Google Analytics 4, Meta lead forms", researched: "Meta Ads Manager" },
  { layer: "Reporting", flagship: "GoHighLevel dashboards, Looker Studio", used: "Google Sheets, Excel", researched: "Power BI" },
  { layer: "Data", flagship: "Supabase", used: "Google Sheets, Excel", researched: "" },
  { layer: "Finance and payments", flagship: "GoHighLevel invoices and payments", used: "Xero", researched: "" },
  { layer: "Job and operations management", flagship: "GoHighLevel pipelines, D'Workbench (alpha)", used: "Trade job-management systems", researched: "ServiceTitan" },
  { layer: "ERP", flagship: "D'Workbench, our own job-centred ERP (in development)", used: "", researched: "SAP" },
  { layer: "Knowledge and procedures", flagship: "Notion", used: "Google Workspace, Obsidian, help-centre platforms", researched: "" },
  { layer: "AI-assisted work", flagship: "Claude, with approval checkpoints", used: "Claude Code, ChatGPT, Codex", researched: "" },
];
