# ASMC commercial website constitution

Adopted 14 December 2026, from the owner's Commercial Website Recovery Directive. This document governs the public website. Where `docs/VOICE.md`, `docs/DECISIONS.md` or `docs/SEO.md` conflict with it on tone, structure or purpose, this document wins. Their factual-accuracy rules still apply.

## What the site is

A commercial agency website. Its job is to generate qualified enquiries, establish credibility, and turn visitors into consultations.

It is not a technical portfolio, an internal knowledge base, a research publication, software documentation or a risk disclosure.

| The Working Library (personal site) | ASMC (this site) |
| --- | --- |
| Demonstrates expertise | Sells expertise |
| Documents methods | Sells business outcomes |
| Explains technical limits | Builds commercial confidence |
| Shows the development journey | Shows what clients receive |
| Educates readers | Converts prospects |
| Evidence first | Customer needs first |
| A personal professional identity | A commercial agency identity |

The accuracy standard carries over from the Library. The editorial tone does not.

## Positioning

**Decided by the owner only.** No change to positioning, services or offers without the owner's explicit go.

- Today the site sells CRM, GoHighLevel, automation, marketing infrastructure, reporting and operations systems for service businesses in the UK and the US, and welcomes Australian businesses. It also sells Shopify to small shops: build, take over or run (added in the 24 December 2026 refresh, on the owner's go to publish it).
- Proposed, not yet decided: a business growth, technology and operations agency, with three pillars:
  - Growth: marketing, websites, SEO, lead generation and funnels.
  - Technology: CRM, automation, AI, integrations and development.
  - Operations: administration, staffing, documentation and business support.
- Present ASMC as a global service provider. Never as only a Philippine outsourcing agency, a low-cost labour provider or an individual freelancer.
- Market only services that are ready to deliver today. Planned services are not shown as available.

## Copy

**Write like this:**
- With commercial confidence. Lead with the customer's problem and the outcome they want.
- Direct, natural and persuasive. Every heading means something on its own.
- Technical detail sits under the commercial message, never in front of it.

**Never:**
- Disclaimers, qualifications or defensive wording in sales copy. Contractual scope belongs in proposals, terms, statements of work and FAQ answers to real questions.
- Explaining what ASMC can't or won't do, unless it answers a real customer question.
- Inside-out copy: our method, governance, approval controls or implementation philosophy as the selling point.
- Explaining who is behind ASMC, personal names, founder framing or bylines. Names belong to the portfolio.
- Generic AI-written corporate prose.

| Not this | This |
| --- | --- |
| We help identify whether automation is appropriate. | Automate repetitive work and get your time back. |
| Where implementation is feasible… | We build around your business. |
| Our approach is designed to support… | Keep your business running smoothly. |
| We do not prescribe a specific technology. | We work with the technology that's right for you. |
| Engagements are subject to agreed scope. | Built around what your business needs. |
| We assess whether we are the right fit. | Let's find the right solution for your business. |

**Facts (unchanged):** never invent clients, testimonials, results, accreditations, team sizes or capabilities. Clients are never named. No prices unless the owner authorises them. Being accurate doesn't mean every statement needs a disclaimer.

## Design

- It should look like an established, contemporary, multidisciplinary agency. That means strong type, clear hierarchy, deliberate imagery, generous space and prominent conversion points.
- **Avoid:** dashboard-style layouts, too many cards, decorative badges, an eyebrow label over every heading, documentation-style pages and explanatory panels.
- Each page is designed for its own commercial purpose, not stamped from one template.

## Conversion

Every public page answers five questions:

1. Who is this for?
2. What problem does it solve?
3. What does the customer receive?
4. Why trust ASMC?
5. What should they do next?

The primary conversion is a consultation or a qualified enquiry. Keep the existing CRM embeds, attribution, analytics and forms working.

## Who does what

| Area | Owner |
| --- | --- |
| Business strategy, positioning, which services are sold | Aaron |
| Copy and editorial direction | ChatGPT, approved by Aaron |
| Customer journey, conversion and design direction | Aaron with ChatGPT |
| Building it in this repository, technical testing | Claude |
| Commercial quality check | ChatGPT and Aaron |
| Approval to publish | Aaron |

Claude does not write new marketing copy or make positioning decisions on its own. It builds the approved copy and design, flags any line that breaks the facts rules, and tests.

## How work runs

Work happens on the `recovery/commercial-website` branch. Nothing goes to production (a merge to `main` publishes the live site) without the owner's explicit go.

| Step | State |
| --- | --- |
| 1. Inventory every public route | Done 14 December 2026: `docs/audit/commercial-inventory.md` (`npm run audit:commercial`) |
| 2. Identify copy, design, positioning and conversion failures | Done 14 December 2026: `docs/audit/2026-12-14-commercial-audit.md` |
| 3. Compare the content with the commercial objectives | In the audit |
| 4. Settle the sitemap and service list | Waiting for the owner's positioning decision |
| 5. Homepage content hierarchy | Waiting for step 4 |
| 6. Shared visual and editorial standards | This document; visual spec waiting for design direction |
| 7. Revised page copy for review | ChatGPT, after steps 4 and 5 |
| 8. Build the approved changes on the recovery branch | Claude |
| 9. Check desktop and mobile | Claude |
| 10. Check navigation, forms, SEO, analytics and CRM embeds | Claude: the `check:*` scripts plus a walk-through |
| 11. A preview with a full change summary | Claude, for the owner's go |

Success means a commercially persuasive, working agency website, not a full explanation of how the agency operates.
