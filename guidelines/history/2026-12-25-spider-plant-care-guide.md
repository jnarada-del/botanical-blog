# 2026-12-25 (morning) — Spider Plant Care Guide: Light, Water, Fluoride, and Plantlets

- **Published (KST)**: 2026-12-25 (1/2 morning run of the daily routine; 08:40 slot)
- **Category**: Care Guides (8th of the category; total 29 posts — Care Guides 8, Soil & Light 7, Troubleshooting 7, Pet-Safe 7)
- **Target keyword**: spider plant care (secondary: spider plant care guide, spider plant light, spider plant watering, spider plant brown tips, spider plant fluoride, spider plant safe for cats, spider plant plantlets, spider plant propagation, spider plant root bound, spider plant losing variegation)
- **URL slug**: `spider-plant-care-guide`
- **Live URL**: https://botanical-blog.jnarada.workers.dev/posts/spider-plant-care-guide/
- **Image**: `public/images/posts/spider-plant-care-guide.jpg` (1280×720 progressive JPEG, q88, resized with PIL from the generator's 1344×756 PNG; PART 2 fixed style — variegated spider plant with arching green and cream-striped leaves in a cream stoneware pot on a pale oak bench, long stolons trailing with small plantlets, glass of water and brass pruning snips beside it, bright window with sheer linen curtains, soft winter daylight; no text/numbers/logos; checked visually with `read_file`)
- **Origin**: written fresh this run; balances the 4 categories after the 12-24 pair (Soil & Light 7, Pet-Safe 7) by opening the next Care Guides species hub. `images` CLI returned ok (no 429).
- **Mail check** (`verdantbench OR botanical-blog`): 1 result — Google Search Console Team "Search Console 사용하기" (automated service notice, 2026-12-23 08:29, already logged 12-23) — not an inquiry, no reply, no opreport urgent.

## Why this article and this angle
- **Topic gap**: Care Guides had species hubs for pothos, monstera, peace lily, fiddle leaf fig, ZZ, Christmas cactus and snake plant light, but not the most popular beginner houseplant and the one the blog already uses as its brown-tip example: spider plant (`Chlorophytum comosum`). It is also the pet-safe counterweight to the three toxic-aroid cat guides (pothos, monstera, peace lily) and connects to the 12-19 fluoride/humidity math post.
- **Differentiating device 1 — the fluoride budget.** Connection of Boodley (Cornell) 0.25 ppm damage threshold to CDC's 0.7 mg/L U.S. fluoridation level (2.8× the threshold), EPA's 2.0/4.0 mg/L figures, the transpiration-stream accumulation mechanism (PNW handbook), and a water-option table (tap, standing, boiled, carbon pitcher, RO, distilled, rainwater, softened, well) built on ADA Fluoridation Facts 2025 and CDC filter guidance — including the two common myths (standing overnight does not remove fluoride or chloramine; softeners do not lower fluoride and add sodium).
- **Differentiating device 2 — light in FC/PPFD.** University of Minnesota bands (low 50–150, medium 150–250, high 250–450 µmol/m²/s) mapped onto Illinois Extension window readings (75/150/300/1,500 FC) for a 4-tier table of what the plant does at each spot; grow light 150–250 µmol/m²/s at 12–18 in. white LED, 12–14 h; the short-day plantlet trigger (<12 h light for 3+ weeks, NC State) and the winter grow-light conflict.
- **Differentiating device 3 — the pour at the 1-inch trigger.** Derived pour table for 4–12 in. pots (half the 2-inch depth math in our pot-capacity guide): 6-in. pot 110–165 mL, weight loss 92–139 g; seasonal trigger top 1/2 in. Nov–Mar (NYBG).
- **Differentiating device 4 — temperature/humidity winter table.** Clemson 65–75°F day / 50–55°F night; UF/IFAS <55 too cool, >80 too warm; NYBG <50°F and cold-window micro-climate; EPA 30–50% RH; misting/pebble-tray limits from the 12-19 humidity math post (Kohl 1994).
- **Differentiating device 5 — snug pot / repotting table.** UW-Madison "plantlets best when slightly pot-bound"; NYBG "tight pot more productive, loose pot fewer plantlets"; Clemson roots crack the container; UF/IFAS yearly while young then every other year; NYBG root ball 1 in. below rim, repot any season; Clemson 4–6 months before feeding after repotting.
- **Differentiating device 6 — feeding table by season/situation** (UW-Madison every 3–4 months; NYBG monthly half strength for plantlet-forming mature plants; Missouri no winter fertilizer without supplemental light; MSU/Boodley superphosphate as a fluoride source).
- **Differentiating device 7 — 10-row symptom diagnostic table** linking to our yellow-leaf, root rot, mealybug, spider mite, fungus gnat, white mold guides; pest list (UW-Madison scale + mealybugs; Clemson adds whiteflies, mites, aphids).
- **Differentiating device 8 — propagation timeline table** (trigger weeks 0–3; stolon/flower weeks 1–4; pinned on soil ~2 months; 6+ leaves and rootlets; water to 1 in.; division any season).
- **Differentiating device 9 — pet verdict.** ASPCA non-toxic to dogs and cats; NC State non-toxic to cats, dogs, horses; accessories as the real hazard (systemic granules, pebble top dressing, saucer water, dangling plantlets).
- **Differentiating device 10 — what doesn't work**: air purification (Cummings & Waring 2019 median CADR 0.023 m³/h; 460–46,000 plants for 500 sq ft), standing water for fluoride, softened water, misting, oversized pot, calendar repotting, high-humidity requirement.

## Structure
- Direct Answer Lead in first two sentences; 12 H2 blocks in body plus FAQ, 11 H3 subsections; no skipped heading levels.
- 9 Markdown tables (care snapshot; light tiers; pour at 1-in. trigger; winter settings; root signals; feeding; water options; propagation timeline; symptom diagnostic), all auto-wrapped by `rehype-table-wrapper.mjs` (9/9 in built HTML).
- `careSpecs` 4 keys populated with measurable values; 4 `faqs` matching the bottom FAQ section (FAQPage JSON-LD 4 questions in built HTML).
- Internal links: 30 internal hrefs in built HTML, 0 missing post/category targets (categories care-guides, pet-safe; post links incl. pothos, peace lily, fiddle leaf fig, monstera, crispy brown tips, yellow leaves, root rot, mealybugs, spider mites, fungus gnats, white mold, pot capacity, grow light distance, grow light hours, cat roster, dog floor guide, pothos/monstera/peace-lily toxic posts).
- `featured` unchanged: only `monstera-deliciosa-care-guide.md` remains `true`.
- Build: `NODE_OPTIONS=... npm run build` → 38 pages built; Zod schema, sitemap (`spider-plant-care-guide` present in sitemap-0.xml), RSS, canonical (`https://botanical-blog.jnarada.workers.dev/posts/spider-plant-care-guide/`) verified.
- `readingTime`: "12 min read" (~7,850 words in body incl. sources).

## Notes / open items
- No email report sent (email reporting stopped 2026-12-22; opreport only). No urgent item, so no opreport sent this run.
- Category totals after this post: Care Guides 8, Soil & Light 7, Troubleshooting 7, Pet-Safe 7 (29 posts).
- Custom domain still pending 호롱 님's choice; canonical/sitemap/RSS point at `https://botanical-blog.jnarada.workers.dev`.
