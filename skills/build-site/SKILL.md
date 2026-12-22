---
name: build-site
description: Fully automatic website builder. Give it a business name (plus any details, a current URL or assets) and it runs a studio team of agents to research the business, set an original design direction, write the copy, build a stunning modern site with motion, tracking and SEO, review it independently and fix it until it passes the quality gate. Use for a new site, a rebuild, or when a site looks dated or generic.
---

# Build site (automatic)

Before any job read the shared rules in [CLAUDE.md](../../CLAUDE.md). Paths such as `docs/` and `scripts/` start at the top folder of this repo, two levels above this file, not in the website project.

Input: a business name, plus anything else the user gives (city, services, URL, logo, photos, brand colours). Output: a finished, original site that passes [docs/quality-standard.md](../../docs/quality-standard.md).

**Ask once, never wait. Never stop until the site is finished top to bottom.** The only question is the intake message in step 0. The build never waits for its answer. Find the data, design references and media yourself from the best current sources. Never ask about design and never ask about paid tools. Decide, write the decision in one line in `DESIGN.md` and keep going. When something is uncertain, choose the most likely option, note the alternative and continue. A missing fact becomes a `TODO(client):` item and a row in `NEEDS.md`, never a blocker and never an invented fact. The user reviews the finished site and decides what to change.

**Skills in full.** At each step, load the skills [docs/skills-map.md](../../docs/skills-map.md) lists for it and use all of each that fits: the full `SKILL.md`, its references, its scripts and checkers, its data. Give each skill a concrete task and tell it to decide; never wait on a skill's own question or picker. The order of use, the one owner per job, the per-machine setup (`python` not `python3`, `CHROME_PATH`, `TOGETHER_API_KEY` unset) and the exact bypass words for each skill are in [skills-map.md](../../docs/skills-map.md). The category's own skill plan is at the end of its recipe in [category-recipes.md](../../docs/category-recipes.md).

For a fully unattended run, start it under `/goal` as in [docs/autonomy.md](../../docs/autonomy.md).

You are the lead. You run the team in [docs/agents.md](../../docs/agents.md) and follow its rules. If sub-agents are not available, do each agent's job yourself in the same order, reading its file in `agents/` as the instructions.

**Pick the mode first.** For a law firm, clinic, accountant, manufacturer, consultancy, insurer, software company, developer or similar, load [professional-site](../professional-site/SKILL.md) and follow its changes to the steps below. In every mode run [docs/current-design.md](../../docs/current-design.md) before the plan and before showing the work.

## Live preview and updates (from the first minute)

Before anything else, scaffold the Next.js app, put a one-line "building" page in it and start `next dev -p 3000` in the background. Tell the user: "Watch the site live at http://localhost:3000. It refreshes by itself as each part lands." Then keep the user informed at every step with one or two plain lines: what is done, what is running, what is next and roughly how many minutes are left. Say where to look:
- **http://localhost:3000** for the site itself, on a laptop and on a phone (see [docs/browsers.md](../../docs/browsers.md#open-the-dev-site-on-a-phone)).
- **`NEEDS.md`** for what is still missing from the client.
- **`DESIGN.md`** for the direction, colours, fonts and the signature idea.
- **`review/`** for the screenshots and scores of every review round.
Never go silent for long and never stop just to give an update.

## 0. Intake (one message, then keep going)

Send the user one short message asking only for facts and assets that may already exist: business details (name, address, phone, hours, services, prices), existing photos, logo, videos, brand files, the Microsoft Clarity project code, the domain and the account access listed in tier 1 of [docs/onboarding.md](../../docs/onboarding.md). Say that the build starts now and anything missing will be marked, not waited for.

Create `NEEDS.md` in the project at once, one row per item: item, why it is needed, status (`asked`, `received`, `not provided`) and where it plugs in (file or `TODO(client):` marker). Start step 1 in the same turn. When the user answers mid-build, put the item in, update its row and keep going. Never idle while waiting.

## 1. Research

Spawn `business-researcher` with the business name and everything the user gave. It writes `research/brief.md`, `research/voice-of-customer.md` and `PRODUCT.md` (impeccable needs it before any direction or detection command). For real estate with listings it starts the MLS paperwork on day one.

While it runs: create the project (step 4 setup can start now) and save the user's assets.

Read the brief. If more than one business matches the name, the researcher has picked the most likely one (city, notes, most prominent listing) and recorded the others: continue with it.

## 2. Direction

Spawn `design-director`. It reads the brief, the category map, the craft values and the site log, finds a real reference, passes the originality test and writes `DESIGN.md` Direction.

