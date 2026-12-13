// @ts-check
import { defineConfig } from "astro/config";

// The live ASMC site is built in GoHighLevel's site builder (docs/DECISIONS.md). This Astro
// build is the reviewable prototype and the source for the GoHighLevel export (npm run ghl).
// SITE_URL sets canonical URLs, sitemap entries and share-image links. The domain isn't
// chosen yet: the default below is a placeholder until Aaron picks one.
const site = process.env.SITE_URL || "https://asmcsystems.com";

export default defineConfig({
  site,
  base: "/",
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "always" },
  compressHTML: true,
  // The live CSP (public/_headers) blocks inline scripts, so never inline a bundled script,
  // however small (npm run check:csp guards this).
  vite: { build: { assetsInlineLimit: 0 } },
});
