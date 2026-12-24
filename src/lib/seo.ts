// JSON-LD builders. One Organization entity (#organization) is defined on every page and
// referenced by @id everywhere else. No founder Person: ASMC is presented as a collective
// (owner, 14 December 2026).
// Rules: markup only describes what is visible on the page; no ratings or reviews.
import { SITE } from "../data/site";
import type { QA } from "../data/services";

export const abs = (path: string, site: URL | undefined) => new URL(path, site).href;

export function baseGraph(site: URL | undefined) {
  const origin = abs("/", site);
  return [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${origin}#organization`,
      name: SITE.name,
      alternateName: [SITE.short, SITE.facebookName],
      url: origin,
      logo: abs("/logo-512.png", site),
      image: abs("/og/home.png", site),
      email: SITE.email,
      description:
        "Business systems implementation and technical consultancy: CRM and GoHighLevel implementation, automation and integration, marketing infrastructure, migration and reporting for service businesses, and Shopify for shops.",
      slogan: "Every enquiry answered. Every job followed through.",
      address: { "@type": "PostalAddress", addressLocality: "Valencia City", addressCountry: SITE.country },
      areaServed: SITE.areaServed.map((name) => ({ "@type": "Country", name })),
      knowsAbout: [
        "Customer relationship management",
        "GoHighLevel",
        "Shopify",
        "Workflow automation",
        "Speed to lead",
        "Marketing automation",
        "Sales pipeline design",
        "CRM migration",
        "Standard operating procedures",
        "Trade and home-improvement operations",
        "Property rental and letting CRM",
      ],
      sameAs: [SITE.facebook, SITE.linkedin, SITE.youtube, SITE.instagram, SITE.tiktok, SITE.x],
    },
    {
      "@type": "WebSite",
      "@id": `${origin}#website`,
      url: origin,
      name: SITE.name,
      alternateName: SITE.short,
      publisher: { "@id": `${origin}#organization` },
      inLanguage: "en",
    },
  ];
}

export function webPage(site: URL | undefined, path: string, title: string, description: string, crumbs: { name: string; path: string }[]) {
  const origin = abs("/", site);
  const url = abs(path, site);
  const nodes: object[] = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      isPartOf: { "@id": `${origin}#website` },
      about: { "@id": `${origin}#organization` },
      primaryImageOfPage: abs(`/og/${path.replace(/^\/|\/$/g, "").replace(/\//g, "-") || "home"}.png`, site),
      inLanguage: "en",
    },
  ];
  if (crumbs.length > 1) {
    nodes.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path, site) })),
    });
  }
  return nodes;
}

export function faqPage(site: URL | undefined, path: string, items: QA[]) {
  return {
    "@type": "FAQPage",
    "@id": `${abs(path, site)}#faq`,
    mainEntity: items.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
  };
}

export function service(site: URL | undefined, path: string, name: string, description: string, serviceType: string, audience: string) {
  const origin = abs("/", site);
  return {
    "@type": "Service",
    "@id": `${abs(path, site)}#service`,
    name,
    serviceType,
    description,
    url: abs(path, site),
    provider: { "@id": `${origin}#organization` },
    areaServed: SITE.areaServed.map((n) => ({ "@type": "Country", name: n })),
    audience: { "@type": "BusinessAudience", audienceType: audience },
  };
}

export function itemList(site: URL | undefined, path: string, items: { name: string; path: string }[]) {
  return {
    "@type": "ItemList",
    "@id": `${abs(path, site)}#list`,
    itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, url: abs(x.path, site) })),
  };
}

export function article(site: URL | undefined, path: string, headline: string, description: string, published: string) {
  const origin = abs("/", site);
  return {
    "@type": "BlogPosting",
    "@id": `${abs(path, site)}#article`,
    headline,
    description,
    datePublished: published,
    dateModified: published,
    author: { "@id": `${origin}#organization` },
    publisher: { "@id": `${origin}#organization` },
    mainEntityOfPage: { "@id": `${abs(path, site)}#webpage` },
    image: abs(`/og/${path.replace(/^\/|\/$/g, "").replace(/\//g, "-")}.png`, site),
    inLanguage: "en",
  };
}
