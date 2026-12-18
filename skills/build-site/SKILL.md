---
name: build-site
description: Fully automatic website builder. Give it a business name (plus any details, a current URL or assets) and it researches the business, picks the category and design, builds a stunning modern site with motion, tracking and SEO, screenshots it, fixes it and stops only at the quality gate. Use for a new site, a rebuild, or when a site looks dated or generic.
---

# Build site (automatic)

Input: a business name, plus anything else the user gives (city, services, URL, logo, photos, brand colours). Output: a finished site that passes [docs/quality-standard.md](../../docs/quality-standard.md).

**Run every step without stopping to ask.** Decide, write the decision in one line and keep going. Stop to ask only when the work cannot continue at all (for example, two different businesses share the name and nothing tells them apart). A missing fact becomes a `TODO(client):` item, never a question and never an invented fact.

## 1. Research the business

- Search the web for the name (plus the city if given). Read the business's own site, map listing and social profiles.
- Collect real facts only: what it sells, services and prices, city and areas served, hours, contact, the story, real public reviews (quote word for word and link the source).
- For a rebuild: list the current URLs (keep the ones that rank), the content worth keeping and what makes the current site look dated.
- Save the user's assets in the project. Note which images are real and which are missing.

Write a `DESIGN.md` with a **Brief** section: business, audience, offer, main action, facts found, sources, `TODO(client):` gaps.

## 2. Choose category, direction and reference

1. Pick the category from [docs/categories.md](../../docs/categories.md). This gives the direction, signature ideas, section list and main action.
2. Check the log of earlier sites (a `sites.md` in the workspace if there is one). Do not reuse the direction and signature of the last two sites. Change at least palette, type pairing and hero signature from any site in the same category.
3. **Start from a real reference design, never from a blank page.** In order:
   - If the MotionSites MCP is connected (`find_designs`, `get_prompt`): search with the category's reference words, read the best one or two.
   - Else if the `motionsites-web-builder` skill is installed: pick the closest design from its `examples/INDEX.md` and read it.
   - Else: pick a current award site in the same category (Awwwards, Godly, Land-book) and describe its structure in `DESIGN.md`.

   Keep the reference's structure, motion and level of detail. Replace everything that makes it someone else's: copy, names, palette, media.
4. Choose and record: palette (with AA contrast), type pairing and sizes from [docs/craft.md](../../docs/craft.md), one signature technique, two to four quiet supporting techniques (at most one heavy one), 6 to 10 sections.

Write all of this to `DESIGN.md` under **Direction**. Do not wait for approval; show it in the final summary.

## 3. Media

In order of preference:

1. The business's own photos and video.
2. Generated images or video, if an image or video tool is available (follow the `image-generation` skill if installed). Never generate people presented as staff or customers.
3. Licensed stock or the MotionSites background library (paid plan), art directed: cropped, graded and layered, never dropped in as a plain rectangle.
4. None: a type-, gradient- and motion-led design. No empty image boxes.

Never invent media URLs. Skip anything showing other brands, logos or famous people.

## 4. Setup

- Next.js (App Router, TypeScript), Tailwind, shadcn/ui, Lenis, GSAP + ScrollTrigger + `@gsap/react`, Motion, React Hook Form + Zod, Lucide. Add three, R3F and drei only if the signature uses 3D.
- Tokens in CSS variables: colours (HSL triplets), fonts, spacing scale, radius, easing, durations.
- Root layout: `next/font`, background colour as the first CSS rule, Lenis synced with ScrollTrigger, Clarity script and `track()` helper ([docs/analytics.md](../../docs/analytics.md)).
- `app/sitemap.ts`, `app/robots.ts`, `public/llms.txt`, metadata, Open Graph image, JSON-LD for the business type.
- `.env.example` with variable names only.

## 5. Build section by section

Hero first, then each section in order:

1. Copy first, following [docs/content.md](../../docs/content.md) and the copy shape in [docs/craft.md](../../docs/craft.md).
2. Layout following [docs/ui-ux.md](../../docs/ui-ux.md): one container, one grid, one left edge.
3. Motion following [docs/motion.md](../../docs/motion.md) and the values in [docs/craft.md](../../docs/craft.md). The hero signature gets the most care.
4. `track()` on every button and link that matters.
5. Look at it at 375px and 1280px before moving on.

Then the multi-step form ([docs/interactive-forms.md](../../docs/interactive-forms.md)) and service or location pages if the business has several services or areas ([docs/seo-geo.md](../../docs/seo-geo.md)).

Use these skills when installed, at these points: `motionsites-web-builder` techniques for the signature effect; `gsap-scrolltrigger`, `gsap-react` and `animate` for motion; `design-taste-frontend`, `frontend-design` or `impeccable` to push the visuals; `web-design-guidelines` and `accessibility` to review.

## 6. Look and fix

Screenshot desktop (1440px) and mobile (390px), plus an early frame of the load. Look at the images. Then:

1. Fix every blocking problem in the [visual review](../../docs/quality-standard.md#visual-review).
2. Score the ten points. Fix the two weakest with concrete values ("H1 from 64px to clamp(56px, 8vw, 128px)"), not adjectives.
3. Screenshot again. Repeat until the average is 8 or more and nothing is under 7.

If no screenshot tool is available, say so plainly. Never claim a page was checked visually when it was not.

## 7. Quality gate

All must pass:

- `bash scripts/check-copy.sh` (house style and AI slop)
- Nothing from [the dated patterns list](../../docs/quality-standard.md#not-this-dated-patterns)
- Lighthouse mobile: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+
- Widths 375, 768, 1024, 1280, 1920: no overflow, aligned edges
- Reduced motion on: nothing large moves, nothing breaks
- Every Clarity event fires
- Form: validation, errors, success, server validation, email sent
- Rich Results Test passes for the schema

Report [docs/quality-standard.md](../../docs/quality-standard.md) line by line as pass or fail.

## 8. Handover

- Finish `DESIGN.md`: direction, reference used, tokens, event list, scores.
- Add a line to the workspace `sites.md` log: business, category, direction, signature, date.
- Summarise for the user: what was built, the choices made and why, the scores, the desktop screenshot and every `TODO(client):` item.
