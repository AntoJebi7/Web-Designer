# Skills map: which skill, at which step, used in full

A skill is only worth installing if the build uses all of it that fits: its full `SKILL.md`, the references it points to, its scripts and checkers and its data. Citing a skill's name is not using it.

**The rule for every agent:** when a skill below applies to your step, load it, read its whole `SKILL.md` and the reference files it names for the task, run its scripts and checkers on the real project and use its data. Record what you ran and what it found in your report. Where a skill's own house rule clashes with this playbook (for example a ban on Lenis), the playbook wins and you note the waiver in one line.

**Never wait on a skill.** Many skills stop to ask the user (pick a look, confirm a direction, choose which fixes). In a build nobody answers. Give every skill a concrete task, tell it to decide and continue, take its findings as input and fix them yourself. A skill flow that cannot run without a person (a visual picker, an "ask twice" gate) is used for its knowledge and scripts only. Paid steps (image generation keys, hosted accounts) are skipped unless the user already has the account.

Paths below are relative to the skills folder (`~/.claude/skills/` or the project's `.claude/skills/`). Install commands are in [resources.md](resources.md#agent-skills).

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

## Design direction and brand

| Skill | Step and agent | Use for | Run | Do not |
|---|---|---|---|---|
| `charles-unreasonable-craft` | 2 director, 4 lead | The award bar: several rendered directions compared, a token system, frame-by-frame checks, one fresh-critic round, a zero-mistake pass. Read `references/critique.md`, `motion.md`, `verification.md` | `npm install --prefix charles-unreasonable-craft/scripts` once; `node charles-unreasonable-craft/scripts/web-frames.mjs <url> --widths 360,390,768,1024,1440,1920 --scheme both`; `edges.mjs <png> --rows y0-y1 --scale 2` for edge alignment | Never wait for the user to choose a direction: the director picks and writes the reason. Skip its paid asset generators unless a key exists |
| `charles-design-principles` | 2 director, 5 builder | Few alignment lines, optical spacing, one style and one temperature, OKLCH, type by role, clean layers, every state mapped. Read `references/` (color, layers, layout, motion, states, style, type) | No scripts | |
| `charles-extract-aesthetic` | 2 director | Studying one reference: names the look and each effect and measures why it works, as a technique brief | `python -I charles-extract-aesthetic/kit/essence.py shot|palette|frames|grid <url> --size 1440x900` | Breakdown only: skip the full blind-judge run (needs an image model and many agents). Never recreate the reference itself |
| `hallmark` | 2 director | Input only: its 50-plus dealt looks (`references/themes/*.md` and `.jpg`), 21 macrostructures, genres and the 16-rule floor | `node hallmark/scripts/sloplint.mjs <files> --render --url <url>` as an extra review gate in step 6 | Never its "show three looks and wait" or ask-once flow, never its paid FLUX comps. A theme is a starting point, never the design |
| `frontend-design` | 2 director | Subject's world in the hero; its list of current AI-look clusters (cream and terracotta, black and acid green, SaaS card kit) feeds the slop gate | No scripts | State the subject as a decision, do not ask to confirm |
| `design-taste-frontend` | 2 director, 6 reviewers | Trade palettes and type data (`library/palettes.json`, `type.json`), copy tells (`references/copy-tells.md`), moments and effects lists as ideas, its checkers | `node design-taste-frontend/scripts/start.mjs deal --page <kind> --trade <trade>` for palette ideas; `copy-lint.mjs` on built HTML; `assets/layout/check.mjs --url <url> --sizes 1440x900,390x844` | Its house rules that clash yield to ours: Lenis allowed, Next.js not limited to static export, our motion rules. Do not install its Stop hook (ours is `hooks/require-pass.mjs`) |
| `impeccable` | 2 director, 5 builder, 6 reviewers | `colorize`, `typeset`, `layout`, `bolder`, `quieter`, `polish`, `harden`, `audit`, `critique` commands; `reference/craft-floor.md` before any UI edit; its overused-font detector | `impeccable detect --json <url>`; `impeccable first-viewport <url> --thesis <h1 selector> --action "[data-primary-cta]"` | Never `init` interviews, the direction decision page, `live` or `generate` pickers. Answer its questions from `DESIGN.md` and the brief |
| `motionsites-web-builder` | 2 director, 4 lead | Real reference designs (`examples/INDEX.md`), 58 technique recipes (`references/techniques/`), its review loop, the free background-video shelf (`media/MEDIA.md`) | `python motionsites-web-builder/scripts/shoot.py <url> shots/ --full` (needs `pip install playwright`) | Media credit lines stay out of code. Never ship an example unchanged |
| `awesome-design-md` | 2 director | 84 real `DESIGN.md` files to learn structure and principles | Read `design-md/<site>/DESIGN.md` | Never borrow colours, logos or wording |
| `ui-ux-pro-max` | 2 director, 6 visual reviewer | Style, type and UX data; GSAP presets; the pre-delivery checklist (`references/pro-rules.md`) | `python ui-ux-pro-max/scripts/search.py "<category> <mood>" --design-system`; `search.py "<q>" --domain ux|typography|landing|gsap`; `--stack nextjs` | Its palette rows are category defaults: never the palette ([brand.md](brand.md)) |
| `better-colors`, `better-typography` | 2 director, 6 visual reviewer | Measured ramps, tokens, contrast, type scale, measure, font features, wrapping. Read every reference file for the task | No scripts; pair with `scripts/check-palette.mjs` | Never report a value you did not measure |
| `color-system`, `typography-scale`, `spacing-system`, `layout-grid`, `visual-hierarchy`, `component-spec` | 2 director, 5 builder | Short checklists for scales, grid, hierarchy and component states | No scripts | Our tokens and [craft.md](craft.md) values win |
| `logo-design` | 2 director | Wordmark and monogram proposals when the business has none; application tests (favicon at 16px) | No scripts | The director picks one; it goes to the owner as a `TODO(client):` proposal, never a wait |
| `reverse-engineer-anything` | 2 director | Parity notes on how a reference works | No scripts | Study only. If it hits a stop condition (licence, private access), drop that reference and move on |
| `brand-studio` plugin | 2 director | Brief, strategy, identity system before colour and type | Its slash commands | Decide its open questions from the brief |

## Copy

| Skill | Step and agent | Use for | Run | Do not |
|---|---|---|---|---|
| `antislop-copywriting` | 4 copywriter, 6 visual reviewer | Headline, tone and anti-AI-writing patterns | Pair with `bash scripts/check-copy.sh content/` | The `antislop` core asks "during or after?" once per session: run `npx antislop-ai --mode during` once on the machine. Its asset rule (R-23) is answered by [media.md](media.md), not by asking |
| `design-taste-frontend` copy references | 4 copywriter | `references/copy.md`, `copy-voice.md`, `copy-tells.md` | `node design-taste-frontend/scripts/copy-lint.mjs <built html> --kind <kind>` | |

## Motion and heroes

| Skill | Step and agent | Use for | Run | Do not |
|---|---|---|---|---|
| `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-react`, `gsap-performance`, `gsap-utils` | 4 lead, 5 builder | Correct GSAP: `useGSAP` cleanup, `gsap.matchMedia()`, pins, scrub, SplitText, Flip, Draggable, Observer (all plugins free) | No scripts | Lenis setup comes from [browsers.md](browsers.md), not from ScrollSmoother |
| `charles-ux-animation` | 4 lead, 5 builder | Easing, timing, springs, stagger, number rolls, text morphs, press and hover states. Read `references/recipes.md` and `techniques.md` | No scripts | |
| `charles-hero-effects` | 4 lead | Hero effects added one at a time, biggest last: grain, prism glass, depth parallax, background text, bend, brush stroke, clouds, god rays. Uses its `kit/` files and paper shaders | `node charles-hero-effects/scripts/shots.mjs <url> --moves --photo '#photo'` (needs `playwright-core`); depth maps with `depth.py` | Never ship a kit effect at its default look; on Windows use rembg instead of `cutout.swift` |
| `charles-liquid-glass` | 4 lead, 5 builder | A draggable liquid-glass tile over the hero photo and headline in four looks, with a frost fallback | Copy `kit/liquid-glass.js`; `npm install --prefix charles-liquid-glass/scripts` then `node charles-liquid-glass/scripts/shot.mjs <url> <out>` | Glass on one or two surfaces only ([quality-standard.md](quality-standard.md#not-this-either-overused-now)) |
| `cast` (genjutsu) | 5 builder | One motion moment: interaction thesis, modules, implementation, audit | Install the full genjutsu package first: `cast` and `paint` load modules from its `_jutsu` folder and stop without them | Never its preview menu or variant pick: the builder writes the thesis into `DESIGN.md` and builds it |
| `paint` (genjutsu) | 2 director | Art-direction brainstorm and anti-slop design-system checks as input | As above | Never its validation gates after each page |
| `animate`, `choreograph`, `gestures`, `apple-design`, `emil-design-eng`, `animation-performance`, `find-animation-opportunities`, `remove-animations`, `animation-vocabulary` | 5 builder, 6 visual reviewer | Deciding whether and how each thing moves; group choreography; drag and sheets; finding jank; cutting motion that has no job. Read `RECIPES.md` where present | No scripts | Each replies with one line and waits when given no concrete request: always pass the component, the file and the question. They list findings and stop: the agent applies the fixes |
| `improve-animations`, `review-animations`, `prototype`, `pick-ui-library`, `learn-taste`, `ask-emil` | 6 visual reviewer (read only) | `AUDIT.md`, `STANDARDS.md` and the library list as review knowledge | Read the files; several are user-only and cannot be invoked by an agent | Never the `prototype` picker or "select findings" waits |
| `mobile-native` | 4 lead, 6 qa | Sticky hover, tap highlight, `100vh`, input zoom, safe areas, overscroll | No scripts | Pass a concrete symptom, or it waits |

## 3D

| Skill | Step and agent | Use for | Run | Do not |
|---|---|---|---|---|
| `threejs-fundamentals`, `-geometry`, `-materials`, `-lighting`, `-textures`, `-loaders`, `-animation`, `-interaction`, `-postprocessing`, `-shaders`, `-performance`, `-react-three-fiber` | 4 lead, 5 builder | Any 3D scene in R3F: renderer, colour management, disposal, instancing, adaptive performance, TSL | No scripts | One canvas per page, budget in [3d.md](3d.md) |
| `threejs-asset-pipeline` | 3 media | Shrinking glTF | `npx @gltf-transform/cli inspect model.glb`; `npx @gltf-transform/cli optimize model.glb model.opt.glb --compress draco --texture-compress webp --texture-size 2048` | |

## Review, polish and launch

| Skill | Step and agent | Use for | Run | Do not |
|---|---|---|---|---|
| `charles-unslop` | Before every review round, lead | Audit the AI tells, write the five-line direction, delete before restyling, then the copy, layout, spacing, type, colour, icon and moment passes. Read `references/signs.md`, `effects.md`, `visuals.md` | No scripts | Tell it to "just do it": never wait on its direction or its three options |
| `charles-polish` | Right after `charles-unslop`, lead | The weakest thing named and fixed; states, hit areas, contrast, layout shift, type; motion checked frame by frame | `npm install --prefix charles-polish/scripts` once; `node charles-polish/scripts/web-frames.mjs <url> --motion 1200 --trigger load --widths 390,1440`; `frame-diff.mjs <frames dir>` for pops and dead stretches | |
| `charles-color-analysis` | 6 visual reviewer | Measured colour critique of the rendered page: area, lightness, hue gaps, chroma, temperature, contrast, ranked fixes in OKLCH | `python charles-color-analysis/scripts/color.py measure <screenshot> --route landing --out review/colour`; `color.py contrast <fg> <bg>`; `color.py palette ...` on `palette.json` values | |
| `charles-design-tips` | 6 visual reviewer | 20 numeric tips in review mode (findings table): button height, tinted greys, layered shadows, labels above fields, sentence case, empty states, landing CTAs | No scripts | |
| `charles-design-laws` | 6 visual reviewer | The 20 UX laws as one procedure on each screen and the form flow | No scripts | |
| `unslop-anything` | 6 qa (gate), visual reviewer (review) | Detector for AI-made and vibe-coded UI in code; its `review` command for a ranked critique | `npx unslop-anything detect --json src/` (exit 0 clean, 2 findings, 1 error) as a QA gate; `node unslop-anything/scripts/record.js <paths>` before a big fix and `record.js --check` after (exit 2 means a link, field or handler was lost) | Its `treat` waits on heavy cases: take the findings and fix them yourself |
| `antislop`, `antislop-ui`, `antislop-human`, `antislop-layoutmobile` | 6 visual reviewer, qa | Rules R-01 to R-40, the delivery gate, mobile layout checks | `python antislop-human/contrast-check.py "#fg" "#bg"` for measured contrast | Set the mode once with `npx antislop-ai --mode during` so it never stops to ask |
| `web-design-guidelines` | 6 qa | Vercel interface guidelines, file and line findings | Always pass a path or glob (`app/**/*.tsx`), or it asks which files | |
| `accessibility` | 6 qa | WCAG 2.2 audit workflow and checklists | `npx lighthouse <url> --only-categories=accessibility`; `npx @axe-core/cli <url>` | |
| `break-ui` | 6 qa | Worst-case data per component (long names, empty lists, huge numbers) | Give it the component and say "fix all" | Never leave its demo toggle in production |
| `critique-color`, `critique-typography` | 6 visual reviewer | Screen-level checklists | No scripts | |
| `charles-app-audit` | 6 qa, before launch | Leaked keys, open databases, rate limits and spend caps, injection, payments, privacy and consent, accessibility rules | Uses `gitleaks`, `semgrep`, `osv-scanner` and `npm audit` when installed | It writes the report and stops: the lead fixes every finding |
| `shadcn` | 4 lead, 5 builder | Component search, docs and install; unused component report | `npx shadcn@latest search <q>`; `npx shadcn@latest docs <component>`; `node shadcn/scripts/showcase-coverage.mjs <ui dir> <showcase dir>` | Restyle every component; never `--overwrite` |
| `ask-sonner` | 5 builder | Toasts for form success and errors | Pass the concrete question | |

## Not for website builds

`bunshin` (genjutsu's whole-site pipeline: it asks twice and costs millions of tokens; `/build-site` is our pipeline), `image-to-code` (needs a paid image model), `animate-expo`, `write-swift`, `mls-bridge-integration` (only for an estate agent with MLS approval) and `antislop-code`.

## Before relying on a script

- `charles-polish`, `charles-unreasonable-craft` and `charles-liquid-glass` need `npm install --prefix <skill>/scripts` once.
- `charles-hero-effects` screenshots need `playwright-core`; `hallmark` capture needs `puppeteer-core`; `motionsites-web-builder` needs Python Playwright.
- `cast` and `paint` need the full genjutsu package installed.
- `charles-color-analysis` and `charles-extract-aesthetic` need Python with NumPy and Pillow.
- When a script fails to run, fix the install or say in the report that it was skipped and why. Never report a check you did not run.
