import { LIBRARY } from "./site";
import type { QA, Link } from "./services";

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
  services: string[];
  cases: string[];
  faq: QA[];
  further: Link[];
}

export const INDUSTRIES: Industry[] = [
  {
    slug: "trades-home-improvement",
    name: "Trades and home improvement",
    seoTitle: "CRM & Automation for Trade and Home-Improvement Firms",
    description:
      "CRM and automation for roofing, window and door, sunroom and home-improvement businesses: enquiries, quotes, surveys, orders, fitting and invoices in one tracked path.",
    h1: "A CRM that follows the job, not just the lead.",
    lede: [
      "Home improvement is where ASMC started, and where our experience comes from the inside: operations work for a window and door installer in the UK, CRM workflows for a sunroom and home-improvement company in the US, and help bringing a roofing and gutter business's spreadsheets and separate tools into one system, also in the US. Builders and other installers run the same long path from enquiry to final invoice.",
      "A trade job is long and passes through many hands. Winning it is only the first stage; the survey, the order, the fitting and the final invoice all have to happen, in order, with nothing forgotten in between.",
    ],
    trades: ["Roofing", "Windows, doors and glazing", "Sunrooms and conservatories", "Kitchens and bathrooms", "Builders and renovators", "Installations and fit-outs"],
    path: [
      { stage: "Enquiry", risk: "Arrives during an install and waits until evening." },
      { stage: "Quote", risk: "Sent, then never chased." },
      { stage: "Survey", risk: "Measurements missing when the order is placed." },
      { stage: "Order", risk: "Supplier hasn't confirmed, and nobody knows." },
      { stage: "Fitting", risk: "Materials or access not ready on the day." },
      { stage: "Remedials", risk: "The snag list lives on a fitter's phone." },
      { stage: "Invoice", risk: "Job done, balance never requested." },
      { stage: "Aftercare", risk: "No review request, no referral, no warranty record." },
    ],
    builds: [
      "Quote-to-job flows: an accepted quote becomes a job with an owner and a next step",
      "Survey, fitting and remedial diaries with a task for every visit",
      "Purchase-order, delivery and supplier-chase tasks tied to the job they hold up",
      "Enquiry follow-up and booking that hand over cleanly to the office",
      "Job reports by stage, so you can see what is stuck and why",
    ],
    evidence:
      "We work in trade job-management systems and GoHighLevel, we've helped a business move from one CRM to another, and we're building D'Workbench, a job-centred system for trades, shaped by seeing how many trade businesses run their jobs across spreadsheets and separate tools.",
    services: ["crm-implementation", "operations-systems", "speed-to-lead", "gohighlevel"],
    cases: ["us-home-improvement", "uk-glazing-installer", "speed-to-lead-demo"],
    faq: [
      { q: "What is the best CRM for a trade business?", a: "The one that keeps following a job after the sale. Trade job-management tools are built around jobs; GoHighLevel is strongest at enquiries, follow-up and booking. We'd choose by whether your bottleneck is winning work or delivering it." },
      { q: "Can GoHighLevel run a home-improvement business on its own?", a: "It handles enquiries, follow-up, booking and review requests well. Surveys, orders, fitting diaries and remedials usually need a job-management tool beside it, or careful custom design inside it." },
      { q: "How do you move a trade business to a new CRM?", a: "Stage by stage: quote flows, job stages and files first, then statuses, task owners and exceptions, with checks before anything old is switched off." },
      { q: "Do you work with trade businesses in the UK, US and Australia?", a: "Yes. Our trade work so far has been in the UK and the US, and we're glad to welcome Australian businesses too. We're based in the Philippines, so our day overlaps with Australian hours, and we cover UK or US hours by arrangement." },
    ],
    further: [
      { href: LIBRARY.tradesCrmLab, label: "Lab: trades CRM architecture" },
      { href: LIBRARY.note("bespoke-glazing-workflow"), label: "Note: the glazing workflow, enquiry to aftercare" },
      { href: LIBRARY.dworkbenchManual, label: "Manual: D'Workbench, the job-centred ERP build (G019)" },
    ],
  },
  {
    slug: "property-rentals",
    name: "Property rentals and lettings",
    seoTitle: "CRM & Automation for Rental and Letting Businesses",
    description:
      "CRM, GoHighLevel and follow-up systems for rental, letting and property management businesses: landlord and renter enquiries, viewings and tenancies, each with an owner.",
    h1: "Two kinds of enquiry, one system that answers both.",
    lede: [
      "A rental business has to win landlords and renters at the same time, and both expect a quick, clear reply. When they share one inbox, one side usually waits for the other.",
      "We've built landlord enquiry and follow-up systems for a property management company in the UK, and the same approach suits letting and rental businesses in the US and Australia.",
    ],
    trades: ["Letting agents", "Property management", "Short-term and holiday lets", "Portfolio landlords"],
    path: [
      { stage: "Landlord enquiry", risk: "Waits while the team deals with renters." },
      { stage: "Appraisal", risk: "Booked, then never followed up." },
      { stage: "Onboarding", risk: "Documents scattered across email threads." },
      { stage: "Listing", risk: "Goes live, but renter enquiries aren't tagged to it." },
      { stage: "Renter enquiry", risk: "Arrives in the evening and goes cold by morning." },
      { stage: "Viewing", risk: "No reminder, so nobody turns up." },
      { stage: "Application", risk: "Stalls waiting on one missing document." },
      { stage: "Renewal", risk: "The end date is noticed too late." },
    ],
    builds: [
      "Separate landlord and renter paths in one CRM, each with its own owner and follow-up",
      "Instant replies with booking links for appraisals and viewings",
      "Source tracking, so every enquiry shows the listing, campaign or channel it came from",
      "Follow-up that stops as soon as someone books or replies",
      "Simple reporting by source and stage",
    ],
    evidence:
      "Enquiry funnels, stage-based follow-up, source tracking and reporting, from landlord enquiry work for a property management company. Email to landlords and renters follows the consent rules of each country.",
    services: ["gohighlevel", "speed-to-lead", "crm-implementation", "workflow-automation"],
    cases: ["uk-property-rentals", "speed-to-lead-demo"],
    faq: [
      { q: "Can one CRM handle both landlords and renters?", a: "Yes. Give each side its own pipeline or clear tags, so landlords and renters get their own follow-up and reports, and one person can still be both." },
      { q: "Do you work with letting businesses outside the UK?", a: "Yes. We work with rental businesses in the UK, the US and Australia, and build in the consent and messaging rules that apply where you are." },
      { q: "Do you run the ads that bring landlords in?", a: "No. We build the system that captures, answers and tracks enquiries, and report on where they came from. Ads stay with you or your ad agency." },
    ],
    further: [
      { href: LIBRARY.note("landlord-list-open-rate"), label: "Note: what worked on a landlord email list" },
      { href: LIBRARY.note("local-seo-beats-national"), label: "Note: local SEO beats national" },
    ],
  },
  {
    slug: "home-services",
    name: "Home services",
    seoTitle: "CRM & Speed to Lead for Home-Service Businesses",
    description:
      "CRM, speed-to-lead and booking systems for cleaning, HVAC, plumbing, electrical and landscaping businesses: every enquiry answered, booked and followed up.",
    h1: "Answer every call-out, book it, and bring the customer back.",
    lede: [
      "Home-service businesses run on volume: many short jobs, booked fast, done well and repeated. The systems that matter are the ones around the visit: answering the enquiry, getting it into the diary, confirming the slot, and bringing the customer back next season.",
      "Home services are newer ground for ASMC than home improvement and rentals, so here we say how we'd apply the same methods rather than point to a case study. The building blocks are the ones we use every day in GoHighLevel and in trade CRMs.",
    ],
    trades: ["Cleaning", "HVAC", "Plumbing", "Electrical", "Pest control", "Landscaping and gardening"],
    path: [
      { stage: "Enquiry", risk: "A missed call that never gets called back." },
      { stage: "Booking", risk: "Back-and-forth over times instead of a link." },
      { stage: "Confirmation", risk: "No reminder, so the customer isn't home." },
      { stage: "Visit", risk: "Notes and photos stay on the technician's phone." },
      { stage: "Invoice", risk: "Payment chased by memory." },
      { stage: "Review", risk: "Happy customers never asked." },
      { stage: "Repeat", risk: "The annual service nobody reminded them about." },
    ],
    builds: [
      "Missed-call text-back and instant replies to web and listing enquiries",
      "Online booking with reminders and confirmations",
      "Visit notes and photos tied back to the customer record",
      "Invoice and payment follow-up",
      "Review requests and service-reminder campaigns that respect consent",
    ],
    evidence:
      "The methods come from our trade and GoHighLevel work: speed-to-lead replies, booking calendars, follow-up that stops on booking, and reporting by source.",
    services: ["speed-to-lead", "gohighlevel", "workflow-automation", "crm-implementation"],
    cases: ["speed-to-lead-demo", "us-home-improvement"],
    faq: [
      { q: "Is GoHighLevel a good fit for a home-service business?", a: "Often, yes. It is strong at the parts home services depend on: instant replies, missed-call text-back, booking, reminders, review requests and repeat-service campaigns. Dispatch-heavy businesses may still need a field-service tool beside it." },
      { q: "Have you worked with home-service businesses before?", a: "Our client work so far is in home improvement, trades and property rentals. Home services use the same building blocks, and we're open about that on every call." },
      { q: "Can you set up review requests?", a: "Yes: an automated request after a completed job, sent only to customers who have agreed to hear from you. We don't write, buy or filter reviews." },
    ],
    further: [
      { href: LIBRARY.marketing, label: "Field guide: marketing systems that answer every enquiry" },
      { href: LIBRARY.note("local-seo-beats-national"), label: "Note: local SEO beats national" },
    ],
  },
];
