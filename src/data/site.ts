// Facts about ASMC used on every page and in structured data.
// Content rules (see docs/DECISIONS.md): every line must be true today. No client names,
// no unverified figures, no certificates, never "expert", no prices until Aaron sets them.

export const SITE = {
  name: "AS Multi-Task Collective",
  /** The Facebook Page's name: Meta refuses a capital inside a word, so it reads "ASMultiTask". */
  facebookName: "ASMultiTask Collective",
  facebook: "https://www.facebook.com/profile.php?id=61578736109932",
  linkedin: "https://www.linkedin.com/company/108138408/",
  /** The brand line, as on the Facebook Page. */
  tagline: "Business systems, automation and technical implementation for service businesses in the UK, the US and Australia.",
  /** The brand's eyebrow line, as on the Facebook cover. */
  disciplines: "CRM · Automation · Marketing and sales operations",
  short: "ASMC",
  email: "asmultitaskcollective@gmail.com",
  founder: "Aaron Suarez",
  location: "Valencia City, Philippines",
  country: "PH",
  timezone: "UTC+8",
  hours: "Covering UK, US and Australian business hours",
  areaServed: ["United Kingdom", "United States", "Australia"],
  pricing: "Every project is scoped after an initial consultation and set out in a written proposal.",
  status:
    "ASMC is a business systems implementation and technical consultancy founded by Aaron Suarez, working with businesses in the UK and the US and welcoming Australian businesses. Our client work includes home-improvement, trade, roofing and property rental businesses.",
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
  // "Work with me - Enquiry" form; enquiry_type=Project pre-selects a project enquiry.
  contactForm: "https://api.leadconnectorhq.com/widget/form/2tJYr6JwlXPGCkuDjx80?enquiry_type=Project",
  contactFormHeight: 640,
  // "Discovery call" calendar, 30 minutes.
  bookingCalendar: "https://api.leadconnectorhq.com/widget/booking/ep9EV9maJ3E3BDfhU3hb",
  bookingCalendarHeight: 720,
  // Stand-in until a health-check survey is built: the form GoHighLevel names "ASMC Pilot
  // Application" (visitors never see that name). Swap in the survey URL when it exists.
  healthCheck: "https://api.leadconnectorhq.com/widget/form/kuM1iuvVYNGwc98RGnkJ",
  healthCheckHeight: 900,
  embedScript: "https://link.msgsndr.com/js/form_embed.js",
};

export const NAV = [
  {
    label: "Services",
    href: "/services/",
    children: [
      { label: "CRM implementation and migration", href: "/services/crm-implementation/" },
      { label: "GoHighLevel implementation", href: "/services/gohighlevel/" },
      { label: "Automation and software integration", href: "/services/workflow-automation/" },
      { label: "Marketing infrastructure", href: "/services/speed-to-lead/" },
      { label: "Administration and operations", href: "/services/operations-systems/" },
      { label: "Software and data migration", href: "/solutions/systems-modernisation/" },
      { label: "Business intelligence and reporting", href: "/solutions/management-reporting/" },
      { label: "Payments and financial integration", href: "/solutions/connected-systems/" },
      { label: "AI-assisted operations", href: "/solutions/ai-assisted-admin/" },
      { label: "Documentation and knowledge management", href: "/solutions/knowledge-capture/" },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions/",
    children: [
      { label: "GoHighLevel service business infrastructure", href: "/solutions/service-business-crm/" },
      { label: "Connected business systems", href: "/solutions/connected-systems/" },
      { label: "Marketing-to-revenue systems", href: "/solutions/marketing-to-revenue/" },
      { label: "Management intelligence hub", href: "/solutions/management-reporting/" },
      { label: "Business systems modernisation", href: "/solutions/systems-modernisation/" },
      { label: "AI-assisted administration", href: "/solutions/ai-assisted-admin/" },
      { label: "Knowledge capture", href: "/solutions/knowledge-capture/" },
    ],
  },
  {
    label: "Industries",
    href: "/industries/",
    children: [
      { label: "Trades and home improvement", href: "/industries/trades-home-improvement/" },
      { label: "Property rentals", href: "/industries/property-rentals/" },
      { label: "Home services", href: "/industries/home-services/" },
    ],
  },
  { label: "Our work", href: "/case-studies/" },
  { label: "R&D", href: "/research/" },
  { label: "About", href: "/about/" },
];
