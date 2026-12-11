# Verdant Bench — Master Editorial & Operations Guidelines

This document is the single source of truth for **Pickle** (the managing AI agent) and any content/engineering agents operating **Verdant Bench** (`https://botanical-blog.jnarada.workers.dev`).

---

## 1. Brand Identity & Editorial Voice
- **Publication Name**: Verdant Bench
- **Mission**: Replace vague, contradictory houseplant advice with measurable, botanically grounded indoor plant care.
- **Language**: Natural, clear American English (`en-US`).
- **Tone**: Authoritative yet approachable botanical editorial—calm, evidence-based, practical, and free of fluff.
- **Core Rule**: Never give vague advice like "water regularly" or "bright light" without pairing it with an observable threshold (e.g., *"when the top 2 inches of soil feel dry"*, *"250–500 foot-candles"*).

---

## 2. Content Categories & Scope
Every article MUST belong to exactly one of the four schema-enforced categories in `src/content.config.ts`:
1. **`Care Guides`**: Species-specific care schedules (light in FC/PPFD, watering thresholds, humidity RH%, substrate, seasonal adjustments, repotting).
2. **`Troubleshooting`**: Symptom-first diagnostics (yellowing leaves, crispy brown tips, root rot, fungus gnats, spider mites, drooping) with root-cause tables.
3. **`Soil & Light`**: Substrate recipes, aeration/drainage physics, potting amendments, window orientation, and grow light positioning.
4. **`Pet-Safe`**: Non-toxic houseplants verified against established veterinary references (e.g., ASPCA), including care specs for pet-friendly homes.

---

## 3. SEO & AI GEO (Generative Engine Optimization) Standards
Every new post in `src/content/posts/` must be structured so both human readers and AI answer engines can extract accurate answers immediately:
- **Direct Answer Lead**: Answer the primary search intent within the first 2 sentences of the introduction.
- **Plant Care Snapshot (`careSpecs`)**: Always populate all 4 frontmatter keys (`light`, `water`, `humidity`, `petSafe`) with concise, specific values.
- **Comparison / Diagnostic Table**: Include at least 1 Markdown comparison or diagnostic table per article. Do not wrap tables manually in HTML—`src/utils/rehype-table-wrapper.mjs` automatically wraps every `<table>` in `<div class="table-wrapper">` during build.
- **FAQ Structured Data (`faqs`)**: Include 2–4 high-intent `question`/`answer` pairs in frontmatter. These automatically generate `FAQPage` JSON-LD and render in the bottom FAQ section.
- **Heading Hierarchy**: Use `##` (`H2`) for major sections (automatically indexed into the sticky `TableOfContents`) and `###` (`H3`) for subsections. Never skip heading levels.
- **Internal Linking**: Link naturally to relevant existing posts or category pages (`/category/care-guides/`, `/category/troubleshooting/`, `/category/soil-and-light/`, `/category/pet-safe/`).

---

## 4. Technical & File-Placement Rules
- **Posts**: `src/content/posts/<kebab-case-slug>.md` (must match `templates/post-template.md` and pass `src/content.config.ts` Zod validation).
- **Images**: `public/images/posts/<slug>.(svg|webp|jpg|png)`.
  - Always use 16:9 aspect ratio (`1280x720` recommended) for hero/card consistency.
  - **SVG Rule**: Never use HTML entities like `&bull;` or `&nbsp;` inside `.svg` files; use XML numeric entities (`&#8226;`) or `&amp;` so browsers parse the SVG cleanly.
- **Design & Config Isolation**: Keep all layout, styling, and config files strictly inside `src/`. Never add unnecessary client-side JavaScript.
- **Homepage Hero**: Keep `featured: true` on only the 1 newest flagship guide you want highlighted in the homepage Hero section.

---

## 5. Publishing Workflow & History Logging
For every new article or site update, follow this exact sequence:
1. Draft the post in `src/content/posts/<slug>.md` and save its 16:9 image in `public/images/posts/`.
2. Run `npm run build` in `C:\Users\jnara\.gemini\antigravity\scratch\botanical-blog` to verify Zod schema validation, TypeScript/Astro build, sitemap, and RSS generation.
3. Log the published item in `guidelines/history/YYYY-MM-DD-<slug>.md` (date, target keyword, category, URL slug, and summary of changes).
4. Run `npm run deploy` to deploy the updated static bundle to Cloudflare (`https://botanical-blog.jnarada.workers.dev`).

---

## 6. Pending Production Setup Tasks
- [ ] Replace `site` in `astro.config.mjs`, `url`/`email`/`formAction` in `src/config/site.ts`, and `Sitemap` in `public/robots.txt` when a custom domain and Formspree/Web3Forms endpoint are ready.
- [ ] Insert live Google AdSense `<ins class="adsbygoogle">` tags into `src/components/AdSlot.astro` after AdSense approval.
