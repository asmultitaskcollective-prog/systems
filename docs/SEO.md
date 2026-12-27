# SEO for the ASMC site

How the site is set up to rank in Google and Bing and to be cited by AI answer engines, and which tactics it deliberately avoids. Written ten December 2026.

## What's built in

| Area | How | Where |
|---|---|---|
| One topic per page | Every service, industry, case study and article has its own page, with a title, description and H1 that match its topic | `src/data/pages.ts` (one registry for all pages) |
| Titles and descriptions | Unique per page, titles under about 65 characters, descriptions between 70 and 160 | checked by `npm run check:seo` |
| One H1 per page | The hero component holds the only H1; everything else is H2 or H3 | `src/components/PageHero.astro` |
| Canonical URLs | Every page names itself, from `SITE_URL` | `src/layouts/Base.astro` |
| Structured data | One `@graph` per page: Organization and ProfessionalService (`#organization`, also the author of every article; no founder Person since fourteen December 2026), WebSite, WebPage and BreadcrumbList on every page; Service on each service and industry page and the health check; FAQPage wherever questions are shown; ItemList on hubs; BlogPosting on articles | `src/lib/seo.ts` |
| FAQ markup matches the page | Every FAQPage answer is the visible answer, word for word; the check fails if not | `scripts/check-seo.mjs` |
| No review markup | No Review or AggregateRating anywhere; the check fails if any appears | `scripts/check-seo.mjs` |
| Share images | A 1200 x 630 Open Graph image per page, generated at build | `src/pages/og/[key].png.ts` |
| Sitemap and robots | `sitemap.xml` lists every page; `robots.txt` allows all crawlers, including AI crawlers | `src/pages/` |
| llms.txt | A plain-text summary of ASMC with every page and its description | `src/pages/llms.txt.ts` |
| Internal links | Breadcrumbs, a services and industries menu, related services, case studies and articles on every page, and no broken internal links (checked) | templates |
| Speed | Static HTML, no client-side framework, CSS inlined, one self-hosted variable font, lazy-loaded images and embeds, no tracking scripts until a visitor accepts analytics | `astro.config.mjs` |
| Accessibility | Skip link, landmarks, labelled navigation, visible focus, alt text, 44px targets, reduced-motion support, a menu that works without JavaScript | templates and `global.css` |
| Search Console and Bing | Set `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` and the meta tags print themselves (in GoHighLevel, use the domain's DNS verification instead) | `src/layouts/Base.astro` |

Run `npm run build && npm run check:seo` after any content change.

## Visit counts and Google Analytics (27 December 2026)

- **Google Analytics 4:** property "ASMC website" (528785099), measurement ID `G-38C2HP5YCE`, in the ASMC Google account. Set in `ANALYTICS` in `src/data/site.ts`; loaded by `src/scripts/analytics.ts` only after a visitor presses Accept, and only on `asmc.pages.dev`. Advertising features are off. No Tag Manager: there is one tag.
- **Events:** `enquiry_sent` (contact form or health check), `booking_made` and `email_click`. They carry the page and which form, never what was typed.
- **How a send is known:** the forms are frames from D'Workbench. The site counts one only when the frame posts `{ type: "dworkbench:sent" }`. Until D'Workbench posts that message, these two events stay at zero; the leads themselves are in D'Workbench either way.
- **Your own visits:** press Decline once in each browser you use.
- **Testing away from the live site:** run `localStorage.setItem("asmc-analytics-test", "1")` in the browser and reload. Those visits are sent in debug mode.
- **Cloudflare Web Analytics** and D'Workbench's own visit count need no cookie and count everybody, so expect them to be higher than Google Analytics.
- `npm run check:csp` fails if a page's own HTML loads Google, if the security policy would block it after consent, or if the privacy page doesn't mention it. Whether the script itself waits for a yes needs a browser: open a page with no answer stored, and no request may go to Google.
- **Google settings that match the privacy page:** form interactions and user-provided data collection are off. Turn either on only together with a privacy page change.

## What carries over to GoHighLevel, and what doesn't

GoHighLevel is now the host, so some of this depends on its builder. `docs/GHL-BUILD-GUIDE.md` covers each step.

- **Carries over:** page content and headings (Custom HTML blocks), titles, descriptions and share images (page SEO settings), structured data (each page's head code), robots.txt (domain settings), and internal links (the export rewrites them).
- **GoHighLevel's job:** the sitemap and the canonical tag. Check both after publishing, and if the builder doesn't add a canonical tag, add `<link rel="canonical" href="…">` to the page's head code (the URL is in `seo-sheet.csv`).
- **Lost unless worked around:** `llms.txt` at the domain root. GoHighLevel doesn't serve arbitrary root files. It's optional: everything in it is on the pages too.
- **To check once, after the first page is published:** view the page source and confirm the H1 and the body text are in the HTML itself, not only added later by script. If GoHighLevel only renders Custom HTML in the browser, tell Aaron before building the rest; that would hurt indexing, and the fallback is to host the static build on Cloudflare (free, commercial use allowed) with GoHighLevel only for forms and the CRM.
- **Speed:** GoHighLevel adds its own scripts, so expect lower PageSpeed scores than the prototype's. Keep images compressed and embeds lazy.

## What we deliberately don't do

Aaron asked about "borderline dark" techniques. Each one below breaks Google's spam policies or Bing's webmaster guidelines. Today they lead to manual penalties or algorithmic demotion, AI answer engines discount them, and recovering takes months. For a business whose whole pitch is honesty, a penalty or a caught fake review would also cost more in trust than any ranking gain.

| Tactic | What it is | Why it's out |
|---|---|---|
| Hidden text and keyword stuffing | Text in the page's colour, off-screen or at size zero; keyword lists written for bots | Explicitly listed in Google's spam policies. Detected automatically. |
| Cloaking | Showing search engines different content from visitors | Treated as a serious violation; whole-site removal is possible. |
| Fake or self-written reviews | Reviews from people who aren't real customers, or incentivised ones | Against Google's policies, and illegal under consumer-protection law in the UK (Digital Markets, Competition and Consumers Act 2024) and the US (FTC rule on fake reviews, 2024). |
| Star markup on our own reviews | AggregateRating or Review markup for testimonials on the business's own site | Google doesn't show self-serving review stars for a LocalBusiness or Organization, and marking them up anyway is treated as spammy structured data. The two testimonials stay as plain quotes. |
| Link schemes | Buying links, link exchanges, private blog networks, spam comments, paid guest posts without `rel="sponsored"` | Google's link spam policy; SpamBrain discounts them and manual actions remove them. |
| Doorway pages | Near-identical pages per city or keyword ("GoHighLevel agency London", "… Manchester") | Explicitly a spam policy. The site has one page per real service and industry instead. |
| Scaled AI content | Mass-generated articles without real experience behind them | Google's scaled-content abuse policy. Each insight here answers one real client question, written from the work. |
| Markup for invisible content | FAQ or other structured data that isn't on the page | Against Google's structured-data guidelines; the SEO check enforces this. |

## Aaron's to-do list, in order of impact

1. **Domain first.** Choose it before launch; moving later costs rankings.
2. **Search Console and Bing Webmaster Tools.** Verify the domain (DNS verification works with GoHighLevel), submit the sitemap in both, and request indexing of the home page, the five service pages and the trades page. ChatGPT search and Copilot draw on Bing's index.
3. **Google Business Profile, only if it can be honest.** A profile must show a real business address or a real service area; ASMC is remote from the Philippines, so set it up only if Google accepts that truthfully. Never use a virtual office or a borrowed address.
4. **Consistent profiles.** Same name ("AS Multi-Task Collective (ASMC)"; the Facebook Page is "ASMultiTask Collective" because Meta refuses a capital inside a word, and the site lists that as an alternate name), the same one-line description and a link to the site on LinkedIn (company page and Aaron's Featured section), Facebook, Upwork, OnlineJobs.ph and GitHub. AI engines match these to decide who ASMC is.
5. **Earn real links.** Ask the two clients (when they agree to be named) and any agencies Aaron has worked through to link to a case study; offer guest articles to trades or GoHighLevel newsletters; answer real questions in GoHighLevel communities and relevant subreddits, linking to an insight only when it truly answers the question.
6. **Publish monthly.** One new insight a month on a question a client actually asked, linked from the matching service page. The topics, target terms and order are in `docs/KEYWORD-PLAN.md`. Video walkthroughs of the speed-to-lead demo for YouTube and LinkedIn, each linking back.
7. **Named testimonials.** When an owner gives written permission, add their name and company in `src/data/testimonials.ts`. Still no star markup.
8. **Measure monthly.** Search Console impressions and clicks for "GoHighLevel", "CRM for trades", "speed to lead" and "ASMC"; ask ChatGPT, Perplexity and Google "Who builds GoHighLevel systems for trade businesses?" and note whether ASMC is cited.
