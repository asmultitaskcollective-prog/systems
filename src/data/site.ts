// Facts about ASMC used on every page and in structured data.
// Content rules (see docs/DECISIONS.md): every line must be true today. No client names,
// no unverified figures, no certificates, never "expert", and no prices except OFFER,
// which the owner set on 30 December 2026.

export const SITE = {
  name: "AS Multi-Task Collective",
  /** The Facebook Page's name: Meta refuses a capital inside a word, so it reads "ASMultiTask". */
  facebookName: "ASMultiTask Collective",
  facebook: "https://www.facebook.com/profile.php?id=61578736109932",
  facebookGroup: "https://www.facebook.com/groups/2181722675661120",
  linkedin: "https://www.linkedin.com/company/108138408/",
  youtube: "https://www.youtube.com/@ASMulti-TaskCollective",
  instagram: "https://www.instagram.com/asmultitaskcollective/",
  tiktok: "https://www.tiktok.com/@asmultitaskcollective",
  x: "https://x.com/ASMC_dOperator",
  /** The brand line, as on the Facebook Page. */
  tagline: "Business systems, automation and technical implementation for service businesses in the UK, the US and Australia.",
  /** The brand's eyebrow line, as on the Facebook cover. */
  disciplines: "CRM · Automation · Marketing and sales operations",
  short: "ASMC",
  email: "asmultitaskcollective@gmail.com",
  location: "Valencia City, Philippines",
  country: "PH",
  timezone: "UTC+8",
  hours: "Covering UK, US and Australian business hours",
  areaServed: ["United Kingdom", "United States", "Australia"],
  pricing: "Every project is scoped after an initial consultation and set out in a written proposal.",
  status:
    "ASMC is a business systems implementation and technical consultancy working with businesses in the UK and the US and welcoming Australian businesses. Our client work includes home-improvement, trade, roofing and property rental businesses.",
};

/** The one published price: free setup with the monthly upkeep plan (/free-setup/), in US dollars.
 *  Set `open` to false when the five places are taken. */
export const OFFER = { monthly: 275, open: true };

// The enquiry form, booking calendar and health check. They are pages of ASMC's own workspace in
// D'Workbench (Marketing > Forms & booking), so what people send arrives there as a lead. Edit their
// wording there, not here. Empty a url and its page goes back to the plain-email fallback.
// The address must also be allowed by frame-src in public/_headers.
export const DWORKBENCH = "https://prog-dworkbench.vercel.app";
export const FORMS = {
  contact: { url: `${DWORKBENCH}/f/asmc-team/enquiry`, height: 860 },
  // A time is booked the moment it is sent. Its hours and days off are set in D'Workbench, and each
  // visitor sees them in their own time zone.
  booking: { url: `${DWORKBENCH}/book/asmc-team/discovery-call`, height: 1720 },
  health: { url: `${DWORKBENCH}/f/asmc-team/health-check`, height: 960 },
};
/** Where each arrival is counted by source (Marketing > Attribution). Its address must be allowed by connect-src in public/_headers. */
export const VISITS = `${DWORKBENCH}/v/asmc-team`;
/** Google Analytics, loaded only after a visitor accepts it, and only on the live address (src/scripts/analytics.ts).
 *  Property "ASMC website" in the ASMC Google account. Empty the id to turn it off and drop the cookie question. */
export const ANALYTICS = { id: "G-38C2HP5YCE", host: "asmc.pages.dev" };
/** True when any of them is on (drives the privacy wording). */
export const formsOn = Object.values(FORMS).some((form) => form.url);

export const NAV = [
  {
    label: "Services",
    href: "/services/",
    children: [
      { label: "CRM implementation and migration", href: "/services/crm-implementation/" },
      { label: "GoHighLevel implementation", href: "/services/gohighlevel/" },
      ...(OFFER.open ? [{ label: "Free GoHighLevel setup with monthly upkeep", href: "/free-setup/" }] : []),
      { label: "Shopify shops", href: "/services/shopify/" },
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
      { label: "Dental practices", href: "/industries/dental-practices/" },
      { label: "Retail", href: "/industries/retail/" },
    ],
  },
  { label: "Our work", href: "/case-studies/" },
  { label: "R&D", href: "/research/" },
  { label: "About", href: "/about/" },
];
