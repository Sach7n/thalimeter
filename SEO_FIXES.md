# SEO fixes, December 2026 audit (ThaliMeter)

## What changed
- **T1** `INDEXABLE_TRANSLATED_PATHS` in `src/config.ts` (empty: no translated page is indexable). Translated pages (es, it, fr, el, ar, tr, zh) get `noindex, follow`, leave the sitemap (filter in `astro.config.mjs`) and hreflang (Base.astro prints hreflang only among indexable pages, only when there are 2+, with `x-default`). Pages stay live. To bring a language back, list its paths in that array.
- **T2** English titles and descriptions no longer give the answer: rice for N people is `How Much Rice for {n} People? Calculator, Chart & Cups`, pasta is `How Much Pasta for {n} People? Calculator and Chart`; the meat/BBQ page descriptions are now `{question}? Calculator, chart for 4 to 100 guests and buying tips.` (the answer stays on the page). All rice, pasta and meat page titles are 57 characters or less. Translated titles were left as they were (they are noindex); `scripts/check.ts` now lets those four translated strings keep their old placeholders.
- **T3** Home H1 is `Rice, Pasta & Meat Portion Calculator: Cook the Right Amount` (still uppercase from CSS; no horizontal overflow at 390 px).
- **T4** `/rice-cooker-cup-converter/`: rice-cooker cups (180 ml), US cups, grams and servings, one amount converted three ways, using the existing styles and the rice weights in `kitchen.ts`. English only (no language switcher or hreflang on it). Linked from `/rice-calculator/` and the English `/rice/...` pages, and it is in the sitemap.
- **X1** No cross-links to the other sites in the footer or layout.

## URL counts (sitemap)
| | Before | After |
|---|---|---|
| Total | 529 | 67 |
| English | 67 | 67 (66 old + the converter) |
| Translated | 462 | 0 |

## TODO(sachin)
- None added. Existing TODOs in `src/config.ts` (contact mailbox, legal entity) were not touched.

## Skipped / limits
- Sitemap `lastmod` is still the build time here (the brief asked for real dates only for PayRates).
- Commits are one per site, not one per fix.
- Page-level checks: 390 px had no horizontal overflow on `/`, `/rice/for-4-people/` and the converter.
