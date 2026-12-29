// Which three.js motif sits behind each page's hero (src/components/HeroScene.astro).
// flow: an enquiry moving to a paid job. network: connected tools. layers: data into reports.
// Pages not listed get "network"; pages in NONE get no scene.
import type { Variant } from "../lib/hero-scene";

const BY_PATH: Record<string, Variant> = {
  "/": "flow",
  "/services/": "network",
  "/services/crm-implementation/": "flow",
  "/services/gohighlevel/": "flow",
  "/services/speed-to-lead/": "flow",
  "/services/shopify/": "flow",
  "/services/workflow-automation/": "network",
  "/services/operations-systems/": "layers",
  "/solutions/": "layers",
  "/solutions/service-business-crm/": "flow",
  "/solutions/marketing-to-revenue/": "flow",
  "/solutions/connected-systems/": "network",
  "/solutions/systems-modernisation/": "network",
  "/solutions/ai-assisted-admin/": "network",
  "/solutions/management-reporting/": "layers",
  "/solutions/knowledge-capture/": "layers",
  "/industries/": "flow",
  "/case-studies/": "layers",
  "/process/": "flow",
  "/health-check/": "layers",
  "/free-setup/": "flow",
  "/insights/": "layers",
};

const NONE = ["/privacy/", "/terms/"];

export function sceneFor(path: string): Variant | null {
  if (NONE.includes(path)) return null;
  if (BY_PATH[path]) return BY_PATH[path];
  if (path.startsWith("/industries/")) return "flow";
  if (path.startsWith("/case-studies/")) return "layers";
  return "network";
}
