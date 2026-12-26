# 2026-12-26 (evening) — Best Window for Houseplants: South vs. East, West, and North

- **Published (KST)**: 2026-12-26 (2/2 evening run of the daily routine; 19:40 slot)
- **Category**: Soil & Light (8th of the category; total 32 posts — Care Guides 8, Soil & Light 8, Troubleshooting 8, Pet-Safe 8)
- **Target keyword**: which window is best for houseplants / best window for houseplants (secondary: window direction for plants, south facing window plants, north facing window plants, east facing window plants, west facing window plants, best window for plants, window light for houseplants, houseplant window light)
- **URL slug**: `best-window-for-houseplants`
- **Live URL**: https://botanical-blog.jnarada.workers.dev/posts/best-window-for-houseplants/
- **Image**: `public/images/posts/best-window-for-houseplants.jpg` (1280×720 progressive JPEG, q88, resized with PIL from the generator's 1344×756 baseline JPEG; PART 2 fixed style — a calm sunlit studio corner with a tall white-framed south window on the left casting low winter sunbeams across a pale oak bench, a monstera in the direct beam, a variegated snake plant in partial light, and a trailing pothos in softer shade, sheer linen curtain, white walls; no text/numbers/logos; checked visually with `read_file`)
- **Origin**: written fresh this run to complete the 8·8·8·8 category balance after the 12-26 morning Troubleshooting post. `images` CLI returned ok on the first generation (no 429).
- **Mail check** (`verdantbench OR "botanical-blog" OR "Verdant Bench"`, newer_than:3d and 7d/in:anywhere): 1 result newer_than:3d — self-sent `[운영 정리] 12/24 긴급 0건 · 결정 6건` (plus older self-sent operational summaries, a Google Search Console ownership notice, and the old trashed daily reports) — no reader inquiry, no reply, no opreport urgent.
- **Inbound hub links added**: one sentence + link in `snake-plant-light-requirements.md` ("Which Window Gives You Which Number") and one in `how-long-should-grow-lights-be-on.md` ("Working With Window Light") pointing to the new post, so the light cluster links both ways.

## Why this article and this angle
- **Topic gap**: Soil & Light covered substrates (aroid mix, perlite vs pumice, peat vs coir, coffee grounds), container capacity, and grow-light distance/hours, but not **window orientation** — an explicitly in-scope Soil & Light subject and a high-intent evergreen question with no existing page. It also gives the light cluster a hub to link to.
- **Seasonal fit**: published in late December, the one week the south-window advantage is largest, so the article leads with the evergreen direction ranking and then explains the winter/summer flip.
- **Common-sense note on the SERP**: a new competitor article on winter window light appeared the same day; this post is the broader window-first guide (four directions, distance, glass, plant matching, diagnostics) and uses independent extension primary sources throughout rather than that article's NREL four-city table.

## Differentiating devices
- **Differentiating device 1 — direction as a ranking, not a reading.** Starts from the WSU / Nebraska 100 / 60 / 20 rule (south / east–west / north) and immediately converts it to foot-candles via Illinois Extension's window × distance point table and the Maryland/UF-IFAS four bands. Then a side-by-side of **six extension band systems** (UMD/UF-IFAS, Missouri G6515, Clemson HGIC 1450, Tennessee W 1128-A, Colorado State PlantTalk 1352, Illinois point estimates) and why they disagree (minimum vs optimum vs midpoint; arbitrary boundaries).
- **Differentiating device 2 — east vs. west, same 60%, different window.** Nebraska (west warmer than east), Tennessee W 1128-A (east morning sun, cooler; west afternoon sun, slightly warmer), USask (east 2–4 h morning sun; west about 8 h exposure), and the morning-vs-afternoon hardening argument.
- **Differentiating device 3 — distance table and the inverse-square myth.** Reproduces Illinois's window × distance grid (1,500 → 300 → 150 → 75 FC across one room), NYBG's 2–3 / 5 / 8 ft bands, Cornell's winter example (4,000 outdoor → 1,000 at south glass → 100 at 10 ft), Missouri's 10 ft line, and explains why the point-source inverse-square law does not apply to a window. Practical rule: within 5 ft of south, 3–5 ft of east/west, or directly in front of north.
- **Differentiating device 4 — season flips the ranking.** Cornell day length (about 9 h late December vs 15 h June), Colorado State's seasonal light zones (high >1,000 FC within 2 ft of south Oct–Mar; medium within 2 ft of north Apr–Sep; low within 2 ft of north Oct–Mar), Nebraska's "east in summer may need south in winter", Missouri's "in winter any houseplant benefits from a south window" plus summer sunburn warning, NYBG summer move to east/north, NREL overhang shading geometry, Tennessee "sunlight reaches further into a room in winter", with a season × window table.
- **Differentiating device 5 — the glass tax.** Pilkington ATS-148 (81% visible transmittance clear double-glazed, 75% low-e, 59% solar-control low-e) and Cardinal's PAR transmission table (83% Clear/Clear down to 45% LoĒ²-240), plus sheer curtain 20–25% (Ask Extension, Illinois), dirty glass up to 50% (NYBG), leaf dust, deciduous trees, overhangs, reflective walls.
- **Differentiating device 6 — five-minute window audit** (compass / morning-afternoon test, lux at leaf height ÷ 10.76 = FC, daylight PPFD factor 0.0185, DLI math, peak vs daily integral caveat).
- **Differentiating device 7 — plant matching table tied to our own care guides** (snake plant, ZZ, pothos, peace lily, monstera, fiddle leaf fig, Christmas cactus, spider plant) using the foot-candle bands stated in each existing post, plus a translation table for "low / bright indirect / high / direct" labels.
- **Differentiating device 8 — symptom diagnostics** (too little vs too much light vs shock vs humidity vs one-sided growth via phototropism), and a winter / summer move checklist.
- **Benchmarking**: web_search top results (NYBG, Naples Botanical Garden, UMD, Oregon State, Missouri Botanical Garden, UF/IFAS, Bloomscape, The Sill, Missouri Extension G6515, Tennessee W 1128-A, Clemson, Colorado State, Nebraska, WSU, USask, Cornell, Illinois, UMN, Pilkington, Cardinal, NREL via OSTI) — the direction advice is common; the threshold density (FC by distance and season, glass transmittance, sheer %, band disagreement) is what the article adds.

## Structure
- Direct Answer Lead in the first two sentences; 13 H2 blocks (11 body blocks plus Sources and FAQ), 9 H3 subsections; no skipped heading levels.
- 8 Markdown tables (four windows at a glance; six band systems; Illinois distance grid; season × window; obstructions; plant matching; label translation; light diagnostics), all auto-wrapped by `rehype-table-wrapper.mjs` (8/8 in built HTML).
- `careSpecs` 4 keys populated with measurable values; 4 `faqs` matching the bottom FAQ section (FAQPage JSON-LD 4 questions in built HTML).
- Internal links: 25 internal hrefs in built HTML, 0 missing post/category targets (1 category + 12 posts: snake plant light, ZZ, pothos, peace lily, monstera, fiddle leaf fig, Christmas cactus, spider plant, crispy brown tips, grow light distance, grow light hours, pot capacity).
- `featured` unchanged: only `monstera-deliciosa-care-guide.md` remains `true`.
- Build: `NODE_OPTIONS=... npm run build` → 41 pages built; Zod schema, sitemap (`best-window-for-houseplants` present in `sitemap-0.xml`), RSS, canonical (`https://botanical-blog.jnarada.workers.dev/posts/best-window-for-houseplants/`) verified.
- `src="#"` / empty `src` audit: 0 files in `dist/`, 0 `<img>` or `<table>` tags in the markdown.
- `readingTime`: "12 min read" (~7,900 words including sources).

## Notes / open items
- No email report sent (email reporting stopped 2026-12-22; opreport only). No urgent item, so no opreport sent this run.
- Category totals after this post: Care Guides 8, Soil & Light 8, Troubleshooting 8, Pet-Safe 8 (32 posts; balance complete).
- Custom domain still pending 호롱 님's choice; canonical/sitemap/RSS point at `https://botanical-blog.jnarada.workers.dev`.
