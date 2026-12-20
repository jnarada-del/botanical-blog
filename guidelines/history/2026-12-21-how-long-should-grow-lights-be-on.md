# 2026-12-21 (morning) — How Long Should Grow Lights Be On? Houseplant Hours and DLI

- **Published (KST)**: 2026-12-21 08:55 (1/2 morning run of the daily routine; 08:40 slot)
- **Category**: Soil & Light (6th of the category; total 21 posts — Care Guides 5, Soil & Light 6, Troubleshooting 5, Pet-Safe 5)
- **Target keyword**: how long should grow lights be on for houseplants
- **Secondary intents**: how many hours grow light houseplants, grow light 24 hours, grow light schedule, daily light integral houseplants, grow light photoperiod christmas cactus poinsettia, grow light winter hours
- **URL slug**: `how-long-should-grow-lights-be-on`
- **Live URL**: https://botanical-blog.jnarada.workers.dev/posts/how-long-should-grow-lights-be-on/
- **Image**: `public/images/posts/how-long-should-grow-lights-be-on.jpg` (1280×720 progressive JPEG, q88, converted from the generator's 1344×756 PNG with PIL; PART 2 fixed style — golden pothos, young monstera, and snake plant in cream stoneware pots on a pale oak shelf under a slim white LED grow light bar beside a bright winter window with a sheer linen curtain, a plain white round outlet timer on the wall; no text/numbers/logos, checked visually)
- **Origin**: written fresh this run. `images` CLI returned ok (no 429).

## Why this article and this angle
- Chosen for category balance (Soil & Light 5 → 6; the 5·5·5·5 balance from 12-20 is kept and the morning slot rotates back to Soil & Light) and for winter search intent — December daylight is 8.5–10.5 hours in most US cities and growers are running fixtures. The existing Soil & Light posts cover substrate and the distance/height dial (`grow-light-distance-houseplants`); no post targeted the hours/photoperiod keyword.
- **Differentiating device 1 — one table separating "total hours" from "fixture hours".** UMN, Missouri, K-State, NYBG, Bloomscape and UConn numbers look contradictory until you sort whether each counts window light or fixture time; the article's first table has a "what the number counts" column and reconciles the 16-hour ceiling vs 16–18 hour exception (Maryland/Illinois cap vs Missouri/K-State/NYBG/UMN seedlings).
- **Differentiating device 2 — DLI math with a computed hours × intensity grid.** Iowa State formula (DLI = PPFD × hours × 0.0036), the 3–6 / 6–10 / 12–16 / 18–30 bands, UNH/Purdue (4–6, 6–8, 10–12, 14–20, seedlings 8–14), MSU Runkle greenhouse table (foliage 6–10, plugs 6–10/10–15, potted flowering 12+, fruiting 15+) and his caveat that there is no such thing as a DLI requirement. Grid: 50–400 µmol/m²/s × 10/12/14/16 h, bold cells in the 6–10 band, plus hours needed for 6.0 DLI (shows 50 µmol maxes at 2.9 in 16 h; 100 µmol at 16 h gives 5.8).
- **Differentiating device 3 — measured evidence against 24 hours.** Conover, Poole & Nell 1982 (JASHS 107(5):817): five foliage species at 12/18/24 h — all declined at 24 h with foliar chlorosis; the 24-hour group got the most photons (computed 2.25 vs 1.12/1.68 mol/m²/day) and finished worst. Acta Horticulturae 481: tomato chlorosis at 20–24 h, no gain at 17 h over 14 h, a split night (3.5 h light) caused the same harm; pepper blistering at 20–24 h. Shibaeva et al. 2023 review: photooxidation, stress-induced senescence, circadian asynchrony.
- **Differentiating device 4 — photoperiod table.** Short-day (Christmas cactus, poinsettia, kalanchoe, chrysanthemum; Maryland ≤11 h day, NYBG ~10 h), long-day (gloxinia, tuberous begonia), day-neutral (flowering maple, Crossandra, gerbera), and an honest "disputed" row for African violet (UMN long-day vs NYBG short-day; Missouri grows it at 16–18 h). Clemson Christmas cactus numbers (6 weeks, 14 h uninterrupted darkness, 2 h interruption inhibits) linked to the Christmas cactus guide.
- **Differentiating device 5 — winter solstice daylight arithmetic.** Dec 21, 2026 day length (Seattle 8 h 26 min, Minneapolis 8 h 46, Chicago 9 h 08, New York 9 h 15, Los Angeles 9 h 53, Miami 10 h 32) and hours short of 12 and 14; worked example adding a 200 FC / 40 µmol window reading (0.7 DLI) to a 150 µmol LED at 12 h (6.5) = ~7.2 DLI.
- Also: Missouri/K-State rule to run fixtures during daylight hours; seasonal timer table; 7-row diagnostic table; "What Doesn't Work" (24 h, adding hours to a weak fixture, watts/lumens, one timer all year, DLI as species spec).

## Structure
- Direct Answer Lead in the first two sentences; 11 H2 blocks (incl. Sources and FAQ) with 9 H3 subsections, no skipped heading levels.
- 7 Markdown tables (hours by plant type; DLI targets by source; hours × intensity grid; photoperiod classes; winter solstice daylight; seasonal timer; diagnostic table), all auto-wrapped by `rehype-table-wrapper.mjs` — verified 7 `<table>` and 7 `table-wrapper` in built HTML.
- `careSpecs` 4 keys populated with measurable values (hours by plant group + 16 h ceiling; watering interval change; 40–60% RH / VPD 0.8–1.2 kPa / fixture ≥12 in.; pet-safe fixtures with reach numbers).
- 4 `faqs` matching the bottom FAQ section (FAQPage JSON-LD present): how long?, 24 hours?, with window light?, Christmas cactus/poinsettia?
- Internal links: grow-light-distance-houseplants (×4), snake-plant-light-requirements, pothos-care-guide, zz-plant-care-guide, monstera-deliciosa-care-guide, christmas-cactus-care-watering-bloom (×2), holiday-plants-pet-safe-guide, houseplant-leaves-turning-yellow-diagnosis, chunky-aroid-soil-mix-guide, how-much-water-does-a-pot-hold, plus `/category/soil-and-light/`. All internal links verified to resolve in `dist/client`.
- `featured` unchanged: only `monstera-deliciosa-care-guide.md` remains `true`.

## Notes / open items
- Mail check (`verdantbench OR "botanical-blog" OR "Verdant Bench"`, `in:anywhere`): 0 threads; recent inbox (4 days) and spam (7 days) scanned — no Verdant Bench inquiries; no rights/deletion/partnership/spam items.
- Category totals after this post: Care Guides 5, Soil & Light 6, Troubleshooting 5, Pet-Safe 5 (21 posts).
- `canonical` and `sitemap-0.xml` still point at `https://verdantbench.com` until the custom domain is connected (unchanged; awaiting 호롱 님's domain confirmation).
- PART 2 was not edited this run (weekly benchmarking update was completed 12-20 morning, commit `18fc0d5`).
