# Keyword and topic-cluster plan

Written fourteen December 2026. This plan sets out which searches the ASMC site should win, which page answers each one, and which articles to write next, in order. It follows `docs/SEO.md` (what is built and which tactics are ruled out) and `docs/VOICE.md` (how the copy is written).

## Status of the evidence

- **Search volumes aren't measured yet.** The site isn't verified in Google Search Console or Bing Webmaster Tools, and no keyword tool is connected. The terms below are chosen for buying intent and for fit with work ASMC has delivered, not for measured volume.
- **What was checked:** Google results for four sample searches on fourteen December 2026 (sources at the end). The findings are in the cluster notes below.
- **Review this plan after 90 days of Search Console data.** Keep the terms that earn impressions, drop the ones that don't, and add the queries people actually used to find the site.

## Rules for every page in this plan

- One page per topic. No near-identical pages per city or per trade (doorway pages, ruled out in `docs/SEO.md`). At most one trade-specific article, never one per trade.
- Buying intent first: searches made by someone choosing a provider or a system ("GoHighLevel setup service", "CRM migration service"), then the questions they ask just before choosing ("what to map before a CRM migration").
- No prices, no "cheap" or "cost" pages. Where cost comes up, explain what decides the scope and point to "Request a proposal".
- No "near me" terms. ASMC works remotely with UK and US businesses, welcomes Australian businesses, and has no local premises to rank.
- No client names, client cities or a client's own software, so no "[client's software] alternative" or "[client's software] to GoHighLevel" pages. `npm run check:claims` enforces this on the built site.
- Write guides from delivered work. Don't claim a build that wasn't done. For example, the US roofing work was a short automation engagement that moved a spreadsheet-based set-up towards one system; there is no GoHighLevel roofing case study, so no page may imply one. Likewise, the UK installer's GoHighLevel rebuild was tested on demonstration data, so no page may say live data was migrated into GoHighLevel.
- Guidance articles with no delivered build behind them (marked *design guidance* below) must say what to consider and how to decide, and must not describe it as work ASMC has done.
- No bylines or named authors (VOICE.md). Never "expert".

## The five clusters

Each cluster has a pillar page that targets the main buying-intent terms, supporting articles that answer the questions around it, and a case study as proof. Every supporting article links up to its pillar, across to one case study, and to one related article. Vary the link wording naturally. Pages already link to 31 to 39 other pages each, so no extra internal-linking work is needed; earning links from other sites (`docs/SEO.md` step 5) still is.

### 1. GoHighLevel implementation

- **Pillar:** `/services/gohighlevel/`, with `/solutions/service-business-crm/` as the visual showcase.
- **Target terms:** GoHighLevel implementation, GoHighLevel setup service, GoHighLevel agency for trade businesses, GoHighLevel management service, GoHighLevel audit.
- **Existing support:** `/insights/gohighlevel-audit-checklist/`, `/case-studies/us-home-improvement/`, `/case-studies/uk-property-rentals/`, `/case-studies/uk-installer-migrations/`, `/case-studies/speed-to-lead-demo/`.
- **What the results show:** searches for GoHighLevel with a trade (for example roofing) return mostly freelance gig listings and short guides. A detailed, well-structured page has room to rank. The guides also stress that GoHighLevel doesn't replace a production job-management system, which matches ASMC's "after the job is won" angle.
- **New articles:**
  - Moving a roofing business from spreadsheets to one system (the one trade-specific article; from the US roofing engagement)
  - GoHighLevel and a job-management system: what each should own
  - GoHighLevel snapshots or a custom build: how to decide (*design guidance*; needs Aaron's input before drafting)

### 2. CRM and systems migration

- **Pillar:** `/services/crm-implementation/`, with `/solutions/systems-modernisation/` as the showcase.
- **Target terms:** CRM migration service, CRM data migration for small businesses, GoHighLevel rebuild and migration planning, move from spreadsheets to a CRM.
- **Existing support:** `/case-studies/uk-installer-migrations/`.
- **What the results show:** "migrate to GoHighLevel" is crowded with gig listings that promise speed. A page explaining field mapping, reconciliation and staged cut-over stands apart. "Spreadsheets to CRM" is dominated by Salesforce, HubSpot and Zoho guides written for sales teams. The winnable angle is the trade-business version: owners running the business from spreadsheets and WhatsApp chats (Aaron's direction, thirteen December 2026). Treat WhatsApp as a common starting point, not as a delivered WhatsApp integration.
- **New articles:**
  - Moving a trade business from spreadsheets and WhatsApp to one system
  - CRM migration checklist: what to map and reconcile before you move
  - What decides how long a CRM migration takes (no prices or fixed timescales)

### 3. Automation and software integration

- **Pillar:** `/services/workflow-automation/`, with `/solutions/connected-systems/` as the showcase.
- **Target terms:** business automation services, n8n automation for small businesses, Zapier and Make setup, GoHighLevel integration, connect GoHighLevel to accounting software.
- **Existing support:** `/insights/zapier-make-or-n8n/`, `/case-studies/us-home-improvement/` (Zapier), `/case-studies/uk-installer-migrations/` (n8n).
- **New articles:**
  - Connecting GoHighLevel to accounting software: what to sync and what to leave alone (*design guidance*; the accounting layer is "Built to order" on `/solutions/connected-systems/`)
  - The first five automations a trade business should build

### 4. Marketing infrastructure and lead response

- **Pillar:** `/services/speed-to-lead/` (titled "Marketing infrastructure"). Target terms: marketing infrastructure, funnels and lead capture, lead response automation, Meta lead forms to CRM.
- **Showcase:** `/solutions/marketing-to-revenue/`. Target terms: lead source tracking, track which ads produce paid jobs.
- **Speed to lead:** `/insights/speed-to-lead-first-hour/` carries "speed to lead" and "speed-to-lead automation".
- **Existing support:** `/insights/speed-to-lead-first-hour/`, `/case-studies/uk-property-rentals/`, `/case-studies/speed-to-lead-demo/`.
- **New article:**
  - Tracking which ads produce paid jobs, not just enquiries

### 5. Operations, reporting and knowledge

- **Pillar:** `/services/operations-systems/`, with `/solutions/management-reporting/`, `/solutions/knowledge-capture/` and `/solutions/ai-assisted-admin/` as its showcases.
- **Target terms:** KPI dashboard for a service business, management reporting for trade businesses, SOP writing service, knowledge base setup, AI-assisted administration.
- **Existing support:** `/insights/crm-after-won/`, `/case-studies/uk-glazing-installer/`, `/case-studies/payments-knowledge-base/`, `/case-studies/ai-operations-pilot/`.
- **New articles:**
  - What to put on a weekly dashboard for a trade business
  - Writing SOPs a team will use: structure, ownership and review

## Industry terms

These belong on the existing industry pages, not on new pages:

| Page | Terms |
|---|---|
| `/industries/trades-home-improvement/` | CRM for trade businesses, CRM for home-improvement companies, CRM for roofing companies, CRM for window and door companies |
| `/industries/property-rentals/` | CRM for letting agents, landlord enquiry management, lettings lead follow-up |
| `/industries/home-services/` | CRM for home-service businesses, booking and follow-up automation (no home-service client work yet: articles must not imply any) |

**Leave alone:** "best CRM for window and door installers (UK)". The results are vendor pages, led by a system a past client used, and a fair comparison would have to name it.

## Publishing order

One article a month, as `docs/SEO.md` step 6 sets out. Each one goes into `src/data/insights.ts` and the page registry, links to its pillar, and passes every check before it ships.

1. Moving a trade business from spreadsheets and WhatsApp to one system
2. Moving a roofing business from spreadsheets to one system
3. CRM migration checklist: what to map and reconcile before you move
4. GoHighLevel and a job-management system: what each should own
5. Tracking which ads produce paid jobs, not just enquiries
6. GoHighLevel snapshots or a custom build: how to decide
7. Connecting GoHighLevel to accounting software: what to sync and what to leave alone
8. What to put on a weekly dashboard for a trade business
9. Writing SOPs a team will use: structure, ownership and review
10. The first five automations a trade business should build
11. What decides how long a CRM migration takes

## Before any of this pays off

These come first. They are steps 1 and 2 of Aaron's list in `docs/SEO.md`:

1. Choose and connect the domain. Rankings earned on asmc.pages.dev don't fully carry over to a new domain.
2. Verify the site in Google Search Console and Bing Webmaster Tools, and submit the sitemap. Without them there is no data to measure this plan against.

## Measuring it

- **Search Console, monthly:** impressions and clicks for each pillar's target terms, and the queries that bring people to each new article.
- **AI answers, monthly:** ask ChatGPT, Perplexity and Google "Who builds GoHighLevel systems for trade businesses?" and "Who can migrate a trade business's CRM?", and note whether ASMC is cited (as in `docs/SEO.md` step 8).
- **After 90 days:** update the target terms in this file from the real query data.

## Sources checked on fourteen December 2026

- [GoHighLevel for roofers (Contractor Tool Stack)](https://contractortoolstack.com/guides/gohighlevel-for-roofers/)
- [GoHighLevel setup for contractors (Contractor Tool Stack)](https://contractortoolstack.com/guides/gohighlevel-setup-for-contractors/)
- [GoHighLevel migration (o8 agency)](https://www.o8.agency/services/gohighlevel-migration)
- [Top 7 CRMs for window and door companies (Builder Prime)](https://www.builderprime.com/blog/top-7-crms-for-window-and-door-companies)
- [Spreadsheet vs CRM (Salesforce)](https://www.salesforce.com/blog/small-business/spreadsheet-vs-crm/)
- [Spreadsheets to CRM (Zoho Bigin)](https://zoho.com/bigin/spreadsheets-crm.html)
