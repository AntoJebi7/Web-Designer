# Skills map: which skill, at which step, used in full

A skill is only worth installing if the build uses all of it that fits: its full `SKILL.md`, the references it points to, its scripts and checkers and its data. Citing a skill's name is not using it.

**The rule for every agent:** when a skill below applies to your step, load it, read its whole `SKILL.md` and the reference files it names for the task, run its scripts and checkers on the real project and use its data. Record what you ran and what it found in your report. Where a skill's own house rule clashes with this playbook (for example a ban on Lenis), the playbook wins and you note the waiver in one line.

**Never wait on a skill.** Many skills stop to ask the user (pick a look, confirm a direction, choose which fixes). In a build nobody answers. Give every skill a concrete task, tell it to decide and continue, take its findings as input and fix them yourself. The exact words for each skill are in [the bypass list](#ask-and-wait-bypass-list). Paid steps (image generation keys, hosted accounts) are skipped unless the user already has the account.

Evidence for every ruling here: the three skill audits in `research/notes/` ([design](../research/notes/skills_audit_design.md), [motion](../research/notes/skills_audit_motion.md), [3D, media and research](../research/notes/skills_audit_3d_media_research.md)). Per-category skill plans are in [category-recipes.md](category-recipes.md). Paths below are relative to the skills folder (`~/.claude/skills/`). Install commands are in [resources.md](resources.md#agent-skills).

## Contents

1. [Setup once per machine](#setup-once-per-machine)
2. [Steps and agents](#steps-and-agents)
3. [Order of use in a build](#order-of-use-in-a-build)
4. [One owner per job](#one-owner-per-job)
5. [Skills by area](#skills-by-area) (direction and brand, copy, motion and heroes, 3D, media, research, review and launch)
6. [Scripts and commands](#scripts-and-commands)
7. [Ask-and-wait bypass list](#ask-and-wait-bypass-list)
8. [Do not load](#do-not-load)

## Setup once per machine

Done on the reference machine (Windows 11): the genjutsu modules (`~/.claude/skills/_jutsu`, so `cast` and `paint` run), `npm install` in the `scripts` folders of `charles-polish`, `charles-unreasonable-craft` and `charles-liquid-glass`, antislop mode set to `during` globally (`%APPDATA%/antislop/settings.json`) and text-to-cad (`cad` at `~/.local/bin/cad`, Claude Code plugin, telemetry off). On a new machine, repeat those first.

| Item | What to do | Why |
|---|---|---|
| Python | Call `python`, never `python3` | On Windows `python3` opens the Microsoft Store stub |
| Chrome for Node scripts | `export CHROME_PATH="C:/Program Files/Google/Chrome/Application/chrome.exe"` and add that folder to `PATH` | The charles scripts only search macOS and Linux paths; `color.py shot` needs Chrome on `PATH` |
| hallmark render tier | `npm i -g puppeteer-core` (or set `HALLMARK_PUPPETEER`) | Unlocks `sloplint.mjs --render` and `capture.mjs` |
| `TOGETHER_API_KEY` | Keep it unset in build sessions | It switches on hallmark's paid FLUX comps, which stop to ask |
| antislop mode | `npx antislop-ai --mode during` once (done here) | Otherwise it asks "during or after?" every session |
| genjutsu | `npx skills add https://genjutsu.athevon.dev -g` (done here) | `cast` and `paint` load modules from `_jutsu` and halt without them |
| npm in charles scripts | `npm install --prefix ~/.claude/skills/<skill>/scripts` for `charles-polish`, `charles-unreasonable-craft`, `charles-liquid-glass` (done here) | playwright-core and sharp |
| Python helpers | NumPy and Pillow for `charles-color-analysis` and `charles-extract-aesthetic`; `pip install playwright && python -m playwright install chromium` for `motionsites-web-builder/scripts/shoot.py` | |
| text-to-cad | `cad --version`; `cad telemetry off`; first `render` run downloads 260 to 430 MB of Blender | Product models ([3d.md](3d.md#product-models-with-text-to-cad)) |
| `frontend-design` | Installed twice (user skill and plugin, same text): disable one | Saves context |
| Mac-only parts | `ocr.swift` (use `color.py measure --no-text`), `sim.sh`, `cutout.swift` (use rembg) | Not on Windows |
| `implicits` (text-to-cad) | Do not use | No gsl build on Windows |

When a script fails to run, fix the install or say in the report that it was skipped and why. Never report a check you did not run.

## Steps and agents

| Step | Agent |
|---|---|
| 1 Research | `business-researcher` |
| 2 Direction, brand, type, colour | `design-director` |
| 3 Media | lead |
| 4 Copy and foundation (tokens, layout, hero) | `copywriter`, lead |
| 5 Sections | `section-builder` |
| 6 Review | `visual-reviewer`, `qa-auditor`, `growth-strategist` |
| 7 Handover | lead |

## Order of use in a build

1. **Research** (`business-researcher`).
   - Category conventions: `python ~/.claude/skills/ui-ux-pro-max/scripts/search.py "<category>" --domain product --json` and `--domain landing`; keep only the AVOID line and the conventions, never its style or palette rows.
   - Visitor job and section set: hallmark `references/anatomy.md` (book, visit, buy, hire, sign up, attend).
   - Existing brand: hallmark `references/brand-truth.md` protocol plus Firecrawl `branding`.
   - Voice of customer: `design:research-synthesis` over scraped public reviews into `research/voice-of-customer.md` (sourced quotes only).
   - `charles-design-laws` step 1: the job, the tasks, the missing pieces.
   - Real estate: the broker starts the MLS application on day one (`mls-bridge-integration`).
   - **Write `PRODUCT.md`** (users, jobs, proof, `## Platform` web, `## Stack`). impeccable refuses its direction tools without it.
2. **Strategy and brief.** `brand-strategy` (three directions, the pipeline picks one and marks `TODO(client)`), then `brand-brief` JSON checked with `python <brand-studio>/scripts/validate_artifact.py research/brand-brief.json --schema <brand-brief>/assets/output-schema.json`.
3. **Direction** (`design-director`). The `charles-unslop` direction method (Product, Character, World, Moment, Signature, one-sentence concept) and the `frontend-design` two-pass plan, written into `DESIGN.md` as impeccable's direction contract with antislop's `Dial:` line and every waiver. Optional variety: `impeccable concept-seed --scope direction --mode persuade`. `charles-unreasonable-craft` renders three directions; a fresh critic picks. Motion concept from `motionsites-web-builder` (`examples/INDEX.md`, `references/techniques/INDEX.md`): one signature per page, 2 to 4 supports, one interaction thesis line with "Allowed patterns:".
4. **Brand.** Logo (`brand-identity-system` five methods, then `logo-design` variants) if none exists; palette by `better-colors` and [brand.md](brand.md), checked by `check-palette.mjs` and `color.py palette --route landing`; type from the business, filtered by the impeccable and hallmark lists, set by `better-typography`, self-hosted with `impeccable font-fetch`.
5. **Media.** Real photos first; licensed stand-ins with design-taste-frontend `photos.mjs search` and `credits`; integration logos with `icons.mjs`; product models with `cad`; free 3D from Kenney, Quaternius and Poly Haven when the style fits ([media.md](media.md)).
6. **Copy.** `antislop-copywriting` with design-taste-frontend registers; `design:ux-copy` for forms and states; `copy-lint.mjs` and `check-copy.sh` on every draft.
7. **Build.** antislop family in `during` mode; impeccable `reference/craft-floor.md` before each edit; `frontend-design` in each section builder; `charles-design-principles` references by task; `charles-design-tips` defaults; `apple-design` for gestures.
8. **Motion.** [motion.md](motion.md) with the GSAP skills; `choreograph` timeline table per hero and section group; `charles-ux-animation` brand-feel multiplier; signature from `charles-hero-effects`, `gsap-plugins`, R3F or `charles-liquid-glass` (one engine); micro-interactions from `animate`, flows from `charles-ux-animation`, gestures from `gestures`; sweep with `find-animation-opportunities` and `remove-animations`; performance with `animation-performance` and `gsap-performance`.
9. **Automated QA, every round** (commands in [scripts and commands](#scripts-and-commands)): unslop-anything `detect.js`; hallmark `sloplint.mjs`; `impeccable detect` at both sizes and `first-viewport`; `web-frames.mjs` with `console.txt`; `dom_colors.js` then `color.py measure`; `contrast-check.py` per token pair; `break-ui + fix` on listings, menus, forms and cards; `web-design-guidelines` on `app/**/*.tsx`; `accessibility`; `design:design-system audit`; `perf.mjs`; `threejs-performance` when 3D ships.
10. **Scored review** (fresh agents). `charles-unreasonable-craft` fresh critic with Awwwards weights (Design 40, Usability 30, Creativity 20, Content 10); unslop-anything `review` out of 24 with `follow-up` between rounds; `charles-design-principles` verdict table; review-animations `SKILL.md` and `STANDARDS.md` read as files for Block or Approve; `brand-review` JSON; antislop Delivery Gate.
11. **Polish.** `charles-unslop` ("just do it") if the build reads generic, then `charles-polish`, impeccable `polish`, `harden`, `adapt`, `optimize`; `record.js --check` after each pass; `antislop-code` last on comments.
12. **Handover.** `learn-taste` (person-run) turns owner feedback into rules; `design:design-handoff` if a client developer maintains components; `improve-animations quick` for later motion fixes.

## One owner per job

Where several skills do the same job, one wins. The others only support it.

| Job | Owner | Supporting | Not for this job |
|---|---|---|---|
| Category conventions and what to avoid | ui-ux-pro-max AVOID lines; hallmark `anatomy.md` | design-taste-frontend place plans | ui-ux-pro-max style and palette output |
| Voice of customer | `design:research-synthesis` on public reviews | design-taste-frontend copy fact sheet | `design:user-research` |
| Positioning | `brand-strategy`, then `brand-brief` JSON | impeccable `PRODUCT.md` | `brand-studio-router` |
| Writing the direction | `charles-unslop` method in impeccable's direction contract; `frontend-design` two-pass plan | `paint` thesis template; antislop dials | `image-to-code` |
| Exploring directions | `charles-unreasonable-craft` (three rendered side by side) | `impeccable concept-seed`; hallmark themes as material | `prototype` as a gate |
| The one dealer of looks | `impeccable concept-seed` or the director | hallmark themes and taste palettes as seed ideas only | a second orchestrator |
| Logo when none exists | `brand-identity-system` five methods, then `logo-design` | logo-design cliché lists as reviewer bans | logo-maker MCP (raster, credits) |
| Palette and tokens | `better-colors` plus [brand.md](brand.md) and `check-palette.mjs` | `color.py palette`; charles-design-principles neutrals | `color-system`, ui-ux-pro-max rows, taste palettes as final |
| Colour diagnosis and repair | `charles-color-analysis` (`dom_colors.js`, `measure`, `contrast`) | better-colors finish table | `critique-color` |
| Typeface choice | the business, by [brand.md](brand.md); impeccable and hallmark lists as filters | ui-ux-pro-max font catalogue | `typography-scale` |
| Type settings | `better-typography` | charles-design-principles `type.md`; apple-design tracking | `critique-typography` |
| Section set and page ending | hallmark `anatomy.md` plus [category-recipes.md](category-recipes.md) | design-taste-frontend section library; hallmark openings | ui-ux-pro-max section orders |
| Section openings (instead of eyebrows) | hallmark's twelve openings | | the eyebrow kicker |
| Component craft | `charles-design-principles` | `charles-design-tips` numbers; impeccable `craft-floor.md` | `component-spec` |
| Forms and flows | `charles-design-laws` | `design:ux-copy`; web-design-guidelines forms block | `visual-hierarchy` |
| Build-time filter | antislop family in `during` mode; impeccable `craft-floor.md` | `frontend-design` in every builder | antislop `after` mode |
| Headlines and body copy | `antislop-copywriting` | taste registers and `copy-lint.mjs` | |
| Microcopy | `design:ux-copy`, filtered by frontend-design "errors do not apologise" | impeccable `clarify` | |
| The signature moment | `motionsites-web-builder` examples and techniques | `charles-hero-effects` for photo heroes; `gsap-plugins` for text and SVG | |
| Photo hero effect | `charles-hero-effects` | motionsites Lumen Roof, Wild Pill | |
| Choreography | `choreograph` | `charles-ux-animation` stagger values; `gsap-timeline` | |
| Scroll sections | `gsap-scrolltrigger` plus the [Lenis bridge](motion.md#the-lenis-bridge-app-router) | `gsap-utils`; motionsites scroll ideas | ScrollSmoother |
| Headline reveals | `gsap-plugins` (SplitText `autoSplit`, `mask`) | motionsites type motion | |
| One micro-interaction | `animate` | `charles-ux-animation` recipes | |
| Forms, booking, async buttons | `charles-ux-animation` | `shadcn`, `ask-sonner` | |
| Drag, swipe, sheets, carousels | `gestures` (with `apple-design`) | `gsap-plugins` Draggable on GSAP-heavy pages | |
| Glass surfaces | `charles-liquid-glass` (frost for UI, prism or crystal for one showpiece) | motionsites CSS glass | glass on every card |
| React and GSAP wiring | `gsap-react` | `gsap-core` matchMedia | `gsap-frameworks` |
| One motion moment end to end | `cast` (non-interactive, thesis approved) | | `bunshin` |
| Art-direction check | `paint` (non-interactive) | | its gate after every page |
| Motion performance | `animation-performance` | `gsap-performance`, `threejs-performance` | |
| Missing motion | `find-animation-opportunities` | | |
| Too much motion | `remove-animations` | | |
| Motion review gate | review-animations (read as files) | emil-design-eng table format | |
| Motion evidence | `charles-polish` `web-frames.mjs` and `frame-diff.mjs` | motionsites `shoot.py` | eyeballing at full speed |
| Hard-surface product model | `cad` (text-to-cad), then `threejs-asset-pipeline` | `render` for stills and turntables | organic subjects |
| 3D scene code | `threejs-react-three-fiber` | the other `threejs-*` skills | |
| Real estate listings | `mls-bridge-integration` | Firecrawl property-listings for research only | scraped listings as IDX |
| Static slop in code | unslop-anything `detect.js` | hallmark `sloplint.mjs` static tier; `impeccable detect` on source | |
| Rendered slop and first screen | `impeccable detect` and `first-viewport` | unslop-anything `dom-probe.js` | |
| Copy lint | `copy-lint.mjs` plus `scripts/check-copy.sh` | antislop-copywriting checklist | |
| Contrast proof | `scripts/check-palette.mjs` (the gate) | `contrast-check.py` exit codes; `color.py contrast` (APCA and repair) | `critique-color` |
| Captures at widths | `web-frames.mjs` (with `console.txt`) | impeccable `shot`; taste `shoot.mjs` | |
| Worst-case data | `break-ui` with `+ fix` | impeccable `harden` | |
| Wiring lost during polish | unslop-anything `record.js` and `--check` | | |
| Code-level interface QA | `web-design-guidelines` | antislop-ui references | |
| Accessibility | `accessibility` (WCAG 2.2) plus antislop-human | impeccable `audit` | `design:accessibility-review` |
| Token hygiene | `design:design-system audit` | impeccable design-system rules | `spacing-system`, `layout-grid` |
| Scored visual critique | `charles-unreasonable-craft` fresh critic | unslop-anything `review`; charles-design-principles verdicts; charles-unslop signs | `design:design-critique` as a gate |
| Honesty and delivery gate | antislop Delivery Gate | hallmark Floor | |
| Brand conformance | `brand-review` JSON | | |
| Performance second opinion | design-taste-frontend `perf.mjs` | antislop-ui Core Web Vitals; impeccable `optimize` | |
| Final polish | `charles-polish`; impeccable `polish` and `harden` | `antislop-code` (comments) | |
| Security, cost and privacy | `charles-app-audit` (report, fixes pre-approved) | | |
| Orchestration | `/build-site`, with `/professional-site` for law, health, money, property, industry and software | | `bunshin`, hallmark or taste pipelines |

Rulings where skills disagree: gradients `in oklch shorter hue`; brand temperature beats blue-tinted greys; one shadow recipe per site (charles-design-tips tip 7 by default); WCAG and APCA both (Lc 75 body, Lc 60 large); sentence case; no dashes in copy; a fixed theme needs its reason in `DESIGN.md`; tap targets 44px and a 16px body floor; scales come from this playbook, never the stubs; at most one glass surface; a marquee only with pause on hover and focus plus a recorded detector ignore line; the real name, address and phone beat any taste rule; one `DESIGN.md` in impeccable's Stitch format; brand-identity-system "premium detail" words stay on the board, never in the site; study a brand's principles, never its look.

## Skills by area

### Direction and brand

| Skill | Step and agent | Use for | Run | Do not |
|---|---|---|---|---|
| `charles-unreasonable-craft` | 2 director, 4 lead, 6 critic | Three rendered directions, a token system, frame checks, the fresh-critic round, the zero-mistake pass. Read `references/critique.md`, `motion.md`, `verification.md`, `assets.md` | `node charles-unreasonable-craft/scripts/web-frames.mjs <url> --widths 360,390,768,1024,1440,1920 --scheme both`; `edges.mjs <png> --rows y0-y1 --scale 2`; `sheet.mjs` | Never wait for the user to choose: a fresh critic picks and the director logs why. Skip its paid asset generators unless a key exists |
| `charles-design-principles` | 2 director, 5 builder | Alignment lines, optical spacing, one temperature, OKLCH, type by role, layers, every state. Read `references/` by task | No scripts | Auto-pick its variant tables against the brief |
| `charles-extract-aesthetic` | 2 director | One reference studied: names the look and each effect, measures why it works | `python -I charles-extract-aesthetic/kit/essence.py shot|palette|frames|grid <url> --size 1440x900` | Breakdown only, never the blind-judge run (hours of agents) |
| `hallmark` | 1 researcher, 2 director, 6 qa | `anatomy.md` (sections by visitor job), `brand-truth.md`, twelve section openings, missing-fact slots, themes as material, the 16-rule Floor, font lists | `node hallmark/scripts/sloplint.mjs app components --json` (ignore gate 20); `--render --url <url>` with puppeteer-core | Never its "show three looks" or ask-once flow; key unset. A theme is never the design |
| `frontend-design` | 2 director, 5 builder | The subject's world in the hero; the five current AI-look clusters as fail checks; two-pass plan and self-review | No scripts | Research supplies the subject: never "confirm with the client" |
| `design-taste-frontend` | 2 director, 3 media, 4 copywriter, 6 qa | Trade palettes as seeds, non-WebGL moments (photo chapters, pinned chapters, picture develops, word highlight), hours recipe with open-now logic, product-page rules, copy registers | Read its files; never invoke it through the Skill tool in a build. `start.mjs deal` only from a scratch folder ([brand.md](brand.md)); `copy-lint.mjs`; `photos.mjs search` and `credits`; `icons.mjs`; `perf.mjs`; `assets/layout/check.mjs` (use only edge, spill and overflow findings) | Its house rules (one section per screen, no Lenis, no gradients) yield to ours. Never its Stop hook |
| `impeccable` | 1 researcher (`PRODUCT.md`), 2 director, 5 builder, 6 qa | `colorize`, `typeset`, `layout`, `bolder`, `quieter`, `polish`, `harden`, `adapt`, `optimize`, `audit`, `critique`; `reference/craft-floor.md` before UI edits; font blacklist | `impeccable detect --json --viewport 390x844 <url>` and `1440x900`; `first-viewport`; `font-fetch`; `concept-seed` | Never `init`, `shape`, `live`, `generate`, `overdrive` (read `reference/overdrive.md` instead). Its subagents are not installed: brief a fresh agent with `reference/degraded/finish-reviewer.md`. `hooks on` only on purpose |
| `motionsites-web-builder` | 2 director, 4 lead | 16 reference designs, 58 technique recipes, the review rubric, the background-video shelf | `python motionsites-web-builder/scripts/shoot.py <url> shots/ --full` | Never ship an example unchanged; no credit lines or examples in the public repo |
| `awesome-design-md` | 2 director | 84 real `DESIGN.md` files for structure and principles | Read `design-md/<site>/DESIGN.md` | Never borrow colours, logos or wording |
| `ui-ux-pro-max` | 1 researcher, 2 director | Category conventions and AVOID lines, UX rows, GSAP presets, `--stack nextjs` rules | `python ~/.claude/skills/ui-ux-pro-max/scripts/search.py "<q>" --domain product|landing|ux|gsap --json` (its SKILL.md path is wrong; use this) | Its palette and style rows are never the design; never `--force` |
| `better-colors`, `better-typography` | 2 director, 6 visual reviewer | Measured ramps, role tokens, contrast, type scale, measure, features, wrapping | Pair with `scripts/check-palette.mjs` | Never report a value you did not measure |
| `charles-color-analysis` | 2 director, 6 visual reviewer | Palette split and mood band; measured critique of the rendered page; smallest repair | See [scripts](#scripts-and-commands) | |
| `logo-design` | 2 director | Wordmark and monogram variants, context tests (favicon at 16px), category cliché bans | No scripts | Auto-pick one, `TODO(client): confirm`, alternates in the handover |
| `brand-studio` plugin | 1 to 2 director, 6 qa | `brand-strategy`, `brand-brief` (JSON), `brand-identity-system` (five logo methods), `brand-review` (JSON pass, fail, blocked) | Call those four skills directly (no slash commands); `validate_artifact.py` on every JSON | Ignore its hex palettes and board styling; never `brand-studio-router` |
| `reverse-engineer-anything` | 2 director | Parity notes on how a reference works | Always pass the URL | Study only; drop a reference that hits a licence or access stop |
| `paint` (genjutsu) | 2 director | Art-direction thesis template and guessability test | "Non-interactive, do not ask questions; thesis approved: ..." Install GSAP, Lenis and R3F first | Never its validation gates after each page |

### Copy

| Skill | Step and agent | Use for | Run | Do not |
|---|---|---|---|---|
| `antislop-copywriting` | 4 copywriter, 6 visual reviewer | Headlines, tone, anti-AI patterns | `bash scripts/check-copy.sh content/` | Its R-23 asset rule is answered by [media.md](media.md), not by asking |
| design-taste-frontend copy files | 4 copywriter | `references/copy.md`, `copy-voice.md`, `copy-tells.md`, device budget | `node design-taste-frontend/scripts/copy-lint.mjs <built html> --kind <kind>` | |
| `design:ux-copy` | 4 copywriter | Form labels, errors, empty and success states | Pass screen, context, voice line and limits in one message | Not a marketing copywriter |
| hallmark openings | 4 copywriter | Twelve ways to open a section without an eyebrow; honest slots for missing facts | Read `references/` | |

### Motion and heroes

| Skill | Step and agent | Use for | Run | Do not |
|---|---|---|---|---|
| `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-react`, `gsap-performance`, `gsap-utils` | 4 lead, 5 builder | Correct GSAP API: `useGSAP`, `matchMedia`, pins, scrub, SplitText, Flip, Draggable, Observer | No scripts | Use the [corrected recipes](motion.md#corrected-gsap-recipes) for horizontal scroll and MotionPathHelper. Lenis from [motion.md](motion.md#the-lenis-bridge-app-router), never ScrollSmoother |
| `choreograph` | 4 lead, 5 builder | Timeline table (role, start, duration, motion, relationship) and the "does not move" list | Pass the hero or section group | |
| `charles-ux-animation` | 4 lead, 5 builder | Brand-feel multiplier, flows, async buttons, number rolls. Read `references/recipes.md`, `techniques.md` | Supply a frequency map | |
| `charles-hero-effects` | 4 lead | Photo hero effects added one at a time, biggest last; plays once per session | `node charles-hero-effects/scripts/shots.mjs <url> --moves --photo '#photo'`; `depth.py` for depth maps (Depth Anything Small only) | Never at a kit default look; never stacked with R3F or glass in one hero; rembg instead of `cutout.swift` |
| `charles-liquid-glass` | 4 lead, 5 builder | One glass tile over a DOM or photo hero; frost fallback | Copy `kit/liquid-glass.js`; `node charles-liquid-glass/scripts/shot.mjs <url> <out>` | One surface only; never over an R3F canvas |
| `cast` (genjutsu) | 5 builder | One motion moment: thesis, modules, build, audit | "Non-interactive run, do not ask questions; thesis approved: ..." with deps installed | Never its preview menu, variant pick or bunshin proposal |
| `animate`, `gestures`, `apple-design`, `emil-design-eng`, `animation-performance`, `find-animation-opportunities`, `remove-animations`, `animation-vocabulary` | 5 builder, 6 visual reviewer | Whether and how each thing moves; drag and sheets; jank; cutting motion without a job; naming an effect | Always pass the component, file and question | Bare calls reply with one line and wait. They list findings: the agent fixes |
| `improve-animations` | handover, redesigns | Audit an existing site's motion | Say "non-interactive" (top 3 to 5 by leverage) | Never its pick-findings stop |
| `review-animations`, `ask-emil`, `pick-ui-library`, `prototype`, `learn-taste` | 6 visual reviewer, handover | Review standards, library choice, taste rules | Not model-invocable: read `SKILL.md` and its files | Never the `prototype` picker |
| `mobile-native` | 4 lead, 6 qa | Sticky hover, tap highlight, `100vh`, input zoom, safe areas, overscroll | Pass a concrete symptom | |
| `shadcn` | 4 lead, 5 builder | Functional components | `npx shadcn@latest init -y --no-monorepo --base <base> --preset <preset>`; `search`; `docs` | Restyle everything; never `--overwrite` or a preset switch on a live site |
| `ask-sonner` | 5 builder | Toasts for form success and errors | Pass the concrete question | Keep Sonner's own motion defaults |

### 3D

| Skill | Step and agent | Use for | Run | Do not |
|---|---|---|---|---|
| `threejs-react-three-fiber` plus `-fundamentals`, `-geometry`, `-materials`, `-lighting`, `-textures`, `-loaders`, `-animation`, `-interaction`, `-postprocessing`, `-shaders` | 4 lead, 5 builder | Any R3F scene | No scripts | One canvas per page; `frameloop="demand"` driven from `gsap.ticker`; budget in [3d.md](3d.md) |
| `threejs-asset-pipeline` | 3 media | Shrinking and typing glTF | `npx @gltf-transform/cli inspect model.glb`; `optimize ... --compress draco --texture-compress webp --texture-size 2048`; `npx gltfjsx model.glb --transform --types` | |
| `threejs-performance` | 6 qa | Draw calls, memory, stalls | Profile on a mid-range phone | |
| `cad` (text-to-cad) | 3 media | Hard-surface product models from measurements, exported as GLB, with scroll-scrubbable animation channels | [3d.md](3d.md#product-models-with-text-to-cad) | Never organic subjects (food, people, plants, fabric, full cars) |
| `render` (text-to-cad) | 3 media | Blender stills, poster frames and turntable MP4s | EEVEE drafts, Cycles finals | |

Skip the other text-to-cad tools (`implicits`, `engineering-drawing`, `fea`, `pcb`, `print3d`, `sendcutsend`, `robot-simulation`).

### Media

| Skill | Step and agent | Use for | Run | Do not |
|---|---|---|---|---|
| `image-generation` | 3 media | Prompt discipline for abstract plates, textures and stand-in art | Medium quality, one image first, save every prompt | Never fake staff, a real listing's rooms or a real menu's food |
| `video-studio` | 3 media | Promo, logo intro or explainer | Pre-answer the card: "Promo video, Brightline, 30 s, 16:9, voiceover in English" plus the brand kit | Never stock people as the team; compress the MP4 for the web with a poster |
| design-taste-frontend `photos.mjs`, `icons.mjs` | 3 media | Licensed stand-in photos with credits; CC0 integration logos | `photos.mjs search "<q>"`, `photos.mjs credits` | Stand-ins carry `DRAFT-REPLACE` |

### Research and data

| Skill | Step and agent | Use for | Run | Do not |
|---|---|---|---|---|
| `design:research-synthesis` | 1 researcher | Themes and sourced quotes from public reviews | Feed scraped reviews | Never invent testimonials |
| `mls-bridge-integration` | 1 researcher (paperwork), 4 lead (sync) | Real estate listings: Bridge RESO feed, server sync, compliance | Default to the Bridge test dataset until the MLS approves | Token never in the browser ([category-recipes.md](category-recipes.md#real-estate-listings-mls-maps-tours-and-plans)) |
| Firecrawl skills (`brand-identity`, `seo-audit`, `local-businesses`, `property-listings`, `read-docs`) | 1 researcher | Old-site brand and SEO baseline, competitor maps, market comps, fresh library docs | Load once to confirm what each costs | property-listings is research only, never shown as listings |

### Review, polish and launch

| Skill | Step and agent | Use for | Run | Do not |
|---|---|---|---|---|
| `charles-unslop` | lead, before round 1 if generic | AI tells, the five-line direction, delete before restyling, then the passes. Read `references/signs.md`, `effects.md`, `visuals.md` | "Just do it, no approval" | Never wait on its direction or three options |
| `charles-polish` | lead, after unslop | Weakest thing named and fixed; states, hit areas, contrast, layout shift; motion frame by frame | `web-frames.mjs`, `frame-diff.mjs` | |
| `unslop-anything` | 6 qa (gate), visual reviewer (`review`) | Detector, ranked critique out of 24, wiring guard, DOM probe | See [scripts](#scripts-and-commands) | Its `treat` and `style` wait: use `scan` and `review`, fix yourself |
| `charles-design-tips`, `charles-design-laws` | 6 visual reviewer | 20 numeric tips in review mode; 20 UX laws on each screen and the form flow | No scripts | |
| `antislop`, `antislop-ui`, `antislop-human`, `antislop-layoutmobile` | 5 builder, 6 reviewers | Rules R-01 to R-40, Delivery Gate, mobile layout | `python antislop-human/contrast-check.py "#fg" "#bg"` | Write `DESIGN.md` with a `Dial:` line before loading; never `after` mode |
| `web-design-guidelines` | 6 qa | Vercel guidelines, file and line findings | Always pass a glob: `app/**/*.tsx components/**/*.tsx` | |
| `accessibility` | 6 qa | WCAG 2.2 workflow | `npx lighthouse <url> --only-categories=accessibility`; `npx @axe-core/cli <url>` | |
| `break-ui` | 6 qa | Worst-case data per component | `<component> + fix` | Never ship its demo toggle |
| `design:design-system` | 6 qa | `audit`: hardcoded values against tokens | | |
| `brand-review` | 6 qa | Brand conformance JSON against the brief | `validate_artifact.py` | Acceptance stays pending until the owner approves |
| `charles-app-audit` | 6 qa, before launch | Keys, data access, rate limits, consent, payments | Report only; fixes are pre-approved | |
| `antislop-code` | polish, last | Removes AI-slop comments, keeps useful ones | | |
| `claude-seo` plugin (MIT, optional install) | 6 qa before launch; `growth-strategist` monthly | Technical SEO, schema, local and GEO audit with a ranked fix plan | `/seo audit <live url>`; fixes go through the normal review | Never its paid DataForSEO or Firecrawl extensions without the owner's yes |
| `seo-audit`, `schema` (marketingskills, MIT) | 6 qa, `growth-strategist` | Canonicals, redirects, indexing, titles, structured data | Point it at the production URL | |
| Launch-day tools | 6 qa, after deploy | The proofs in [go-live.md](go-live.md): Lighthouse on every page, links and redirects, headers, mail authentication | `npx unlighthouse --site <url>`; `npx @lhci/cli autorun --collect.url=<url>`; `lychee --verbose old-urls.txt`; `npx linkinator <url> --recurse` | Never sign off launch on the home page's Lighthouse alone |

## Scripts and commands

Run from the project root against `http://localhost:3000` unless noted. `S=~/.claude/skills`.

| Tool | Command | Reads as |
|---|---|---|
| unslop-anything detector | `node $S/unslop-anything/scripts/detect.js src --json --platform web` (also `app components`) | exit 0 clean, 2 findings, 1 error |
| Wiring guard | `node $S/unslop-anything/scripts/record.js app components` before a polish pass, `record.js --check` after | exit 2: a link, field or handler was lost |
| DOM probe | In Playwright: `await page.addScriptTag({ path: "$S/unslop-anything/scripts/dom-probe.js" })` then `await page.evaluate(() => window.unslopProbe({ vocab: [] }))` | JSON: control names, target sizes, contrast, clipped text, overflow, colour-only meaning, internal words in copy |
| hallmark static and rendered lint | `node $S/hallmark/scripts/sloplint.mjs app components --json`; add `--render --url <url>` | Ignore gate 20 |
| impeccable detector | `$S/impeccable/scripts/impeccable detect --json --viewport 390x844 <url>` and `--viewport 1440x900` | Rendered slop and quality findings |
| First screen | `impeccable first-viewport <url> --thesis "h1" --action "[data-primary-cta]"` | Thesis and the main action inside the first screen at both sizes |
| Fonts | `impeccable font-fetch "<Family>" --weights 400,700 --out assets/fonts` | WOFF2 plus `@font-face` for `next/font/local` |
| Direction seeds | `impeccable concept-seed --scope direction --mode persuade` (needs `PRODUCT.md`) | Ideas, the director decides |
| Contrast and repair | `python $S/charles-color-analysis/scripts/color.py contrast "#fg" "#bg"` | APCA Lc and the smallest lightness move to pass |
| Palette check | `python $S/charles-color-analysis/scripts/color.py palette <hex list> --route landing` | 60/30/10 split, mood band |
| Rendered colour | `dom_colors.js` in the page to `dom.json`, then `color.py measure shot.png --route landing --dom dom.json --no-text --out review/colour` | Area, lightness, hue gaps, chroma, temperature |
| Contrast exit codes | `python $S/antislop-human/contrast-check.py "#fg" "#bg"` | Non-zero on fail, for scripts |
| Frames and errors | `node $S/charles-unreasonable-craft/scripts/web-frames.mjs <url> --widths 390,1440 --motion 1200 --trigger load --reduced-motion --scheme both` (`--trigger click:<sel>`, `scroll:<y>`, `js:<expr>`) | Labelled contact sheets; `console.txt` must be empty |
| Pops and dead time | `node $S/charles-polish/scripts/frame-diff.mjs <frames dir>` | Spikes and flat stretches per frame |
| Edge alignment | `node $S/charles-unreasonable-craft/scripts/edges.mjs <png> --rows y0-y1 --scale 2` | Shared left edges |
| Copy | `node $S/design-taste-frontend/scripts/copy-lint.mjs out/index.html --kind <kind>`; `bash scripts/check-copy.sh content` | Tells and house style |
| Performance | `node $S/design-taste-frontend/scripts/perf.mjs <url>` | Second opinion to Lighthouse |
| Layout spill | `node $S/design-taste-frontend/assets/layout/check.mjs --url <url> --sizes 1440x900,390x844` | Use edge, spill and overflow findings only |
| Brand JSON | `python <brand-studio>/scripts/validate_artifact.py <file>.json --schema <schema>` | Fails on untested "pass" claims |
| Reference captures | `python $S/motionsites-web-builder/scripts/shoot.py <url> shots/ --full` | QA JSON, early white flash |
| Playbook gates | `node scripts/check-layout.mjs`, `node scripts/check-palette.mjs`, `bash scripts/check-copy.sh` | See [quality-standard.md](quality-standard.md) |

## Ask-and-wait bypass list

Put the bypass words in the same message as the task.

| Skill | Where it stops | Bypass |
|---|---|---|
| Any skill with a question tool (impeccable, paint, cast, hallmark, video-studio) | Asks the user | "Unattended run, no question tool: decide from the brief and label assumptions." |
| antislop | Mode question; R-23 before creating logo, stats, testimonials; R-37 slop request | Mode set to `during`; `DESIGN.md` with `Dial: ENERGY x / RHYTHM y / MOTION z` and recorded overrides before loading |
| unslop-anything | `treat` heavy cases, every `style`, ask-first items | Use `scan` and `review`. For fixes: "go ahead, no approval needed, the brief is the direction"; then pre-write `.unslop-anything/chart.md` with a Brand section and Accepted waivers (for example MOTION 3 choreography) |
| charles-unslop | After the audit and direction; before paid images | "Just do it, no approval"; image budget in the brief |
| charles-unreasonable-craft | "Show the user the directions"; "user decides on another round" | A fresh critic picks and logs it in `DESIGN.md`; our 8+ bar and three rounds count as the explicit bar |
| charles-design-principles | Variant table "let the person choose" | Auto-pick against the brief; log the losers |
| impeccable | `init`, `shape`, direction rounds, comp approval, `overdrive`, `critique` questions, `document` overwrite, `live`, `generate`, bare menu | Write `PRODUCT.md` first; never call `shape`, `live`, `generate`, `overdrive` or `init`; tell `document` "refresh" up front; accept `Questions skipped: unattended` |
| hallmark | Ask-once questions; conflicting signals; FLUX comp pick; redesign deletions | "Headless run" plus material, audience, use and tone; `DESIGN.md` at the root locks the system; key unset; build in fresh files |
| design-taste-frontend | Stop hook blocks finishing | Read its files; `deal` only from a scratch folder |
| paint, cast | One question at a time; preview menu; variant pick; installs | "Non-interactive, do not ask questions; thesis approved: ..." and install GSAP, Lenis and R3F first |
| bunshin | Announces cost and asks twice | Never used |
| break-ui | Reports then stops | `<component> + fix` |
| web-design-guidelines | Asks which files | Always a glob |
| ui-ux-pro-max | Unknown stack; `--force` | `--stack nextjs`; fresh output folder; never `--force` |
| improve-animations | Stops to pick findings | "Non-interactive" |
| remove-animations | Asks before removing a dependency | Never remove dependencies; log the proposal |
| charles-ux-animation | Usage frequency unknown | Supply a frequency map (marketing pages: everything occasional except nav and hover) |
| animate family | Bare call replies with one line | Pass the component, file and question |
| shadcn | Registry, preset, overwrite prompts | `-y --no-monorepo --base <base> --preset <preset>`; name the registry |
| video-studio | Step 1 question card; script approval | Pre-answer every field; "carry on with the most reasonable reading" |
| charles-app-audit | Report then stop; probes need a yes | Report only; fixes pre-approved by the lead |
| mls-bridge-integration | Which MLS, who applies | Test dataset by default; the MLS and broker are `TODO(client)` rows in `NEEDS.md` |
| reverse-engineer-anything | Missing or ambiguous reference | Always pass the URL |
| logo-design, brand-strategy, brand-identity-system | The owner chooses | Pipeline picks, `TODO(client): confirm`, alternates in the handover |
| better-colors, better-typography | Change only when asked | The brief is the request |
| frontend-design | "Confirm subject with the client" | Research supplies subject, audience and job |
| design:design-critique, design:ux-copy | Ask for design, context, tone | Pass screenshots (375, 768, 1280, 1920), brief, stage, voice line and limits at once |
| motionsites-web-builder | Company name or assets | The brief supplies them |

## Do not load

Thin stubs and wrong tools. Their jobs have owners above.

| Skill | Why |
|---|---|
| `color-system`, `typography-scale`, `spacing-system`, `layout-grid` | Product-scale stubs (score 1 of 5); our tokens and [craft.md](craft.md) win |
| `critique-color` | Wrong large-text contrast numbers |
| `critique-typography` | 14px body floor (ours is 16px) |
| `visual-hierarchy`, `component-spec` | Headings only |
| `design:accessibility-review` | WCAG 2.1 with errors; use `accessibility` |
| `design:user-research` | Human studies; a handover note at most |
| `brand-studio-router` | Call the four brand skills directly |
| `image-to-code` | Needs a paid image model |
| `gsap-frameworks` | Vue and Svelte; we use `gsap-react` |
| `bunshin` | Asks twice, costs millions of tokens and runs its own pipeline: `/build-site` is ours |
| `implicits` and the manufacturing text-to-cad tools | No Windows build or off-topic |
| `animate-expo`, `write-swift` | Native apps |
| logo-maker MCP | Raster only, credits, sign-in |
