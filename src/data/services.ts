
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
  tools: string[];
  cases: string[];
  /** Pictures of the work, shown in the page's hero in place of the "typical situation" card. */
  screens?: { caption: string; items: { src: string; alt: string }[] };
  /** Who the service is for, in the structured data. Defaults to trade and home-service businesses. */
  audience?: string;
  faq: QA[];
}

export const SERVICES: Service[] = [
  {
    slug: "crm-implementation",
    name: "CRM implementation and migration",
    short: "New CRM implementations, rebuilds and migrations, with pipelines, ownership rules and data structured around how your business sells and delivers.",
    seoTitle: "CRM Implementation and Migration Services",
    description:
      "CRM implementation, rebuilds and data migration: pipeline design, ownership rules, fields and reporting, migration between systems, SOPs and team training.",
    h1: "CRM implementation, rebuilds and data migration",
    lede:
      "ASMC implements new CRMs, rebuilds existing ones and migrates businesses from spreadsheets or older systems. Each project starts with how leads and jobs move through the business, then sets out the pipeline stages, ownership rules, fields and reporting that let the CRM show the current state of every record.",
    pattern: "Most CRM issues trace back to stage definitions, ownership rules and data structure.",
    patternDetail:
      "When a stage is used for more than one purpose, or a record has no owner or next step, pipeline reports stop matching the work. A well-structured CRM defines each stage, assigns every open record to a person with a dated next step, and uses fields that reporting can rely on.",
    forWho: [
      "Your current CRM no longer reflects how the business sells or delivers.",
      "You are moving from spreadsheets to a CRM, or from one CRM to another.",
      "Several people handle each lead or job and you need clear handoffs between them.",
    ],
    includes: [
      { title: "Pipeline design", detail: "Stages with a single, documented meaning, and entry and exit rules agreed with your team." },
      { title: "Ownership and task rules", detail: "One owner and one dated next step on every open record, with an automated check for records that have neither." },
      { title: "Fields, tags and data structure", detail: "Custom fields and tags designed for reporting, with a register explaining what each one is for." },
      { title: "Data migration", detail: "Records, statuses and history moved between systems with a full backup, a field mapping, sample checks and your sign-off before the previous system is retired." },
      { title: "SOPs and training", detail: "Step-by-step procedures for each stage and training sessions, so new team members can work in the system with confidence." },
    ],
    deliverables: ["A configured and tested CRM", "Documented pipeline stages and ownership rules", "Data mapping and migration log, where relevant", "SOPs, training and a handover session"],
    approach: [
      "Map how a lead or job moves through the business before configuring anything.",
      "Agree stage definitions, ownership rules and field structure in writing.",
      "Build and test in a demonstration environment, then migrate data after sample checks and your sign-off.",
      "Hand over with documentation and training for your team.",
    ],
    tools: ["GoHighLevel", "Trade job-management systems", "Keap", "Salesforce Sales Cloud", "Google Sheets"],
    cases: ["uk-installer-migrations", "us-home-improvement", "uk-property-rentals"],
    faq: [
      { q: "How do you approach a CRM implementation?", a: "We start by mapping how leads and jobs move through the business, then agree stage definitions, ownership rules and the fields your reporting will use. The CRM is built and tested with demonstration data before your team starts using it, and the handover includes SOPs and training." },
      { q: "Can you migrate us from one CRM to another?", a: "Yes. ASMC has migrated a UK installation business between two trade job-management systems, carrying quote flows, job stages, statuses and task ownership across, and later rebuilt the operation in GoHighLevel and tested it end to end. Every migration includes a backup, a field mapping, sample checks and your sign-off before the previous system is retired." },
      { q: "Do we need to replace our current CRM?", a: "Not necessarily. Many CRMs perform well once stages, ownership rules and automation are set up correctly. We recommend a move when the current system can't model how the business works, and set out the reasons in the proposal." },
      { q: "How much does CRM implementation cost?", a: "Every project is scoped after an initial consultation and set out in a written proposal covering the deliverables, timeline and fees before work begins." },
    ],
  },
  {
    slug: "gohighlevel",
    name: "GoHighLevel implementation and management",
    short: "GoHighLevel accounts implemented, audited, rebuilt and managed: pipelines, workflows, calendars, forms, messaging and reporting.",
    seoTitle: "GoHighLevel Implementation, Audit and Management",
    description:
      "GoHighLevel implementation, audits, rebuilds and ongoing management: pipelines, workflows, forms, calendars, SMS and email, reporting and documentation for your team.",
    h1: "GoHighLevel implementation, optimisation and ongoing management",
    lede:
      "GoHighLevel is ASMC's flagship implementation platform. We set up new accounts, audit and rebuild existing ones, and provide ongoing management, configuring the CRM, workflows, calendars, messaging and reporting around your sales and delivery process.",
    pattern: "GoHighLevel performs best when its configuration follows clearly defined business rules.",
    patternDetail:
      "The platform covers CRM, messaging, booking, payments and reporting in one account. A successful implementation defines what each pipeline stage, tag and field means, who owns each record and which workflows run at each step, then documents it so the account stays consistent as the team grows.",
    forWho: [
      "You have a GoHighLevel subscription and want it fully implemented.",
      "Your existing account needs an audit, a clean-up or a rebuild.",
      "You want ongoing management of the account without hiring a full-time administrator.",
    ],
    includes: [
      { title: "Account implementation", detail: "Pipelines, custom fields, tags, forms, surveys, calendars and notifications configured for your sales and delivery process." },
      { title: "Audit and optimisation", detail: "A review of active workflows, pipeline usage and data quality, a prioritised list of improvements, and the implementation of those improvements." },
      { title: "Workflows and automation", detail: "Instant enquiry replies, follow-up sequences that stop on booking, reminders, review requests, internal tasks and connections to your other tools." },
      { title: "Reporting", detail: "Dashboards built on consistent fields and tags, showing pipeline, conversion by source and work in progress." },
      { title: "Ongoing management", detail: "An agreed monthly scope covering changes, checks, data hygiene and a written summary of updates." },
    ],
    deliverables: ["A configured and tested GoHighLevel account", "A workflow register documenting each automation", "SOPs and handover notes", "Monthly change summaries under ongoing management"],
    approach: [
      "Map how leads and jobs move through the business.",
      "Agree the meaning of each stage, tag and field in writing.",
      "Build and test with demonstration contacts before going live.",
      "Document every workflow so your team can run and extend the account.",
    ],
    tools: ["GoHighLevel CRM and pipelines", "Workflows", "Forms and surveys", "Calendars", "SMS and email", "Dashboards", "Webhooks", "Zapier"],
    cases: ["us-home-improvement", "uk-property-rentals", "uk-installer-migrations", "speed-to-lead-demo"],
    faq: [
      { q: "Can you improve an existing GoHighLevel account rather than rebuild it?", a: "In most cases, yes. We begin with an audit of active workflows, pipeline usage and data quality, then recommend targeted improvements. A full rebuild is recommended when the underlying data model no longer fits the business." },
      { q: "What GoHighLevel work has ASMC completed?", a: "An end-to-end GoHighLevel build for a US home-improvement company, with most of its connections built in Zapier; a GoHighLevel marketing build for a UK property rentals business; and a GoHighLevel rebuild of a UK installer's operation, built and tested end to end. A speed-to-lead demonstration account shows the enquiry workflows running with demonstration data." },
      { q: "Who owns the GoHighLevel account?", a: "You do. The subscription, the account and its data are held by your business, and ASMC works inside the account with the access you provide." },
      { q: "What does ongoing GoHighLevel management include?", a: "An agreed monthly scope: workflow maintenance, configuration changes, data hygiene checks, reporting updates and a written summary of what changed. Larger builds are scoped separately in a proposal." },
    ],
  },
  {
    slug: "workflow-automation",
    name: "Automation and software integration",
    short: "Integrations and automated workflows between your CRM, forms, calendars, accounts and operations tools, built with Zapier, Make, n8n, webhooks and APIs.",
    seoTitle: "Business Automation and Software Integration",
    description:
      "Automation and software integration with Zapier, Make, n8n, webhooks and APIs: connected CRM, forms, calendars, accounting and operations tools, plus AI-assisted steps.",
    h1: "Business automation and software integration",
    lede:
      "ASMC connects the software a business already runs, so a form submission, booking, payment or status change moves work forward automatically. Each automation is tested, monitored and recorded in an automation register, so your team knows what runs, when and why.",
    pattern: "Automation delivers the most value once each step of a process has a clear owner and definition.",
    patternDetail:
      "Before building, we map who owns each step and what counts as complete. The automation then carries out that process, with exception checks that flag records that are overdue, unassigned or inconsistent.",
    forWho: [
      "Your team re-enters the same information into several systems.",
      "You have existing Zaps or scenarios that need auditing, documenting or rebuilding.",
      "You want to introduce AI-assisted steps into routine work.",
    ],
    includes: [
      { title: "Integrations", detail: "Zapier, Make, n8n, webhook and API connections between forms, CRM, calendars, accounting, email and operations tools." },
      { title: "Exception checks", detail: "Scheduled checks for unassigned, overdue and conflicting records, routed to the right person as tasks or alerts." },
      { title: "Reporting automations", detail: "Daily and weekly summaries of what moved, what is waiting and what is overdue." },
      { title: "AI governance and approval controls", detail: "AI-drafted replies, summaries and checks, with an approval checkpoint before anything is sent or changed, and a record of each decision." },
      { title: "Documentation", detail: "An automation register recording each trigger, step, owner and failure procedure." },
    ],
    deliverables: ["Tested automations and integrations", "An automation register", "Failure alerts and a runbook", "A handover session"],
    approach: [
      "Map the process and its handoffs before selecting the tool.",
      "Automate the steps that are clearly defined and stable.",
      "Test every path, including failure paths, with demonstration data.",
      "Monitor exceptions and report on them alongside totals.",
    ],
    tools: ["Zapier", "Make", "n8n", "Webhooks and APIs", "GoHighLevel workflows", "Google Apps Script", "Claude Code"],
    cases: ["us-home-improvement", "uk-installer-migrations", "ai-operations-pilot"],
    faq: [
      { q: "Which automation platform should we use: Zapier, Make or n8n?", a: "It depends on the work and who will maintain it. Zapier is quick to set up and hand over, Make handles branching and data transformation well, and n8n suits teams that want self-hosting and code-level control. We recommend a platform in the proposal based on your requirements." },
      { q: "How is AI used in your automations?", a: "For drafting replies, summarising records and checking work for exceptions, with an approval checkpoint before anything is sent or changed, and each decision logged." },
      { q: "What happens if an automation fails?", a: "Each automation includes failure alerts that create a task or notification for the right person, and the runbook explains what the automation does and how to resolve common faults." },
      { q: "Can you connect software that has no native integration?", a: "Often, yes, through webhooks, APIs or a middleware platform such as Zapier, Make or n8n. We confirm what each system supports during scoping." },
    ],
  },
  {
    slug: "speed-to-lead",
    name: "Marketing infrastructure",
    short: "Funnels, landing pages, lead capture, instant response, booking, tracking and attribution, email and SMS automation, and marketing reporting.",
    seoTitle: "Marketing Infrastructure: Funnels, Lead Capture and Attribution",
    description:
      "Marketing infrastructure: funnels and landing pages, lead capture, instant response and booking, tracking and attribution, email and SMS automation, and marketing reporting connected to your CRM.",
    h1: "Marketing infrastructure: funnels, lead capture, tracking and automation",
    lede:
      "Marketing infrastructure is the technical system behind your campaigns: the pages and forms that capture enquiries, the instant replies and booking links that convert them, the tracking that records where each lead came from, and the reporting that connects marketing activity to booked work. ASMC designs, builds and maintains each part.",
    pattern: "Response time and source tracking have a direct effect on how many enquiries become booked work.",
    patternDetail:
      "A prompt, useful reply with a booking link improves the chance of winning the job, particularly in trade and home-service markets. Recording the source of each lead at the point of capture lets you report bookings and jobs by channel, as well as lead counts.",
    forWho: [
      "You need funnels or landing pages connected directly to your CRM.",
      "Enquiries need an immediate reply and a clear route to booking.",
      "You want to see which channels and campaigns produce booked work.",
    ],
    includes: [
      { title: "Funnels and landing pages", detail: "Landing pages, funnels and forms built in GoHighLevel or connected to your website, each creating a contact with its source recorded." },
      { title: "Lead capture and instant response", detail: "Forms, surveys and lead-form integrations, with an immediate reply, a booking link and a named owner for the follow-up." },
      { title: "Booking", detail: "Consultation and survey calendars with round-robin allocation where useful, plus confirmations and reminders." },
      { title: "Email and SMS automation", detail: "Follow-up sequences that stop when a lead books or replies, nurture campaigns and service reminders, built around consent and opt-out rules." },
      { title: "Tracking and attribution", detail: "UTM parameters, hidden form fields, GA4 and CRM source fields, set once at capture and carried through to the booked job." },
      { title: "Marketing reporting", detail: "Dashboards showing enquiries, bookings and jobs by source and campaign." },
    ],
    deliverables: ["Funnels, landing pages and forms connected to your CRM", "A tested enquiry-to-booking workflow", "Source and campaign tracking rules", "Email and SMS sequences", "A marketing reporting dashboard"],
    approach: [
      "Trace an enquiry from the first click through to a booked appointment.",
      "Define how sources and campaigns are recorded, and keep them consistent from capture to job.",
      "Build and test each path with demonstration data.",
      "Report on response times, bookings and jobs by source.",
    ],
    tools: ["GoHighLevel funnels, forms and calendars", "SMS and email", "Google Analytics 4", "UTM tracking", "Meta lead forms", "Looker Studio"],
    cases: ["uk-property-rentals", "speed-to-lead-demo", "us-home-improvement"],
    faq: [
      { q: "What does marketing infrastructure include?", a: "The technical systems that capture, respond to, track and report on enquiries: funnels and landing pages, forms, instant replies, booking calendars, email and SMS automation, attribution and reporting, all connected to your CRM." },
      { q: "What is speed to lead?", a: "The time between an enquiry arriving and a meaningful reply. We set up an immediate response with a booking link and assign a named owner for the follow-up." },
      { q: "How do you track which campaign a lead came from?", a: "The source and campaign are recorded when the contact is created, through UTM parameters and hidden form fields, and are preserved from then on. Reports then show bookings and jobs by source as well as lead counts." },
      { q: "How do you handle consent for email and SMS follow-up?", a: "We separate replies to an enquiry from marketing messages, process opt-outs immediately, and configure the consent and messaging rules that apply in each country you market to, including the UK, the US and Australia." },
    ],
  },
  {
    slug: "operations-systems",
    name: "Administration, operations and technical management",
    short: "Operational workflows after the sale, scheduling, procurement and supplier tasks, customer communications, SOPs, and ongoing technical management and support.",
    seoTitle: "Operations Systems, Administration and Technical Management",
    description:
      "Administration and operations systems: job workflows after the sale, scheduling, procurement and supplier tracking, customer communications, SOPs and knowledge bases, and ongoing technical management and support.",
    h1: "Operations systems, administration and ongoing technical management",
    lede:
      "Once a sale is agreed, the work moves into scheduling, ordering, delivery, customer updates and invoicing. ASMC builds the workflows that carry each job from accepted quote to final invoice, documents them as SOPs, and provides ongoing technical management so your systems stay accurate as the business changes.",
    pattern: "Efficient operations depend on clear handoffs between the office, suppliers and field teams.",
    patternDetail:
      "After the sale, a job passes between several people and systems. Each stage needs an owner, a due date and a defined handoff, with supplier orders, schedules and customer communications recorded against the job.",
    forWho: [
      "Jobs need a clear path from sale through scheduling, ordering, delivery and invoicing.",
      "Supplier orders, schedules and customer updates are spread across inboxes and spreadsheets.",
      "You want ongoing technical management of your CRM, automations and processes.",
    ],
    includes: [
      { title: "Operational workflows", detail: "Stages for every step from accepted quote to final invoice, each with an owner and a due date." },
      { title: "Scheduling", detail: "Survey, visit and installation scheduling, with confirmations and reminders for customers and staff." },
      { title: "Procurement and supplier tasks", detail: "Purchase orders, deliveries and supplier invoices tracked against the job they relate to." },
      { title: "Customer communications", detail: "Updates at key stages, appointment reminders and review requests, sent from the customer record." },
      { title: "SOPs and knowledge management", detail: "Step-by-step procedures and searchable knowledge bases that document how each process runs." },
      { title: "Technical management and support", detail: "An agreed monthly scope covering maintenance, changes, data checks, reporting and a written summary of updates." },
    ],
    deliverables: ["Operational workflow stages and ownership rules", "Scheduling and supplier tracking", "SOPs and a knowledge base", "Daily or weekly operations reporting", "Monthly summaries under ongoing support"],
    approach: [
      "Map a typical job from enquiry to final invoice.",
      "Assign an owner and a due date to every stage after the sale.",
      "Use and extend the software you already have where it meets the requirements.",
      "Document each process so new staff can follow it.",
    ],
    tools: ["Trade job-management systems", "GoHighLevel", "Google Workspace", "Notion", "Looker Studio"],
    cases: ["uk-installer-migrations", "payments-knowledge-base", "ai-operations-pilot"],
    faq: [
      { q: "Can GoHighLevel manage the whole job as well as the lead?", a: "GoHighLevel handles enquiries, follow-up, booking, customer communications and review requests well. For surveys, orders, installation scheduling and remedials, we either design those stages inside GoHighLevel or integrate a job-management system alongside it, depending on how the business operates." },
      { q: "What does ongoing technical management include?", a: "An agreed monthly scope, set out in writing: workflow maintenance, configuration changes, data hygiene checks, reporting and a summary of what changed. Larger projects are scoped separately in a proposal." },
      { q: "Can you document our processes?", a: "Yes. We write SOPs for each stage of a process and can build a searchable knowledge base from your team's existing know-how, as ASMC did for a payments company." },
    ],
  },
  {
    slug: "shopify",
    name: "Shopify shops",
    short: "Your Shopify shop built, the one you have taken over and repaired, or the daily orders, stock, refunds and messages run for you.",
    seoTitle: "Shopify Shop Set-Up, Takeover and Management",
    description:
      "ASMC builds your Shopify shop, takes over the one you have, or runs it for you: products, delivery, orders, stock, refunds, messages and a weekly look at the figures.",
    h1: "Shopify shops built, taken over or run for you",
    lede:
      "Shopify keeps your products, orders, stock, payments and customers in one place. ASMC will build your shop, take over the one you have, or run it for you. You keep the products, the customers and the decisions.",
    pattern: "One system for your shop",
    patternDetail:
      "It does for shops what GoHighLevel does for trades and services: one place for everything from the first visit to the parcel and the refund.",
    forWho: [
      "You are opening a shop and want it ready to take orders from day one.",
      "You have a shop somebody else built and need to know what is wrong with it.",
      "Orders, stock and customer messages take up the hours you need for the products.",
    ],
    includes: [
      { title: "Build a new shop", detail: "Products and delivery set up, tax and payment set up with you. Every way to pay is tried before you open, then again on opening day." },
      { title: "Take over the one you have", detail: "The whole shop inspected, a written report with the worst problem first, then the repairs, each one tried as a shopper would." },
      { title: "Run it for you", detail: "You pack the parcels. We take the orders, stock, refunds and messages, and read the figures every week." },
      { title: "Changes made safely", detail: "Design work is done on a copy of the shop's theme and checked on a phone, through to the cart, before customers see it." },
      { title: "Backups and handover", detail: "A dated backup every month in a folder you can open, and a two-page guide so you can take the work back at any time." },
    ],
    deliverables: ["A shop that is ready to take orders, or a written report on the one you have", "Products, delivery, tax and payment settings recorded in writing", "A weekly look at orders, stock and refunds when we run it", "A monthly backup and a handover guide"],
    approach: [
      "Send the shop's address, the number of orders a month and what you want done.",
      "Read a written report on your shop, or a one-page plan if it is new, before anything is changed.",
      "We build or repair, and try every change to the shopfront as a shopper on a phone.",
      "Take it from there yourself, or have us run it week by week.",
    ],
    tools: ["Shopify", "Shopify Flow"],
    cases: ["shopify-example-shop"],
    screens: {
      caption: "An example shop we built, on a phone.",
      items: [
        { src: "/screens/shop-phone-home.webp", alt: "The example shop's home page on a phone, with a banner and best sellers." },
        { src: "/screens/shop-phone-product.webp", alt: "A T-shirt page with its photo, price and four sizes." },
        { src: "/screens/shop-phone-cart.webp", alt: "The cart with two T-shirts, an offer applied and the total." },
      ],
    },
    audience: "Small shops and retail businesses",
    faq: [
      { q: "Can you take over a Shopify shop somebody else built?", a: "Yes. We inspect the whole shop and send a written report in three parts: what stops the shop, what costs money and what can wait. You read it before anything is changed." },
      { q: "Who owns the shop?", a: "You do. The shop, the web address and the bank details stay in your business's name throughout." },
      { q: "What do we still do if you run the shop?", a: "You pack the parcels and make the decisions about products and prices. We take care of orders, stock, refunds, messages and the weekly figures." },
      { q: "How do we start?", a: "Book a consultation, or send us the shop's address, the number of orders a month and what you want done." },
    ],
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug)!;
