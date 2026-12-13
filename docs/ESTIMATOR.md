# Free trade estimator

`/estimator/` and one page per trade (`/estimator/gutters/`, `/estimator/fencing/`, ...): a free estimate
calculator for 32 trades in 7 industries. Built from the local prototype on 14 December 2026.

## How it works

- **One engine, many trades.** `src/estimator/engine.js` does all the maths (quantities x prices, waste,
  markup, conditions, discount, minimum charge, tax, deposit) in whole pennies. Each trade is data in
  `src/estimator/profiles.js`: its lines, example quantities and prices, options and extras.
- **3D sketch.** `diagram.js` (three.js) draws areas, slabs, runs, walls, rooms and houses. `measure.js` turns the
  sketch into quantities, which fill the lines marked "from diagram" until the user types over them.
  A plain mouse wheel scrolls the page; pinch or Ctrl + wheel zooms the sketch.
- **PDF.** `pdf.js` and `quote-pdf.js` write the estimate PDF in the browser, with the sketch, every line, tax,
  deposit and the user's terms.
- **Pages.** `src/pages/estimator/index.astro` (the hub, with every trade linked in the HTML for search engines)
  and `[trade].astro`. It's linked from the footer's "Start here" list (a top-navigation link made the header wrap on
  desktop). Titles and descriptions come from `src/data/estimator.ts` through the page registry, so the
  sitemap, llms.txt and share images include them. `EstimatorShell.astro` holds the app, the email form and the toast.
- **Styles.** `estimator.css`: every rule is scoped under `.est`, and the end of the file undoes the site-wide
  `.panel`, `.tag`, `.ind` and `.card` rules that share class names.

## Data and the email form

Everything the user types stays in their browser (localStorage keys `asmc-est:v1:*`). The first PDF download asks
for an email (required), a first name (optional) and an unticked marketing consent box.

- **`PUBLIC_ESTIMATOR_LEAD_URL` not set (today):** the email isn't sent or stored. The browser only remembers that
  the form was filled in, and the marketing box isn't shown (there's nothing to opt in to). The form and the privacy
  page say so.
- **Set at build time (Cloudflare environment variable):** the form POSTs `{ email, name, trade, marketingConsent, at,
  source }` as JSON to that address (for example a GoHighLevel inbound-webhook trigger), fire and forget. Before
  setting it: add the address's host to `connect-src` in `public/_headers`, and rebuild; the form's note and the
  privacy page switch to the "sent to ASMC" wording automatically. `npm run check:estimator` (also run before every
  `npm run build`, so a Cloudflare build fails too) fails when the address's host isn't in `connect-src`.

## Tests

```powershell
npm run test:estimator
```

38 tests: the engine's maths (worked by hand), every trade pricing its example job, the measurements, the PDF
(valid structure, one page, long text paging, characters), and the independent review's findings from the prototype.

## Before it goes live

- Copy: page titles, descriptions, hero lines, the form wording and the call to action are drafts for ChatGPT's
  approved copy (docs/COMMERCIAL-CONSTITUTION.md).
- The email destination (above) and the privacy wording that goes with it: the owner's decision.
- The example prices are illustrative, not researched rates.
