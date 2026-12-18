# 2026-12-18 (evening) — Herbs Safe for Cats and Dogs: 7 Non-Toxic, 10 to Skip

- **Published (KST)**: 2026-12-18 19:50 (2/2 evening run of the daily routine; 19:40 slot)
- **Category**: Pet-Safe (4th of the category; completes the 4:4:4:4 balance — Care Guides 4, Soil & Light 4, Troubleshooting 4, Pet-Safe 4; 16 posts total)
- **Target keyword**: herbs safe for cats
- **Secondary intents**: pet safe herbs, cat safe herbs indoor, herbs toxic to cats, is mint toxic to cats, is basil safe for cats, is catnip toxic to cats, herbs safe for dogs, what herbs can cats eat, indoor herb garden low light
- **URL slug**: `pet-safe-herbs-for-cats-and-dogs`
- **Live URL**: https://botanical-blog.jnarada.workers.dev/posts/pet-safe-herbs-for-cats-and-dogs/
- **Image**: `public/images/posts/pet-safe-herbs-for-cats-and-dogs.jpg` (1280×720 progressive JPEG, q88, converted from the generator's 1344×756 baseline JPEG with PIL; PART 2 fixed style — four terracotta pots of basil, thyme, sage and cilantro with pale pebble top-dressing on a sunlit kitchen windowsill, a ginger tabby cat seated on the counter an arm's length away, winter light, no text/numbers/logos)
- **Origin**: written fresh this run. Image credits were available (`images` returned ok, no 429).

## Why this article and this angle
- Chosen for category balance (Pet-Safe 3 → 4) and because the kitchen herb shelf is a search space none of the three existing Pet-Safe posts touch (cat roster, dog floor-level roster, holiday plants). It also has a December hook: the indoor herb pot on a winter windowsill.
- **Differentiating device 1 — the verdict follows chemistry, not edibility.** The Direct Answer Lead names the seven ASPCA non-toxic herbs and then says "we cook with it" is not a safety test, because mint, parsley, oregano, marjoram, lavender, chives, garlic, tarragon, bay laurel and catnip are all on the toxic list. Every verdict row was verified on its own ASPCA record page this run.
- **Differentiating device 2 — the four surprises.** Mint (toxic) vs lemon balm (non-toxic, same Lamiaceae); catnip itself listed toxic to cats (nepetalactone; vomiting/diarrhea, sedated or stimulated) with the IVIS ten-minute minimal-risk note; cilantro vs parsley as seedling lookalikes; rosemary as the entry pet blogs dispute without a source.
- **Differentiating device 3 — light in foot-candles and PPFD.** UT Extension W1288-B sole-source targets (basil 1,400 FC at 16 h / 1,100 FC at 20 h; baby leafy crops 1,000/750) converted with the site's established factors (FC ÷ 5 ≈ daylight PPFD; LED 0.0135 µmol/lux; DLI = PPFD × h × 0.0036) into the 200–300 µmol/m²/s band from `grow-light-distance-houseplants`, plus a 5-row winter windowsill table and the measured 40 W tube falloff (260 FC at 12 in. → 110 FC at 24 in.).
- **Differentiating device 4 — where the extension guides disagree.** Rosemary watering (Penn State: never let the mix dry completely vs the internet's "bone dry"), winter fertilizing (Penn State: quarter/half dose every 2 weeks vs Iowa State: skip in winter), low-light herbs (Penn State's two are lemon balm and tarragon — one safe, one toxic).
- **Differentiating device 5 — pet-home placement numbers.** 36 in. surface / 24 in. from launch edges, 15 lb floor-pot threshold, 1 in. pebble top-dressing, cat grass as the legal target, and the <50°F cold-sill rule for basil (Illinois Extension; UC Davis; Frontiers 2023).
- Not copied into the article: unverified herb folklore (e.g., "cats hate rosemary" repellent claims), and the ASPCA catnip page's own dosage language; only the record fields and the IVIS note are stated.
- Benchmarking reviewed: ASPCA individual records, ASPCA list disclaimer, Penn State Extension "Growing Herbs Indoors" and Year-Round Gardening (PBS), Iowa State Extension "Growing Herbs Indoors" (Nov 2023 review), UMD Extension, UVM Extension, UT Extension W1288-B, K-State, NDSU, Illinois Extension (Basil; Herbs all winter), OSU Extension and Wisconsin Extension (cilantro), UC Davis Postharvest, Frontiers in Plant Science 2023 (basil chilling), IVIS (catnip). Reddit direct fetch remains HTTP 403, so no community vocabulary sampling this run.

## Structure
- Direct Answer Lead in the first two sentences. 11 H2 blocks with H3 subsections, no skipped heading levels.
- 4 Markdown tables (7-row non-toxic care matrix; 10-row toxic table; 5-row winter light table; 4-row placement table), all auto-wrapped by `rehype-table-wrapper.mjs` (4 `<table>` and 4 `div.table-wrapper` in the built HTML).
- `careSpecs` 4 keys populated with measurable values (FC/PPFD, 1 in. water trigger, 40%–50% RH, ASPCA status). 4 `faqs` matching the bottom FAQ section (FAQPage JSON-LD with 4 questions verified in the build output).
- Internal links: grow-light-distance, spider-mites knockdown, fungus gnats, dog-safe floor guide, cat-safe roster, holiday plants, plus `/category/pet-safe/`. All verified to resolve in `dist/client`.
- `featured` unchanged: only `monstera-deliciosa-care-guide.md` remains `true`.
- `master.md` untouched this run (PART 2 weekly update is due in the next weekly cycle).

## Notes / open items
- Build: `NODE_OPTIONS="--require /workspace/work/tools/localhost-patch.cjs" npm run build` — passed (25 pages, Zod schema, sitemap + RSS generated).
- Category totals after this post: Care Guides 4, Soil & Light 4, Troubleshooting 4, Pet-Safe 4 (16 posts). The 4:4:4:4 balance is complete.
- `canonical` and `sitemap-0.xml` still point at `https://verdantbench.com` until the custom domain is connected (unchanged; still awaiting 호롱 님's domain confirmation).
- Mail check (`verdantbench OR "botanical-blog" OR "Verdant Bench"`, 14 days): 0 threads — no inquiries, no rights/removal/business mail.
