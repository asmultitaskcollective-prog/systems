// Where a visitor came from, kept with them until they send a form. Campaign tags in this page's
// address are carried on its links to other pages of this site, and handed to the enquiry form or
// calendar. The calendar is also told the browser's time zone, to show its times in it. Nothing is stored in the browser, so there is no cookie and nothing to ask consent for.
import { VISITS } from "../data/site";

const TAGS = ["utm_source", "utm_medium", "utm_campaign"];
const here = new URLSearchParams(location.search);
const tags: (readonly [string, string])[] = TAGS.flatMap((name) => {
  const value = here.get(name);
  return value ? [[name, value.slice(0, 120)] as const] : [];
});
// No tag, but another website sent them: its name is the source.
const cameFrom = document.referrer ? new URL(document.referrer).hostname : "";
const arrived = cameFrom !== location.hostname;
if (arrived && cameFrom && !here.has("utm_source")) tags.unshift(["utm_source", cameFrom]);

// One arrival, counted in D'Workbench: where they came from, as a number. Nothing about who.
if (VISITS && arrived && location.protocol === "https:" && !navigator.webdriver) {
  navigator.sendBeacon(VISITS, new URLSearchParams(tags.map((tag) => [...tag])));
}

function tagged(address: string, extra: readonly (readonly [string, string])[]): string {
  const url = new URL(address, location.href);
  for (const [name, value] of extra) if (!url.searchParams.has(name)) url.searchParams.set(name, value);
  return url.href;
}

if (tags.length) {
  document.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((link) => {
    if (link.origin === location.origin && link.pathname !== location.pathname) link.href = tagged(link.href, tags);
  });
}

document.querySelectorAll<HTMLElement>("[data-lead-form]").forEach((form) => {
  const from: (readonly [string, string])[] = [...tags, ["page_url", location.origin + location.pathname]];
  if (form.dataset.leadForm === "booking") from.push(["tz", Intl.DateTimeFormat().resolvedOptions().timeZone]);
  const frame = form.querySelector("iframe");
  const direct = form.querySelector<HTMLAnchorElement>("a[href]");
  if (frame) frame.src = tagged(frame.src, from);
  if (direct) direct.href = tagged(direct.href, from);
});