Read `DESIGN.md`. Check: one idea that comes from this business, nothing from the "overused now" list as the main idea, a different direction and signature from the last two sites, a source for every colour and a reason for every font ([docs/brand.md](../../docs/brand.md)), `node scripts/check-palette.mjs palette.json` with zero fails and `npx @google/design.md lint DESIGN.md` with zero errors. If any check fails, send it back with the reason.

## 3. Media (never wait for it)

Missing media never stops the build. Source it, check it and use it, then list it for the user to keep or replace. Follow [docs/media.md](../../docs/media.md):

1. The business's own photos, video and product shots (from the user, their site or their social profiles with permission noted as `TODO(client): confirm use`).
2. **Draft preview images** when the client has none and nothing licensed fits: the best-matching images found anywhere, web image search included, so the user judges the design with real-looking pictures. Each one goes in `media/CREDITS.md` with status `DRAFT-REPLACE` and its source URL. They never go live: using unlicensed images on a live site can bring copyright claims against the client.
3. Free licensed sources by API, the safe default for launch: Pexels (photos and video), Poly Haven (CC0 3D models, HDRIs, textures), Sketchfab models under CC0 or CC BY only, Iconify sets with MIT or Apache licences. Generated images, video or product renders if a generation tool is already connected, made to the media plan in `DESIGN.md`. Never generate people presented as staff or customers, or fake product claims.
4. A type-, colour- and motion-led design where nothing suitable exists. No empty image boxes.

