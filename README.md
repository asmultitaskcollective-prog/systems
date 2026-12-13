# AS Multi-Task Collective (ASMC): agency website

The source for ASMC's website: CRM, GoHighLevel and automation for trade, home-improvement and home-service businesses. Built with [Astro](https://astro.build).

The live site is built in **GoHighLevel's site builder**, in ASMC's own sub-account. This repository is the source of truth for every page's words and SEO, a static prototype for review, and the generator of paste-ready blocks for GoHighLevel.

```sh
npm install
npm run dev          # prototype at http://localhost:4321/
npm run build        # static prototype in dist/
npm run check        # type check
npm run check:seo    # after a build: titles, H1s, canonicals, JSON-LD, FAQ match, links, sitemap
npm run ghl          # build, then write the GoHighLevel export to ghl-export/
npm run icons        # redraw the ASMC logo and icons into public/
```

`SITE_URL` sets the canonical address. Cloudflare sets it to `https://asmc.pages.dev`; locally it falls back to a placeholder. You need Node 22.12 or later.

## Where things are

| What | Where |
|---|---|
| Company facts, navigation, GoHighLevel widget URLs | `src/data/site.ts` |
| Services, industries, case studies, insights, FAQ, testimonials | `src/data/*.ts` |
| Every page's title, description and share-image text | `src/data/pages.ts` |
| Structured data (JSON-LD) | `src/lib/seo.ts` |
| Layout, header, footer, meta tags | `src/layouts/Base.astro` |
| Styles | `src/styles/global.css` |
| GoHighLevel export | `scripts/ghl-export.mjs` |

## Docs

**`docs/COMMERCIAL-CONSTITUTION.md` governs the public site** (purpose, positioning, copy, design, conversion, who decides what). Read it first; it wins over the other docs on tone and structure.

Then **`docs/HANDBOOK.md`**. It covers what was built (PR #5), the structure, how the site is hosted and deployed, how to run and update it, and every open follow-up.

- `docs/DECISIONS.md`: what was decided, the content rules, and what's still to do.
- `docs/SEO.md`: what's built in, the tactics we don't use and why, and the launch to-do list.
- `docs/GHL-BUILD-GUIDE.md`: how to build the live site in GoHighLevel from the export.

**Live at https://asmc.pages.dev.** Cloudflare Pages (project `asmc`, in ASMC's Cloudflare account) builds and publishes `main` on every push. The old GitHub Pages address only redirects there (`old-site-redirect/`). CI (`.github/workflows/deploy.yml`) builds and checks every push and pull request.
