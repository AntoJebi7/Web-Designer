---
name: build-site
description: Fully automatic website builder. Give it a business name (plus any details, a current URL or assets) and it runs a studio team of agents to research the business, set an original design direction, write the copy, build a stunning modern site with motion, tracking and SEO, review it independently and fix it until it passes the quality gate. Use for a new site, a rebuild, or when a site looks dated or generic.
---

# Build site (automatic)

Input: a business name, plus anything else the user gives (city, services, URL, logo, photos, brand colours). Output: a finished, original site that passes [docs/quality-standard.md](../../docs/quality-standard.md).

**Never ask the user anything. Never stop until the site is finished top to bottom.** Find the data, design references and media yourself from the best current sources. Decide, write the decision in one line in `DESIGN.md` and keep going. When something is uncertain, choose the most likely option, note the alternative and continue. A missing fact becomes a `TODO(client):` item, never a question and never an invented fact. The user reviews the finished site and decides what to change.

For a fully unattended run, start it under `/goal` as in [docs/autonomy.md](../../docs/autonomy.md).

You are the lead. You run the team in [docs/agents.md](../../docs/agents.md) and follow its rules. If sub-agents are not available, do each agent's job yourself in the same order, reading its file in `agents/` as the instructions.

## 1. Research

Spawn `business-researcher` with the business name and everything the user gave. It writes `research/brief.md`.

While it runs: create the project (step 4 setup can start now) and save the user's assets.

Read the brief. If more than one business matches the name, the researcher has picked the most likely one (city, notes, most prominent listing) and recorded the others: continue with it.

## 2. Direction

Spawn `design-director`. It reads the brief, the category map, the craft values and the site log, finds a real reference, passes the originality test and writes `DESIGN.md` Direction.

Read `DESIGN.md`. Check: one idea that comes from this business, nothing from the "overused now" list as the main idea, a different direction and signature from the last two sites, a source for every colour and a reason for every font ([docs/brand.md](../../docs/brand.md)), `node scripts/check-palette.mjs palette.json` with zero fails and `npx @google/design.md lint DESIGN.md` with zero errors. If any check fails, send it back with the reason.

## 3. Media (never wait for it)

Missing media never stops the build. Source it, check it and use it, then list it for the user to keep or replace. Follow [docs/media.md](../../docs/media.md):

1. The business's own photos, video and product shots (from the user, their site or their social profiles with permission noted as `TODO(client): confirm use`).
2. Generated images, video or product renders if a generation tool is connected, made to the media plan in `DESIGN.md`. Never generate people presented as staff or customers, or fake product claims.
3. Free licensed sources by API: Pexels (photos and video), Poly Haven (CC0 3D models, HDRIs, textures), Sketchfab models under CC0 or CC BY only, Iconify sets with MIT or Apache licences.
4. A type-, colour- and motion-led design where nothing suitable exists. No empty image boxes.

Every asset goes in `media/CREDITS.md` with source, licence and whether it is a stand-in. Never invent media URLs. Skip anything showing other brands, logos or recognisable people.

## 4. Copy and foundation, at the same time

Spawn `copywriter`. In the same turn, start the foundation yourself:

- Next.js (App Router, TypeScript), Tailwind, shadcn/ui, Lenis, GSAP + ScrollTrigger + `@gsap/react`, Motion, React Hook Form + Zod, Iconify, all installed `@latest`. Three, R3F and drei only if the signature uses 3D.
- Tokens in CSS variables generated from the `DESIGN.md` front matter: colours in `oklch()`, fonts, spacing, radius, easing, durations. Fonts self-hosted and listed in `fonts/LICENCES.md` ([docs/brand.md](../../docs/brand.md#font-loading)).
- Root layout: `next/font`, background colour as the first CSS rule, Lenis synced with ScrollTrigger, Clarity and `track()` ([docs/analytics.md](../../docs/analytics.md)), nav and footer.
- The hero, with its signature technique, to full quality, with its mobile version from [docs/responsive.md](../../docs/responsive.md). It sets the language every section follows. Use the `motionsites-web-builder` techniques and the GSAP skills if installed.
- `app/sitemap.ts`, `app/robots.ts`, `public/llms.txt`, metadata, Open Graph image, JSON-LD for the business type. `.env.example` with names only.

When the copywriter returns, put its headline into the hero and check the hero at 390px and 1440px.

## 5. Sections, in parallel

Spawn one `section-builder` per section (usually 3 to 6 at once, grouped if there are many small sections), all in the same turn. Brief each with: section name, its job, its technique, its copy key, the file to create and the event names.

When they return: assemble the page, fix anything that does not match the hero, then build the multi-step form ([docs/interactive-forms.md](../../docs/interactive-forms.md)) and service or location pages if needed ([docs/seo-geo.md](../../docs/seo-geo.md)).

## 6. Review, in parallel

Spawn `visual-reviewer` and `qa-auditor` in the same turn. Give them the project path and the round number only, not your opinion of the site.

In round one, spawn `growth-strategist` in the same turn too. Brief it with the project path, `research/brief.md`, `DESIGN.md` and whether the business runs ads or sells online. It follows [docs/strategy.md](../../docs/strategy.md): consent banner and bridge, Clarity with `consentv2`, `track()` fan-out, attribution on every lead, dual lead delivery, WhatsApp reference codes, `robots.ts` with the AI crawler policy, schema checks (no FAQ rich result promises, no self-serving review stars), legal pages from a data inventory. It never asks the user: missing access becomes `TODO(client):` and a row in `review/growth.md`. Read that file when it returns; QA checks its wiring in round two onward.

Read both reports. Fix every blocking item and every QA failure, then the visual reviewer's top fixes. Small fixes: do them yourself. A section that needs a rebuild: send it back to a `section-builder` with the review notes.

**Do not stop early.** Run at least three full review rounds, even if round one passes: each round looks with fresh eyes and catches what the last one missed. Keep going until all of these hold in the same round:
- visual average 8 or more, no score under 7, Signature 8 or more, mobile 8 or more;
- QA zero failures;
- `node scripts/check-layout.mjs` zero problems at all 11 sizes ([docs/responsive.md](../../docs/responsive.md)).

The only reason to stop before that is something no agent can produce (a fact only the client knows). Then finish everything else, use the best stand-in and report exactly what is left.

When all gates pass in the same round (and it is round three or later), write `review/PASS` containing the round number, the ten visual scores, the QA result and the layout result. Never write it otherwise. At the end of every round print one line: `Round N: visual X.X (lowest Y, signature Z, mobile W), QA F failures, layout L problems, PASS yes/no`. A `/goal` checker reads that line.

## 7. Handover

- Finish `DESIGN.md`: direction, reference, originality answers, tokens, event list, final scores.
- Add a line to the workspace `sites.md` log: business, category, direction, signature idea, date.
- Tell the user: what was built, the choices and why, the scores, the desktop and mobile screenshots plus every `TODO(client):` item.
- Give the owner onboarding list: every open item from `review/growth.md`, in the three tiers of [docs/onboarding.md](../../docs/onboarding.md) (needed now, only if running ads or selling online, optional), each with what to give, why and how. One message; this is the only time the owner is asked for anything.
