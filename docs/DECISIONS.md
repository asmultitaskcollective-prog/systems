# Decisions: the ASMC agency site

Written ten December 2026, when the one-page studio site was rebuilt as a full agency site.

## What Aaron decided

| Question | Decision | Why it matters |
|---|---|---|
| Hosting | **Cloudflare Pages** (eleven December 2026), project `asmc` in ASMC's own Cloudflare account, live at https://asmc.pages.dev | Free, allowed for commercial use, and it publishes this repository on every push, so the site went live the same day instead of being rebuilt page by page. The GoHighLevel form and calendar embed on it unchanged. Aaron first chose GoHighLevel's site builder (ten December 2026), then switched once he saw the site still wasn't live. GitHub Pages and Vercel Hobby both bar mainly commercial sites. |
| Domain | **Decide later** | Canonical URLs, the sitemap, JSON-LD and llms.txt all come from one setting, `SITE_URL`. The default, `https://asmcsystems.com`, is a placeholder: it was available on ten December 2026 for $11.90 a year, but it isn't bought. |
| Headline | **"Every enquiry answered. Every job followed through."** | Positions ASMC on the whole path from enquiry to paid job, including the part after "Won" that most GoHighLevel agencies skip. |
| Status | **Open to clients**, no longer a pilot (ten December 2026) | The status line reads "a business systems implementation and technical consultancy working with businesses in the UK and the US" (fourteen December 2026, see No personal framing, below). D'Workbench and the AI operations case are still described as pilots. |
| Branding | **The Facebook Page's branding** (eleven December 2026): teal on dark slate, the "AS" logo in a teal ring, the four-stop path from enquiry to paid, and the name "AS Multi-Task Collective" | One look across Facebook and the site, so the two are recognisably the same business. Details in `docs/HANDBOOK.md`, section 2. |
| Positioning | **Multi-trade, UK, US and Australia** (eleven December 2026) | Aaron: ASMC covers rentals, home improvement, roofers and glazing, not one trade. Australia is a target market: the site welcomes Australian businesses but never claims past Australian clients. Roofing: a short automation engagement with a US roofing and gutter business is mentioned on the trades and about pages, without a case study. Wording is from Aaron's own account (eleven December 2026): he helped bring a set-up built on spreadsheets and separate software into one system, and that work pushed D'Workbench from concept to a real build. No records or figures are invented. Case studies stay unnamed and carry no dates or names of the client's own systems, so a past client never sees their set-up described. |
| Fundamentals | **Security headers, terms, a booking thank-you page, cookieless analytics** (eleven December 2026) | Agency basics found missing in an audit. Cloudflare Web Analytics was chosen because it sets no cookies, so no consent banner is needed. Still waiting on Aaron: domain and email on it, visuals in the case studies, a named testimonial. The ASMC LinkedIn page (https://www.linkedin.com/company/108138408/) was added to the footer and the structured data the same day. |
| Extras | Free health check, the D'Workbench page and an Insights hub | See below. |

Other options offered were Cloudflare (free, already wired into the repo), Vercel Pro ($20 a month per member) and Netlify. The domains checked were `asmcsystems.com`, `asmultitaskcollective.com`, `asmultitask.com`, `asmcops.com` (all $11.90), `asmc.agency` ($5.99, then $27) and `asmc.co` ($123.20). `asmcollective.com`, `asmc.io` and `asmc.co.uk` were taken.

## What this repository is now

1. **The source of truth** for every word, page, title, description and piece of structured data on the ASMC site (`src/data/`).
2. **The live site.** Cloudflare Pages builds it with `npm run build` and publishes `dist/` to https://asmc.pages.dev. See `docs/HANDBOOK.md`, section 3.
3. **The GoHighLevel export** (`npm run ghl`): paste-ready blocks, scoped CSS, structured data and an SEO sheet for each page, kept in case the site ever moves into GoHighLevel. See `docs/GHL-BUILD-GUIDE.md`.

The GitHub Pages site build was removed. Since eleven December 2026, `asmultitaskcollective-prog.github.io/systems/` serves only a redirect to https://asmc.pages.dev (`old-site-redirect/`), so the old pilot page doesn't compete in search.

## Sitemap

| Page | Prototype path | GoHighLevel path |
|---|---|---|
| Home | `/` | `/` |
| Services hub, and six services | `/services/`, `/services/<slug>/` | `/services`, `/services-<slug>` |
| Industries hub, and two industries | `/industries/`, `/industries/<slug>/` | `/industries`, `/industries-<slug>` |
| Case studies hub, and four case studies | `/case-studies/`, `/case-studies/<slug>/` | `/case-studies`, `/case-studies-<slug>` |
| Insights hub, and four articles | `/insights/`, `/insights/<slug>/` | `/insights`, `/insights-<slug>` |
| Process, About, FAQ, Health check, Contact, D'Workbench, Privacy | `/<page>/` | `/<page>` |

GoHighLevel website pages may not support nested paths, so the export flattens them. Run `GHL_PATHS=nested npm run ghl` if the builder accepts nested paths.

Services: CRM implementation and migration, GoHighLevel setup and management, workflow automation, marketing systems and speed to lead, operations systems and managed support. Industries: trades and home improvement first, then home services.

## Content rules (from Aaron's evidence bank)

Every line on the site must be true today.

- **Clients are never named.** They appear as "a UK glazing installer" and "a US home-improvement company". The glazing client is never presented as Aaron's employer.
- **No unverified numbers.** No percentages, hour savings, field counts or job counts. Case studies state what was built and its status, nothing more.
- **No certificates** Aaron doesn't hold, the word "expert" is never used, and "uses ChatGPT" is never a selling point.
- **No personal framing** (owner corrections, fourteen December 2026): the site had become focused on one person and read like the portfolio. His name, the founder box, the founder background and CV, "founded by", bylines and the founder in structured data are all gone, the privacy and terms pages included: names belong to the portfolio. Nothing was written in their place. A first rewrite added "who we are" lines ("a group of friends", "the name says how we work", "we reply personally"), and the owner rejected them as excuse-making: agency sites lead with services, work and proof, not an explanation of themselves. `npm run check:portfolio` and `npm run check:voice` enforce both in CI.
- **Status is stated plainly:** open to clients (no longer a pilot, per Aaron on ten December 2026), with client work so far in trades and home improvement, and D'Workbench an alpha in a shadow pilot. The site never implies a long client list.
- **One published price** (owner, 30 December 2026): free GoHighLevel setup for the first five clients on the $275 a month upkeep plan, at `/free-setup/`. The figures live in `OFFER` in `src/data/site.ts`, and the plan terms on `/terms/#upkeep-plan` were approved the same day. Everything else stays unpriced.
- **No other prices.** "Every project is scoped and quoted after a free call." The earlier proposal (£149 audit, £750 build, £349 a month managed) was not approved and doesn't appear anywhere.
- **Testimonials** are the two owner quotes, anonymised (role and sector only), shown as plain quotes with no star ratings or Review markup.
- **Home services** are newer ground, and the page says so: it explains how the methods apply rather than inventing a case study.

### The D'Workbench honesty pass

The old product page offered "founding partner" terms (a named discount for twelve months, paying from day one), said the product was hosted in London, and listed ChatGPT as a way to connect. All three are gone: there are no published terms or prices, the hosting claim couldn't be checked, and naming ChatGPT broke the evidence-bank rule. The page now says D'Workbench is an alpha in a shadow pilot, isn't for sale, and isn't what ASMC recommends to clients yet.

### Wording that was checked and kept

- "More than ten years in customer support, technical support and payments operations": from the evidence bank's work history (2013 to now).
- Testimonial wording is verbatim from the résumés.
- Case-study build lists come from `src/lib/career.ts` in the Library repo, which is held to the same rules.

## Forms and booking

Update, 23 December 2026: the forms, the health check and the booking calendar are pages of ASMC's own workspace in D'Workbench (`FORMS` in `src/data/site.ts`, shown by `LeadForm.astro`). GoHighLevel is no longer used for them. Campaign tags (`utm_source`, `utm_medium`, `utm_campaign`) are carried from page to page and handed to the form by `src/scripts/lead-source.ts`, with nothing stored in the visitor's browser. The paragraphs below are the history.

Update, eleven December 2026: the contact form and the discovery-call calendar are wired in, and the health check uses a stand-in form until a survey is approved. The IDs and remaining items are in `docs/HANDBOOK.md` (sections 2 and 6).

The contact form, the discovery-call calendar and the health-check survey are GoHighLevel widgets from ASMC's sub-account. The "Set up ASMC in GoHighLevel" session creates them. When their widget URLs exist, paste them into `GHL` in `src/data/site.ts`. Until then, each spot shows a plain-email fallback rather than a fake form. There's no separate form backend.

## Cross-links with The Working Library

- Owner correction, 13 December 2026: the site was pushing visitors to Aaron's personal site too hard. It then mentioned The Working Library once, in passing, on About.
- Owner correction, fourteen December 2026: no links to or mentions of the personal site at all, structured data included (the founder Person and its links are gone). The portfolio may still link to ASMC freely. `npm run check:portfolio` enforces this in CI.
- The Library's `/work/` section should link back to the agency site once the domain exists (a small change in the `library` repo: its services page and footer).
- The Library's `/work/trades-home-improvement/` field guide isn't live yet, so this site links to the trades lab and the glazing note instead.

## Visuals (14 December 2026)

- Owner asked for visuals so the text isn't intimidating, using three.js.
- A three.js scene sits behind the dark hero band and the closing call-to-action band: `flow` (enquiry to paid job), `network` (connected tools) or `layers` (data into reports). `src/data/scenes.ts` picks one per page; privacy and terms get none.
- It is decoration only: hidden from screen readers, never covers a link, loads only when on screen, pauses off screen, draws one still frame for reduced motion, and is skipped without a capable GPU.
- Sections and cards fade up as they scroll in (`src/lib/reveal.ts`). Nothing is hidden without JavaScript, in print, or with reduced motion.
- `astro.config.mjs` sets `assetsInlineLimit: 0`, because the CSP blocks inline scripts and Vite inlines small ones.
- Eyebrow labels were not made louder: the commercial constitution says to avoid them.

## Still to do

The full list of open follow-ups, with who owns each one, is in `docs/HANDBOOK.md`, section 6. The first steps are to choose the domain, finish the GoHighLevel form, calendar and survey, and build the site in GoHighLevel.
