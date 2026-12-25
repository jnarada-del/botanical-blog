# 2026-12-26 (morning) — Why Are My Houseplant Leaves Curling? 7 Causes and Fixes

- **Published (KST)**: 2026-12-26 (1/2 morning run of the daily routine; 08:40 slot)
- **Category**: Troubleshooting (8th of the category; total 31 posts — Care Guides 8, Soil & Light 7, Troubleshooting 8, Pet-Safe 8)
- **Target keyword**: why are my houseplant leaves curling (secondary: houseplant leaves curling, plant leaves curling, leaves curling inward, plant leaves curling down, houseplant leaves curling up, curled leaves houseplant, curled leaves new growth, houseplant leaves curling after repotting, leaf curl houseplant)
- **URL slug**: `houseplant-leaves-curling-diagnosis`
- **Live URL**: https://botanical-blog.jnarada.workers.dev/posts/houseplant-leaves-curling-diagnosis/
- **Image**: `public/images/posts/houseplant-leaves-curling-diagnosis.jpg` (1280×720 progressive JPEG, q88, resized with PIL from the generator's 1344×756 baseline JPEG; PART 2 fixed style — a prayer plant (Maranta) with leaves curling inward at the edges in a ribbed cream stoneware pot on a pale oak bench beside a bright winter window with sheer linen curtains, matte brass watering can and folded linen cloth nearby, soft winter daylight; no text/numbers/logos; checked visually with `read_file`)
- **Origin**: written fresh this run; balances the 4 categories after the 12-25 pair (Care Guides 8, Pet-Safe 8) by adding the 8th Troubleshooting post. `images` CLI returned ok (no 429, single generation, landscape 16:9).
- **Mail check** (`verdantbench OR "botanical-blog" OR "Verdant Bench"`, newer_than:3d): 2 results — self-sent `[운영 정리] 12/24 긴급 0건 · 결정 6건` and `12/23 긴급 1건 · 결정 6건` operational summaries from jnarada@gmail.com — not inquiries, no reply, no opreport urgent.
- **Hub link**: added one internal link from `root-rot-houseplants-diagnosis-treatment.md` (wet wilt/dry wilt triage section) to the new post so the water-stress cluster is linked both ways.

## Why this article and this angle
- **Topic gap**: Troubleshooting covered yellow leaves, root rot, crispy brown tips, white mold, fungus gnats, mealybugs, and spider mites, but not the broad symptom query "why are my houseplant leaves curling" — a high-volume evergreen diagnostic that draws on water, humidity, light, temperature, pests, and repotting all at once. It links the water cluster (pot capacity, root rot, yellow leaves) to the light cluster (grow light distance/hours) and the pest protocols.
- **Differentiating device 1 — direction is a clue, not a diagnosis.** Rejects the "up = heat, down = overwatering" internet rule with RHS (Maranta concave in bright dry air; African violet/gloxinia convex in cold dry), UNH (leaves roll inward to reduce moisture loss), and UC IPM (broad/cyclamen mites cup and thicken new growth), and replaces it with a pattern → cause → confirming test table.
- **Differentiating device 2 — the five-minute numeric triage.** Soil at 2 in. plus pot weight (185–278 g for a 6 in. pot), leaf age, 10x–20x lens, hygrometer/VPD at leaf height (70°F: 30% RH = 1.75 kPa; 40–50% RH = 1.25–1.50 kPa), and light in foot-candles at the leaf — each with a two-sided threshold table.
- **Differentiating device 3 — cause-by-cause numbers.** Underwatering (Clemson; UMD drought; double-watering re-wet; UNH "curled leaves never uncurl"); overwatering (UMD oxygen damage; 60% → 25% VWC, rewater at ~42–43%; drop weigh-ins 185–278 g); dry air (Cornell 10–20% winter RH; UConn "curl under and crack"; Kohl pebble tray +3% winter; humidifier; no misting); excess light (UGA upright + bleached; Illinois 75/150/300/1,500 FC; 2 h/day acclimation; 3–4 weeks); cold (50°F line; UMD blackening may take a week; Iowa State curtain trap; Clemson 62–72°F water); pests (aphid, thrips <1/20 in., broad/cyclamen 0.25 mm + 20x lens, spider mite 0.5 mm + 10x lens); root stress (root-bound, transplant shock aftercare, UGA 3–4 week acclimatization, Iowa State boxing below freezing).
- **Differentiating device 4 — less common causes table.** Salts/fertilizer burn (leach 3× pot volume = ~5.1 L for a 6 in. pot), oedema (Clemson/RHS), gas/vapor injury (Connecticut Agricultural Experiment Station), herbicide drift (UC IPM), irregular watering, overpotting, standing water.
- **Differentiating device 5 — normal curl.** New leaves arrive rolled (NC State), Maranta nyctinastic night folding, cupped cultivars — so readers do not treat normal leaves.
- **Differentiating device 6 — what doesn't work** and a **14-day curl fix log** with what good looks like at each checkpoint.
- **Differentiating device 7 — "when to stop" via root check** links to wet/dry wilt triage and the 50% root-mass rule in the 12-21 root rot guide.
- **Benchmarking**: web_search top results (Costa Farms, PlantBluePrint, LeafyPixels, Patch Plants, RHS, CT CAES) all rely on the direction rule or lack numbers; extension primary sources (Clemson HGIC 2251 & 1459, UNH, UMD ×4, UGA B1318, UConn, RHS, Iowa State, Wisconsin, UC IPM ×4, CT CAES, Montana State, Maine, Illinois ×2, NC State) give the threshold density they lack.

## Structure
- Direct Answer Lead in first two sentences; 14 H2 blocks (12 body blocks plus Sources and FAQ), 28 H3 subsections; no skipped heading levels.
- 8 Markdown tables (pattern → cause → test; pot size weight-loss/pour; five-check triage thresholds; wet vs dry wilt; window light; pest ID; less common causes; 14-day fix log), all auto-wrapped by `rehype-table-wrapper.mjs` (8/8 in built HTML).
- `careSpecs` 4 keys populated with measurable values; 4 `faqs` matching the bottom FAQ section (FAQPage JSON-LD 4 questions in built HTML).
- Internal links: 15 unique internal hrefs in built HTML, 0 missing post/category targets (4 categories plus 11 posts: crispy brown tips, grow light distance, yellow leaves, grow light hours, pot capacity, mealybugs, peace lily, root rot, spider mites, spider plant, white mold).
- `featured` unchanged: only `monstera-deliciosa-care-guide.md` remains `true`.
- Build: `NODE_OPTIONS=... npm run build` → 40 pages built; Zod schema, sitemap (`houseplant-leaves-curling-diagnosis` present in sitemap-0.xml), RSS, canonical (`https://botanical-blog.jnarada.workers.dev/posts/houseplant-leaves-curling-diagnosis/`) verified.
- `readingTime`: "14 min read" (~9,020 words in body incl. sources).

## Notes / open items
- No email report sent (email reporting stopped 2026-12-22; opreport only). No urgent item, so no opreport sent this run.
- Category totals after this post: Care Guides 8, Soil & Light 7, Troubleshooting 8, Pet-Safe 8 (31 posts). Next round should take Soil & Light.
- Custom domain still pending 호롱 님's choice; canonical/sitemap/RSS point at `https://botanical-blog.jnarada.workers.dev`.
