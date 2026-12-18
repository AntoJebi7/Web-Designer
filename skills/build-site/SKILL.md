---
name: build-site
description: Fully automatic website builder. Give it a business name (plus any details, a current URL or assets) and it runs a studio team of agents to research the business, set an original design direction, write the copy, build a stunning modern site with motion, tracking and SEO, review it independently and fix it until it passes the quality gate. Use for a new site, a rebuild, or when a site looks dated or generic.
---

# Build site (automatic)

Input: a business name, plus anything else the user gives (city, services, URL, logo, photos, brand colours). Output: a finished, original site that passes [docs/quality-standard.md](../../docs/quality-standard.md).

**Run every step without stopping to ask.** Decide, write the decision in one line and keep going. Stop to ask only when the work cannot continue at all (for example, two different businesses share the name and nothing tells them apart). A missing fact becomes a `TODO(client):` item, never a question and never an invented fact.

You are the lead. You run the team in [docs/agents.md](../../docs/agents.md) and follow its rules. If sub-agents are not available, do each agent's job yourself in the same order, reading its file in `agents/` as the instructions.

## 1. Research

Spawn `business-researcher` with the business name and everything the user gave. It writes `research/brief.md`.

While it runs: create the project (step 4 setup can start now) and save the user's assets.

Read the brief. If the business could not be identified, stop and ask the user which one.

## 2. Direction

Spawn `design-director`. It reads the brief, the category map, the craft values and the site log, finds a real reference, passes the originality test and writes `DESIGN.md` Direction.

Read `DESIGN.md`. Check: one idea that comes from this business, nothing from the "overused now" list as the main idea, a different direction and signature from the last two sites. If any check fails, send it back with the reason.

## 3. Media

Following the media plan in `DESIGN.md`, in order:

1. The business's own photos and video.
2. Generated images or video, if a generation tool is available. Never generate people presented as staff or customers.
3. Licensed stock or the MotionSites background library, art directed: cropped, graded and layered.
4. None: a type-, colour- and motion-led design. No empty image boxes.

Never invent media URLs. Skip anything showing other brands, logos or famous people.

## 4. Copy and foundation, at the same time

Spawn `copywriter`. In the same turn, start the foundation yourself:

- Next.js (App Router, TypeScript), Tailwind, shadcn/ui, Lenis, GSAP + ScrollTrigger + `@gsap/react`, Motion, React Hook Form + Zod, Lucide. Three, R3F and drei only if the signature uses 3D.
- Tokens in CSS variables from `DESIGN.md`: colours (HSL triplets), fonts, spacing, radius, easing, durations.
- Root layout: `next/font`, background colour as the first CSS rule, Lenis synced with ScrollTrigger, Clarity and `track()` ([docs/analytics.md](../../docs/analytics.md)), nav and footer.
- The hero, with its signature technique, to full quality. It sets the language every section follows. Use the `motionsites-web-builder` techniques and the GSAP skills if installed.
- `app/sitemap.ts`, `app/robots.ts`, `public/llms.txt`, metadata, Open Graph image, JSON-LD for the business type. `.env.example` with names only.

When the copywriter returns, put its headline into the hero and check the hero at 390px and 1440px.

## 5. Sections, in parallel

Spawn one `section-builder` per section (usually 3 to 6 at once, grouped if there are many small sections), all in the same turn. Brief each with: section name, its job, its technique, its copy key, the file to create and the event names.

When they return: assemble the page, fix anything that does not match the hero, then build the multi-step form ([docs/interactive-forms.md](../../docs/interactive-forms.md)) and service or location pages if needed ([docs/seo-geo.md](../../docs/seo-geo.md)).

## 6. Review, in parallel

Spawn `visual-reviewer` and `qa-auditor` in the same turn. Give them the project path and the round number only, not your opinion of the site.

Read both reports. Fix every blocking item and every QA failure, then the visual reviewer's top fixes. Small fixes: do them yourself. A section that needs a rebuild: send it back to a `section-builder` with the review notes.

Repeat the review round until:
- visual average is 8 or more with no score under 7, and Signature is 8 or more;
- QA has zero failures.

Stop after three rounds if it still fails, and report plainly what is blocking and what would fix it (usually media or a missing fact).

## 7. Handover

- Finish `DESIGN.md`: direction, reference, originality answers, tokens, event list, final scores.
- Add a line to the workspace `sites.md` log: business, category, direction, signature idea, date.
- Tell the user: what was built, the choices and why, the scores, the desktop and mobile screenshots, and every `TODO(client):` item.
