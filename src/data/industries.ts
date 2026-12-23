import type { QA } from "./services";

export interface Industry {
  slug: string;
  name: string;
  seoTitle: string;
  description: string;
  h1: string;
  lede: string[];
  trades: string[];
  path: { stage: string; risk: string }[];
  builds: string[];
  evidence: string;
  evidenceHeading?: string;
  services: string[];
  cases: string[];
  faq: QA[];
}

export const INDUSTRIES: Industry[] = [
  {
    slug: "trades-home-improvement",
    name: "Trades and home improvement",
    seoTitle: "CRM and Automation for Trade and Home-Improvement Businesses",
    description:
      "CRM, GoHighLevel and operations systems for roofing, window and door, sunroom and home-improvement businesses: enquiries, quotes, surveys, orders, installation and invoicing in one connected system.",
    h1: "CRM and operations systems for trade and home-improvement businesses",
    lede: [
      "Trade and home-improvement businesses are ASMC's core sector. Projects include a CRM migration between two trade job-management systems for a UK installer, later rebuilt and tested in GoHighLevel; an end-to-end GoHighLevel build for a US sunroom and home-improvement company; and helping a US roofing and gutter business move from spreadsheets and separate tools towards one system.",
      "A trade job passes through many stages and several people between the first enquiry and the final invoice. The system tracks each stage with an owner and a next step, so work progresses in order and the office can see where every job stands.",
    ],
    trades: ["Roofing", "Windows, doors and glazing", "Sunrooms and conservatories", "Kitchens and bathrooms", "Builders and renovators", "Installations and fit-outs"],
    path: [
      { stage: "Enquiry", risk: "A prompt reply, even while the team is on site." },
      { stage: "Quote", risk: "Follow-up until the customer decides." },
      { stage: "Survey", risk: "Complete measurements before the order is placed." },
      { stage: "Order", risk: "Supplier confirmation tracked against the job." },
      { stage: "Fitting", risk: "Materials, access and crew confirmed for the day." },
      { stage: "Remedials", risk: "Snag items recorded on the job with an owner." },
      { stage: "Invoice", risk: "Balance requested once the work is signed off." },
      { stage: "Aftercare", risk: "Review request, warranty record and referral follow-up." },
    ],
    builds: [
      "Quote-to-job flows: an accepted quote becomes a job with an owner and a next step",
      "Survey, fitting and remedial diaries with a task for every visit",
      "Purchase-order, delivery and supplier tasks tied to the job they relate to",
      "Enquiry follow-up and booking with a clean handover to the office",
      "Job reports by stage, showing what is in progress and what needs attention",
    ],
    evidence:
      "ASMC works in trade job-management systems and GoHighLevel. Completed work includes a CRM migration between two trade systems, an end-to-end GoHighLevel build for a home-improvement company, and a GoHighLevel rebuild of an installer's operation, tested end to end. ASMC is also developing D'Workbench, its own job-centred ERP for trade businesses, currently in alpha.",
    services: ["crm-implementation", "operations-systems", "speed-to-lead", "gohighlevel"],
    cases: ["us-home-improvement", "uk-installer-migrations", "speed-to-lead-demo"],
    faq: [
      { q: "What is the best CRM for a trade business?", a: "One that manages the job after the sale as well as the enquiry. Trade job-management systems are built around jobs, while GoHighLevel is strongest at enquiries, follow-up, booking and customer communications. We recommend a setup based on where your business needs the most support, and can integrate the two." },
      { q: "Can GoHighLevel run a home-improvement business?", a: "GoHighLevel handles enquiries, follow-up, booking and review requests well, and with careful design it can carry surveys, orders, installation and remedials as operational stages. Some businesses run a job-management system alongside it, and we recommend the right structure during scoping." },
      { q: "How do you migrate a trade business to a new CRM?", a: "Stage by stage: quote flows, job stages and files first, then statuses, task owners and exceptions, with sample checks and your sign-off before the previous system is retired." },
      { q: "Which countries do you cover?", a: "ASMC has delivered trade projects in the UK and the US, and welcomes Australian businesses. We cover UK, US and Australian business hours." },
    ],
  },
  {
    slug: "property-rentals",
    name: "Property rentals and lettings",
    seoTitle: "CRM and Marketing Systems for Rental and Letting Businesses",
    description:
      "CRM, GoHighLevel and marketing infrastructure for letting agents, property managers and rental businesses: landlord and renter enquiries, appraisals, viewings, applications and renewals, each with an owner.",
    h1: "CRM and marketing systems for rental and letting businesses",
    lede: [
      "Rental and letting businesses serve two audiences at once: landlords looking for an agent and renters looking for a home. ASMC builds CRM and marketing systems that give each audience its own enquiry path, follow-up and reporting. Our rentals experience comes from a GoHighLevel marketing build for a UK property rentals business, and we welcome US and Australian letting businesses, with consent and messaging rules configured for each market.",
      "From the first landlord enquiry to a tenancy renewal, each stage has its own owner, timing and follow-up. The system tracks every stage, so enquiries are answered promptly and renewals are prepared in advance.",
    ],
    trades: ["Letting agents", "Property management", "Short-term and holiday lets", "Portfolio landlords"],
    path: [
      { stage: "Landlord enquiry", risk: "A prompt reply with an appraisal booking link." },
      { stage: "Appraisal", risk: "Follow-up after the visit until a decision." },
      { stage: "Onboarding", risk: "Documents collected and stored on the landlord record." },
      { stage: "Listing", risk: "Renter enquiries tagged to the property." },
      { stage: "Renter enquiry", risk: "Instant reply at any hour with viewing options." },
      { stage: "Viewing", risk: "Confirmations and reminders for both parties." },
      { stage: "Application", risk: "Outstanding documents requested automatically." },
      { stage: "Renewal", risk: "End dates flagged well in advance." },
    ],
    builds: [
      "Separate landlord and renter paths in one CRM, each with its own owner and follow-up",
      "Instant replies with booking links for appraisals and viewings",
      "Source tracking, so every enquiry shows the listing, campaign or channel it came from",
      "Follow-up that stops as soon as someone books or replies",
      "Reporting by source and stage",
    ],
    evidence:
      "ASMC built a GoHighLevel marketing system for a UK property rentals business, covering enquiry funnels, stage-based follow-up, source tracking and reporting. Email and SMS to landlords and renters are configured to the consent rules of the market the business serves.",
    services: ["gohighlevel", "speed-to-lead", "crm-implementation", "workflow-automation"],
    cases: ["uk-property-rentals", "speed-to-lead-demo"],
    faq: [
      { q: "Can one CRM handle both landlords and renters?", a: "Yes. Each side has its own pipeline or clear tags, so landlords and renters receive their own follow-up and appear in their own reports, while one person can still be both." },
      { q: "Do you support letting businesses in the US and Australia?", a: "Yes. ASMC's rentals work to date has been in the UK, and we welcome US and Australian letting businesses. Each build includes the consent and messaging rules that apply in your market, and we cover UK, US and Australian business hours." },
      { q: "Can you track which listings and campaigns bring in landlords?", a: "Yes. The source of each enquiry is recorded when it arrives, through UTM parameters, hidden form fields and listing tags, and reports show appraisals and instructions by source as well as enquiry counts." },
    ],
  },
  {
    slug: "home-services",
    name: "Home services",
    seoTitle: "CRM, Booking and Lead Response for Home-Service Businesses",
    description:
      "CRM, lead response, booking and customer retention systems for cleaning, HVAC, plumbing, electrical, pest control and landscaping businesses.",
    h1: "CRM, booking and customer retention systems for home-service businesses",
    lede: [
      "Home-service businesses handle a high volume of shorter jobs, so fast response, simple booking and repeat business matter most. ASMC builds these systems in GoHighLevel and other CRMs, using the methods developed in its trade and home-improvement projects: instant replies, online booking, reminders and follow-up that stops on booking.",
      "Each visit follows a short cycle from enquiry to repeat booking. The system automates the routine steps and notifies the team when something needs a decision.",
    ],
    trades: ["Cleaning", "HVAC", "Plumbing", "Electrical", "Pest control", "Landscaping and gardening"],
    path: [
      { stage: "Enquiry", risk: "Missed calls answered with an instant text-back." },
      { stage: "Booking", risk: "An online booking link in every reply." },
      { stage: "Confirmation", risk: "Reminders so the customer is home for the visit." },
      { stage: "Visit", risk: "Notes and photos saved to the customer record." },
      { stage: "Invoice", risk: "Payment requests and automated reminders." },
      { stage: "Review", risk: "Review request after each completed job." },
      { stage: "Repeat", risk: "Service reminders for the next visit." },
    ],
    builds: [
      "Missed-call text-back and instant replies to web and listing enquiries",
      "Online booking with reminders and confirmations",
      "Visit notes and photos tied back to the customer record",
      "Invoice and payment follow-up",
      "Review requests and service-reminder campaigns that respect consent",
    ],
    evidence:
      "The methods come from ASMC's GoHighLevel and trade CRM projects: instant replies, booking calendars, follow-up that stops on booking, review requests and reporting by source. A speed-to-lead demonstration account shows these workflows running with demonstration data.",
    services: ["speed-to-lead", "gohighlevel", "workflow-automation", "crm-implementation"],
    cases: ["speed-to-lead-demo", "us-home-improvement"],
    faq: [
      { q: "Is GoHighLevel suitable for a home-service business?", a: "In most cases, yes. It covers the core requirements: instant replies, missed-call text-back, booking, reminders, review requests and repeat-service campaigns. Businesses with complex dispatch can integrate a field-service tool alongside it." },
      { q: "Which home-service businesses do you support?", a: "Cleaning, HVAC, plumbing, electrical, pest control, landscaping and gardening businesses, and other service companies that book visits and rely on repeat customers. Each system is built on the CRM, booking and automation methods ASMC uses for trade and home-improvement businesses." },
      { q: "Can you set up review requests?", a: "Yes. An automated request is sent after a completed job to customers who have agreed to hear from you, with a link to your chosen review platform." },
    ],
  },
  {
    slug: "dental-practices",
    name: "Dental practices",
    seoTitle: "Dental Enquiry and Appointment Workflows",
    description: "Connect new dental enquiries, appointment requests and reception follow-up so each enquiry has an owner and the practice can see what still needs attention.",
    h1: "Turn dental enquiries into booked appointments",
    lede: [
      "Give reception one view of new enquiries, appointment requests and follow-up. Each enquiry has an owner, from first contact until the practice confirms the appointment.",
      "Start with the administrative steps around an appointment: who replies, when reception takes over, and what gets checked if someone has not confirmed.",
    ],
    trades: ["Dental practices", "Reception teams", "Appointment coordinators"],
    path: [
      { stage: "Enquiry", risk: "Route the request to the right reception team." },
      { stage: "Reply", risk: "Assign an owner and show when the next reply is due." },
      { stage: "Booking", risk: "Hand the request to the practice’s booking process." },
      { stage: "Confirmation", risk: "Make pending or confirmed appointments visible to reception." },
    ],
    builds: [
      "One reception queue for enquiries and appointment requests",
      "A named owner and next action for unanswered enquiries",
      "A handoff into the practice’s existing booking process",
      "A report showing incoming enquiries and appointments still waiting on confirmation",
    ],
    evidenceHeading: "Example workflow",
    evidence: "A sample reception workflow shows three statuses: new enquiry, awaiting confirmation and booked. Reception owns the next step in each status. Clinical records stay in the practice’s own system.",
    services: ["speed-to-lead", "crm-implementation", "workflow-automation"],
    cases: [],
    faq: [
      { q: "Can you work around our existing booking process?", a: "Yes. We map how reception receives, assigns and confirms appointments, then scope the tools and handoff around that process." },
      { q: "What can the reception team track?", a: "New enquiries, the person responsible for the next action, outstanding replies, and whether an appointment has been confirmed." },
    ],
  },
  {
    slug: "retail",
    name: "Retail",
    seoTitle: "Retail Order, Inventory and Fulfilment Workflows",
    description: "Connect retail orders, stock and fulfilment across online and in-store sales, with clear ownership for stock discrepancies, delays and returns.",
    h1: "Keep orders, stock and fulfilment in sync",
    lede: [
      "Keep orders, stock and fulfilment in sync as you sell online and in store. Give the team one way to spot orders waiting to ship, mismatched stock and returns that need a decision.",
      "Map where stock is counted, which system owns that number, and who acts when an order, delivery or return changes it.",
    ],
    trades: ["Online retailers", "In-store retailers", "Multi-channel shops"],
    path: [
      { stage: "Order", risk: "Capture each order once and keep its source." },
      { stage: "Stock", risk: "Flag mismatches where the team can resolve them." },
      { stage: "Fulfilment", risk: "Give orders waiting to ship a named owner." },
      { stage: "Returns", risk: "Tie returns and stock adjustments to the original order." },
    ],
    builds: [
      "Order and stock mapping across sales channels",
      "A shared queue for fulfilment, dispatch and delivery exceptions",
      "A written returns and stock-adjustment process",
      "Reports on orders waiting to ship and discrepancies to resolve",
    ],
    evidenceHeading: "Example shop",
    evidence: "ASMC built a complete example clothing shop on Shopify and tested it from the first order to the refund. The same approach gives your shop one place for products, orders, stock and returns, with an owner for anything that needs a decision.",
    services: ["shopify", "workflow-automation", "operations-systems", "crm-implementation"],
    cases: ["shopify-example-shop"],
    faq: [
      { q: "Can you build or run our Shopify shop?", a: "Yes. ASMC will build your Shopify shop, take over the one you have, or run the orders, stock, refunds and messages for you." },
      { q: "Where do you start with an order or stock workflow?", a: "We identify where orders originate, which system owns stock, and who handles exceptions across fulfilment and returns." },
      { q: "Can this work with our existing shop and stock tools?", a: "We review the systems you use now and scope the connections, checks and reporting around their supported capabilities." },
    ],
  },
];
