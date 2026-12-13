// Page registry entries for the free trade estimator: /estimator/ and one page per trade.
// DRAFT COPY: titles, descriptions and hero lines are placeholders for ChatGPT's approved copy
// (docs/COMMERCIAL-CONSTITUTION.md). Facts in them come from the trade profiles.
import { PROFILES } from "../estimator/profiles.js";

export interface EstimatorTrade { id: string; name: string; industry: string; example: string; measure?: unknown }
export const TRADES = PROFILES as EstimatorTrade[];

const small = new Set(["and", "or", "of", "the", "a", "to"]);
const titleCase = (s: string) => s.split(" ").map((w, i) => (i && small.has(w) ? w : w[0].toUpperCase() + w.slice(1))).join(" ");

export const estimatorHub = {
  path: "/estimator/",
  title: "Free Trade Estimator: Price a Job and Download a PDF",
  description: `Free estimate calculator for ${TRADES.length} trades. Pick your trade, sketch the job in 3D, add your own prices and download a professional PDF estimate.`,
  og: { kicker: "Free tool", title: "Free trade estimator" },
};

export const estimatorTradeMeta = (t: EstimatorTrade) => ({
  path: `/estimator/${t.id}/`,
  title: `${titleCase(t.name)} Estimate Calculator`,
  description: `Free ${t.name.toLowerCase()} estimator. ${t.example} Add your prices${t.measure ? ", sketch it in 3D" : ""} and get a PDF estimate.`,
  og: { kicker: "Free trade estimator", title: `${t.name} estimator` },
});
