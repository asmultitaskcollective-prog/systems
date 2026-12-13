# Solution showcases: sources for every status

The seven showcases under `/solutions/` come from `src/data/showcases.ts`. Each layer carries a
status badge. This file says where each badge comes from, so a reviewer can check it. Records
named here are internal: never copy client names or settings from them onto the site.

## Status meanings

| Badge | Means | Minimum evidence |
| --- | --- | --- |
| Delivered | Built for clients in real projects, or running in ASMC's own business | A completed or ongoing client project, or ASMC's own live system |
| Built and tested | Built and tested end to end, ready to deploy | A test report with pass results |
| In development | Our own product or feature, still being developed | D'Workbench, or a feature switched off for now |
| Built to order | Platform mapped and design ready; built to your requirements | A platform atlas or design note |

Owner correction, 13 December 2026: rebuilds and migrations, such as the installer's move into GoHighLevel, are delivered work, not prototypes. The owner confirmed these projects:
- the US sunroom company: a full end-to-end GoHighLevel build, using Zapier more than n8n
- the UK rentals company: an actual GoHighLevel build
- the UK installer: a migration between two trade job-management systems
- a payments company: a knowledge-capture project
- D'Workbench: the owner's own ERP

Client names, the rentals campaign name and its city stay off the site.

## Sources (internal, December 2026)

Current badges, after the owner's corrections and the independent review on 13 December 2026:
- **Delivered:** GoHighLevel CRM, forms, pipelines, booking, calls and SMS (the US sunroom build), delivery stages, source tracking and channel reporting (the UK rentals build), the daily exceptions summary (the UK installer), the migration steps (the move between job-management systems), knowledge base and SOP writing (the payments knowledge base), and supervised AI checks.
- **Built and tested:** quotes and deposits (payments not connected), least-privilege API connections, supplier-problem alerts, the n8n error watch and scheduled refresh, and AI-ready answers.
- **In development:** D'Workbench, and the AI enquiry sorter (its AI step is off).
- **Built to order:** accounting and payment connections, Power BI analysis, ad-platform conversion feedback, and keeping a knowledge base current as a routine.

The history below uses the original labels (In real use, Prototype, Proposed, Researched). It is kept as the record.

- **GoHighLevel pipelines, workflows, booking, quotes and deposits (Built and tested):** the GHL Map lab test report: 19 scenarios with demonstration customers, every gap fixed and retested, 10 and 11 December 2026. Phone, SMS, Stripe, Xero, the sending domain and Google reviews were **not** connected, so the call and message and finance layers are Proposed.
- **Website forms into the CRM (In real use):** ASMC's own GoHighLevel CRM ("ASMC on GHL — CRM set-up, tests and change log"), live since 11 December 2026.
- **n8n flows (Built and tested):** error alert, lead intake with clean-up and dedupe, the daily stuck-jobs digest, and the purchase-order alert. All were tested on test data only ("Where it stands, Fri 11 Dec"). The AI enquiry sorter works, but its AI step is switched off, so it is a Prototype.
- **Daily exceptions summary (In real use):** the UK installer case study's daily end-of-day summary (ongoing engagement).
- **Source tracking (Built and tested):** the UK property rentals engagement (self-reported, softened) and the speed-to-lead demo. Paid-ads attribution and ad-platform feedback are Proposed: paid ads are a learning area, and ASMC does not run ads.
- **Discovery, process maps, recommendations and documentation (In real use):** the installer, roofing and home-improvement engagements, and the manuals and change logs written for them.
- **Supervised AI checks, the approval queue and the audit trail (In real use):** the "Supervised AI work with a UK installer" case study.
- **D'Workbench (Prototype):** an alpha, shown on practice data.
- **Power BI, ServiceTitan, SAP, Salesforce and Meta Ads Manager atlases (Researched):** reference atlases in Notion's Work area, December 2026. An atlas is research, not mastery.

## Rules

- Interface previews use demonstration records and are labelled "demonstration data" (see docs/VOICE.md).
- No client names, campaign names, cities or a client's own software names (`npm run check:claims` fails on them).
- Australia is a market we welcome, never one with past clients (also checked).
- Don't publish a count of atlases until the owner confirms it.
- Before raising a badge, add its new source here.
