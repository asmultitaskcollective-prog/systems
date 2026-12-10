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
      "CRM and automation for glazing, sunroom, roofing and installation businesses: enquiries, quotes, surveys, orders, fitting and invoices in one tracked path.",
    h1: "A CRM that follows the job, not just the lead.",
    lede: [
      "Trade and home-improvement work is where ASMC started, and where our experience comes from the inside: CRM and operations work for a UK glazing installer, and GoHighLevel workflows for a US sunroom and home-improvement company.",
      "A trade job is long and passes through many hands. Winning it is only the first stage; the survey, the order, the fitting and the final invoice all have to happen, in order, with nothing forgotten in between.",
    ],
    trades: ["Glazing, windows and doors", "Sunrooms and conservatories", "Roofing", "Kitchens and bathrooms", "Installations and fit-outs", "Builders and renovators"],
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
      "Business Pilot, Tradify and GoHighLevel are the systems we know best for trades. We have supported a move from Tradify to Business Pilot, and we are building D'Workbench, a job-centred system for trades, now an alpha in a shadow pilot.",
    services: ["crm-implementation", "operations-systems", "speed-to-lead", "gohighlevel"],
    cases: ["uk-glazing-installer", "us-home-improvement", "speed-to-lead-demo"],
    faq: [
      { q: "What is the best CRM for a trade business?", a: "The one that keeps following a job after the sale. Business Pilot and Tradify are built around trade jobs; GoHighLevel is strongest at enquiries, follow-up and booking. We have worked in all three, and we'd choose by whether your bottleneck is winning work or delivering it." },
      { q: "Can GoHighLevel run a home-improvement business on its own?", a: "It handles enquiries, follow-up, booking and review requests well. Surveys, orders, fitting diaries and remedials usually need a job-management tool beside it, or careful custom design inside it." },
      { q: "How do you move a trade business to a new CRM?", a: "Stage by stage. On the Tradify to Business Pilot move, quote flows, job stages and folder logic were rebuilt first, then statuses, task owners and exception paths were mapped, with checks before anything old was switched off." },
      { q: "Do you work with UK and US trade businesses?", a: "Yes. Our trade experience so far is with a UK glazing installer and a US home-improvement company, and we work UK or US business hours by arrangement." },
    ],
    further: [
      { href: LIBRARY.tradesCrmLab, label: "Lab: trades CRM architecture" },
      { href: LIBRARY.note("bespoke-glazing-workflow"), label: "Note: the glazing workflow, enquiry to aftercare" },
      { href: LIBRARY.dworkbenchManual, label: "Manual: D'Workbench, the job-centred ERP build (G019)" },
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
      "Home services are newer ground for ASMC than glazing and home improvement, so here we say how we'd apply the same methods rather than point to a case study. The building blocks are the ones we use every day in GoHighLevel and in trade CRMs.",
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
      { q: "Have you worked with home-service businesses before?", a: "Our client work so far is in trades and home improvement. Home services use the same building blocks, and we're open about that on every call." },
      { q: "Can you set up review requests?", a: "Yes: an automated request after a completed job, sent only to customers who have agreed to hear from you. We don't write, buy or filter reviews." },
    ],
    further: [
      { href: LIBRARY.marketing, label: "Field guide: marketing systems that answer every enquiry" },
      { href: LIBRARY.note("local-seo-beats-national"), label: "Note: local SEO beats national" },
    ],
  },
];
