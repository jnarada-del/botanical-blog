# Publish Log — 2026-12-12 — How Far Should a Grow Light Be From Houseplants?

- **Published**: 2026-12-12 (19:40 KST evening routine)
- **Title**: How Far Should a Grow Light Be From Houseplants? Measured Guide
- **Target keyword**: how far should a grow light be from houseplants
- **Supporting long-tail**: grow light distance chart, how many hours grow light houseplants, grow light PPFD at canopy, lux to PPFD conversion houseplants, can a grow light be too close
- **Category**: Soil & Light (second post in this category)
- **URL slug**: `grow-light-distance-houseplants`
- **Image**: `public/images/posts/grow-light-distance-houseplants.jpg` — AI-generated editorial still life (white LED bar on chains above monstera, pothos, snake plant on an oak bench), generated at 1672×941 PNG and converted to a true 1280×720 JPEG (q88, progressive) with PIL; no text or watermark

## Summary of changes

- New article under `src/content/posts/`; no template, layout, config, or domain/canonical changes.
- Structure follows `guidelines/master.md`: Direct Answer Lead (the hang heights and the 58% falloff figure in the first two sentences), measured thresholds throughout (FC, lux, µmol/m²/s, DLI, inches/cm, leaf-surface temperature), three Markdown tables (distance by plant group and fixture, measured falloff with converted PPFD/DLI, symptom-based diagnostic), `careSpecs` all four keys, four `faqs` (FAQPage JSON-LD generated at build), `##`/`###` hierarchy for the sticky TOC.
- Internal links: `/posts/monstera-deliciosa-care-guide/`, `/posts/pet-safe-houseplants-for-cats/`, `/posts/chunky-aroid-soil-mix-guide/`, `/category/soil-and-light/`, `/category/care-guides/`.
- `featured: false`; the Monstera care guide remains the single featured hero post.
- Category balance after this run: Care Guides 1, Soil & Light 2, Troubleshooting 1, Pet-Safe 1 — Soil & Light was the oldest single-post category (12-08) and was chosen first under the balancing rule.

## Source verification

All quantitative claims trace to primary extension publications fetched during this run:

- **University of Minnesota Extension**, "Lighting for indoor plants and starting seeds" — light bands (50–150 / 150–250 / 250–450 µmol/m²/s = 50–250 / 250–1,000 / >1,000 FC), plant lists by band, leggy/stretch and scorch symptom language.
- **Iowa State University Extension**, "Sources of Supplemental Light for Indoor Plants" — fluorescent 6–12 in, LED 12–24 in, ≥3,000-lumen full-spectrum LED shop fixture, PPFD declining with distance; and "Important Considerations for Providing Supplemental Light to Indoor Plants" — 12–14 h typical duration (acceptable 10–16), DLI targets 3–6 / 6–10 / 12–16 mol/m²/day by group, DLI = PPFD × hours × 0.0036.
- **University of Missouri Extension G6515**, "Lighting Indoor Houseplants" — Table 1 measured foot-candles below standard 40 W fluorescent tubes (500 / 260 / 110 / 60 / 40 FC at 0.5 / 1 / 2 / 3 / 4 ft; 200 FC one foot to the side at 1 ft), 16–18 h for windowless plants, 6–12 in placement, reflector/white-paint advice, end-of-tube dimming.
- **Apogee Instruments**, "Conversion – PPFD to Lux" — lux→PPFD factors 0.0135 (cool-white fluorescent), 0.0185 (sunlight).

Arithmetic used in the article (checked by hand): 1 FC = 10.76 lux; PPFD = lux × 0.013–0.015; DLI = PPFD × h × 0.0036, shortcut DLI ≈ lux × h ÷ 20,000. Derived numbers published in the article: 260 FC → ~38 µmol/m²/s → 1.6 DLI at 12 h; 110 FC → ~16 µmol/m²/s → 0.7 DLI; 500 FC → ~73 µmol/m²/s → 3.1 DLI; 6 DLI at 12 h = ~140 µmol/m²/s = 9,300–10,300 lux; 3 DLI at 12 h = 4,600–5,100 lux; 10 DLI at 14 h = 13,200–14,700 lux. Inverse-square is presented as an upper bound for point sources, with Missouri's measured linear-tube falloff (42% at double distance, not 25%) as the correction.

## SERP benchmarking notes

Top-ranking results reviewed before writing: UMN Extension "Lighting for indoor plants", Iowa State Extension supplemental-light pages, Next Wave Zones "Grow Light Distance for Houseplants: PPFD Chart" (2026-10-13), Light Meter Guide "How Far Should a Grow Light Be From Plants?" (2026-11-18), SnugGreen distance/hours chart. The ranking pages all repeat the same UMN/Iowa State starting distances and a PPFD band table; most stop at "adjust and watch the plant". Differentiation here:

1. **Measured falloff instead of the inverse-square cliché.** Missouri G6515's actual foot-candle-vs-distance table, converted into PPFD and DLI, shows a linear tube keeps 42% of its light at double distance — so the common "quarter the light" claim is wrong for shop fixtures and right for bulbs. No reviewed competitor uses measured data this way.
2. **The weak-fixture arithmetic nobody states.** One 40 W tube at 24 in = ~0.7 DLI, below even the low-light band; two tubes at 12 in ≈ 2.5 DLI. That explains why older extension guidance demands 16–18 h and why a modern LED panel does in three hours what a tube cannot do in twelve.
3. **A phone-meter protocol with an error bar.** lux → FC → PPFD → DLI with the Apogee factors, an explicit ±20–30% uncertainty, the warning that pink/red-heavy LEDs break phone sensors, and lux targets per DLI band so a reader can act on a 2,000-lux reading.
4. **A symptom table that names the direction and size of the fix** (halve the distance, raise 25–50%, cut 30%) plus the heat distinction — LED burn happens with no infrared warning — and the point that the leaf which formed before the change will never un-stretch, so the next two leaves are the test.

## Verification

- `npm run build` (with `NODE_OPTIONS="--require /workspace/work/tools/localhost-patch.cjs"`) passed: Zod schema, Astro static build (14 pages, new post at `/posts/grow-light-distance-houseplants/`), `rehype-table-wrapper` wrapping all 3 tables, `sitemap-index.xml`, `rss.xml`, FAQPage JSON-LD in the rendered HTML, image copied to `dist/client/images/posts/`.
- Deployment: `git push origin main` to `jnarada-del/botanical-blog`, Cloudflare Workers auto-deploy (`botanical-blog`).
