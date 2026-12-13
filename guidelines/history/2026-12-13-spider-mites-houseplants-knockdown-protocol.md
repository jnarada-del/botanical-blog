# 2026-12-13 — Spider Mites on Houseplants: A 4-Week Knockdown Protocol

- **Published (KST)**: 2026-12-13 19:46 (2/2 evening run of the daily routine)
- **Category**: Troubleshooting
- **Target keyword**: how to get rid of spider mites on houseplants
- **Secondary intents**: spider mite tap test, horticultural oil 2% mix, how often to spray spider mites, do spider mites live in soil
- **URL slug**: `spider-mites-houseplants-knockdown-protocol`
- **Live URL**: https://botanical-blog.jnarada.workers.dev/posts/spider-mites-houseplants-knockdown-protocol/
- **Image**: `public/images/posts/spider-mites-houseplants-knockdown-protocol.jpg` (1280×720 JPEG, q88 progressive, generated with the PART 2 fixed style)

## Summary of changes
- New post `src/content/posts/spider-mites-houseplants-knockdown-protocol.md` (~2,700 words body) covering:
  - Direct Answer Lead in the first two sentences (wash + 2% oil or insecticidal soap on leaf undersides every 5 days for 3 weeks; zero mites by day 21–28).
  - Tap-test diagnostic table separating mites from thrips, mealybugs, edema, and dust.
  - Life-cycle math explaining why a single contact spray fails (1–2 week generation, ~5 eggs/day, eggs hatch in days).
  - 4-week protocol table with per-treatment coverage targets and tap-test checkpoints.
  - Treatment comparison table (water rinse, horticultural oil, insecticidal soap, predatory mites, systemic imidacloprid, pyrethroids) plus four application rules.
  - Environment section (heat vents, 50–60% RH, water stress), host-plant risk table, culling threshold, and prevention (quarantine 2–3 weeks, dust control, no broad-spectrum sprays).
  - `careSpecs` 4 keys, 4 `faqs` (FAQPage JSON-LD verified in build output), 10 `##` sections, 4 Markdown tables (all auto-wrapped by `rehype-table-wrapper`), internal links to fungus gnats, chunky aroid mix, grow light distance, plus `/category/troubleshooting/`.
  - Sources cited inline by name: Mississippi State Extension (P2652), Colorado State Extension, Iowa State Extension, University of Missouri Extension G7273, UC IPM.
- **Fixed broken internal link** in `src/content/posts/snake-plant-light-requirements.md`: `/posts/chunky-aroid-mix-guide/` → `/posts/chunky-aroid-soil-mix-guide/` (the slug never existed; 404 on the live site). Should render 200 after this deploy.
- `featured` unchanged: only `monstera-deliciosa-care-guide.md` stays `true`.
- Build: `NODE_OPTIONS="--require /workspace/work/tools/localhost-patch.cjs" npm run build` → 16 pages, sitemap + RSS generated, Zod schema passed.
- Category totals after this post: Care Guides 2, Soil & Light 2, Troubleshooting 2, Pet-Safe 1 (7 posts).

## Notes / open items
- `canonical` and `sitemap-0.xml` still point at `https://verdantbench.com` because the custom domain is not connected yet; reported again in the daily report.
