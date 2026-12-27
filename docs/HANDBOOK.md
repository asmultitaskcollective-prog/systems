# Handbook: the standalone ASMC site

This is the one place to start. It covers four things:

- what was built in PR #5
- how the repository is structured
- how the site gets live
- how to run, change and check it

It also lists everything still open.

Read these alongside it:

- `docs/DECISIONS.md`: why things are the way they are.
- `docs/SEO.md`: the SEO detail.
- `docs/GHL-BUILD-GUIDE.md`: building the live site in GoHighLevel, step by step.

Written ten December 2026.

## 1. What was built (PR #5)

[PR #5](https://github.com/asmultitaskcollective-prog/systems/pull/5), branch `agency/full-site`, rebuilt the one-page ASMC site as a full agency site. It was merged on ten December 2026 at its first commit; everything after that reached `main` through [PR #6](https://github.com/asmultitaskcollective-prog/systems/pull/6).

**Pages.** There are 28 pages; 27 are indexable and the 404 is not.

| Section | Pages |
|---|---|
| Core | Home, Process, About, FAQ, Free health check, Contact and book a call, Privacy, 404 |
| Services | Hub, plus CRM implementation, GoHighLevel setup and management, workflow automation, marketing systems and speed to lead, operations systems |
| Industries | Hub, plus trades and home improvement, and home services |
| Case studies | Hub, plus four cases: a UK glazing installer, a US home-improvement company, a speed-to-lead demo, an AI operations pilot. All are anonymised. |
| Insights | Hub, plus four short articles, each pointing to the related ASMC service |
| Product | D'Workbench, described as an alpha in a shadow pilot and not for sale |

The home page headline is "Every enquiry answered. Every job followed through."

**SEO.** This is all generated, so nothing has to be kept in sync by hand:

- a unique title and description for every page
- one H1 per page
- canonical URLs
- Open Graph and Twitter tags
- a 1200×630 share image rendered for each page
- structured data (JSON-LD): Organization and ProfessionalService, Person, WebSite, WebPage, BreadcrumbList, Service, FAQPage, ItemList and BlogPosting
- `sitemap.xml`, `robots.txt` and `llms.txt`

There is deliberately no Review or AggregateRating markup. `docs/SEO.md` explains why.

**The GoHighLevel export.** `npm run ghl` turns the site into paste-ready blocks for GoHighLevel's site builder:

- one stylesheet, scoped to `.asmc`
- the global header and footer
- page code and head code for each page
- an SEO sheet (CSV)
- the media files

**Checks.**

- `npm run check:seo` fails the build on any of these:
  - a duplicate title or description
  - a page with no H1, or more than one
  - a wrong canonical
  - a missing share image
  - broken JSON-LD, or review markup
  - FAQ answers in the structured data that aren't visible on the page
  - missing alt text
  - a broken internal link
  - a sitemap that doesn't match the pages
- CI runs that check, the type check and the export on every push and pull request.

**Honesty pass.** The site follows these rules:

- No client names.
- No unverified numbers.
- No prices: every project is quoted after a call.
- No certificates, and the word "expert" is never used.
- Testimonials appear only anonymised.
- Since fourteen December 2026 the site names no person and has no founder framing: see No personal framing in `docs/DECISIONS.md`. Aaron confirmed on ten December 2026 that ASMC is no longer a pilot.
- The D'Workbench page lost its founding-partner discount, its London hosting claim, its ChatGPT mention and its mailto form.

**Removed.**

- The GitHub Pages deploy, the dormant Cloudflare deploy and `wrangler.jsonc`.
- The JetBrains Mono font.
- The old `/systems/` base path.

**Preview.** A private Claude artifact shows the prototype: https://claude.ai/artifact/Tk7EPaSUVzsVLMrzx58ZrL. Each CI run also uploads the built prototype as the `asmc-site` artifact.

## 2. How it is structured

```
astro.config.mjs        site URL (SITE_URL, placeholder https://asmcsystems.com), trailing slashes, inlined CSS
src/
  data/                 every word on the site lives here
    site.ts             company facts, status line, navigation, Library links, GoHighLevel widget URLs (GHL)
    services.ts         the five services: copy, deliverables, FAQ, linked cases
    industries.ts       trades and home improvement; home services
    cases.ts            the four case studies
    insights.ts         the four articles (with publish dates)
    faq.ts              FAQ page groups, and the home page FAQ
    testimonials.ts     two anonymised quotes
    pages.ts            the page registry: path, title, description, share-image text for every page
  lib/seo.ts            JSON-LD builders (organization graph, Service, FAQPage, ItemList, BlogPosting)
  layouts/Base.astro    <head> meta, JSON-LD, header with dropdowns, mobile menu, breadcrumbs, footer
  components/           PageHero (the single H1), CtaBand, FaqList, Testimonials, JobPath, GhlEmbed, SocialLinks (footer logos)
  pages/                one file per page; [slug].astro files generate services, industries, cases, insights
    og/[key].png.ts     renders each page's share image with sharp at build time
    sitemap.xml.ts, robots.txt.ts, llms.txt.ts
  styles/global.css     the whole design (the ASMC brand: slate, teal, Inter)
public/                 logo and icons (made by scripts/make-icons.mjs) and three product screenshots (screens/)
scripts/
  make-icons.mjs        draws the ASMC mark; writes favicon.svg/.png/.ico, apple-touch-icon.png, logo-512.png
  check-seo.mjs         the SEO checks (run after a build)
  ghl-export.mjs        writes ghl-export/ from dist/
.github/workflows/deploy.yml   "Build and check" (no deploy)
```

**How the data flows.**

- `src/data/*.ts` holds the content.
- `src/data/pages.ts` collects every page into `PAGES`. Services, industries, cases and insights are added from their own data files automatically.
- Each page reads its own entry with `pageMeta(path)`. A page with no entry fails the build on purpose.
- The sitemap, `llms.txt`, the share images and the GoHighLevel SEO sheet are all generated from `PAGES`. Adding an entry to a data file therefore updates all of them.

**Forms (23 December 2026).** `LeadForm.astro` shows the enquiry form, booking calendar and health check from ASMC's workspace in D'Workbench. The addresses are `FORMS` in `src/data/site.ts`; the wording and the days off are edited in D'Workbench under Marketing > Forms & booking. The address must also be in `frame-src` in `public/_headers`.

The GoHighLevel notes from here to the end of this section are history. `GhlEmbed.astro` handled the contact form, booking calendar and health-check survey:

- If the widget URL in `GHL` (in `src/data/site.ts`) is set, it shows the GoHighLevel iframe.
- If it is empty, it shows a plain email fallback (asmultitaskcollective@gmail.com).

Since eleven December 2026, all three are set:

| Spot | GoHighLevel widget | Notes |
|---|---|---|
| Contact form | "Work with me - Enquiry" form, `2tJYr6JwlXPGCkuDjx80` | `?enquiry_type=Project` pre-selects a project enquiry. The URL stays in `GHL.contactForm`, but the form is not on any page since eleven December 2026: Aaron asked for a simpler contact page. Add `<GhlEmbed kind="contact" …/>` to a page to show it again. |
| Booking (`/contact/`, the page's only embed) | "ASMC discovery call" calendar, `ep9EV9maJ3E3BDfhU3hb`, 30 minutes, host Aaron (eleven December 2026). After booking it redirects to `https://asmc.pages.dev/thank-you/`. It duplicates the Library's "Discovery call" (`z1slL5R3ttErCpY6rcBN`), which stays unchanged for the Library's hiring pages; both share Aaron's availability, so they can't double-book him. | Public page: `https://api.leadconnectorhq.com/widget/bookings/asmc-agency-discovery-call` |
| Health check (`/health-check/`) | Stand-in: the form GoHighLevel names "ASMC Pilot Application", `kuM1iuvVYNGwc98RGnkJ` | Visitors don't see that name. Replace it with a real health-check survey when Aaron approves one. |

All three are in ASMC's sub-account (location `ylbc9N3Zo3kD0ouugIKV`). A published workflow, "[Enquiry] Work with me and pilot applications", runs on both forms. It creates an opportunity in "Commercial Acquisition", tags the contact, and sends an acknowledgement and a notification to Aaron. The GoHighLevel set-up session's full record is `docs/GHL-SETUP.md` on branch `feat/ghl-crm-embeds` of the library repository.

The contact page is the calendar alone, about 1,100px wide. At that width GoHighLevel's booking widget switches to a three-column layout and fits on one screen; it is narrower on phones. Below it there is one line with the email address and a link to the health check.

Don't add `loading="lazy"` to these iframes. GoHighLevel's `form_embed.js` moves each iframe off-screen until it has loaded, so a lazy iframe never loads and the form stays invisible.

There is no other form backend.

**Brand.** The site uses the ASMC branding from the Facebook Page (eleven December 2026, at Aaron's request):

- **Name:** "AS Multi-Task Collective". The Facebook Page itself is "ASMultiTask Collective", because Meta refuses a capital inside a word. The structured data lists it as an alternate name, and the footer links the Page.
- **Line:** "CRM · Automation · Marketing and sales operations" (`SITE.disciplines`). It appears in the header and as the home page eyebrow.
- **Tagline:** "CRM and automation systems that carry a lead from first enquiry to paid job, for service businesses." (`SITE.tagline`, in the footer).
- **Colours:**
  - Dark slate gradient `#0b1220` to `#11243a`, with a faint 40px grid (`--grid`) on the hero, the dark bands, the article heads and the closing call-to-action.
  - Brand teal `#2dd4bf` for buttons and for accents on dark backgrounds.
  - Deep teal `#0f766e` for links and accents on light backgrounds. Brand teal on white fails contrast (1.8:1); deep teal passes (5.5:1).
- **Logo:** "AS" in a teal ring, with the four-stop path underneath. It is drawn by `scripts/make-icons.mjs` (`npm run icons`), and the share images reuse `public/favicon.svg`.
- **Motif:** the four-stop path Enquiry → Follow-up → Booked → Paid, with the last stop filled. It appears under the home page buttons (`journey` prop on `PageHero`) and on every share image.

## 3. How it is hosted and deployed

**Live site.** https://asmc.pages.dev, on Cloudflare Pages, since eleven December 2026.

| Setting | Value |
|---|---|
| Cloudflare account | ASMC's own (asmultitaskcollective@gmail.com), "Default account" |
| Project | `asmc` (Workers & Pages → asmc) |
| Repository | `asmultitaskcollective-prog/systems`, through the "Cloudflare Workers and Pages" GitHub app, which can see this repository only |
| Production branch | `main` (project → Settings → Builds → Branch control). It was `agency/full-site` until PR #6 was merged. |
| Build | Framework preset Astro, `npm run build`, output `dist` |
| Environment variables | `NODE_VERSION=22`, `SITE_URL=https://asmc.pages.dev` |

Every push to the production branch goes live within about a minute. Pushes to other branches get their own preview address (`<branch>.asmc.pages.dev`), which isn't the live site.

The build has no `404/` route of its own: Cloudflare serves `404.html` for unknown paths with a real 404 status.

**Response headers.** `public/_headers` sets them for every page:

- HSTS, to always use HTTPS
- `X-Frame-Options: DENY` and `frame-ancestors 'none'`, so no other site can frame this one
- a permissions policy that turns off the camera, microphone, location and payment
- a content security policy (CSP)
- a one-year cache for the hashed files in `/_astro/`

The CSP allows scripts only from this site, GoHighLevel (`link.msgsndr.com`) and Cloudflare Web Analytics; frames only from GoHighLevel (`*.leadconnectorhq.com`, `*.msgsndr.com`). If you add another embed or script, add its host to the CSP first, or it will be blocked. If a GoHighLevel embed ever stops loading, look in the browser console for a "Content Security Policy" error.

**Analytics.** Cloudflare Web Analytics, switched on in the `asmc` project (Metrics). It uses no cookies, so no consent banner is needed and the privacy page stays accurate. Cloudflare adds its script at the edge; it isn't in the repository. Views of `/thank-you/` count completed bookings.

**When the domain is bought:** add it under the project's Custom domains, change `SITE_URL` in the project's environment variables to the new address, and retry the latest deployment so canonical URLs, the sitemap and the structured data pick it up.

**This repository** is three things:

1. the record of what the site says
2. the source Cloudflare builds the live site from
3. the generator of the GoHighLevel export, kept in case the site ever moves into GoHighLevel

**CI.** `.github/workflows/deploy.yml` ("Build and check") runs on every push to `main`, on every pull request, and when started by hand. It runs these steps:

- `npm ci`
- `npm run check`
- `npm run ghl`
- `npm run check:seo`

It then uploads two artifacts: `asmc-site` (the prototype, `dist/`) and `asmc-ghl-export` (`ghl-export/`). The build takes `SITE_URL` from the repository variable of the same name, and falls back to the placeholder if it isn't set.

**If the site ever moves into GoHighLevel.** Follow `docs/GHL-BUILD-GUIDE.md`:

- export
- upload the media
- create the GoHighLevel website
- paste the header and footer
- add one page per row of the SEO sheet
- paste the form and calendar embed codes at the `GHL-EMBED` markers
- connect the domain
- run the pre-launch checks

**The old site.** `asmultitaskcollective-prog.github.io/systems/` only redirects now. `.github/workflows/old-site-redirect.yml` publishes `old-site-redirect/` to GitHub Pages whenever those files change on `main`: every path goes to the same path on https://asmc.pages.dev (minus `/systems`), marked noindex with the live site as canonical. When the domain changes, change the address in both HTML files there.

## 4. How to run it

You need Node 22.12 or later.

```sh
npm install
npm run dev          # prototype at http://localhost:4321/
npm run build        # static prototype in dist/
npm run preview      # serve dist/
npm run check        # Astro and TypeScript check
npm run check:seo    # after a build
npm run ghl          # build, then write ghl-export/
npm run icons        # redraw the logo and icons into public/ (only when the mark changes)
```

Before running a real export, set `SITE_URL` to the chosen domain:

- in a shell: `$env:SITE_URL="https://example.com"`
- or as the repository variable, for CI

Two optional export settings:

- `GHL_PATHS=nested` keeps the prototype's nested paths (`/services/gohighlevel/`). By default the export uses GoHighLevel's one-segment paths (`/services-gohighlevel`).
- A `ghl-media.json` file in the repository root maps exported media file names to their GoHighLevel media-library URLs. With it, the share images and screenshots point at GoHighLevel. Without it, image fields are left out of the structured data rather than pointing at files that don't exist.

## 5. How to update it

After any change, run:

```sh
npm run build && npm run check:seo
```

Then commit and push. Cloudflare rebuilds and publishes the production branch by itself.

| To change | Edit |
|---|---|
| A word on a service, industry, case or article | The matching file in `src/data/` |
| A page's title, description or share-image text | `src/data/pages.ts`, or the `seoTitle` and `description` of a service, industry, case or insight |
| Add a service, industry, case or insight | Add an entry to its data file. The page, sitemap entry, share image and SEO-sheet row are created for you. Link new cases from services with `cases: [...]`. |
| Add a new standalone page | Create `src/pages/<name>.astro` using `Base` and `PageHero`, add its entry to `core` in `src/data/pages.ts`, and add it to `NAV` or the footer if it should be linked |
| FAQ | `src/data/faq.ts`, or the `faq` list of the relevant service or industry. FAQ structured data is generated from the same text. |
| Company facts or the status line | `src/data/site.ts` (`SITE`) |
| Navigation | `NAV` in `src/data/site.ts` |
| Form, calendar or survey | The `GHL` widget URLs in `src/data/site.ts` |
| Domain | Cloudflare: add the custom domain, change `SITE_URL` in the project's environment variables, retry the latest deployment. Also set the `SITE_URL` repository variable so CI checks the same address, and change the address in `old-site-redirect/`. |
| Named testimonials (with written permission only) | `src/data/testimonials.ts`. Never add star ratings. |

The content rules in `docs/DECISIONS.md` apply to every edit:

- no client names
- no unverified numbers
- no prices
- no certificates
- no "expert"
- no "uses ChatGPT" as a selling point

## 6. Open follow-ups

| # | Who | What |
|---|---|---|
| 1 | Done | PR #6 merged and Cloudflare publishing from `main` (eleven December 2026). |
| 2 | Aaron | Choose and buy the domain, then connect it in Cloudflare and change `SITE_URL` (section 3). The options and prices are in `docs/DECISIONS.md`. |
| 3 | Aaron, then the GoHighLevel set-up session | The contact form and calendar are wired in (eleven December 2026). Still open: approve and build a real health-check survey (the stand-in is the "ASMC Pilot Application" form; rename it, since ASMC is no longer a pilot); if the contact form returns, reword its "Is this about hiring me or a project?" question; add the domain to GoHighLevel's allow-list once it's chosen; point the forms' thank-you at a page once the site lives in GoHighLevel; load the external tracking script (`tk_…`) only after cookie consent. |
| 4 | Done | The site is live on Cloudflare Pages (eleven December 2026). A GoHighLevel rebuild is no longer planned. |
| 5 | Aaron | Review the privacy policy (`/privacy/`) and the terms of business (`/terms/`, added eleven December 2026). Both are plain drafts, not legal advice; the terms defer to each written proposal. |
| 6 | Done | The old GitHub Pages site redirects to https://asmc.pages.dev (eleven December 2026). |
| 7 | Library repo | Link the Work with me section and footer to https://asmc.pages.dev now, and to the domain once it's bought. Link `/work/trades-home-improvement/` from here once it is live (it returned 404 on ten December 2026). |
| 8 | Aaron | Ask both testimonial owners for written permission to be named. |
| 9 | Aaron | Do the SEO launch steps in `docs/SEO.md`: Search Console, Bing, honest profiles, monthly insights, measurement. |
| 11 | Aaron | Make one real test booking on `/contact/` and check that the redirect to `/thank-you/` replaces the whole page, not just the calendar frame. Cancel the booking afterwards. When the domain changes, update the calendar's redirect URL in GoHighLevel. |
| 10 | Aaron | Say when D'Workbench or the AI operations work stops being a pilot, so their pages can be updated. Both still say pilot. |
| 12 | Aaron | Confirm the rentals case study (`/case-studies/uk-property-rentals/`) as written. The evidence bank row (EVB-57) is marked "Soften", and its notes say the landlord email campaign may be the same engagement. No figures are published. |
| 13 | Aaron | Decide whether the D'Workbench page should keep "a shadow pilot with one installer". A past client might recognise themselves in it. Left unchanged for now. |

## 7. History

| Date | Change |
|---|---|
| twenty-seven December 2026 | Footer social links are logos instead of text (`src/components/SocialLinks.astro`), same destinations; the footer keyboard outline is teal so it shows on the dark background. |
| twenty-five December 2026 | ASMC X (`SITE.x`, https://x.com/ASMC_dOperator) added to the footer and the organization `sameAs`. |
| twenty-four December 2026 | ASMC Instagram (`SITE.instagram`, https://www.instagram.com/asmultitaskcollective/) added to the footer and the organization `sameAs`. |
| twenty-four December 2026 | ASMC TikTok (`SITE.tiktok`, https://www.tiktok.com/@asmultitaskcollective) added to the footer and the organization `sameAs`; the ASMC Facebook group (`SITE.facebookGroup`) added to the footer. |
| twenty-four December 2026 | Refresh, matched to the YouTube channel: new `/services/shopify/` (build, take over, run) and `/case-studies/shopify-example-shop/`, with the wording and figures already approved for the portfolio's Shopify offer and Grimoire 024; retail page points to them; D'Workbench page and case study describe what is in use now; dental and retail added to the menu; YouTube channel in the structured data only, until its first video is up. |
| eleven December 2026 | Multi-trade, three-market positioning (branch `content/multi-trade`): new `/industries/property-rentals/` and `/case-studies/uk-property-rentals/`; trades page leads with roofing; case studies reordered (home improvement, rentals, then the window and door installer); dates and client-side system names removed from case studies, about, testimonials and FAQs; `areaServed` adds Australia. |
| eleven December 2026 | `/contact/` now embeds its own calendar, "ASMC discovery call" (`ep9EV9maJ3E3BDfhU3hb`), which redirects to `/thank-you/`; the Library keeps `z1slL5R3ttErCpY6rcBN`. |
| eleven December 2026 | ASMC LinkedIn page (`SITE.linkedin`, https://www.linkedin.com/company/108138408/) added to the footer and the organization `sameAs`. |
| eleven December 2026 | Security headers and CSP (`public/_headers`), terms of business (`/terms/`), an unlisted booking thank-you page (`/thank-you/`), Cloudflare Web Analytics. |
| eleven December 2026 | PR #7 fixed the redirect workflow (upload and deploy in separate jobs); the old address redirects since then. |
| eleven December 2026 | PR #6 brought `main` up to the live site; the old GitHub Pages site now redirects to asmc.pages.dev; Cloudflare's production branch switched to `main`. |
| eleven December 2026 | Live on Cloudflare Pages at https://asmc.pages.dev (project `asmc`, production branch `agency/full-site`). Replaces the plan to rebuild the site in GoHighLevel's builder. |
| eleven December 2026 | ASMC branding from the Facebook Page: teal on slate, the AS logo and icons, the four-stop path, "AS Multi-Task Collective", restyled share images. |
| eleven December 2026 | GoHighLevel contact form, calendar and stand-in health-check form wired in; lazy loading removed from the embeds. Contact page simplified to the calendar at full width, with email and the health check on one line; the sidebar and message form removed. |
| ten December 2026 | PR #5: agency rebuild (commit `331c0de`); ASMC described as open to clients rather than a pilot (commit `867604d`); this handbook added. |
