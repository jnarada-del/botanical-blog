# 2026-12-18 (morning) — Peat Moss vs Coco Coir: Which Base Your Houseplant Mix Needs

- **Published (KST)**: 2026-12-18 08:50 (1/2 morning run of the daily routine; 08:40 slot)
- **Category**: Soil & Light (4th of the category; total 15 posts — Care Guides 4, Soil & Light 4, Troubleshooting 4, Pet-Safe 3)
- **Target keyword**: peat moss vs coco coir
- **Secondary intents**: coco coir vs peat moss for houseplants, does coir need to be buffered or rinsed, why does peat moss repel water, can you mix peat and coir, coco coir pH
- **URL slug**: `peat-moss-vs-coco-coir-houseplants`
- **Live URL**: https://botanical-blog.jnarada.workers.dev/posts/peat-moss-vs-coco-coir-houseplants/
- **Image**: `public/images/posts/peat-moss-vs-coco-coir-houseplants.jpg` (1280×720 progressive JPEG, q88, converted from the generator's 1344×756 PNG with PIL; PART 2 fixed style — two terracotta saucers with dark sphagnum peat on the left and golden coir on the right on a pale oak potting bench, coir block and perlite beside them, pothos vine at the lower left, soft daylight, no text/numbers/logos)
- **Origin**: written fresh this run. Image credits were available (`images` returned ok, no 429).

## Why this article and this angle
- Chosen for category balance (Soil & Light 3 → 4) and because it is the highest-intent substrate question the site had no page for. The existing Soil & Light posts cover drainage amendments (`perlite-vs-pumice-houseplant-soil`) and fixture distance (`grow-light-distance-houseplants`), not the base of the mix.
- Window-orientation/light-placement was the other candidate and was rejected: `snake-plant-light-requirements` already carries an Illinois/Maryland window-by-window FC table, so a second one would have cannibalized it.
- **Differentiating device 1 — the decision follows watering behavior, not plant preference.** The Direct Answer Lead makes coir the default for pots that dry out and keeps peat for acid-lovers, then the article shows the mechanism (hydrophobicity, shrinkage, pH) instead of ranking the two materials.
- **Differentiating device 2 — the coir cost that houseplant blogs skip.** Washing versus buffering is treated as two different problems (free salts in pore water vs ions on exchange sites), sourced to substrate-trade guidance, Purdue HO-255-W, Premier Tech, and the 2001 de Kreij/van Leeuwen pot-plant trial, with the 2017 Frontiers substrate K/Ca numbers as the measurement.
- **Differentiating device 3 — a source-disagreement section.** Peat pH is published as 3.0–4.0, 3.5–4.8, and 4.0–5.0 by three credible parties, and coir's CEC is reported both as comparable to peat and as lower; the article names the ranges and explains that the material grade (blond vs black peat, pith vs chip, washed vs unwashed) is the reason.
- **Differentiating device 4 — December inversion.** Coir's surface dries ahead of the root zone (Premier Tech), so winter watering by surface color fails; peat in heated winter rooms shrinks and channels. Both are converted to a pot-weight instruction.
- **Differentiating device 5 — four home tests with pass/fail criteria** (rewetting in 30 s, squeeze drip count, runoff EC against tap, smell), plus a plant-by-situation table.
- Sustainability is stated with RHS figures (≈1 mm peat per year, >2× forest carbon, 80% of UK peatlands damaged) and the honest policy status: the UK's 2024 retail-ban commitment had not been legislated as of late 2025.

## Structure
- Direct Answer Lead in the first two sentences; 11 H2 blocks with H3 subsections, no skipped heading levels.
- 3 Markdown tables (side-by-side properties 7 rows; ten-minute bag test 4 rows; which base for which pot 6 rows), all auto-wrapped by `rehype-table-wrapper.mjs` (verified 3 `<table>` and 3 `div.table-wrapper` in the built HTML).
- `careSpecs` 4 keys populated with measurable values (Illinois Extension FC figures, 2 in. moisture trigger, EPA RH band, ASPCA status). 4 `faqs` matching the bottom FAQ section (FAQPage JSON-LD verified in the build output).
- Internal links: chunky aroid mix, perlite vs pumice, snake-plant FC guide, white-mold dry-down, yellowing-leaf diagnostic, fungus gnats, plus `/category/soil-and-light/`. All verified to resolve in `dist/client`.
- `featured` unchanged: only `monstera-deliciosa-care-guide.md` remains `true`.
- `master.md` untouched this run — the weekly PART 2 update is due in the next weekly cycle, and the plan allowed a benchmarking update only if needed.

## Notes / open items
- Build: `NODE_OPTIONS="--require /workspace/work/tools/localhost-patch.cjs" npm run build` — passed (24 pages, sitemap + RSS generated).
- Benchmarking reviewed: Homes & Gardens, Plant Blueprint, UC ANR (Under the Solano Sun), PT/Premier Tech, Purdue HO-255-W, Greenhouse Grower, Clemson HGIC 1456, UF/IFAS, WSU PNW Handbook, RHS. Reddit direct fetch remains HTTP 403, so no community vocabulary sampling this run.
- Category counts are now 15 total posts; next two slots are open between Care Guides, Troubleshooting, and Pet-Safe.
