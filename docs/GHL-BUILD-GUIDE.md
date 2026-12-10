# Building the ASMC site in GoHighLevel

How to turn this repository's export into the live site in ASMC's GoHighLevel sub-account. Written ten December 2026. GoHighLevel moves its menus often, so labels may differ slightly; the steps stay the same.

## Before you start

- [ ] ASMC's own GoHighLevel sub-account exists (not a client's).
- [ ] The domain is bought, and connected in **Settings → Domains** with SSL on.
- [ ] The contact form, the health-check survey and the discovery-call calendar exist in the sub-account (the "Set up ASMC in GoHighLevel" session is creating them).
- [ ] Their widget URLs are pasted into `GHL` in `src/data/site.ts`. Optional: if they are, the export already contains the embeds; if not, you paste the embed codes in step 6.

## 1. Make the export

```sh
npm ci
SITE_URL=https://your-domain.com npm run ghl
```

(On Windows PowerShell: `$env:SITE_URL="https://your-domain.com"; npm run ghl`.) Or download the `asmc-ghl-export` artifact from the latest GitHub Actions run, but that one uses the placeholder domain unless the repository variable `SITE_URL` is set.

`ghl-export/` contains:

| File | Goes where |
|---|---|
| `site.css` | Website settings → Custom CSS (once) |
| `global-header.html`, `global-footer.html` | A global section each, used on every page |
| `pages/<page>/body.html` | That page's main Custom HTML element |
| `pages/<page>/head.html` | That page's settings → Custom code → Head |
| `seo-sheet.csv` | Path, title, description and share image for every page |
| `media/` | Upload to the Media Library (share images, D'Workbench screenshots, icons) |
| `robots.txt` | Domain settings → robots.txt |
| `llms.txt` | Optional; GoHighLevel can't serve it at the domain root |

## 2. Upload the media and map it (optional but better)

1. Upload everything in `ghl-export/media/` to **Media Storage**, in a folder named "ASMC website".
2. Copy each file's public URL into `ghl-media.json` at the repository root:

   ```json
   { "og-home.png": "https://…", "apple-touch-icon.png": "https://…", "inbox.jpg": "https://…" }
   ```

3. Run the export again. Structured data then includes the logo and share images, and the D'Workbench screenshots point at your uploads. Without the map, the export leaves image fields out of the structured data rather than pointing at files GoHighLevel doesn't serve.

## 3. Create the website

1. **Sites → Websites → New website → From blank.** Name it "ASMC website".
2. In the website's **Settings**: paste `site.css` into **Custom CSS**, set the favicon (`media/favicon.png`), and choose the domain.
3. Leave GoHighLevel's own fonts and colours at their defaults; `site.css` styles everything inside the blocks.

## 4. Global header and footer

1. On the first page, add a **full-width section** with no padding and no background, holding one **Custom JS/HTML** element. Paste `global-header.html`. Save the section as a **Global section** named "ASMC header".
2. Do the same at the bottom of the page with `global-footer.html`, saved as "ASMC footer".
3. Optional: make the header section sticky in GoHighLevel's section settings. The header's own sticky style only works inside a sticky section.

## 5. One page per row of `seo-sheet.csv`

For each row:

1. **Add a page**, named by the `page` column, with the path from the `GHL path` column. Mark `home` as the home page.
2. Add the "ASMC header" global section, then a **full-width section** with no padding containing one **Custom JS/HTML** element with that page's `body.html`, then the "ASMC footer" global section.
3. In the page's **SEO / meta settings**: Title = `title`, Description = `description`, Social image = the uploaded `social image file`. Leave keywords empty.
4. In the page's **Custom code → Head**: paste `head.html` (the structured data).
5. Publish.

The paths in the sheet are single-segment (`/services-gohighlevel`) because GoHighLevel website pages may not take nested paths. If your builder accepts `/services/gohighlevel`, rerun with `GHL_PATHS=nested` before building any page; don't mix the two.

## 6. Forms, survey and calendar

Three pages carry GoHighLevel widgets: **contact** (calendar and form) and **health-check** (survey). If the widget URLs were in `src/data/site.ts` when you exported, they are already there as iframes; skip this step.

Otherwise, in that page's `body.html`, find each comment that starts `GHL-EMBED:` and replace the `<div class="ghl-fallback" …>…</div>` block right after it with the widget's embed code:

- **Form:** Sites → Forms → the ASMC contact form → Integrate → Embed (inline) → copy the code.
- **Survey:** Sites → Surveys → the health check → Integrate → Embed → copy.
- **Calendar:** Calendars → Calendar settings → the discovery call → Share → Embed code → copy.

Keep everything in the same Custom HTML element, so the page layout stays intact. In each widget's own settings, point the privacy link to `/privacy` and set the thank-you message (no redirect is needed).

## 7. Domain settings

In **Settings → Domains → your domain**:

1. **robots.txt:** paste `ghl-export/robots.txt`.
2. **Sitemap:** generate or enable it, include every page from the sheet, and check that `https://your-domain.com/sitemap.xml` lists them.
3. **404 page:** set one (GoHighLevel's default is fine, or copy the prototype's 404 content into a page).
4. Pick one canonical host (with or without `www`) and redirect the other to it.

## 8. Check before telling anyone

For the home page, a service page and the contact page:

- [ ] **View source** (not the inspector): the H1 and the body text are in the HTML. If they only appear after scripts run, stop and read "What carries over" in `docs/SEO.md`.
- [ ] Exactly one `<h1>`, the right `<title>` and description, and one canonical tag pointing at the page itself. If there's no canonical tag, add `<link rel="canonical" href="(canonical from the sheet)">` to the page's head code.
- [ ] The structured data appears once. Test with Google's Rich Results Test and the Schema.org validator.
- [ ] Every link in the header and footer works (paths match the sheet).
- [ ] The form, survey and calendar submit and create a contact in the sub-account.
- [ ] Share the home page link in a private LinkedIn or WhatsApp message and check the preview image.
- [ ] Run PageSpeed Insights on mobile and note the scores in `docs/DECISIONS.md`.

Then do the launch steps in `docs/SEO.md` (Search Console, Bing, profiles) and point `old-site-redirect/` at the new address (`docs/HANDBOOK.md`, section 3).

## When the content changes

Edit `src/data/` here, run `npm run build && npm run check:seo`, then `npm run ghl`, and paste the changed page's `body.html` and `head.html` into its Custom HTML element and head code. The repository stays the record of what the site says.
