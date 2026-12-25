# 2026-12-25 (evening) — Are Spider Plants Toxic to Cats? ASPCA vs. Merck, Explained

- **Published (KST)**: 2026-12-25 (2/2 evening run of the daily routine; 19:40 slot)
- **Category**: Pet-Safe (8th of the category; total 30 posts — Care Guides 8, Soil & Light 7, Troubleshooting 7, Pet-Safe 8)
- **Target keyword**: are spider plants toxic to cats (secondary: is spider plant toxic to cats, spider plant toxic to cats, are spider plants safe for cats, spider plant cat vomiting, spider plant hallucinogenic cats, do spider plants get cats high, ribbon plant vs spider plant, spider plant cats ASPCA, is ribbon plant toxic to cats)
- **URL slug**: `are-spider-plants-toxic-to-cats`
- **Live URL**: https://botanical-blog.jnarada.workers.dev/posts/are-spider-plants-toxic-to-cats/
- **Image**: `public/images/posts/are-spider-plants-toxic-to-cats.jpg` (1280×720 progressive JPEG, q88, resized with PIL from the generator's 1344×756 PNG; PART 2 fixed style — variegated spider plant with arching green and cream-striped leaves and trailing stolons with plantlets in a hanging woven basket beside a bright window with sheer linen curtains, grey tabby cat sitting on the pale oak floor looking up from a distance, soft winter daylight; no text/numbers/logos; checked visually with `read_file`)
- **Origin**: written fresh this run; balances the 4 categories after the morning Spider Plant Care Guide (Care Guides 8, 29 posts) by opening the pet-side spoke of the same hub (Pet-Safe 8, 30 posts). `images` CLI returned ok (no 429); first generation returned an 864×1152 portrait crop, regenerated as a landscape 16:9 frame.
- **Mail check** (`verdantbench OR botanical-blog`): 1 result — Google Search Console Team "Search Console 사용하기" (automated service notice, 2026-12-23 08:29, already logged 12-23) — not an inquiry, no reply, no opreport urgent.
- **Hub link**: added one internal link from `spider-plant-care-guide.md` (pets section) to the new post so the hub-spoke pair is linked both ways.

## Why this article and this angle
- **Topic gap**: Spider plant is the houseplant cats chew most, the morning hub (12-25) just raised its ASPCA non-toxic status, and the "spider plant toxic to cats" query is a high-intent long-tail of that cluster. Pet-Safe had no spider-plant guide, and the existing toxic-aroid cat guides (pothos, monstera, peace lily) all contrast it as the safe exception.
- **Differentiating device 1 — source-by-source verdict table.** ASPCA records (Spider Plant, Chlorophytum, Spider Ivy, six cat-list entries), ASPCA list introduction, NC State Plant Toolbox, Pet Poison Helpline, Kansas Poison Center, Merck Veterinary Manual, and the 2019 ASPCA newsroom "mildly toxic" wording side by side with exact quotes.
- **Differentiating device 2 — the source conflict explained.** ASPCA non-toxic classification vs. Merck "unknown toxin(s); vomiting, salivation, retching, transient anorexia within hours; deaths and diarrhea not reported; symptomatic." Reconciliation table by observation (chew → single vomit → repeated vomiting → retching/obstruction risk → daily shredding).
- **Differentiating device 3 — the hallucinogen myth checked.** No primary veterinary source documents a hallucinogenic/opioid compound; ASPCA toxicologist Dr. Tina Wismer (BHG 2025) attributes interest to leaf movement + hunting/play behavior; Adopt a Pet (Dr. Washington) "no research". Includes why cats chew at all (unsettled; pica note).
- **Differentiating device 4 — symptom timeline and volume.** Merck signs within hours; Adopt a Pet signs (drooling, vomiting, diarrhea, loss of appetite), dehydration from repeat vomiting, gorge → leaf wad requiring surgery; no established toxic dose; single vomit vs. red flags.
- **Differentiating device 5 — chewed tips vs. fluoride brown tips diagnostic table.** Frayed/torn/damp on low or trailing leaves (cat) vs. crisp brown tips/margins evenly (fluoride 0.25 ppm threshold vs. 0.7 mg/L CDC; salts; dry air below 35%-40% RH), with links to the hub and the humidity math guide.
- **Differentiating device 6 — name collision table.** Chlorophytum comosum vs. Ribbon plant / lucky bamboo (Dracaena sanderiana — saponins; dilated pupils and wobbly gait in cats per Pet Poison Helpline), Dracaena spp. (ASPCA toxic), spider lily (Hymenocallis/Lycoris, lycorine; Smith 2022), true lilies (Lilium/Hemerocallis — kidney failure emergency).
- **Differentiating device 7 — reach math for a trailing plant.** 5 ft vertical / 6-8 ft horizontal reach; 24 in. horizontal clearance; 6 ft basket bottom; hook rated 2× wet weight (weigh watered pot, double it); stolons 2-3 ft in a basket drop plantlets back to 3-4 ft; placement table (hanging basket, bookcase top, windowsill, floor/fallen plantlet, propagation glass, cat grass).
- **Differentiating device 8 — pot inputs table** (systemic granules, fertilizer spikes/prills, cocoa mulch, leaf-shine, saucer runoff, oversized pot) with pet-safe substitutes and links to gnat/mealybug/spider mite protocols.
- **Differentiating device 9 — eight cat-safe swaps with measured specs** (peperomia, prayer plant, cast iron plant, parlor palm, African violet, hoya, Boston fern, cat grass) with FC, water trigger, RH.
- **Differentiating device 10 — what doesn't work**: ribbon-plant confusion, non-toxic = edible, panic vs. ignoring repeated vomiting, missing plantlet obstruction, hallucinogen story, repellent sprays, hanging high and forgetting stolons, "lily family = deadly", moving to dim light, systemic granules, air purification (Cummings & Waring 0.023 m³/h), inducing vomiting (VCA).

## Structure
- Direct Answer Lead in first two sentences; 11 H2 blocks in body plus Sources and FAQ, 7 H3 subsections; no skipped heading levels.
- 8 Markdown tables (source verdicts; symptom-to-action; symptom timeline; chewed vs brown tips; name collisions; reach math placements; pot inputs; cat-safe swaps), all auto-wrapped by `rehype-table-wrapper.mjs` (8/8 in built HTML).
- `careSpecs` 4 keys populated with measurable values; 4 `faqs` matching the bottom FAQ section (FAQPage JSON-LD 4 questions in built HTML).
- Internal links: 31 internal hrefs in built HTML, 0 missing post/category targets (spider plant hub, cat roster, dog floor guide, pothos/monstera/peace-lily toxic posts, holiday plants, pet-safe herbs, crispy tips, yellow leaves, root rot, fungus gnats, mealybugs, spider mites, pot capacity, grow light distance, grow light hours, chunky aroid mix, white mold, pet-safe and care-guides categories).
- `featured` unchanged: only `monstera-deliciosa-care-guide.md` remains `true`.
- Build: `NODE_OPTIONS=... npm run build` → 39 pages built; Zod schema, sitemap (`are-spider-plants-toxic-to-cats` present in sitemap-0.xml), RSS, canonical (`https://botanical-blog.jnarada.workers.dev/posts/are-spider-plants-toxic-to-cats/`) verified.
- `readingTime`: "12 min read" (~6,760 words in body incl. sources).

## Notes / open items
- No email report sent (email reporting stopped 2026-12-22; opreport only). No urgent item, so no opreport sent this run.
- Category totals after this post: Care Guides 8, Soil & Light 7, Troubleshooting 7, Pet-Safe 8 (30 posts).
- Custom domain still pending 호롱 님's choice; canonical/sitemap/RSS point at `https://botanical-blog.jnarada.workers.dev`.
