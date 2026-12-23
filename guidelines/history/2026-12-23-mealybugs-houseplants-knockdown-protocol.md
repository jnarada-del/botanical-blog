# 2026-12-23 (evening) — Mealybugs on Houseplants: How to Get Rid of Them in 6 Weeks

- **Published (KST)**: 2026-12-23 (2/2 evening run of the daily routine; 19:40 slot)
- **Category**: Troubleshooting (7th of the category; total 26 posts — Care Guides 7, Soil & Light 6, Troubleshooting 7, Pet-Safe 6)
- **Target keyword**: mealybugs on houseplants (secondary: how to get rid of mealybugs on houseplants, mealybug treatment indoor plants, isopropyl alcohol mealybugs, mealybug life cycle temperature, root mealybugs, imidacloprid mealybugs, mealybugs vs cottony cushion scale)
- **URL slug**: `mealybugs-houseplants-knockdown-protocol`
- **Live URL**: https://botanical-blog.jnarada.workers.dev/posts/mealybugs-houseplants-knockdown-protocol/
- **Image**: `public/images/posts/mealybugs-houseplants-knockdown-protocol.jpg` (1280×720 progressive JPEG, q88, resized with PIL from the generator's 1344×756 JPEG; PART 2 fixed style — hoya vine with waxy green leaves in a cream stoneware pot on a pale oak bench beside a bright window with sheer linen curtains, a wooden cotton swab, amber glass bottle and brass hand lens beside the pot, soft daylight; no text/numbers/logos, no people or pets; checked visually with `read_file`)
- **Origin**: written fresh this run; balances the 4 categories after the morning Fiddle Leaf Fig Care Guide (Care Guides 7). `images` CLI returned ok (no 429).
- **Mail check** (`verdantbench OR botanical-blog newer_than:1d`): 1 result — Google Search Console Team "Search Console 사용하기" (automated service notice, 2026-12-23 08:29) — not an inquiry, no reply, no opreport urgent.

## Why this article and this angle
- **Topic gap**: Troubleshooting had root rot, yellow leaves, brown tips, white mold, fungus gnats (soil pests) and spider mites (foliage pest), but no mealybug protocol — the other high-volume indoor pest query. Last Troubleshooting post was 12-21 (root rot).
- **Differentiating device 1 — identification look-alike table + 5-site inspection.** Cleared against UC IPM's confusion list (cottony cushion scale, woolly aphids, soft scales, whiteflies), plus our own white mold, spider mite, fungus gnat and edema posts; 10-second alcohol-swab test (UMD: treated mealybugs turn light brown). Inspection sites from Wisconsin (leaf undersides, new leaf folds, growing tips), Clemson/UNH (leaf axils), UMN (stem below soil line), UC IPM (crown, crotches, stems near soil).
- **Differentiating device 2 — development math by temperature.** Karacaoğlu & Satar 2017 (citrus mealybug on grapefruit): 15°C 68.8 d, 20°C 48.9 d, 25°C 25.6 d, 25/30°C 23.9 d, 30°C 36.5 d, 35°C no development; lower threshold ~9.6°C, thermal constant 417 DD (female egg-to-adult), 667 DD (egg-to-egg). Mahmoud et al. 2017: egg 9.0/6.3/4.5 d and nymphs 23.5/17.5/12.0 d at 20/25/30°C; first instar mean 4.8 d. Degree-day table for 60/65/70/75/80°F rooms (69/48/36/29/24 d) with the upper-limit caveat.
- **Differentiating device 3 — 7-day interval tied to the crawler stage.** First nymph stage ~7.9 d at 25°C; crawlers carry no wax until they settle and feed; ovisac resists sprays (NC State: weekly at least twice, probably three times; UC IPM: repeat weekly until gone).
- **Differentiating device 4 — dilution math.** From 70%: 500 mL at 25/20/10% = 179/143/71 mL + water; 1 cup and 1 qt at 10%; 91% conversion factor 0.77. Sources: UC IPM 70%-or-less dab and 10-25% spray; CSU 25-50% spray; CSU PlantTalk 10%.
- **Differentiating device 5 — product table with what each misses.** Insecticidal soap (contact-only; Clemson sensitive-plant list; 48 h test; no direct sun/drought stress), horticultural/neem oil (thorough coverage; MSU), azadirachtin (0.09%, 1.2%), acetamiprid RTU 0.006%, imidacloprid granules 0.22% / spikes 2.5%, dinotefuran; bee caution (UMN; UC IPM); K-State "don't overwater after systemic"; Tennessee W 415 waxy mealybugs less susceptible to botanical extracts.
- **Differentiating device 6 — root mealybugs.** African violet and gardenia (UC IPM; CSU); missed by contact sprays; NC State systemic imidacloprid; Clemson cutting restart; cross-linked to root rot.
- **Differentiating device 7 — what doesn't work table.** One spray, full-strength alcohol over leaves, dish detergent (NC State 2% soap, not detergent), pyrethroids/broad-spectrum (UC IPM, resistance), washing only, nitrogen overfeeding (UC IPM; Wisconsin; K-State), treating only one plant, heating the room (development stopped at 35°C).
- **Differentiating device 8 — prevention.** Quarantine 3 weeks (CSU) / a month (WSU) / week or so (Wisconsin); high-risk genus table (UC IPM list; UNH list; root hosts).
- **Differentiating device 9 — pet safety table with numbers.** Isopropanol twice as toxic as ethanol to dogs (Pet Poison Helpline); ≥0.5 mL/kg oral can cause serious signs (Merck Vet Manual); signs in 30-60 min; Pet Poison Helpline 1-800-213-6680 (VCA); neonicotinoid/bee note (UMN).

## Structure
- Direct Answer Lead in the first two sentences; 14 H2 blocks, no skipped heading levels.
- 9 Markdown tables (look-alike ID; laboratory development times; degree-day room estimate; 6-week protocol; alcohol dilution; soap/oil/azadirachtin options; what doesn't work; high-risk genera; pet safety), all auto-wrapped by `rehype-table-wrapper.mjs` (9/9 in built HTML).
- `careSpecs` 4 keys populated with measurable values; 4 `faqs` matching the bottom FAQ section (FAQPage JSON-LD 4 questions in built HTML).
- Internal links: 27 unique internal hrefs in built HTML, 0 missing targets (categories troubleshooting, soil-and-light, pet-safe; 18 post links incl. white mold, spider mites, fungus gnats, pot capacity, yellow leaves, root rot, fiddle leaf fig, pothos, monstera, grow light hours, grow light distance, pet-safe houseplants for cats, dog-safe floor guide, pet-safe herbs).
- `featured` unchanged: only `monstera-deliciosa-care-guide.md` remains `true`.
- Build: `NODE_OPTIONS=... npm run build` → 35 pages built; Zod schema, sitemap (`mealybugs-houseplants-knockdown-protocol` present in sitemap-0.xml), RSS, home, Troubleshooting category listing verified.
- `readingTime`: "11 min read" (~6,200 words).

## Notes / open items
- No email report sent (email reporting stopped 2026-12-22; opreport only). No urgent item, so no opreport sent this run.
- Category totals after this post: Care Guides 7, Soil & Light 6, Troubleshooting 7, Pet-Safe 6 (26 posts).
- Custom domain still pending 호롱 님's choice; canonical/sitemap/RSS point at `https://botanical-blog.jnarada.workers.dev`.
