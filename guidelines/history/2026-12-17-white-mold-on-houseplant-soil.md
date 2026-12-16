# 2026-12-17 (morning) — White Mold on Houseplant Soil: Harmless or a Warning?

- **Published (KST)**: 2026-12-17 08:45 (1/2 morning run of the daily routine; 08:40 slot)
- **Category**: Troubleshooting (4th of the category; total 13 posts — Care Guides 3, Soil & Light 3, Troubleshooting 4, Pet-Safe 3)
- **Target keyword**: white mold on houseplant soil
- **Secondary intents**: is white mold on plant soil harmful, how to get rid of white mold on potting soil, white fuzz on soil, salt buildup vs mold, yellow mushrooms in houseplant pot
- **URL slug**: `white-mold-on-houseplant-soil`
- **Live URL**: https://botanical-blog.jnarada.workers.dev/posts/white-mold-on-houseplant-soil/
- **Image**: `public/images/posts/white-mold-on-houseplant-soil.jpg` (1280×720 progressive JPEG, q88, converted from the generator's 1672×941 PNG with PIL; PART 2 fixed style — terracotta pot on a pale oak windowsill with soft white mycelium patches on dark moist mix, golden pothos trailing, blurred winter window light, no text/numbers/logos)
- **Origin**: drafted 2026-12-16 evening but held back when the `images` CLI returned `429 insufficient_quota` (credit_balance_exhausted). Credits were back on 2026-12-17 08:44, so the held draft was published as this morning's post with `pubDate` moved to 2026-12-17.

## Why this article and this angle
- Highest-volume unserved Troubleshooting intent that the site had no page for; the two existing symptom posts cover yellowing leaves and mites/gnats, not surface growth on the mix.
- **Differentiating device 1 — read the fuzz as an instrument, not an infection.** The Direct Answer Lead settles the diagnosis (saprophytic mycelium, not pathogenic) and immediately reframes the symptom as a dry-down measurement problem, which is the opposite of the "treat it with something" framing on most top pages.
- **Differentiating device 2 — a texture-based lookalike table.** Five things called "white mold on soil" (saprophyte, salt efflorescence, algae, *Leucocoprinus* mushrooms, powdery mildew) separated by the finger-press test, with Clemson HGIC 2251's salt-versus-fungus distinction applied to the terracotta rim case most pages get wrong.
- **Differentiating device 3 — borrowed benchmark with real numbers.** The EPA's 24–48 hour dry-out window for wet building materials applied at pot scale as a timed 48-hour surface audit with a measurement table (surface dry-down, moisture at 2 in., watering trigger, pot weight, room RH, light at foliage).
- **Differentiating device 4 — the winter paradox explained with DLI.** Iowa State's DLI bands (3–6 low light, 6–10 medium) and 12–14 hour photoperiod explain why surface mold peaks in the driest indoor month: the plant's water engine shrank while the dose did not change.
- All claims attributed to extension and government sources: UMass Extension (2021, 2022 greenhouse updates), Iowa State Extension (yellow mushrooms, supplemental light), Clemson HGIC 2251 (updated Feb 2025), Missouri Botanical Garden (moisture-meter placement, tipping out roots), Illinois/Maryland/Wisconsin Extension (watering method, saucer), Mississippi State Extension (150–1,000 FC band, ~50 FC floor), Texas A&M AgriLife (Houseplants 101), US EPA (mold guide, mold course, tribal IAQ).
- Benchmarking reviewed: LeafyPixels, The Spruce and similar symptom pages dominated by "scrape it off / use cinnamon" advice; differentiation is the cause-versus-symptom separation and the timed audit. Reddit still returns HTTP 403 for direct fetch, so no community sampling this run.

## Structure
- Direct Answer Lead in the first two sentences; 4 H2 blocks plus H3 subsections, no skipped heading levels.
- 2 Markdown tables (lookalike diagnostic, 5 rows; 48-hour audit, 6 rows), both auto-wrapped by `rehype-table-wrapper.mjs`.
- `careSpecs` 4 keys populated with measurable values; 4 `faqs` matching the bottom FAQ section (FAQPage JSON-LD generated).
- Internal links: gnats protocol, yellowing-leaf diagnostic, snake-plant FC guide, grow-light distance math, chunky aroid mix, perlite vs pumice, cat-safe and dog-safe rosters, plus `/category/troubleshooting/`.
- `featured` unchanged: only `monstera-deliciosa-care-guide.md` remains `true`.
- `drafts/2026-12-16-white-mold-on-houseplant-soil.md` removed; `drafts/README.md` updated to "no held drafts".

## Notes / open items
- Build: `NODE_OPTIONS="--require /workspace/work/tools/localhost-patch.cjs" npm run build` — verified before push.
- `canonical` and `sitemap-0.xml` still point at `https://verdantbench.com` until the custom domain is connected (unchanged; awaiting 호롱 님's domain confirmation).
- Mail check (`verdantbench OR botanical-blog`): 0 threads — no inquiries, no rights/removal/business mail.
