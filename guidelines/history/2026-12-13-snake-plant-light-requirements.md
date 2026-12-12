# Publish Log — 2026-12-13 — How Much Light Does a Snake Plant Need? (Foot-Candle Guide)

- **Published**: 2026-12-13 (08:40 KST routine)
- **Title**: How Much Light Does a Snake Plant Need? Foot-Candle Guide
- **Target keyword**: how much light does a snake plant need
- **Supporting long-tail**: snake plant light requirements, snake plant low light foot candles, can snake plant take direct sun, north window snake plant, snake plant yellow edges turning green
- **Category**: Care Guides (second post in this category; the Monstera guide was the only one before)
- **URL slug**: `snake-plant-light-requirements`
- **Image**: `public/images/posts/snake-plant-light-requirements.jpg` — AI-generated editorial still life (snake plant in a matte white pot on a light oak bench beside a sheer-curtained north window), cropped to 1280×720, JPEG q88 progressive, no text/numbers/logo/watermark

## Summary of changes

- New article added under `src/content/posts/`; no template, layout, config, domain, form, or AdSense changes.
- Structure follows `guidelines/master.md`: Direct Answer Lead in the first two sentences with FC and PPFD numbers, five Markdown tables (light tiers, window placement, source-disagreement, watering coupling, leaf diagnostics), `careSpecs` all four keys, four `faqs` (FAQPage JSON-LD generated at build), `##` hierarchy for the sticky TOC.
- Internal links: `/posts/monstera-deliciosa-care-guide/`, `/posts/grow-light-distance-houseplants/`, `/posts/chunky-aroid-soil-mix-guide/`, `/posts/fungus-gnats-houseplants-eradication-protocol/`, `/posts/pet-safe-houseplants-for-cats/`, `/category/care-guides/`.
- `featured: false`; the Monstera care guide remains the single featured hero post.
- **Body FAQ section removed by design**: `src/pages/posts/[...slug].astro` now renders frontmatter `faqs` as "Quick Answers & FAQs" after the article, so this post does not repeat a `## Frequently Asked Questions` block in the body (the 12-12 posts did, which duplicated the same Q&A twice on the page).
- Category balance after this run: Care Guides 2, Soil & Light 2, Troubleshooting 1, Pet-Safe 1.
- `guidelines/master.md` (PART 1 · PART 2, applied 2026-12-13 from the shared blog guidelines) was still uncommitted in the working tree; it is committed with this post.

## Source verification

Every number in the article is attributed to a source read during this run, not to a competitor blog:

- University of Georgia Extension, Bulletin 1318 "Growing Indoor Plants with Success" (Pennisi, 2022): low-light areas 25–75 ft-c, low-light plants 25–75 minimum / 75–200 for good growth, medium 75–150 minimum / 200–500 preferred, east windows 5,000–8,000 ft-c, north windowsill as low as 200 ft-c on a clear winter day, variegation fading under low light.
- University of Maryland Extension, "Lighting for Indoor Plants": low 25–100 FC (snake plant listed), medium 100–500, high 500–1,000, direct >1,000; over-exposure symptoms (pale, brown, die).
- University of Minnesota Extension, "Lighting for indoor plants and starting seeds": low 50–250 FC band, PPF mapping.
- University of Missouri Extension G6515: low-light plants 50–250 FC; snake plant "tolerates poor light but makes best growth in medium to bright light"; categories indicate minimum light.
- Illinois Extension, "Lighting | Houseplants": distance-from-window estimates at 75 / 150 / 300 / 1,500 FC.
- NC State Extension Plant Toolbox, *Dracaena trifasciata*: partial shade (direct sun 2–6 h), tolerates very low light, dry between waterings spring–autumn, water every 1–2 months in winter, tolerates low humidity.
- ASPCA "Toxic and Non-toxic Plants: Snake Plant": toxic to dogs and cats, saponins, nausea/vomiting/diarrhea.
- Conversion constants: 1 FC = 10.76 lux (Iowa State), daylight PPFD ≈ lux × 0.0185 / lamp ≈ lux × 0.0135, DLI = PPFD × hours × 0.0036, Iowa State DLI target 3–6 mol/m²/day for low-light foliage.

## SERP benchmarking notes

Top results reviewed before writing: usebloom.app "Snake Plants in Low Light", sansevieriaplant.com "Snake Plant Light Requirements Lux", howtogrowhouseplants.com "Snake Plant Light Requirements: What Extension Says", plantcaretoday.com, houseplanttrail.com, plantwateringguide.com. Every one of them now quotes extension foot-candle bands, and three of them already publish a source-disagreement table, so "cite the universities" alone is no longer a gap. Differentiation here:

1. **The survive/grow/thrive split as one table with PPFD and DLI**, not FC alone — including the warning that a peak midday reading overstates the daily total (a 40 µmol/m²/s peak held 4 hours is 0.6 DLI, not 1.7).
2. **Peak readings vs DLI, and the winter re-measure** — none of the ranking pages tell the reader when to measure or that the same spot halves between June and December.
3. **Light tied to the watering clock** with dry-down days per light tier and NC State's 1–2 month winter interval, so the reader changes both dials at once; the ranking pages treat light and water separately.
4. **Direct sun reconciled by acclimation** (NC State's 2–6 h vs Maryland's burn warning) with a three-week hardening ramp and the hand test, instead of presenting it as an unresolvable contradiction.
5. **A leaf-symptom table that separates etiolation, variegation loss, sunburn, and waterlogging** — the last one is the actual cause of most snake plant deaths and is misread as a light problem.

## Verification

- `npm run build` (with `NODE_OPTIONS="--require /workspace/work/tools/localhost-patch.cjs"`) passed: Zod schema, Astro static build (15 pages), `rehype-table-wrapper` wrapping all 5 tables, `sitemap-index.xml`, and `rss.xml` generated; new post present at `/posts/snake-plant-light-requirements/` and in the Care Guides category page.
- Deployment: `git push origin main` to `jnarada-del/botanical-blog`, Cloudflare Workers auto-deploy (`botanical-blog`).
