# 2026-12-21 (evening) — Root Rot in Houseplants: Symptoms, Rescue Steps, and Prevention

- **Published (KST)**: 2026-12-21 (2/2 evening run of the daily routine; 19:40 slot)
- **Category**: Troubleshooting (6th of the category; total 22 posts — Care Guides 5, Soil & Light 6, Troubleshooting 6, Pet-Safe 5)
- **Target keyword**: root rot houseplants / houseplant root rot
- **Secondary intents**: how to tell if a houseplant has root rot, can you save a plant with root rot, overwatered houseplant winter, hydrogen peroxide root rot, should I change soil after root rot, root rot vs underwatering
- **URL slug**: `root-rot-houseplants-diagnosis-treatment`
- **Live URL**: https://botanical-blog.jnarada.workers.dev/posts/root-rot-houseplants-diagnosis-treatment/
- **Image**: `public/images/posts/root-rot-houseplants-diagnosis-treatment.jpg` (1280×720 progressive JPEG, q88, resized from the generator's 1344×756 JPEG with PIL; PART 2 fixed style — monstera and pothos freshly potted in chunky bark mix on a pale oak potting bench, tipped terracotta pot with spilled soil, pruning shears, glass of water, folded linen cloth, soft winter window light; no text/numbers/logos/hands, checked visually)
- **Origin**: written fresh this run. `images` CLI returned ok (no 429).

## Why this article and this angle
- Chosen for category balance (Troubleshooting 5 → 6, giving 6·6·5·5 with Care Guides 5 and Pet-Safe 5 remaining the next slots) and for peak winter search intent: University of Maryland Extension calls overwatering the number one reason indoor plants die, and Iowa State's clinic says root rot is the most common indoor plant disease it sees this time of year. Troubleshooting had no root rot / overwatering post; the 12-19 `how-much-water-does-a-pot-hold` post supplies the container-capacity math this article links to.
- **Differentiating device 1 — wet wilt vs dry wilt triage table.** Maryland warns excess water, root rot, crown rot, and drought stress all present the same way; the first table sorts them by pot weight, 2-inch finger test, root check, and stem base.
- **Differentiating device 2 — the 4-point root check and the 50% save-or-discard line.** Iowa State (firm, white, numerous feeder roots vs mushy brown/reddish), Maryland Pythium detail (outer sheath pulls off leaving a hair-like thread), Chicago Botanic's "more than 50 percent damaged → consider discarding", Wisconsin's "discarding is often the most cost-effective", UConn's "container just large enough for the smaller root system", Maryland's "only take stem cuttings from healthy tissue."
- **Differentiating device 3 — winter moisture math.** Illinois window FC readings (75/150/300/1,500) against the same pot volume; Maryland's "freshly wrung out dish towel" winter bar; UC ANR VWC 60% → 25%, irrigate at 50% depletion (~42–43% VWC); a pot-size table (4/6/8/12 in.) of mix volume, water at container capacity, refill pour, and weight-loss trigger, reusing the verified numbers from the 12-19 pot-capacity post; Purdue perched water zone.
- **Differentiating device 4 — remedies table with the numbers.** Goossen & Williams 2021 HortTechnology: 3-minute H2O2 phalaenopsis root dips; root health 1–5 rating 5 → 4.13 at 3%, 12% → 1.13, 6%/12% permanent damage, 3% did not kill algae; Wisconsin's explicit no on chemical fungicides; gravel layer inhibits drainage; weekly-calendar watering; sauced water; reusing old mix/garden soil.
- **Differentiating device 5 — after-rescue watch table** (honest: extension gives no recovery timetable) and a 7-rule winter watering system (2-inch + lift test, thoroughly-then-empty, air space ≥10% per Rutgers FS812, pot sizing per UConn, light = half the watering interval, forced-air rooms, isolate newcomers).
- **Comparisons**: hydrogen peroxide vs extension consensus; clay vs plastic drying (Maryland, Clemson HGIC 1459); Virginia's "overwatering is about how often you water" and 60-minute saucer cap vs Iowa State's 30–45 minutes.

## Structure
- Direct Answer Lead in the first two sentences; 10 H2 blocks (Quick Care Overview, Triage, Root Check, Why December, Rescue Protocol, After the Rescue, What Doesn't Work, Prevention, Sources, Frequently Asked Questions) with 12 H3 subsections, no skipped heading levels.
- 5 Markdown tables (wet vs dry wilt triage; 50% root-score decision; winter moisture math; after-rescue watch; remedies evidence), all auto-wrapped by `rehype-table-wrapper.mjs` — verified 5 `<table>` and 5 `table-wrapper` in built HTML.
- `careSpecs` 4 keys populated with measurable values (150–300 FC / Illinois Extension; 2 in. trigger + winter dish-towel rule; 30–50% RH / EPA + forced-air note; petSafe explaining root-rot fungi are not pet toxins).
- 4 `faqs` matching the bottom FAQ section (FAQPage JSON-LD present): how to tell?, can it be saved?, peroxide/cinnamon?, change the soil?
- Internal links: houseplant-leaves-turning-yellow-diagnosis, how-much-water-does-a-pot-hold (×3), how-long-should-grow-lights-be-on (×2), crispy-brown-leaf-tips-humidity-math, white-mold-on-houseplant-soil, spider-mites-houseplants-knockdown-protocol, chunky-aroid-soil-mix-guide (×2), perlite-vs-pumice-houseplant-soil (×2), peat-moss-vs-coco-coir-houseplants, grow-light-distance-houseplants, monstera-deliciosa-care-guide, pothos-care-guide, zz-plant-care-guide, snake-plant-light-requirements. All internal links verified to resolve in `dist/client` (26 links, 0 unresolved).
- `featured` unchanged: only `monstera-deliciosa-care-guide.md` remains `true`.

## Notes / open items
- Mail check (`verdantbench OR "botanical-blog" OR "Verdant Bench"`, `in:anywhere`): 0 threads; recent inbox (3 days) and spam (7 days) scanned — no Verdant Bench inquiries; no rights/deletion/partnership/spam items.
- Category totals after this post: Care Guides 5, Soil & Light 6, Troubleshooting 6, Pet-Safe 5 (22 posts).
- `canonical` and `sitemap-0.xml` still point at `https://verdantbench.com` until the custom domain is connected (unchanged; awaiting 호롱 님's domain confirmation).
- PART 1/PART 2 not edited this run (weekly benchmarking update was completed 12-20 morning, commit `18fc0d5`).
