# 2026-12-15 — Why Are My Houseplant Leaves Turning Yellow? 8 Causes

- **Published (KST)**: 2026-12-15 08:50 (1/2 morning run of the daily routine; 08:40 slot)
- **Category**: Troubleshooting (3rd of the category; balances 12-11 fungus gnats and 12-13 spider mites, which were both pest protocols — this is the first abiotic-stress diagnostic in the category)
- **Target keyword**: why are my houseplant leaves turning yellow
- **Secondary intents**: yellow leaves on houseplants, overwatering vs underwatering yellow leaves, can yellow leaves turn green again, should I cut off yellow leaves, pot weight watering test, iron deficiency yellow leaves green veins, is this normal yellow leaf
- **URL slug**: `houseplant-leaves-turning-yellow-diagnosis`
- **Live URL**: https://botanical-blog.jnarada.workers.dev/posts/houseplant-leaves-turning-yellow-diagnosis/
- **Image**: `public/images/posts/houseplant-leaves-turning-yellow-diagnosis.jpg` (1280×720 JPEG, q88 progressive, converted from the generator's PNG with PIL; PART 2 fixed style — golden pothos in terracotta on a pale oak bench, one lower leaf lemon yellow while the vine stays deep green, slim stainless moisture probe in the topsoil, linen cloth and watering can out of focus, soft window light, no text/numbers/logos)

## Summary of changes
- New post `src/content/posts/houseplant-leaves-turning-yellow-diagnosis.md` covering:
  - Direct Answer Lead in the first two sentences (yellow = chlorophyll breakdown; the cause usually sits at the roots); read leaf position + pot weight before changing anything.
  - **Gravimetric potting test** as the differentiating device, since every top-ranking page (UMD, Iowa State, Clemson, UC IPM, RHS, The Spruce, Planet Houseplant) stops at the finger test: UC ANR "Soil Mixes Part 6" method (weigh at container capacity after 30-60 min drain, weigh at wilt, available water = difference, irrigate at half-depletion), the 60% → 25% VWC example, 1 g water = 1 mL, plus a derived threshold table for 4 / 6 / 8-inch pots (~80 / 245 / 660 mL, flagged as arithmetic on the UC ANR percentages, not a law for every mix).
  - Nutrient-mobility framing with position and symmetry as discriminators: MSU mobile (N, P, K, Cl, Mg, Mo → oldest leaves) vs immobile (B, Ca, Cu, Fe, Mn, Ni, S, Zn → newest; Zn middle first), University of Delaware symmetric-nutrient vs asymmetric-pest rule, Virginia Tech SPES-749 texture and drop patterns.
  - Main 8-row diagnostic table (what you see → where → likely cause → confirming measurement), plus the threshold table and a 14-day fix log table (3 Markdown tables, all auto-wrapped → 3 `table-wrapper` divs verified in build output).
  - 8 numbered causes: waterlogged roots (UMD "number one reason indoor plants fail"; VT 30-min saucer limit in the troubleshooting table vs 60-min in SPES-804; Iowa State compacted mix), underwatering/hydrophobic mix (VT 5-min immersion; SPES-804 30-min bottom watering), light too low or changed suddenly (UC IPM yellow-green older foliage + leggy internodes; Iowa State sudden light-intensity change; Missouri BG temperature change on moves), nitrogen + pot-bound roots (Clemson lower-leaf yellowing, pot-bound susceptibility; mobile N), iron/manganese locked by pH (UMD Fe available pH 4.5-6.0, unavailable above 6.5; fix roots before chelating), edema (Clemson corky petiole/underside swellings from excess moisture + low light + cool temps in winter), cold drafts and swings (Iowa State 65-75°F day / 60-65°F night, below 50°F or rapid fluctuations may harm; UMD 70-80 / 60-68 with nights 10-15°F lower), sap-sucking pests (UC IPM, UMD diagnostic table, tap test).
  - "When a yellow leaf is normal" (Missouri BG + Iowa State normal shedding; 30-day new-growth rule), "Can a yellow leaf turn green again?" (UMD yellow → brown progression; judge by new growth over 3-4 weeks), the 14-day fix log, 4 FAQs.
  - `careSpecs` 4 keys (light 150-500 FC, water = half of plant-available ≈ 1 cup per 1.5 qt, RH 40-60%, petSafe = not a toxicity issue), 4 `faqs` (FAQPage JSON-LD verified in build output), 14 `##` sections, 5 `###` subsections.
  - Internal links (all verified slugs): chunky aroid soil mix, perlite vs pumice, grow light distance, snake plant light requirements, Monstera care guide, spider mites, fungus gnats, pet-safe cats, dog-safe floor pots, `/category/troubleshooting/`.
  - Sources footer naming each extension publication used, matching the citation-density differentiator fixed in the PART 2 2026-12-14 update.
- **Benchmarking / vocabulary learning**: reddit direct fetch is still HTTP 403, so r/houseplants and r/plantclinic phrasing was learned through `web_search` results instead — recurring patterns ("is this normal?", "I've been pruning those as I see them", yellow leaves at the top vs the base of a vine, guttation after repotting). Only the natural question phrasing was carried over into the normal-shedding section and the FAQ wording; no slang.
- `featured` unchanged: only `monstera-deliciosa-care-guide.md` remains `true`.
- Build: `NODE_OPTIONS="--require /workspace/work/tools/localhost-patch.cjs" npm run build` → 19 pages, Zod schema passed, sitemap + RSS generated.
- Category totals after this post: Care Guides 2, Soil & Light 3, Troubleshooting 3, Pet-Safe 2 (10 posts).

## Notes / open items
- `canonical` and `sitemap-0.xml` still point at `https://verdantbench.com` until the custom domain is connected; carried into the evening daily report.
- Mail check (`verdantbench OR "botanical-blog" OR "Verdant Bench", newer_than:3d`): 0 threads, no inquiries, no rights/removal/business mail.
