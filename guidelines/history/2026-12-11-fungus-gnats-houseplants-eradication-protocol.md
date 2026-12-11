# Publish Log — 2026-12-11 — Fungus Gnats Eradication Protocol

- **Published**: 2026-12-11 (19:40 KST routine, first automated publishing run)
- **Title**: Fungus Gnats in Houseplants: A 3-Week Eradication Protocol
- **Target keyword**: how to get rid of fungus gnats in houseplants
- **Supporting long-tail**: fungus gnat vs fruit fly, Bti drench for fungus gnats, fungus gnat larvae in potting soil
- **Category**: Troubleshooting (first post in this category)
- **URL slug**: `fungus-gnats-houseplants-eradication-protocol`
- **Image**: `public/images/posts/fungus-gnats-houseplants-eradication-protocol.jpg` — AI-generated editorial still life, 1280×720 JPEG (q88, progressive), no text or watermark

## Summary of changes

- New article added under `src/content/posts/`; no template, layout, or config changes.
- Structure follows `guidelines/master.md`: direct answer lead in the first two sentences, measured thresholds throughout (mix depth in inches, pot-weight loss, °F, adult counts per card per week, drench interval), three Markdown comparison/identification tables, `careSpecs` populated for all four keys, four `faqs` entries (FAQPage JSON-LD generated at build), `##`/`###` hierarchy for the table of contents.
- Internal links added to the chunky aroid soil guide, the Monstera care guide, and `/category/troubleshooting/`.
- `featured: false`; the Monstera care guide remains the single featured hero post.
- Category balance after this run: Care Guides 1, Soil & Light 1, Troubleshooting 1, Pet-Safe 0. Pet-Safe is the next priority for the 2026-12-12 08:40 run.

## SERP benchmarking notes

Top-ranking results reviewed before writing: Colorado State University Extension (fungus gnats as houseplant pests), University of Wisconsin–Madison Extension (Fungus Gnats on Houseplants), UC ANR / UC IPM, and University of Maryland Extension. Most ranking pages stop at "let the soil dry and use sticky traps." Differentiation here:

1. A dated, week-by-week protocol table with a sticky-card count target, rather than an unordered list of tips.
2. An identification table separating fungus gnats from fruit flies, drain flies, and shore flies, so readers do not dry out plants for a drain problem.
3. Explicit treatment of why single applications fail (Bti acts on larvae only; 5–7 day hatch window; overlapping generations).
4. Species exceptions (ferns, Calathea, Maranta) that cannot take a hard dry-down, with bottom watering as the substitute.

## Verification

- `npm run build` passed: Zod schema, Astro static build (12 pages), `rehype-table-wrapper` output, `sitemap-0.xml`, and `rss.xml` all generated; new post listed first in RSS and in the Troubleshooting category page.
- Deployment: `git push origin main` to `jnarada-del/botanical-blog`, Cloudflare Workers auto-deploy (`botanical-blog`).
