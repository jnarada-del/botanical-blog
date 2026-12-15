# 2026-12-16 (morning) — Holiday Plants and Pets: What's Safe, What's Overrated

- **Published (KST)**: 2026-12-16 08:55 (1/2 morning run of the daily routine; 08:40 slot)
- **Category**: Pet-Safe (3rd of the category; completes the 3:3:3:3 balance — Care Guides 3, Soil & Light 3, Troubleshooting 3, Pet-Safe 3)
- **Target keyword**: holiday plants safe for pets
- **Secondary intents**: are poinsettias toxic to cats, is christmas cactus safe for cats, amaryllis toxic to dogs, christmas plants safe for pets, norfolk island pine toxic to cats, rosemary safe for cats, mistletoe toxic to dogs, cyclamen toxic to pets
- **URL slug**: `holiday-plants-pet-safe-guide`
- **Live URL**: https://botanical-blog.jnarada.workers.dev/posts/holiday-plants-pet-safe-guide/
- **Image**: `public/images/posts/holiday-plants-pet-safe-guide.jpg` (1280×720 progressive JPEG, q88, converted from the generator's 1672×941 PNG with PIL; PART 2 fixed style — blooming holiday cactus in speckled stoneware beside a Norfolk Island pine in a linen-wrapped pot, rosemary sprig and kraft gift box out of focus, winter window light, no text/numbers/logos)

## Why this article and this angle
- The two existing Pet-Safe posts are rosters (12 cat-safe, 9 dog-safe), and a third roster would have duplicated them. This one takes the seasonal decision space instead — mid-December search intent ("are poinsettias toxic", "is christmas cactus safe") — and complements the rosters as the "which of these should leave the house tonight" piece.
- **Differentiating device 1 — verdicts ordered by severity, not by reputation.** The thesis in the Direct Answer Lead is that the poinsettia is the mildest plant on a December shelf and the bulbs/mistletoe/cyclamen tuber are the real exposures, which is the opposite of what most top-ranking pages imply.
- **Differentiating device 2 — the ASPCA's own wording, quoted.** Poinsettia record: "generally over-rated in toxicity" (irritant sap). Pet Poison Helpline: diterpenoid euphorbol esters + saponin-like detergents, "greatly exaggerated", self-limiting, rarely requires treatment. The myth is corrected with the source's language instead of a restatement of the myth.
- **Differentiating device 3 — a naming problem most pages skip.** ASPCA files the plant as *Schlumbergera bridgesii*; Iowa State Extension states most plants sold as "Christmas cactus" are Thanksgiving cactus (*S. truncata*) with no separate ASPCA entry. Resolved with the measurable ID rule (smooth scallops vs pointed teeth) rather than a vague caveat.
- **Differentiating device 4 — measurable light.** Mississippi State University Extension bands (150-1,000 FC in the species tables; below ~50 FC will not sustain plant life; 1,000→100 FC falloff within a few feet) applied to all three safe picks, plus Iowa State's photoperiod numbers for holiday cactus (14-16 h uninterrupted darkness; >70°F blocks flowering) and NC State's 55-65°F / 9 ft indoor figures for Norfolk Island pine.
- All 9 verdict rows were verified against the individual ASPCA record pages (Poinsettia, Amaryllis, Narcissus, Cyclamen, Holly *Ilex opaca*, Mistletoe "American", Christmas Cactus, Australian Pine = Norfolk Island pine, Rosemary). The food/gift table uses the ASPCA "People Foods to Avoid Feeding Your Pets" page (methylxanthines, tartaric acid, xylitol, macadamia, Allium, alcohol/yeast dough).
- Benchmarking reviewed: ASPCA records and the Oct 2025 ASPCA oxalate article, Pet Poison Helpline, Iowa State Extension holiday cacti pages, Mississippi State Extension P1012, NC State Plant Toolbox, Cornell Feline Health Center, VCA, BHG (ASPCA toxicologist quotes). Reddit still returns HTTP 403 for direct fetch, so community phrasing was not sampled this run.
- Not copied into the article: unverified claims checked and dropped — the 1919 poinsettia-child story, "cats hate rosemary" repellent lore, and Christmas-tree-needle toxicity (no ASPCA entry; only the stand water and cord hazards are stated).

## Structure
- Direct Answer Lead in the first two sentences (three ASPCA non-toxic picks named; poinsettia reclassified as the mildest; bulbs/mistletoe/cyclamen named as the real exposures).
- 4 Markdown tables, all auto-wrapped by `rehype-table-wrapper.mjs` (4 `table-wrapper` divs for 4 `<table>` in build output): December verdict table (9 rows), safe-pick care table (3 rows), placement math table (5 rows), gift/food hazard table (7 rows).
- `##` for major sections, `###` for the three species subsections; no skipped levels. `careSpecs` 4 keys populated; 4 `faqs` matching the bottom FAQ section (FAQPage JSON-LD present in build output).
- Internal links: `/posts/pet-safe-houseplants-for-cats/` (twice — granule tip and lily distinction), `/posts/dog-safe-houseplants-floor-level-guide/` (six-step triage detail), plus the site's category pages. No new outbound links were needed; every claim is attributed in the Sources section (ASPCA records, ASPCA people foods, Pet Poison Helpline, Iowa State Extension, Mississippi State Extension, NC State Extension).
- `featured` unchanged: only `monstera-deliciosa-care-guide.md` remains `true`.

## Notes / open items
- Build: `NODE_OPTIONS="--require /workspace/work/tools/localhost-patch.cjs" npm run build` → 21 pages, Zod schema passed, sitemap + RSS generated.
- Category totals after this post: Care Guides 3, Soil & Light 3, Troubleshooting 3, Pet-Safe 3 (12 posts).
- `canonical` and `sitemap-0.xml` still point at `https://verdantbench.com` until the custom domain is connected (unchanged; still awaiting 호롱 님's domain confirmation).
- Mail check (`verdantbench OR "botanical-blog" OR "Verdant Bench"`): 0 threads — no inquiries, no rights/removal/business mail.
