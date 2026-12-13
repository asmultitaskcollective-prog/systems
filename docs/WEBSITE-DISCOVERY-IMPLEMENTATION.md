# ASMC website discovery — implementation checkpoint

13 December 2026. Scope: website experience, with existing GHL routes preserved.

## Source and delivered scope

Primary Notion specification: [ASMC Lead Generation — Prototype, Customer Profiles & Targeting](https://app.notion.com/p/434e8a12c08c813fbf6fe3722477cb5f), sections 19–21. Website record: [ASMC Website](https://app.notion.com/p/412e8a12c08c81bca93dd772608b4143).

Implemented in the existing `/health-check/` funnel:

- Four progressive steps: business/goal, systems, gaps, priorities/timing.
- Required industry, team and goal; all other inputs optional, unknown estimates preserved.
- Back/edit/reset, conditional spreadsheet/CRM/marketing fields, stale branches cleared and excluded.
- Optional searchable daily software inventory across 15 categories, including purpose via free text. No credentials or uploads requested.
- Deterministic preliminary brief: supplied facts, discussion priorities and retain/integrate/migrate options. No score, invented savings or automatic vendor recommendation.
- Local JSON download. No storage, answer-bearing URL, API call, LLM or CRM submission from the questionnaire.
- Separate existing written-review form and booking CTA; explicitly no automatic transfer of private answers.
- Synthetic, interactive four-stage workflow walkthrough on home and the speed-to-lead demo case study. All sample context labelled fictional; no client records.

The earlier uncommitted QuickReview component and intake/workflow prototype files were present before this work. They remain on disk; this UI replaces the worksheet slot with SystemsDiscovery. No unrelated prototype is being represented as production-ready.

## Validation

- Astro type check: 0 errors, warnings or hints.
- Production build and SEO checks (32 pages / 30 sitemap URLs).
- Four deterministic recommendation tests: `node --test scripts/discovery.test.mjs` (Node 24 TypeScript stripping).
- Headless Playwright against built static files with production-style CSP: required fields, full/minimal paths, Back retention, conditional clearing/omission, inventory search, escaping, download, edit/reset, unknowns, keyboard focus, 390px no overflow, walkthrough controls and no-JavaScript fallback. Third-party embeds blocked; no real GHL submission or booking.
- QA runner and screenshots in Management `output/seo-tracking-20261213/asmc-website-*` and `asmc-*-*.png`. Test delivery intercepts local built files because sandbox loopback did not respond; it is frontend validation, not deployment or GHL integration evidence.

## Remaining Notion requirements

1. Dedicated secure health-check backend: schema/enums, length validation, rate limiting, idempotency, durable receipt, one project enquiry and one review task. Existing pilot/hiring/nurture routes must stay untouched until an isolated replay/failure test passes.
2. Explicit optional contact stage and consent context, approved retention, then actual acknowledgement and internal review/AI draft. Current preview intentionally collects no contact details.
3. Reconcile first/latest attribution and opaque appointment mapping with real GHL records. No answer values in analytics.
4. Rich per-tool inventory metadata and optional voice input. Voice deferred; existing CSP/Permissions-Policy blocks microphone and no privacy/security setting was changed.
5. Source-linked Blueprint generator and cost/capacity calculator need verified structured inputs. The walkthrough is illustrative, not a full generator or verified vendor implementation.
6. Domain purchase, named testimonials and personal headshot require owner inputs. No invented assets or claims added.

## Release and recovery

Review the diff and browser evidence before production rollout. No form IDs, workflows, calendars, data permissions or paid tools changed. Keep existing `assetsInlineLimit: 0` so Astro emits scripts externally under the current CSP. Reverting the website change restores the former page; no records or backend migration need undoing.
