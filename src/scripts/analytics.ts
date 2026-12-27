// Google Analytics, only after the visitor accepts it. Until then nothing is loaded from Google and
// no cookie is set. The choice is kept in this browser and can be changed from any
// [data-consent-open] control (footer and privacy page).
// Events never carry what somebody typed: only which form, and which page.
import { ANALYTICS, DWORKBENCH } from "../data/site";

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

const CHOICE = "asmc-analytics";
/** Set to "1" in a browser to try this away from the live site. Its visits are marked as test traffic. */
const TESTING = "asmc-analytics-test";

const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const testing = read(TESTING) === "1";
const allowed = Boolean(ANALYTICS.id) && (location.hostname === ANALYTICS.host || testing);
const banner = document.getElementById("consent");
let openedFrom: HTMLElement | null = null;
let loaded = false;

function load() {
  if (loaded || !allowed) return;
  loaded = true;
  // An earlier Decline on this page switched the tag off; without this, Accept would count nothing until the next page.
  (window as unknown as Record<string, boolean>)[`ga-disable-${ANALYTICS.id}`] = false;
  window.dataLayer = window.dataLayer || [];
  // gtag.js reads the arguments object itself, so this can't be an arrow function with rest arguments.
  window.gtag = function () {
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("js", new Date());
  window.gtag("config", ANALYTICS.id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    ...(testing ? { debug_mode: true } : {}),
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ANALYTICS.id}`;
  document.head.append(script);
}

const track = (event: string, details: Record<string, string>) => {
  if (loaded) window.gtag?.("event", event, { page_path: location.pathname, ...details });
};

/** Stops Google Analytics at once, then clears its cookies. In that order: a running tag writes its cookie again as the page closes. */
function forget() {
  (window as unknown as Record<string, boolean>)[`ga-disable-${ANALYTICS.id}`] = true;
  for (const pair of document.cookie.split(";")) {
    const name = pair.split("=")[0].trim();
    if (!/^_ga(_|$)/.test(name)) continue;
    for (const domain of ["", `; domain=${location.hostname}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
  }
}

function choose(answer: "yes" | "no") {
  try {
    localStorage.setItem(CHOICE, answer);
  } catch {
    // Storage is blocked: the choice holds for this page only.
  }
  if (banner) banner.hidden = true;
  openedFrom?.focus();
  openedFrom = null;
  if (answer === "yes") load();
  else stop();
}

function stop() {
  forget();
  // A script that is already running can't be taken back out, so start the page again without it.
  if (loaded) location.reload();
}

if (allowed) {
  const choice = read(CHOICE);
  if (choice === "yes") load();
  else if (choice === "no") forget();
  else if (banner) banner.hidden = false;
}

// The answer may change in another tab, or while this page waits behind the Back button.
const recheck = () => {
  const choice = read(CHOICE);
  if (loaded && choice === "no") stop();
  else if (!loaded && choice === "yes") {
    if (banner) banner.hidden = true;
    load();
  }
};
window.addEventListener("storage", recheck);
window.addEventListener("pageshow", recheck);

document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;
  const answer = target.closest<HTMLElement>("[data-consent]")?.dataset.consent;
  if (answer === "yes" || answer === "no") return choose(answer);
  const opener = target.closest<HTMLElement>("[data-consent-open]");
  if (opener && banner) {
    openedFrom = opener;
    banner.hidden = false;
    banner.querySelector("button")?.focus();
    return;
  }
  if (target.closest('a[href^="mailto:"]')) track("email_click", {});
});

// D'Workbench says so when a form has really been taken in. A frame merely loading again is not
// proof: the calendar also reloads to show times, and a form reloads to show a mistake.
window.addEventListener("message", (event) => {
  if (event.origin !== DWORKBENCH || event.data?.type !== "dworkbench:sent") return;
  const frame = [...document.querySelectorAll<HTMLIFrameElement>("[data-lead-form] iframe")].find(
    (one) => one.contentWindow === event.source,
  );
  const form = frame?.closest<HTMLElement>("[data-lead-form]")?.dataset.leadForm;
  if (form) track(form === "booking" ? "booking_made" : "enquiry_sent", { form });
});
