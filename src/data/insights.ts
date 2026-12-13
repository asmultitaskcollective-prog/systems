
// Short, original ASMC articles. Each answers one question a client asks and points to the
// related ASMC service. No links out to the portfolio (owner correction, 13 December 2026).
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
}

export const INSIGHTS: Insight[] = [
  {
    slug: "crm-after-won",
    title: "What should happen in your CRM after “Won”",
    seoTitle: "What Should Happen in Your CRM After a Job Is Won",
    description:
      "For trade and home-improvement businesses, much of the CRM's work starts at “Won”. The stages, owners and checks that carry a sold job through survey, order, installation and invoice.",
    published: "2026-12-10",
    readMinutes: 4,
    lede:
      "Many CRM set-ups treat “Won” as the final stage. For a trade business, the sale is followed by the survey, the supplier order, the installation and the invoice, and each of those steps involves different people and deadlines. Extending the CRM past the sale keeps every job visible until it is paid.",
    sections: [
      {
        h: "Assign an owner to every stage after the sale",
        p: [
          "A sold job typically passes between the office, a surveyor, a supplier and an installation team. Each handoff needs a named owner and a due date. With both in place, a job waiting for a survey appears on someone's task list and in the reports, rather than depending on someone remembering it.",
        ],
      },
      {
        h: "Typical post-sale stages",
        p: ["Stage names vary by trade, but most installers need a version of the following, each with a clear entry rule:"],
        list: [
          "Survey booked, then survey complete (with measurements attached)",
          "Order placed, then order confirmed by the supplier",
          "Installation booked, then installed",
          "Remedials open, then closed",
          "Invoiced, then paid",
        ],
      },
      {
        h: "Reporting on exceptions",
        p: [
          "A standard pipeline report counts jobs in each stage. An exceptions report is often more useful day to day: it lists jobs with no owner, jobs past their next-step date and orders without supplier confirmation. A short end-of-day summary of those items gives the office a clear list of what to act on.",
          "Platforms differ in how far they support this. Trade job-management systems are built around the job, while GoHighLevel is strongest in sales and follow-up and can be extended with delivery pipelines. In either case, we define the stage rules first and then configure the platform to match.",
        ],
      },
    ],
    service: "operations-systems",
  },
  {
    slug: "speed-to-lead-first-hour",
    title: "Speed to lead: what the first hour after an enquiry should look like",
    seoTitle: "Speed to Lead: The First Hour After an Enquiry",
    description:
      "A practical speed-to-lead set-up for trade and home-service businesses: the instant reply, the booking link, the named owner and follow-up that stops when the lead books.",
    published: "2026-12-10",
    readMinutes: 4,
    lede:
      "Speed to lead is the time between an enquiry arriving and a meaningful reply. For trade and home-service businesses, where the owner and team are often on site during the day, a well-configured CRM can reply immediately, assign the enquiry and keep follow-up running without adding staff.",
    sections: [
      {
        h: "The first reply",
        p: [
          "A useful first reply confirms what the customer asked for, says who will handle it, and offers a link to book a survey or a call straight away. A generic acknowledgement does not give the customer a next step.",
        ],
      },
      {
        h: "Assigning an owner and a task",
        p: [
          "Every new enquiry should create a task for a named person, with a due time. Notifications can be missed; an assigned task becomes overdue and appears in reporting if it is not completed.",
        ],
      },
      {
        h: "Follow-up over the following days",
        p: ["A short follow-up sequence covers leads who did not book straight away. It should follow three rules:"],
        list: [
          "It stops as soon as the lead books or replies.",
          "It respects consent and opt-outs, and keeps enquiry replies separate from marketing messages.",
          "It records the lead's source once, at the start, so you can see which campaigns produce booked work.",
        ],
      },
      {
        h: "Testing the process",
        p: [
          "Submit your own enquiry form from a phone, outside business hours. Time the reply, use the booking link and check who received the task. This test identifies most configuration gaps quickly.",
        ],
      },
    ],
    service: "speed-to-lead",
  },
  {
    slug: "gohighlevel-audit-checklist",
    title: "A GoHighLevel audit checklist for service businesses",
    seoTitle: "GoHighLevel Audit Checklist for Service Businesses",
    description:
      "What to check when a GoHighLevel account has grown complex: workflows, pipeline stages, ownership, tags and fields, forms and calendars, and reliable reporting.",
    published: "2026-12-10",
    readMinutes: 5,
    lede:
      "Most GoHighLevel accounts can be improved without a full rebuild. An audit establishes what is running, what each stage and tag means, and where leads stall. This is the checklist we use as a starting point.",
    sections: [
      {
        h: "Workflows",
        p: ["List every published workflow and record three things for each: what triggers it, what it does, and who would be affected if it stopped."],
        list: [
          "Workflows still published but no longer needed",
          "Two workflows responding to the same trigger",
          "Sequences that do not stop when the lead books or replies",
        ],
      },
      {
        h: "Pipelines and ownership",
        p: ["Each stage should have a single meaning, with a rule for entering and leaving it."],
        list: [
          "Open opportunities with no assigned owner",
          "Opportunities with no task or next-step date",
          "Stages used for two different purposes",
        ],
      },
      {
        h: "Tags, fields and sources",
        p: ["Reporting accuracy depends on the data underneath it."],
        list: [
          "Duplicate or near-duplicate tags",
          "Custom fields that are rarely completed",
          "Lead source overwritten after the contact was created",
        ],
      },
      {
        h: "Forms, calendars and consent",
        p: [
          "Submit each form and book each calendar as a test. Check that the contact is created once, tagged correctly and assigned, and that the consent wording matches the messages sent afterwards.",
        ],
      },
    ],
    service: "gohighlevel",
  },
  {
    slug: "zapier-make-or-n8n",
    title: "Zapier, Make or n8n: choosing automation for a service business",
    seoTitle: "Zapier vs Make vs n8n for Service Businesses",
    description:
      "How a trade or home-service business can choose between Zapier, Make and n8n: who will maintain it, how complex the logic is, and where the data should be hosted.",
    published: "2026-12-10",
    readMinutes: 4,
    lede:
      "Choosing an automation platform depends on three factors: who will maintain the automations, how complex the logic is, and where the data needs to be hosted. Zapier, Make and n8n each suit a different combination of those factors.",
    sections: [
      {
        h: "Zapier: the simplest to hand over",
        p: [
          "Zapier's step-by-step layout is the most readable for non-technical staff, and it connects to a very wide range of applications. It suits simple, linear automations: a form submission creates a contact, a booking sends a message.",
        ],
      },
      {
        h: "Make: suited to branching logic and data transformation",
        p: [
          "Make presents each scenario as a visual map and handles branches, loops and data transformation well. It suits automations with several paths, maintained by someone comfortable with conditional logic.",
        ],
      },
      {
        h: "n8n: for control over hosting and custom logic",
        p: [
          "n8n can be self-hosted and extended with code. It suits businesses with technical support available, or with specific requirements about where data is stored. ASMC has built and tested n8n flows for data clean-up, scheduled digests and error monitoring, alongside GoHighLevel workflows and Zapier.",
        ],
      },
      {
        h: "Before choosing a platform",
        p: [
          "Document the process first. Where a step depends on a person's judgement, automate the reminder and leave the decision with that person. Whichever platform you choose, give every automation a named owner and a failure alert.",
        ],
      },
    ],
    service: "workflow-automation",
  },
];
