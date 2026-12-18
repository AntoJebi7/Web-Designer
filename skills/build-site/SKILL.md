---
name: build-site
description: Build or rebuild a modern marketing website to the repo's quality standard. Use for a new site, a redesign of an old site, or when output looks generic and needs the wow factor.
---

# Build site

Follow the steps in order. Do not skip the gates.

## 1. Brief

Collect (ask for what is missing, then stop asking):

- Business, what they sell, who buys, city or region served
- Services with real prices or ranges if available
- The one action a visitor should take (call, WhatsApp, book, buy, enquire)
- Tone (premium, friendly, technical, playful)
- 2 or 3 reference sites they like and any they dislike
- Existing site URL if this is a rebuild: read it and list what to keep (content, URLs that rank) and what to replace
- Assets: logo, photos, brand colours, fonts

Write the brief to `DESIGN.md`.

## 2. Direction

Read `docs/design-directions.md`. Pick one direction that fits the business and was not used by the last two sites (check `DESIGN.md` history or ask). Then choose inside it:

- Palette (background, text, one accent, one support colour) with AA contrast
- Font pairing
- The hero's signature moment (see `docs/motion.md` and `docs/3d.md`)
- 6 to 10 sections from the section variety list

Write all choices to `DESIGN.md`. Show the user the direction, palette, fonts, hero idea and section list in a short summary and confirm before building.

## 3. Setup

- Next.js (App Router, TypeScript), Tailwind, shadcn/ui, Lenis, GSAP + ScrollTrigger + `@gsap/react`, Motion, React Hook Form + Zod, `clsx`, `tailwind-merge`, Lucide. Add R3F and drei only if the hero uses 3D.
- Design tokens in CSS variables: colours, fonts, spacing scale, radius, easing, durations.
- Root layout: fonts with `next/font`, Lenis provider synced with ScrollTrigger, Clarity script (`docs/analytics.md`), `track()` helper.
- `app/sitemap.ts`, `app/robots.ts`, `public/llms.txt`, default metadata and Open Graph image.
- `.env.example` with variable names only.

## 4. Build section by section

For each section in the list:

1. Write the copy first, following `docs/content.md`. Real facts only; `TODO(client):` for gaps.
2. Build the layout following `docs/ui-ux.md` (container, grid, one left edge, spacing scale).
3. Add motion following `docs/motion.md`.
4. Add `track()` calls on its buttons.
5. Check it in the browser at 375 px and 1280 px. Fix alignment and overflow before moving on.

Build the interactive form following `docs/interactive-forms.md`. Add JSON-LD schema and service pages following `docs/seo-geo.md`.

## 5. Quality gate

Run all of these and fix until they pass:

- `bash scripts/check-copy.sh` (house style and AI slop)
- Lighthouse mobile: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+
- Widths 375, 768, 1024, 1280, 1920: no overflow, aligned edges
- Reduced motion on: no large movement, nothing broken
- Every Clarity event in the list fires
- Form: validation, error, success, server validation, email sent
- Rich Results Test passes for the schema
- Read the page top to bottom as a visitor. If any section could belong to any company, rewrite it.

Go through `docs/quality-standard.md` line by line and report each as pass or fail.

## 6. Handover

Finish `DESIGN.md` (direction, tokens, event list), list every `TODO(client):` item then summarise what was built, the scores and what is still needed from the client.
