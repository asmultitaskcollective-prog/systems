import { LIBRARY } from "./site";
import type { Link } from "./services";

// Short, original ASMC articles. Each answers one question a client asks, and links to
// the longer note or manual in The Working Library rather than copying it.
export interface Insight {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  published: string; // ISO date
  readMinutes: number;
  lede: string;
  sections: { h: string; p: string[]; list?: string[] }[];
  service: string;
  further: Link[];
}

export const INSIGHTS: Insight[] = [
  {
    slug: "crm-after-won",
    title: "What should happen in your CRM after “Won”",
    seoTitle: "What Should Happen in Your CRM After a Job Is Won",
    description:
      "For trade and home-improvement businesses the CRM's job starts at “Won”. The stages, owners and checks that carry a sold job through survey, order, fitting and invoice.",
    published: "2026-12-10",
    readMinutes: 4,
    lede:
      "Most CRM setups treat “Won” as the finish line. For a trade business it is the start of the expensive part: the survey, the order, the fitting and the invoice. If the CRM stops paying attention at the sale, the job is carried by memory from then on.",
    sections: [
      {
        h: "Give every stage after the sale an owner",
        p: [
          "A sold job passes between the office, a surveyor, a supplier and a fitting team. Each of those handoffs needs a named owner and a date. Without them, a job can sit at “Awaiting survey” for a fortnight and nobody notices, because nobody was supposed to.",
        ],
      },
      {
        h: "The stages that usually matter",
        p: ["Names vary by trade, but most installers need a version of these, each with a clear entry rule:"],
        list: [
          "Survey booked, then survey complete (with measurements attached)",
          "Order placed, then order confirmed by the supplier",
          "Fitting booked, then fitted",
          "Remedials open, then closed",
          "Invoiced, then paid",
        ],
      },
      {
        h: "Check for what's missing, not just what's there",
        p: [
          "A pipeline report counts jobs in each stage. The more useful report lists the exceptions: jobs with no owner, jobs past their next-step date, and orders with no supplier confirmation. A short end-of-day summary of those beats any dashboard nobody opens.",
          "Tools differ in how far they go. Trade systems such as Business Pilot and Tradify are built around jobs; GoHighLevel is strongest before the sale. Whichever you use, the rules come first and the configuration second.",
        ],
      },
    ],
    service: "operations-systems",
    further: [
      { href: LIBRARY.note("bespoke-glazing-workflow"), label: "The glazing workflow, enquiry to aftercare" },
      { href: LIBRARY.note("crm-to-erp"), label: "From CRM to ERP" },
    ],
  },
  {
    slug: "speed-to-lead-first-hour",
    title: "Speed to lead: what the first hour after an enquiry should look like",
    seoTitle: "Speed to Lead: The First Hour After an Enquiry",
    description:
      "A practical speed-to-lead setup for trade and home-service businesses: the instant reply, the booking link, the named owner and the chase that stops when the lead books.",
    published: "2026-12-10",
    readMinutes: 4,
    lede:
      "Speed to lead is the time between an enquiry arriving and a real reply. For a business whose owner is on a roof or under a sink all day, that gap is usually the biggest leak in the whole marketing budget, and it is fixable with systems rather than more staff.",
    sections: [
      {
        h: "Minute zero: a reply that is actually useful",
        p: [
          "An automatic “thanks, we'll be in touch” doesn't count. A useful first reply confirms what they asked for, says who will handle it, and offers a way to book a survey or a call straight away.",
        ],
      },
      {
        h: "The same minute: an owner and a task",
        p: [
          "Every new enquiry should create a task for a named person, with a due time. Notifications are easy to ignore; an owned task that turns overdue is not.",
        ],
      },
      {
        h: "The rest of the hour, and the days after",
        p: ["A short chase sequence covers the leads who didn't book straight away. Three rules keep it honest:"],
        list: [
          "It stops the moment the lead books or replies.",
          "It respects consent and opt-outs, and keeps enquiry replies separate from marketing.",
          "It records the lead's source once, at the start, so you can see which campaigns turn into booked work.",
        ],
      },
      {
        h: "Test it like a customer",
        p: [
          "Fill in your own form from your phone, out of hours. Time the reply, try the booking link, and check who got the task. Most gaps show up on the first try.",
        ],
      },
    ],
    service: "speed-to-lead",
    further: [
      { href: LIBRARY.marketing, label: "Marketing systems that answer every enquiry" },
      { href: LIBRARY.note("pipeline-stages-that-lie"), label: "Why pipeline stages lie" },
    ],
  },
  {
    slug: "gohighlevel-audit-checklist",
    title: "A GoHighLevel audit checklist for service businesses",
    seoTitle: "GoHighLevel Audit Checklist for Service Businesses",
    description:
      "What to check when a GoHighLevel account has grown messy: workflows, pipeline stages, ownership, tags and fields, forms and calendars, and reporting you can trust.",
    published: "2026-12-10",
    readMinutes: 5,
    lede:
      "Most GoHighLevel accounts don't need rebuilding. They need someone to find out what is actually running, what each stage and tag means, and where leads stall. This is the checklist we start from.",
    sections: [
      {
        h: "Workflows",
        p: ["List every published workflow and answer three questions for each: what triggers it, what it does, and who would notice if it stopped."],
        list: [
          "Workflows still published but no longer needed",
          "Two workflows reacting to the same trigger",
          "Sequences that don't stop when the lead books or replies",
        ],
      },
      {
        h: "Pipelines and ownership",
        p: ["Each stage should mean one thing, with a rule for entering and leaving it."],
        list: [
          "Open opportunities with no assigned owner",
          "Opportunities with no task or next-step date",
          "Stages used for two different meanings",
        ],
      },
      {
        h: "Tags, fields and sources",
        p: ["Reporting is only as good as the data underneath it."],
        list: [
          "Duplicate or near-duplicate tags",
          "Custom fields nobody fills in",
          "Lead source overwritten after the contact was created",
        ],
      },
      {
        h: "Forms, calendars and consent",
        p: [
          "Submit each form and book each calendar yourself. Check the contact is created once, tagged correctly, assigned, and that the consent wording matches the messages you send afterwards.",
        ],
      },
    ],
    service: "gohighlevel",
    further: [
      { href: LIBRARY.ghl, label: "GoHighLevel, built around how you sell" },
      { href: LIBRARY.ghl101, label: "GHL 101: the button-to-button manual (G003)" },
      { href: LIBRARY.note("system-vs-tool"), label: "System versus tool" },
    ],
  },
  {
    slug: "zapier-make-or-n8n",
    title: "Zapier, Make or n8n: choosing automation for a small service business",
    seoTitle: "Zapier vs Make vs n8n for Small Service Businesses",
    description:
      "How a small trade or home-service business should choose between Zapier, Make and n8n: who will repair it, how complex the logic is, and where the data should live.",
    published: "2026-12-10",
    readMinutes: 4,
    lede:
      "The best automation tool for a small business is the one your team can repair when it breaks. Features matter less than who will be looking at it on the morning it fails.",
    sections: [
      {
        h: "Zapier: the easiest to hand over",
        p: [
          "Zapier's step-by-step layout is the most readable for non-technical staff, and it connects to almost everything. It suits simple, linear automations: a form submission creates a contact, a booking sends a message.",
        ],
      },
      {
        h: "Make: better for branching and shaping data",
        p: [
          "Make shows a scenario as a visual map, and handles branches, loops and data transformation well. It suits automations with several paths, and it rewards someone who is comfortable with a little logic.",
        ],
      },
      {
        h: "n8n: for teams who want control",
        p: [
          "n8n can be self-hosted and extended with code. It suits a team with someone technical on hand, or strict rules about where data lives. We're still learning n8n, so we'll say when it's the better fit and bring in help where needed.",
        ],
      },
      {
        h: "Before you choose any of them",
        p: [
          "Write the process down first. If a step depends on someone's judgment, automate the reminder, not the decision. And give every automation an owner and a failure alert, whichever tool runs it.",
        ],
      },
    ],
    service: "workflow-automation",
    further: [
      { href: LIBRARY.automations101, label: "Automations 101 (G006)" },
      { href: LIBRARY.zapier101, label: "Zapier 101 (G005)" },
      { href: LIBRARY.note("automation-trap"), label: "The automation trap" },
    ],
  },
];
