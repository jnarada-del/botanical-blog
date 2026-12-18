# 2026-12-19 (morning) — How Much Water Does a Pot Hold? Container Capacity Math

- **Published (KST)**: 2026-12-19 08:50 (1/2 morning run of the daily routine; 08:40 slot)
- **Category**: Soil & Light (5th of the category; total 17 posts — Care Guides 4, Soil & Light 5, Troubleshooting 4, Pet-Safe 4)
- **Target keyword**: how much water does a pot hold
- **Secondary intents**: houseplant pot water capacity, how much water does a 6 inch pot hold, container capacity houseplant, how much water to water houseplant ml, pot volume calculator houseplant, is a 1 gallon pot actually 1 gallon
- **URL slug**: `how-much-water-does-a-pot-hold`
- **Live URL**: https://botanical-blog.jnarada.workers.dev/posts/how-much-water-does-a-pot-hold/
- **Image**: `public/images/posts/how-much-water-does-a-pot-hold.jpg` (1280×720 progressive JPEG, q88, converted from the generator's 1344×756 PNG with PIL; PART 2 fixed style — three empty terracotta pots of graduated sizes on a pale oak potting bench beside a clear glass pitcher of water and a small white analog kitchen scale, heartleaf philodendron trailing at the left edge, bright window with soft winter light; scale dial checked at crop for digits — none; no text/numbers/logos)
- **Origin**: written fresh this run. Image credits were available (`images` returned ok, no 429).

## Why this article and this angle
- Chosen for category balance (Soil & Light 4 → 5, the first category into its second round) and because it was the plan in the 2026-12-18 daily report. It is the hub article that ties together the pot-weight, drainage, and dry-down arithmetic used by the earlier Soil & Light and Troubleshooting posts.
- **Differentiating device 1 — three numbers that get confused.** Saturation (all pores full), container capacity (water held after drainage, 45–65% of mix volume), and the refill pour (the dried layer only) are separated; the direct answer gives all three for a 6-inch pot: 1.7 L mix, 0.85 L water at container capacity (≈1.9 lb), 240–280 mL refill.
- **Differentiating device 2 — the frustum formula the reader can run on their own pot.** V = (πh/3)(R² + Rr + r²), worked for a 6-inch pot (103 in³ = 1.69 L = 7.1 cups) and tabulated 4–12 in. The trade-gallon gap is named with numbers: ANSI Z60.1 #1 = 152–251 in³ (0.66–1.09 gal = 2.5–4.1 L), a 6.5 × 6.25 in "one gallon" pot = 0.664 gal (2.5 L), WSU's six-inch pot = 10 cups (2.4 L).
- **Differentiating device 3 — the refill scales with the square of diameter, not the cube.** 6 → 12 in multiplies soil volume ×8.8 but the pour only ×4 (270 mL → 1.09 L), because only the dried layer is rewetted and the bottom stays in the perched water zone (Purdue HO-287-W). A full table by rim diameter gives range pours (20–30% deficit, 15% drainage margin) for 2-in and 3-in dried layers plus the weight lost at the trigger.
- **Differentiating device 4 — why published answers spread 3.4×.** Table of six published guides for a 6-inch pot (Costa Farms 1 cup; BabaBerry 1 cup; About the Garden 350 mL; Wilt & Water 350 mL; WSU one-tenth pot volume drainage; Farmer Grows 104 mL) with the basis of each. Reconciled: the guides are answering different questions (top-up vs fixed share of soil volume vs drainage target vs flush). The leaching-fraction standard (10–20% of applied, VCE SPES-749; SNA BMP 15–20% via Alabama Extension) is distinguished from WSU's one-tenth-of-pot-volume drainage target (which is a flush: ~1.1–1.7 L applied for a 6-inch pot).
- **Differentiating device 5 — the kitchen-scale method.** 1 mL = 1 g; weigh the pot at container capacity (after a 15-minute drain per Purdue) and at the 2-in trigger; the difference is the deficit, plus 15%. Worked example (3.40 kg → 3.17 kg, pour ≈265 mL). Notes terracotta wall evaporation (Clemson HGIC 1459).
- **Differentiating device 6 — December inversion.** Winter light (Illinois FC figures) and indoor RH 30–50% (EPA) slow the clock but do not change the capacity; coir's surface dries ahead of the root zone (tie to the peat vs coir post).
- Not copied into the article: the "20% of soil volume" figure as a universal rule, or any claim that pot capacity is fixed purely by pot diameter without stating the assumed pot shape/taper and 1-inch headspace.

## Structure
- Direct Answer Lead in the first two sentences; 11 H2 blocks (incl. Sources and FAQ) with H3 subsections, no skipped heading levels.
- 5 Markdown tables (pot volume by diameter 6 rows; substrate container capacity 6 rows; refill pours by diameter 6 rows; published-guide comparison 6 rows; winter calibration 5 rows), all auto-wrapped by `rehype-table-wrapper.mjs` (verified 5 `<table>` and 5 `div.table-wrapper` in the built HTML).
- `careSpecs` 4 keys populated with measurable values (Illinois FC figures, 240–280 mL refill trigger, EPA RH band, Iowa State saucer timing). 4 `faqs` matching the bottom FAQ section (FAQPage JSON-LD with 4 questions verified in the build output).
- Internal links: chunky aroid mix, perlite vs pumice, white mold, grow light distance, snake plant light, peat vs coir, yellow leaves, fungus gnats, plus `/category/soil-and-light/`. All verified to resolve in `dist/client`.
- `featured` unchanged: only `monstera-deliciosa-care-guide.md` remains `true`.
- `master.md` untouched this run (PART 2 weekly update is due in the next weekly cycle, 12-21).

## Notes / open items
- Build: `NODE_OPTIONS="--require /workspace/work/tools/localhost-patch.cjs" npm run build` — passed (26 pages, Zod schema, sitemap + RSS generated; new post in rss.xml and sitemap-0.xml).
- Mail check (`verdantbench OR "botanical-blog" OR "Verdant Bench"`, 14 days): 1 thread — the 12-18 evening daily report to self only; 0 external inquiries.
- Category totals after this post: Care Guides 4, Soil & Light 5, Troubleshooting 4, Pet-Safe 4 (17 posts). Next balance slots: Care Guides 5th or Troubleshooting 5th (daily report plan: Troubleshooting 5th "Root Rot: How to Tell, How Much to Cut, and When to Repot" or "Crispy Brown Leaf Tips: Humidity Math").
- `canonical` and `sitemap-0.xml` still point at `https://verdantbench.com` until the custom domain is connected (unchanged; still awaiting 호롱 님's domain confirmation).
- No daily report email this run (morning 1/2); the 19:40 evening run sends it.
