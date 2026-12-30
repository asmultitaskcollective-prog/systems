// Descriptive platform marks. Keep text visible and logos decorative for screen readers.
const logos = {
  "D'Workbench": "dworkbench.svg",
  "GoHighLevel": "gohighlevel.png",
  "Salesforce": "salesforce.png",
  "Keap": "keap.svg",
  "n8n": "n8n.svg",
  "Zapier": "zapier.svg",
  "Make": "make.svg",
  "Google Apps Script": "apps-script.svg",
  "Looker Studio": "looker-studio.png",
  "Google Analytics 4": "ga4.svg",
  "Meta": "meta.svg",
  "Supabase": "supabase.svg",
  "Excel": "excel.svg",
  "Google Sheets": "google-sheets.svg",
  "Xero": "xero.svg",
  "Notion": "notion.svg",
  "Power BI": "power-bi.svg",
  "SAP": "sap.svg",
  "Google Workspace": "google-workspace.svg",
  "Obsidian": "obsidian.svg",
  "Claude": "claude.svg",
  "ChatGPT": "openai.svg",
  "Codex": "openai.svg",
} as const;

const aliases: Record<string, keyof typeof logos> = {
  "Salesforce Sales Cloud": "Salesforce",
  "Meta lead forms": "Meta",
  "Meta Ads Manager": "Meta",
};

export const homePlatforms = [
  "D'Workbench", "GoHighLevel", "Salesforce", "Keap", "n8n", "Zapier", "Make", "Google Apps Script", "Looker Studio",
  "Google Analytics 4", "Meta lead forms", "Supabase", "Excel", "Google Sheets", "Xero", "Notion",
];

export function platformLogo(platform: string) {
  const key = aliases[platform] ?? (Object.keys(logos) as (keyof typeof logos)[]).find((name) =>
    platform === name || (["GoHighLevel", "Claude", "D'Workbench"].includes(name) && (platform.startsWith(name + " ") || platform.startsWith(name + ",")))
  );
  return key ? "/platform-logos/" + logos[key] : undefined;
}
