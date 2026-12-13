# Solution showcases: sources for every status

The six showcases under `/solutions/` come from `src/data/showcases.ts`. Each layer carries a
status badge. This file says where each badge comes from, so a reviewer can check it. Records
named here are internal: never copy client names or settings from them onto the site.

## Status meanings

| Badge | Means | Minimum evidence |
| --- | --- | --- |
| In real use | Used in real client work or in ASMC's own business | A live system, or a completed or ongoing engagement on the case-studies page |
| Built and tested | Built in the platform and tested end to end with made-up customers | A test report with pass results |
| Prototype | Working version on practice data, not yet run in a real business | A build or demo that runs, but no real use |
| Proposed extension | Designed and researched, built when a client needs it | A design or research note only |

## Sources (internal, December 2026)

- **GoHighLevel pipelines, workflows, booking, quotes and deposits (Built and tested):** the GHL Map lab test report: 19 scenarios with made-up customers, every gap fixed and retested, 10 and 11 December 2026. Phone, SMS, Stripe, Xero, the sending domain and Google reviews were **not** connected, so the call and message and finance layers are Proposed.
- **Website forms into the CRM (In real use):** ASMC's own GoHighLevel CRM ("ASMC on GHL — CRM set-up, tests and change log"), live since 11 December 2026.
- **n8n flows (Built and tested):** error alert, lead intake with clean-up and dedupe, the daily stuck-jobs digest, and the purchase-order alert. All were tested on test data only ("Where it stands, Fri 11 Dec"). The AI enquiry sorter works, but its AI step is switched off, so it is a Prototype.
- **Daily exceptions summary (In real use):** the UK installer case study's daily end-of-day summary (ongoing engagement).
- **Source tracking (Built and tested):** the UK property rentals engagement (self-reported, softened) and the speed-to-lead demo. Paid-ads attribution and ad-platform feedback are Proposed: paid ads are a learning area, and ASMC does not run ads.
- **Discovery, process maps, recommendations and documentation (In real use):** the installer, roofing and home-improvement engagements, and the manuals and change logs written for them.
- **Supervised AI checks, the approval queue and the audit trail (In real use):** the "Supervised AI work with a UK installer" case study.
- **D'Workbench (Prototype):** an alpha, shown on practice data.
- **Power BI, ServiceTitan, SAP, Salesforce and Meta Ads Manager atlases (Researched):** reference atlases in Notion's Work area, December 2026. An atlas is research, not mastery.

## Rules

- Illustrative screens use made-up records, and are labelled "sample data" and "illustrative".
- No client names, campaign names, cities or a client's own software names (`npm run check:claims` fails on them).
- Australia is a market we welcome, never one with past clients (also checked).
- Don't publish a count of atlases until the owner confirms it.
- Before raising a badge, add its new source here.
