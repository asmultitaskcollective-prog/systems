// Runs the real analytics.ts against a small stand-in for the page: npm run test:analytics
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import ts from "typescript";

const ID = "G-TEST";
const HOST = "asmc.pages.dev";
const FORMS = "https://forms.example";
const OFF = `ga-disable-${ID}`;

const source = readFileSync(new URL("../analytics.ts", import.meta.url), "utf8").replace(
  /^import .*data\/site";$/m,
  `const ANALYTICS = { id: "${ID}", host: "${HOST}" }; const DWORKBENCH = "${FORMS}";`,
);
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
});
const code = outputText.replace(/^export \{\};?$/m, "");

function open(choice, hostname = HOST) {
  const store = new Map(choice ? [["asmc-analytics", choice]] : []);
  const heard = {};
  const page = { reloads: 0, scripts: [] };
  class Element {
    constructor(matches) { this.matches = matches; }
    closest(selector) { return this.matches[selector] ?? null; }
  }
  const banner = { hidden: true, querySelector: () => ({ focus() {} }) };
  const frame = { contentWindow: {}, closest: () => ({ dataset: { leadForm: "enquiry" } }) };
  const window = { addEventListener: (type, run) => (heard[type] = run) };
  vm.runInNewContext(code, {
    window,
    Element,
    Date,
    localStorage: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) },
    location: { hostname, pathname: "/contact/", reload: () => page.reloads++ },
    document: {
      cookie: "",
      getElementById: () => banner,
      createElement: () => ({}),
      head: { append: (one) => page.scripts.push(one.src) },
      addEventListener: (type, run) => (heard[type] = run),
      querySelectorAll: () => [frame],
    },
  });
  return {
    page,
    banner,
    window,
    answer: (value) => heard.click({ target: new Element({ "[data-consent]": { dataset: { consent: value } } }) }),
    message: (origin, from, data) => heard.message({ origin, source: from, data }),
    frame,
    events: () => Array.from(window.dataLayer ?? []).map((a) => [...a]).filter((a) => a[0] === "event").map((a) => a[1]),
  };
}

test("nothing loads from Google before an answer", () => {
  const site = open(null);
  assert.deepEqual(site.page.scripts, []);
  assert.equal(site.banner.hidden, false);
});

test("Accept loads Google Analytics and leaves it switched on", () => {
  const site = open(null);
  site.answer("yes");
  assert.equal(site.page.scripts.length, 1);
  assert.notEqual(site.window[OFF], true);
});

test("Accept after an earlier Decline switches it back on, on the same page", () => {
  const site = open("no");
  assert.equal(site.window[OFF], true);
  site.answer("yes");
  assert.equal(site.page.scripts.length, 1);
  assert.notEqual(site.window[OFF], true);
});

test("Decline after Accept switches it off and starts the page again", () => {
  const site = open("yes");
  site.answer("no");
  assert.equal(site.window[OFF], true);
  assert.equal(site.page.reloads, 1);
});

test("a sent form counts once, and only from our own form", () => {
  const site = open("yes");
  const sent = { type: "dworkbench:sent" };
  site.message("https://elsewhere.example", site.frame.contentWindow, sent);
  site.message(FORMS, {}, sent);
  site.message(FORMS, site.frame.contentWindow, { type: "other" });
  assert.deepEqual(site.events(), []);
  site.message(FORMS, site.frame.contentWindow, sent);
  assert.deepEqual(site.events(), ["enquiry_sent"]);
});

test("nothing loads on any other address", () => {
  const site = open("yes", "preview.example");
  assert.deepEqual(site.page.scripts, []);
});