Every asset goes in `media/CREDITS.md` with source, licence and status (`final`, `stand-in` or `DRAFT-REPLACE`). Never invent media URLs. Skip anything showing other brands, logos or recognisable people. Every cropped image gets `data-focal` and `data-safe` ([docs/viewport-fit.md](../../docs/viewport-fit.md#focal-points-data-focal-and-data-safe)).

## 4. Copy and foundation, at the same time

Spawn `copywriter`. In the same turn, start the foundation yourself:

- Next.js (App Router, TypeScript), Tailwind, shadcn/ui, Lenis, GSAP + ScrollTrigger + `@gsap/react`, Motion, React Hook Form + Zod, Iconify, all installed `@latest`. Three, R3F and drei only if the signature uses 3D.
- Tokens in CSS variables generated from the `DESIGN.md` front matter: colours in `oklch()`, fonts, spacing, radius, easing, durations. Fonts self-hosted and listed in `fonts/LICENCES.md` ([docs/brand.md](../../docs/brand.md#font-loading)).
- Root layout: `next/font`, background colour as the first CSS rule, the Lenis to `gsap.ticker` bridge and the single GSAP plugin module from [docs/motion.md](../../docs/motion.md#the-lenis-bridge-app-router) (easing tokens named `--ease-entrance`, `--ease-ui`, `--ease-sheet`, `--ease-move`, never `--ease-out`), Clarity and `track()` ([docs/analytics.md](../../docs/analytics.md)), nav and footer.
- Phone and browser defaults from [docs/browsers.md](../../docs/browsers.md#scaffold-defaults-every-site-from-the-first-commit), all of them, before the hero: `viewport` export with `viewportFit: "cover"` and `colorScheme`, `min-height: 100svh`, `ScrollTrigger.config({ ignoreMobileResize: true })`, Lenis with `syncTouch` off and no `normalizeScroll` by default, fixed UI through portals, `overflow: clip` (never on `html` or `body`), hover only inside `(hover: hover)`, 16px form fields, video `muted playsinline` with a poster, no transparent WebM, `@supports` gates for scroll-driven animations and View Transitions, `"browserslist": ["baseline widely available with downstream"]`, `@eslint/css` `use-baseline` and `eslint-plugin-compat`, `allowedDevOrigins` for phone testing.
- Section markup for the checker: `data-section="name"` on every top-level section, `data-primary-cta` on the main action.
- The hero, with its signature technique, to full quality, with its mobile version from [docs/responsive.md](../../docs/responsive.md) and the first-screen rules in [docs/viewport-fit.md](../../docs/viewport-fit.md#first-screen). It sets the language every section follows. Use the skills mapped to this step in [docs/skills-map.md](../../docs/skills-map.md): `motionsites-web-builder` techniques, the GSAP skills, `charles-ux-animation`, `charles-hero-effects` and `charles-liquid-glass` for living heroes ([docs/techniques.md](../../docs/techniques.md#living-hero-patterns)), the `threejs-*` skills for any 3D. One WebGL engine and one render loop per hero. Hero text done by about 1.5s; an effect ladder plays once per session. Check it with `impeccable first-viewport <url> --thesis "h1" --action "[data-primary-cta]"`.
- `app/sitemap.ts`, `app/robots.ts`, `public/llms.txt`, metadata, Open Graph image, JSON-LD for the business type. `.env.example` with names only.

When the copywriter returns, put its headline into the hero and check the hero at 390px and 1440px.

## 5. Sections, in parallel

Spawn one `section-builder` per section (usually 3 to 6 at once, grouped if there are many small sections), all in the same turn. Brief each with: section name, its job, its technique, its copy key, the file to create and the event names.

When they return: assemble the page, fix anything that does not match the hero, then build the multi-step form ([docs/interactive-forms.md](../../docs/interactive-forms.md)) and service or location pages if needed ([docs/seo-geo.md](../../docs/seo-geo.md)).

## 6. Review, in parallel

Before every round, run `node ~/.claude/skills/unslop-anything/scripts/record.js app components`, then `charles-unslop` ("just do it, no approval") if the site reads generic and `charles-polish` on the whole site, fixing what they find. Then `record.js --check`: exit 2 means a polish pass lost a link, field or handler, so restore it. Then spawn `visual-reviewer` and `qa-auditor` in the same turn. Give them the project path and the round number only, not your opinion of the site.

In round one, spawn `growth-strategist` in the same turn too. Brief it with the project path, `research/brief.md`, `DESIGN.md` and whether the business runs ads or sells online. It follows [docs/strategy.md](../../docs/strategy.md): consent banner and bridge, Clarity with `consentv2`, `track()` fan-out, attribution on every lead, dual lead delivery, WhatsApp reference codes, `robots.ts` with the AI crawler policy, schema checks (no FAQ rich result promises, no self-serving review stars), legal pages from a data inventory. It never asks the user: missing access becomes `TODO(client):` and a row in `review/growth.md`. Read that file when it returns; QA checks its wiring in round two onward.

Read both reports. Fix every blocking item and every QA failure, then the visual reviewer's top fixes. Small fixes: do them yourself. A section that needs a rebuild: send it back to a `section-builder` with the review notes.

**Do not stop early.** Run at least three full review rounds, even if round one passes: each round looks with fresh eyes and catches what the last one missed. Keep going until all of these hold in the same round:
- visual average 8 or more, no score under 7, Signature 8 or more, mobile 8 or more;
- QA zero failures;
- `node scripts/check-safe-area.mjs` finds nothing covered by a notch, camera hole or home bar;
- `node scripts/check-layout.mjs` zero problems at all 13 sizes and in the reduced-motion pass ([docs/responsive.md](../../docs/responsive.md), [docs/viewport-fit.md](../../docs/viewport-fit.md), [docs/browsers.md](../../docs/browsers.md));
- every section PASS on the section fit rubric and the "Seen it before" gate ([docs/quality-standard.md](../../docs/quality-standard.md#seen-it-before-gate)).

A missing fact, image or account is never a reason to stop: finish everything else, use the best stand-in, keep the row in `NEEDS.md` open and report exactly what is left. `DRAFT-REPLACE` images do not block `review/PASS` (it means the design passed); they block launch.

When all gates pass in the same round (and it is round three or later), write `review/PASS` containing the round number, the ten visual scores, the QA result and the layout result. Never write it otherwise. At the end of every round print one line: `Round N: visual X.X (lowest Y, signature Z, mobile W), QA F failures, layout L problems, PASS yes/no`. A `/goal` checker reads that line.

## 7. Handover

- Finish `DESIGN.md`: direction, reference, originality answers, tokens, event list, final scores.
- Add a line to the workspace `sites.md` log: business, category, direction, signature idea, date.
- Tell the user: what was built, the choices and why, the scores, the desktop and mobile screenshots plus every `TODO(client):` item.
- **Not done because not provided:** every `NEEDS.md` row still open, with where it plugs in.
- **Before launch:** every `DRAFT-REPLACE` image from `media/CREDITS.md` with its source URL, to be swapped for the client's own or licensed images; the launch gate in `qa-auditor` blocks going live until none remain.
- **Real phone check:** the 15 steps from [docs/browsers.md](../../docs/browsers.md#handover-item-the-15-step-real-device-check) as a tick list for the owner or team, on one iPhone and one cheap Android.
- Give the owner onboarding list: every open item from `review/growth.md`, in the three tiers of [docs/onboarding.md](../../docs/onboarding.md) (needed now, only if running ads or selling online, optional), each with what to give, why and how. One message; apart from the intake, this is the only time the owner is asked for anything.
