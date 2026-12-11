# Publish Log — 2026-12-12 — Pet-Safe Houseplants for Cats (12 ASPCA-Verified Picks)

- **Published**: 2026-12-12 (08:40 KST routine)
- **Title**: Pet-Safe Houseplants for Cats: 12 ASPCA-Verified Picks
- **Target keyword**: pet safe houseplants for cats
- **Supporting long-tail**: cat safe houseplants low light, are spider plants safe for cats, is a peace lily toxic to cats, non-toxic plants ASPCA list
- **Category**: Pet-Safe (first post in this category)
- **URL slug**: `pet-safe-houseplants-for-cats`
- **Image**: `public/images/posts/pet-safe-houseplants-for-cats.jpg` — AI-generated editorial still life (cat on bench below a parlor palm and hanging spider plant), 1280×720 JPEG (q88, progressive), no text or watermark

## Summary of changes

- New article added under `src/content/posts/`; no template, layout, config, or domain/canonical changes.
- Structure follows `guidelines/master.md`: Direct Answer Lead in the first two sentences, measured thresholds throughout (FC and lux conversion at leaf height, soil dry depth in inches, RH%, clearance in inches/cm, jump reach in ft, toxicity timetable in hours), three Markdown tables (12-plant spec table, light-tier table, toxic-lookalike table), `careSpecs` all four keys, four `faqs` (FAQPage JSON-LD generated at build), `##`/`###` hierarchy for the sticky TOC.
- Internal links: `/posts/monstera-deliciosa-care-guide/`, `/posts/fungus-gnats-houseplants-eradication-protocol/`, `/posts/chunky-aroid-soil-mix-guide/`, `/category/pet-safe/`, `/category/troubleshooting/`, `/category/soil-and-light/`.
- `featured: false`; the Monstera care guide remains the single featured hero post.
- Category balance after this run: Care Guides 1, Soil & Light 1, Troubleshooting 1, Pet-Safe 1 — all four categories now have at least one post.

## ASPCA verification method

Both the ASPCA "Toxic and Non-Toxic Plants" cat list and dog list were fetched and parsed. All 12 table species plus *Peperomia argyreia*, *Dypsis lutescens*, and *Calathea* spp. were confirmed present in the **non-toxic** section of both lists, and absent from the toxic section:

Chamaedorea elegans, Chlorophytum comosum, Phalaenopsis sp., Saintpaulia spp., Peperomia obtusifolia, Nephrolepis exaltata 'Bostoniensis', Maranta spp., Aspidistra elatior, Beaucarnea recurvata, Hoya carnosa, Haworthia spp., Schlumbergera bridgesii, Peperomia argyreia, Dypsis lutescens, Calathea spp.

Confirmed **toxic** to cats for the lookalike table: Epipremnum aureum (pothos), Monstera deliciosa, Spathiphyllum (peace lily), Sansevieria trifasciata (snake plant), Aloe vera, Cycas revoluta (sago palm). *Zamioculcas zamiifolia* (ZZ plant) is listed in neither section, which the article states explicitly rather than rating it.

## SERP benchmarking notes

Top-ranking results reviewed before writing: Clemson HGIC "Pet-Safe Indoor Houseplants", The Spruce "26 Houseplants Safe for Cats and Dogs", ASPCA non-toxic list and ASPCA news round-up. All ranking pages are listicles with qualitative care notes ("bright, indirect light", "water regularly") and no toxicity mechanism. Differentiation here:

1. A 12-plant table with measurable care targets per species (FC at leaf height, soil dry depth, RH%) instead of adjectives, plus the lux-to-FC conversion so readers can use a phone meter.
2. A verification method rather than a verdict list: the ASPCA rating attaches to the scientific binomial, and an unlisted plant (ZZ plant) is unrated, not safe.
3. A toxic-lookalike table with toxic principles and urgency triage, including the true lily vs peace lily distinction (kidney failure vs oral irritation) that listicles routinely blur.
4. Placement physics as a number — 24 in./60 cm outside a 5 ft vertical / 6–8 ft horizontal cat reach envelope — plus the point that insecticides in the pot are a bigger risk than the leaves.

## Verification

- `npm run build` (with `NODE_OPTIONS="--require /workspace/work/tools/localhost-patch.cjs"`) passed: Zod schema, Astro static build (13 pages), `rehype-table-wrapper` wrapping all 3 tables, `sitemap-index.xml`, and `rss.xml` generated; new post present at `/posts/pet-safe-houseplants-for-cats/` and in the Pet-Safe category page.
- Deployment: `git push origin main` to `jnarada-del/botanical-blog`, Cloudflare Workers auto-deploy (`botanical-blog`).
