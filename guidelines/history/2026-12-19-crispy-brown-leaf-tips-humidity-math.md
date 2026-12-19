# 2026-12-19 (evening) — Crispy Brown Leaf Tips: The Humidity Math Behind Winter Tip Burn

- **Published (KST)**: 2026-12-19 19:50 (2/2 evening run of the daily routine; 19:40 slot)
- **Category**: Troubleshooting (5th of the category; total 18 posts — Care Guides 4, Soil & Light 5, Troubleshooting 5, Pet-Safe 4)
- **Target keyword**: brown leaf tips houseplant (secondary: crispy brown leaf tips, houseplant humidity winter, VPD houseplants, why are my plant tips turning brown)
- **URL slug**: `crispy-brown-leaf-tips-humidity-math`
- **Live URL**: https://botanical-blog.jnarada.workers.dev/posts/crispy-brown-leaf-tips-humidity-math/
- **Image**: `public/images/posts/crispy-brown-leaf-tips-humidity-math.jpg` (1280×720 progressive JPEG, q88, converted from the generator's 1344×756 PNG with PIL; PART 2 fixed style — spider plant in a cream stoneware pot on a pale oak bench beside a bright frosted window with low winter light, outer leaf tips crisp and browned, a glass of water and a small ceramic dish, trailing heartleaf philodendron at the left edge; no text/numbers/logos in the image)
- **Origin**: written fresh this run. `images` CLI returned ok (no 429).

## Why this article and this angle
- Chosen for category balance (Troubleshooting 4 → 5) and to pick up the 12-18 daily report's evening plan ("Crispy Brown Leaf Tips: Humidity Math — 난방 시즌 10~20% RH 대응"). No existing post covered brown tips or humidity arithmetic; the yellow-leaf post only mentioned dry air in passing.
- **Differentiating device 1 — the furnace math.** Outdoor air at 32°F and 70% RH holds 4.3 mb of vapor; heated to 70°F (saturation 25.0 mb) with no added water it becomes 17% RH. Table of seven outdoor conditions → indoor RH at 70°F and resulting VPD (computed, Tetens equation). Cornell (10–20% in heated homes) and Purdue (down to 15%) cited alongside.
- **Differentiating device 2 — the dew-point shortcut.** Dew point is conserved through heating, so the outdoor dew point is the floor of indoor humidity: outdoor dew point 20°F → 15% at 70°F; to hold 40–50% at 70°F the room's dew point must be 45–51°F. Table of RH at 70°F ↔ vapor pressure ↔ VPD ↔ dew point.
- **Differentiating device 3 — VPD tables with greenhouse benchmarks.** Full VPD grid for 60–80°F × 20–60% RH (Tetens, leaf = air; matches MSU's published 0.55/0.90/1.45 kPa examples within rounding). Benchmarks: MSU (0.3 kPa cuttings, >0.5 kPa finishing, >1.0 kPa high, 2.2 kPa tomato stress), AOS (0.5–1.2 kPa thin-leaved orchids), VCE SPES-817 (0.2–2.0 kPa CEA). Reading: 70°F/30% = 1.75 kPa is already "high"; 40–50% RH gives 1.25–1.50 kPa; EPA 60% ceiling.
- **Differentiating device 4 — humidifier sizing math.** A 10×10×8 ft room (27 kg air) needs only ~85 mL of water to go from 20% to 40% RH at 70°F; steady state at 0.5/1/2 air changes per hour needs 1.2/2.3/4.7 L per day (32°F/70% outdoor), 1.5/3.0/6.0 (20°F/70%), 0.7/1.3/2.7 (40°F/80%). Shows why a 1 L/day desktop unit stalls at 25–30%.
- **Differentiating device 5 — measured effects of folk remedies.** Kohl 1994 (AOS Bulletin): pebble tray +7% at 40 mm in summer, +1% at 110 mm, 0 at 300 mm; winter +3%, +2%, 0; pebbles no effect; covered tank self-regulated to ~52% (30% top open) and 72% (10% open). Cornell/Purdue: misting lasts minutes; humidifier most effective. Comparison table of six methods.
- **Differentiating device 6 — fluoride depth.** Boodley (Cornell, via NCSU): 0.25 ppm F damages Cordyline, Dracaena, Chlorophytum, Zebrina, Calathea, Maranta, Pleomele, Stromanthe; MSU/PNW: municipal fluoridation ~1 ppm, accumulate in margins, pH 6.0–6.8, calcium/dolomite ties it up, perlite/peat/superphosphate sources, RO/charcoal/rainwater. Damaged tissue irreversible (Missouri; MSU).
- Also covered: inconsistent watering; salt buildup (crust on soil/rim; no softened water; no winter fertilizer without supplemental light; flush at 2× pot volume linked to the pot-water post); heat vents/radiators/cold glass/sun scorch (Cornell, Purdue, UC IPM, RHS, Piedmont); root rot check (Cornell); dry air → spider mites link. Trimming is cosmetic until the cause is fixed (Iowa State).

## Structure
- Direct Answer Lead in the first two sentences; 9 H2 blocks (incl. Sources and FAQ) with 15 H3 subsections, no skipped heading levels.
- 6 Markdown tables (pattern diagnosis 7 rows; heated-outdoor-air 8 rows; RH/VPD/dew point 5 rows; VPD grid 5×5; humidifier water per day 3 rows; method comparison 7 rows), all auto-wrapped by `rehype-table-wrapper.mjs`.
- `careSpecs` 4 keys populated with measurable values (FC, 2-in. watering trigger + 240–280 mL, 40–50% RH at 70°F / VPD 1.25–1.50 kPa / EPA 60% ceiling, abiotic tip burn = non-toxic). 4 `faqs` matching the bottom FAQ section (FAQPage JSON-LD).
- Internal links: how-much-water-does-a-pot-hold, houseplant-leaves-turning-yellow-diagnosis, white-mold-on-houseplant-soil, spider-mites-houseplants-knockdown-protocol, grow-light-distance-houseplants, plus `/category/troubleshooting/`. All verified to resolve in `dist/client`.
- `featured` unchanged: only `monstera-deliciosa-care-guide.md` remains `true`.
- `master.md` untouched this run (PART 2 weekly update is due in the next weekly cycle, 12-21).

## Notes / open items
- Build: `NODE_OPTIONS="--require /workspace/work/tools/localhost-patch.cjs" npm run build` — passed (Zod schema, Astro build, sitemap + RSS generated; new post present in rss.xml and sitemap-0.xml).
- Mail check (`verdantbench OR "botanical-blog" OR "Verdant Bench"`, 14 days, `in:anywhere`): 7 threads, all self-sent daily reports in TRASH (12-13 to 12-18); 0 external inquiries. A plain inbox search returned 0 because those self-reports carry the TRASH label.
- Category totals after this post: Care Guides 4, Soil & Light 5, Troubleshooting 5, Pet-Safe 4 (18 posts). Next balance slots: Care Guides 5th or Pet-Safe 5th (12-20 plan: Care Guides 5th "Pothos Care Guide" or Pet-Safe 5th).
- `canonical` and `sitemap-0.xml` still point at `https://verdantbench.com` until the custom domain is connected (unchanged; awaiting 호롱 님's domain confirmation).
- Daily report `[일간보고 - 백호롱]` sent at the end of this run (evening 2/2).
