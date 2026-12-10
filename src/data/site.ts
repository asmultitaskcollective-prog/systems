// Facts about ASMC used on every page and in structured data.
// Content rules (see docs/DECISIONS.md): every line must be true today. No client names,
// no unverified figures, no certificates, never "expert", no prices until Aaron sets them.

export const SITE = {
  name: "AS Multi-task Collective",
  short: "ASMC",
  tagline: "CRM and automation for trade and home-service businesses",
  email: "asmultitaskcollective@gmail.com",
  founder: "Aaron Suarez",
  location: "Valencia City, Philippines",
  country: "PH",
  timezone: "UTC+8",
  hours: "US or UK business hours, by arrangement",
  areaServed: ["United Kingdom", "United States"],
  pricing: "Every project is scoped and quoted after a free call.",
  status:
    "ASMC is a small practice led by Aaron Suarez, open to clients in the UK and the US. Our client work so far is with trade and home-improvement businesses, and D'Workbench, our job-centred system for trades, is an alpha in a shadow pilot.",
};

// Aaron's personal site, The Working Library. Its "Work with me" section is ASMC's
// second entry point; these pages link to it, and it links back here.
const LIB = "https://dlibrary-omega.vercel.app";
export const LIBRARY = {
  home: `${LIB}/`,
  about: `${LIB}/about/`,
  work: `${LIB}/work/`,
  hire: `${LIB}/work/hire/`,
  services: `${LIB}/work/services/`,
  caseStudies: `${LIB}/work/case-studies/`,
  ghl: `${LIB}/work/gohighlevel/`,
  crm: `${LIB}/work/crm-automation/`,
  marketing: `${LIB}/work/marketing-systems/`,
  notes: `${LIB}/notes/`,
  note: (slug: string) => `${LIB}/notes/${slug}/`,
  ghl101: `${LIB}/grimoires/003-ghl-101.html`,
  ghlAdmin: `${LIB}/grimoires/015-ghl-admin-build.html`,
  crmEngine: `${LIB}/grimoires/001-asmc-crm-engine.html`,
  automations101: `${LIB}/grimoires/006-automations-101.html`,
  zapier101: `${LIB}/grimoires/005-zapier-101.html`,
  dworkbenchManual: `${LIB}/grimoires/019-dworkbench-job-centred-erp.html`,
  tradesCrmLab: `${LIB}/lab/trades-crm.html`,
  exceptionAuditLab: `${LIB}/lab/crm-exception-audit.html`,
  aiAuditLab: `${LIB}/lab/ai-approval-audit-guard.html`,
};

// GoHighLevel embeds. The ASMC sub-account's form, survey and calendar are being set up
// in GoHighLevel (see docs/GHL-BUILD-GUIDE.md). Paste each widget URL here when it exists;
// until then the page shows a plain-email fallback rather than a fake form.
export const GHL = {
  contactForm: "", // e.g. https://api.leadconnectorhq.com/widget/form/<form id>
  contactFormHeight: 760,
  bookingCalendar: "", // e.g. https://api.leadconnectorhq.com/widget/booking/<calendar id>
  bookingCalendarHeight: 900,
  healthCheck: "", // e.g. https://api.leadconnectorhq.com/widget/survey/<survey id>
  healthCheckHeight: 1100,
  embedScript: "https://link.msgsndr.com/js/form_embed.js",
};

export const NAV = [
  {
    label: "Services",
    href: "/services/",
    children: [
      { label: "CRM implementation", href: "/services/crm-implementation/" },
      { label: "GoHighLevel setup and management", href: "/services/gohighlevel/" },
      { label: "Workflow automation", href: "/services/workflow-automation/" },
      { label: "Marketing systems and speed to lead", href: "/services/speed-to-lead/" },
      { label: "Operations systems", href: "/services/operations-systems/" },
    ],
  },
  {
    label: "Industries",
    href: "/industries/",
    children: [
      { label: "Trades and home improvement", href: "/industries/trades-home-improvement/" },
      { label: "Home services", href: "/industries/home-services/" },
    ],
  },
  { label: "Case studies", href: "/case-studies/" },
  { label: "Process", href: "/process/" },
  { label: "About", href: "/about/" },
  { label: "Insights", href: "/insights/" },
];
