# 2026-12-17 (evening) — Christmas Cactus Care: Watering, Light, and Getting It to Bloom

- **Published (KST)**: 2026-12-17 19:45-20:00 (2/2 evening run of the daily routine; 19:40 slot)
- **Category**: Care Guides (4th of the category; total 14 posts — Care Guides 4, Soil & Light 3, Troubleshooting 4, Pet-Safe 3)
- **Target keyword**: christmas cactus care
- **Secondary intents**: how often to water a christmas cactus, christmas cactus dropping buds, thanksgiving cactus vs christmas cactus, how to get a christmas cactus to bloom, christmas cactus light requirements, is christmas cactus toxic to cats
- **URL slug**: `christmas-cactus-care-watering-bloom`
- **Live URL**: https://botanical-blog.jnarada.workers.dev/posts/christmas-cactus-care-watering-bloom/
- **Image**: `public/images/posts/christmas-cactus-care-watering-bloom.jpg` (1280×720 progressive JPEG, q88, converted from the generator's 1344×756 PNG with PIL; PART 2 fixed style — Christmas cactus with scalloped segments and coral-pink blooms in a cream stoneware pot on a pale oak bench, linen curtain, soft winter window light, no text/numbers/logos)
- **Origin**: seasonality pick. December is the peak search window for this plant, the catalogue had no holiday-cactus care page, and the 12-16 Pet-Safe post established the safety fact this page can now link back into instead of repeating.

## Why this article and this angle
- **Timing**: the article lands in the exact week the plant is bought and given; the 12-16 post covered holiday-plant *toxicity*, leaving the *care* intent unserved.
- **Differentiating device 1 — stage-based watering, not one rule.** The competition (The Sill, most blogs) gives a single "every 1-2 weeks". Clemson's stage split (dry to the touch in growth / evenly moist from bud set through bloom / drier in the post-bloom rest) is the actual mechanism behind both bud drop and root rot, and it is presented as a 3-row stage table.
- **Differentiating device 2 — the bloom cycle in hours and degrees.** A phase table of photoperiod (14+ h continuous darkness per Clemson, 13 h per NC State), night temperature (60-68 °F, 50-59 °F bypasses day length, 90 °F causes drop), plus the concrete "could you read a book in the room at 10 p.m.?" darkness test, and the two pinching dates (early June, end of September, terminals under 1 cm).
- **Differentiating device 3 — identification before care.** Segment-margin and anther-color keys separate Thanksgiving, Christmas, and Easter cactus, with the retail reality that most December "Christmas cacti" are *S. truncata* and bloom in November — which reframes the "it won't bloom at Christmas" complaint as normal behaviour.
- **Differentiating device 4 — a bud-drop diagnostic table** ranked by likelihood (transit cold, dry mix, warm room, relocation, light interruption, over-set buds), with the explicit note that fertilizer, humidity and pot size are not on the list.
- All claims attributed: Clemson HGIC 1554 (identification, photoperiod, temperatures, media ratio 60-80/20-40, repot every 3 years, Epsom salts 1 tsp/gal, pinching dates, 7-8 week bloom), Iowa State Extension (60-70 °F, no special cactus mix, post-bloom dry-down, >70 °F delays development), NC State Extension (13 h darkness, top-inch + lift test, pot-bound blooming, 90 °F/50 °F bud drop), RHS (two rest periods, 12-15 °C), The Sill (1-2 week interval, high-calcium water sensitivity), ASPCA (*Schlumbergera bridgesii* non-toxic to dogs, cats, horses).
- Benchmarking reviewed: Clemson HGIC 1554, Iowa State, NC State, RHS, The Sill. Reddit still returns HTTP 403 for direct fetch, so no community sampling this run.

## Structure
- Direct Answer Lead in the first two sentences; 9 H2 blocks with H3 subsections, no skipped heading levels.
- 4 Markdown tables (holiday-cactus identification 5 rows; watering by stage 3 rows; bloom-cycle phases 5 rows; bud-drop diagnostic 7 rows; plus a 6-row year calendar) — all auto-wrapped by `rehype-table-wrapper.mjs`.
- `careSpecs` 4 keys with measurable values (FC/umol, 1 in. depth, RH%, ASPCA record); 4 `faqs` mirrored in the bottom FAQ section for FAQPage JSON-LD.
- Internal links: holiday-plants-pet-safe-guide, snake-plant-light-requirements (FC band), grow-light-distance-houseplants, white-mold-on-houseplant-soil (salt vs fungus crust), chunky-aroid-soil-mix-guide, perlite-vs-pumice-houseplant-soil, houseplant-leaves-turning-yellow-diagnosis, pet-safe-houseplants-for-cats, dog-safe-houseplants-floor-level-guide.
- `featured` unchanged: only `monstera-deliciosa-care-guide.md` remains `true`.

## Notes / open items
- Build: `NODE_OPTIONS="--require /workspace/work/tools/localhost-patch.cjs" npm run build` — verified before push.
- `canonical` and `sitemap-0.xml` still point at `https://verdantbench.com` until the custom domain is connected (unchanged; awaiting 호롱 님's domain confirmation).
- Mail check (`verdantbench OR botanical-blog`, newer_than:2d): 0 threads — no inquiries, no rights/removal/business mail.
