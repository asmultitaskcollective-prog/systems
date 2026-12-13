export const DISCOVERY_VERSION = "asmc-discovery-1";
export interface DiscoveryAnswers {
  industry: string; team: string; goal: string; tools: string[]; areas: string[];
  spreadsheet?: string; crm?: string; marketing?: string; approach?: string;
}
export function discussionPriorities(a: DiscoveryAnswers): string[] {
  const priorities = new Set<string>();
  if (a.tools.includes("Spreadsheets")) priorities.add("Map spreadsheet dependencies, rules and ownership before changing anything.");
  if (a.tools.includes("CRM / job software") || a.tools.includes("ERP / accounting")) priorities.add("Inspect the current configuration and integration options before considering replacement.");
  if (a.areas.includes("Enquiries and quotes") || a.goal === "Manage leads") priorities.add("Trace one enquiry through capture, first reply, quote follow-up and the point where chasing stops.");
  if (a.areas.includes("Marketing and attribution") || a.tools.includes("Marketing tools") || a.goal === "Manage leads") priorities.add("Map lead sources, consent, follow-up and attribution against actual bookings and enquiries.");
  if (a.areas.includes("Duplicate entry") || a.goal === "Connect systems") priorities.add("Identify the source of truth and check how duplicate entry could be removed safely.");
  if (a.areas.includes("Scheduling and handovers") || a.areas.includes("Reporting and ownership")) priorities.add("Give each handoff an owner, next action, due date and exception path.");
  if (a.areas.includes("Finance, HR or payroll")) priorities.add("Keep finance, HR and payroll in a separate restricted scope with appropriate specialist review.");
  if (a.areas.includes("Integration or migration") || a.goal === "Explore migration") priorities.add("Compare retaining, integrating and migrating the current setup, including testing, training and rollback.");
  if (!priorities.size) priorities.add("Walk through one recent piece of work and clarify the main goal before choosing a tool.");
  return [...priorities];
}
export const OPTIONS = [
  { name: "Retain and improve", detail: "Keep what works. Clarify ownership, clean up configuration and test a small change first." },
  { name: "Extend and connect", detail: "Connect existing tools where a reliable integration can remove a proven handoff problem." },
  { name: "Migrate if justified", detail: "Consider replacement only when the gap, cost, data dependencies and transition risk justify it." },
];
