# ASMC editorial voice

Owner direction, 13 December 2026. This is a sales website for a business systems implementation and technical consultancy. It should make people want to work with ASMC, not prepare them for reasons why they shouldn't. Enforced in part by `npm run check:voice` (scripts/check-voice.mjs).

## Positioning

AS Multi-Task Collective (ASMC) is an international business systems implementation and technical consultancy. It builds, integrates and improves the software behind a business's marketing, sales, administration and daily operations:

- CRM implementation and migration
- automation and software integration
- marketing infrastructure: funnels, landing pages, lead capture, tracking and attribution, email and SMS automation, and reporting
- software and data migration
- administration and operations systems
- business intelligence and reporting
- payments and financial systems integration
- AI-assisted operations
- SOPs, documentation and knowledge management
- technical management and ongoing support

GoHighLevel is the flagship implementation platform, not the boundary of the business. The approach is tool-agnostic: ASMC assesses what a business already runs and improves, integrates or replaces it as the requirements dictate. Trade, home-improvement, rental and home-service businesses are a strength and the main examples, but they don't limit who ASMC serves.

Lead with capability. Explain the process afterwards.

## Voice

Write like a technically competent business owner explaining their services to another business owner. The tone is professional, informative, direct and moderately conversational.

- Use conventional headings that say what the section is about, such as "Our implementation process", "CRM implementation and migration" or "Selected projects".
- Let a paragraph develop an explanation. Not every sentence needs to be a marketing line.
- Describe deliverables, systems and business applications concretely.
- Be confident without exaggerating.

Avoid:
- manufactured rhetorical contrasts ("Leads rarely get lost in the marketing. They get lost in the handoffs.")
- slogan fragments and three-part slogans ("Call, scope, build, handover.", "Nothing slips.")
- punchlines, clever metaphors and dramatised ordinary problems ("The records just stop meaning anything.")
- artificially conversational phrasing, and deliberate informality
- announcing honesty or transparency ("described honestly", "we'll say plainly", "we'd rather")
- volunteering limits or what we don't do or promise: "we don't run ads", "we don't guarantee leads", "you're never dependent on us", "if we're not the right fit", "nothing runs unattended". Contractual scope belongs in the proposal and the terms.
- describing ASMC as small, a "practice", or a one-person operation. Don't name a founder or lead, write bylines for a person, or explain who is behind ASMC ("a group of friends", "the name says"). Lead with services, work and proof (owner, fourteen December 2026).
- explaining or justifying the location. The Philippines is a business detail on the About and contact pages, and in the footer. Never name the city or province (owner, 30 December 2026). ASMC covers UK, US and Australian business hours: say that as a fact, not "by arrangement".
- repeated reassurance about who does the work, approvals or permissions on sales pages. Say it once where it's a feature (for example, AI governance and approval controls).

Wording to use:
- "Book a consultation" or "initial consultation", not "free call"
- "demonstration data" or "demonstration environment", not "made-up records" or "sample records"
- "Selected projects", not "Real work, described honestly"
- "Our implementation process", not "Call, scope, build, handover"
- "AI governance and approval controls", not "People approve AI"
- "Request a proposal" where pricing comes up, not repeated pricing explanations

## Facts that stay true (don't change these)

- No client names, campaign names, client cities or names of a client's own software (see `npm run check:claims`).
- Don't invent results, figures, clients, team members, certifications or production deployments. Never say "expert". Publish no prices except the upkeep plan (`OFFER` in `src/data/site.ts`). Publish no atlas count.
- Australia is a market ASMC welcomes. ASMC has no Australian clients yet.
- Implementation status stays accurate. On the solution pages, the badges are: Delivered, Built and tested, In development, Built to order. Don't describe a tested or demonstration build as a live client deployment.
- Case studies describe completed work in the past tense. Don't claim ongoing client work unless the record says it's ongoing.
- D'Workbench is ASMC's own product, launched on this website by the owner's direction (30 December 2026): no alpha or beta wording. Trades is available now. Retail, salon and restaurant say "Launching next" until each is live in the product (`live` in `src/data/dworkbench.ts`). ASMC runs its own enquiries and bookings on it. Claim no customers and publish no price.
- Campaign management (running ad campaigns) isn't advertised as a service until Aaron confirms it. Don't publish a blanket statement excluding it either: describe the marketing infrastructure ASMC builds.
- British English.

The terms and privacy pages are legal documents. They may state limits plainly.
