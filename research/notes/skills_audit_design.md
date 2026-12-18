# Skills audit: design, brand, copy, review and QA skills (18 December 2026)

Scope: every design-related skill installed for Claude Code on this machine, judged for one job. That job is building award-level marketing websites automatically, without stopping to ask the user, in Next.js, Tailwind, GSAP, Lenis and React Three Fiber, for any business category. Read-only audit: every SKILL.md was read in full, along with every reference, script and data file each one points to (large data skimmed and characterised). Scripts were run only in harmless modes (`--help`, `--list-rules`, sample queries, self-tests) from a scratch folder. No skill or repo file was changed.

Skills covered: antislop, antislop-code, antislop-copywriting, antislop-human, antislop-layoutmobile, antislop-ui, apple-design, awesome-design-md, better-colors, better-typography, break-ui, charles-color-analysis, charles-design-laws, charles-design-principles, charles-design-tips, charles-unreasonable-craft, charles-unslop, color-system, component-spec, critique-color, critique-typography, design-taste-frontend, frontend-design (user copy and plugin copy), hallmark, image-to-code, impeccable, layout-grid, learn-taste, logo-design, paint, pick-ui-library, prototype, spacing-system, typography-scale, ui-ux-pro-max, unslop-anything, visual-hierarchy, web-design-guidelines, the brand-studio plugin (router, strategy, brief, identity system, review) and the design plugin (accessibility-review, design-critique, design-handoff, design-system, research-synthesis, user-research, ux-copy). The sibling charles-* skills (polish, hero-effects, liquid-glass, extract-aesthetic, ux-animation, app-audit) get one line each.

How to read this file: Part 1 is the decision layer (verdicts, setup, ask-and-wait bypasses, conflicts and rulings, who wins each job, order of use, categories, what is new). Part 2 holds the full per-skill notes: what each skill really does, its commands, scripts, data, hard rules and fit.

---

# Part 1: decisions

## 1. Verdict table

Score is out of 5 for our purpose (automatic award-level marketing sites), not for the skill's own intent. "Waits" means the skill stops for a person somewhere in its normal flow.

| Skill | Score | Main stage | Ships runnable tooling? | Waits? | Strongest categories |
|---|---|---|---|---|---|
| charles-unreasonable-craft | 5 | direction, QA, review spine | yes: `web-frames.mjs` (7 widths, motion contact sheets, `console.txt`), `edges.mjs`, `sheet.mjs` | soft (direction pick, another round) | hotels, restaurants, studios, developments, launches |
| charles-color-analysis | 5 | brand, review, polish | yes: `color.py` (measure, sample, palette, contrast, recolor, shot), `dom_colors.js` | no | all; colour-led food, hotels, retail |
| charles-design-principles | 5 | system, build, review | no (planted-bug eval only) | variant pick only | all; SaaS, hotels, image-heavy grids |
| unslop-anything | 5 | QA, review | yes: `detect.js` (57 rules, SARIF, exit codes), `record.js` wiring check, `dom-probe.js` | `treat` heavy and every `style` | all with forms or task paths |
| antislop-copywriting | 5 | copy, review | no | only on an em-dash voice sample | law, clinics, real estate, hotels, SaaS |
| better-colors | 5 | brand, build, review | no (names culori, colorjs.io) | "change only when asked" | clinics, law, finance, SaaS |
| better-typography | 5 | brand, build, polish | no | iOS input choice | text-heavy: law, clinics, menus, listings |
| break-ui | 5 | QA | no (fixture method plus toggle) | report then stop unless `+ fix` | listings, menus, rooms, pricing, partner lists |
| frontend-design | 5 | direction, build, review checks | no | "confirm subject" (never fires) | all; cafes, bakeries, hotels, SaaS |
| impeccable | 5 knowledge, 3 autonomy | direction, brand, QA, polish | yes: `detect` (62 rules, files or URL), `first-viewport`, `shot`, `font-fetch`, `comp-diff`, `foundations` | many: `init`, `shape`, `overdrive`, `critique`, `document`, `live` | all Persuade surfaces; hospitality, retail, real estate |
| antislop (core) | 4 | direction dials, build filter, Delivery Gate | no | YES every session (mode question), R-23, R-37 | law, clinics, real estate, SaaS (honesty rules) |
| antislop-ui | 4 | build, review | no | no | SaaS, studios |
| antislop-human | 4 | build, QA | yes: `contrast-check.py` (exit codes, `--selftest`), `contrast-mcp.py` | no | clinics, law, hotels |
| antislop-layoutmobile | 4 | build, QA | no | no | restaurants, trades, clinics, listings |
| charles-unslop | 4 | direction method, review, rescue | borrows charles-polish capture | YES after audit unless "just do it"; before paid images | studios, hotels, restaurants, trades |
| charles-design-laws | 4 | direction (jobs), forms, review | no | no | anything with a flow: booking, quotes, enquiries |
| charles-design-tips | 4 | build defaults, review | no | no | trades, clinics, law, SaaS, menus |
| design-taste-frontend | 4 skill, 2 fit | copy, media, QA pieces | yes: `consistency.mjs`, `gate.mjs`, `copy-lint.mjs`, `photos.mjs`, `icons.mjs`, `perf.mjs`, layout `check.mjs` | never asks, but its Stop hook holds the session | cafes, bakeries, small hotels, shops; SaaS |
| hallmark | 4 | research (anatomy), direction input, QA lint | yes: `sloplint.mjs` (static tier reads TSX and Tailwind), `theme.mjs`, `capture.mjs` (needs puppeteer-core) | asks once unless headless; FLUX comp pick if key set | editorial, studios, SaaS, makers, drinks, events |
| apple-design | 4 | motion, build | no | canned line when bare | real estate galleries, booking sheets, retail |
| logo-design | 4 | brand (no logo case) | no | owner picks | law, hospitality, clinics, SaaS, retail |
| brand-review (plugin) | 4 | review | yes: shared `validate_artifact.py` | no | multi-page, multi-location brands |
| ui-ux-pro-max | 3 | research lookup, stack and GSAP rows | yes: `search.py` (BM25 over 194 product types, 1,934 fonts, 17 GSAP presets) | "ask if stack unknown" | trades, clinics, law, SaaS conventions |
| awesome-design-md | 3 | direction study, DESIGN.md template | no | no | SaaS, AI, fintech; luxury auto transfers to property and hotels |
| web-design-guidelines | 3 | QA code pass | no | asks for files if none given | forms, filters, booking, URL state |
| antislop-code | 3 | polish (comments) | no | no | neutral |
| pick-ui-library | 3 | build tie-breaker | no | not model-invocable | SaaS, app-like widgets |
| prototype | 3 | signature component exploration | no | person-only; stops for the pick | reservation, slot picker, property card |
| learn-taste | 3 | handover, retro | no | person-only; stops for `write all` | neutral |
| brand-strategy, brand-brief, brand-identity-system (plugin) | 3 (logo methods 4) | direction, brand | brief: JSON schema plus validator | "user chooses" | SaaS, professional services, multi-audience |
| design:design-system, design-handoff, research-synthesis, ux-copy | 3 | QA token audit, planning, research, microcopy | no | ux-copy and extend ask context | review-heavy local trades; form-led sites |
| image-to-code | 2 | none as is (Codex-only, needs paid images) | no | no | SaaS landing |
| paint | 2 as installed (about 4 with modules) | thesis templates by reading | needs genjutsu `_jutsu` modules, not installed | built on waits; has a headless clause | studios, products |
| critique-color, critique-typography, visual-hierarchy, component-spec | 2 | checklist headings only | no | no | neutral |
| design:accessibility-review, design:design-critique, brand-studio-router | 2 | report format only | no | critique asks for context | neutral |
| color-system, typography-scale, spacing-system, layout-grid | 1 | do not load | no | no | none |
| design:user-research | 1 | handover note at most | no | human studies | none |

## 2. Setup the pipeline needs before these skills work on this machine

1. **Python:** call `python`, never `python3` (that opens the Microsoft Store stub here). Python 3.12 with numpy and Pillow is present.
2. **Chrome path:** the charles scripts only look for Chrome at macOS and Linux paths. Set `CHROME_PATH="C:/Program Files/Google/Chrome/Application/chrome.exe"` for the Node scripts and add the Chrome folder to `PATH` for `color.py shot`.
3. **npm installs:** `npm install --prefix C:/Users/antoa/.claude/skills/charles-unreasonable-craft/scripts` and the same for `charles-polish/scripts` (playwright-core and sharp are missing). `npm i -g puppeteer-core` (or set `HALLMARK_PUPPETEER`) to unlock hallmark's render tier and `capture.mjs`.
4. **antislop mode:** no settings file exists, so antislop asks "during or after?" and waits on every new session. Run `npx antislop-ai --mode during` once, or put "Use antislop during for this session" in every build prompt.
5. **design-taste-frontend Stop hook:** invoking the skill installs a Stop hook for the session. `start.mjs deal` writes `.taste-skill/build.json` in the current folder and arms its finish gate, whose house rules (one section per screen, no Lenis, no gradients) our sites fail. A subagent loading the skill holds the parent session. Rule: never invoke it through the Skill tool in a build session, read its files directly; run `start.mjs deal` only from a scratch folder. `docs/brand.md` currently tells the director to run `deal` and must say "from a scratch folder".
6. **genjutsu modules missing:** `paint`, `cast` and `bunshin` need the `_jutsu` module folder, which is not installed anywhere. Install the full bundle (`npx skills add https://genjutsu.athevon.dev -g`) or treat them as read-only references. `docs/skills-map.md` lists `paint` and `cast` as usable and needs this caveat.
7. **Not model-invocable:** `pick-ui-library`, `prototype` and `learn-taste` carry `disable-model-invocation: true`. Agents must Read their SKILL.md and apply it.
8. **Canned first replies:** `break-ui`, `apple-design` and `pick-ui-library` reply with a fixed line when invoked bare. Always pass a concrete task in the arguments.
9. **Wrong path in ui-ux-pro-max:** its SKILL.md points at `${CLAUDE_PLUGIN_ROOT}/.claude/skills/...`. Call `python C:/Users/antoa/.claude/skills/ui-ux-pro-max/scripts/search.py` and use `--json` or `-f markdown` (plain output carries ANSI codes).
10. **impeccable needs PRODUCT.md:** `concept-seed` refuses to run without it (`NO_PRODUCT_MD`). The research step must write PRODUCT.md (users, jobs, proof, `## Platform` web, `## Stack`). Its shipped subagents (finish reviewer, documenter) are not installed; use `reference/degraded/finish-reviewer.md` as the brief for a fresh subagent. `world` needs an account; `hooks on` writes `.claude/settings.local.json`, so only enable it on purpose.
11. **Keep `TOGETHER_API_KEY` unset** in build sessions: it turns on hallmark's paid FLUX comp step, which stops to ask which comp to use.
12. **Duplicate load:** `frontend-design` exists as a user skill and as a plugin skill with identical text (line endings differ). Disable one to save context.
13. **Mac-only parts:** `ocr.swift` (charles colour text detection) and `sim.sh` (iOS Simulator) do not run here. Pass `--no-text` to `color.py measure` and confirm contrast from DOM pairs.

## 3. Ask-and-wait register (and the bypass for each)

| Skill | Where it stops | Bypass in `/build-site` |
|---|---|---|
| antislop | mode question each session; R-23 asks before creating logo, avatars, stats, testimonials, nav; R-37 asks if DESIGN.md requests a named slop pattern, else "draft without direction" at dials 1/1/1 | settings file or explicit session line (setup 4); write DESIGN.md with a `Dial: ENERGY x / RHYTHM y / MOTION z` line and pre-recorded overrides before loading it; never use `after` mode |
| unslop-anything | `treat` heavy case, every `style`, Ask-first items | use `scan` and `review` (never wait); for fixes say "go ahead, no approval needed, the brief is the direction" and pre-write `.unslop-anything/chart.md` with Brand and Accepted waivers |
| charles-unslop | after audit plus direction; before paid image generation; unverifiable claims | "just do it, no approval" in the call; image budget set in the brief; claims settled by research |
| charles-unreasonable-craft | "show the user the directions"; "user decides on another round" | a fresh critic or the director picks and logs in DESIGN.md; our 8+ bar and three-round minimum count as an explicit bar under its own rules |
| charles-design-principles | variant table "let the person choose" | auto-pick against the brief, log losers in DESIGN.md |
| impeccable | `init`, `shape`, direction rounds, comp approval, `overdrive` (hard pick), `critique` questions, `document` overwrite, `live`, `generate`, bare `/impeccable` menu | write PRODUCT.md ourselves; never call `shape`, `live`, `generate`, `overdrive` (read `reference/overdrive.md` as a toolkit); pass "unattended run, no question tool: decide from the brief and label assumptions"; accept `Questions skipped: unattended`; tell `document` "refresh" up front |
| hallmark | "ask once" (four questions); conflicting-signal confirmation; FLUX comp pick; brand-truth hex if fetch fails; file deletions in redesign | say "headless run" and supply material, audience, use, tone; DESIGN.md at the root locks the system; key unset; research supplies colours; build in fresh files |
| design-taste-frontend | never asks; Stop hook blocks finishing | setup 5 |
| paint | built on one-question-at-a-time | its own headless clause: say "non-interactive, do not ask questions"; it then marks the thesis UNVALIDATED and never installs dependencies, so install GSAP, Lenis and R3F first |
| break-ui | report then stop | invoke `<component> + fix`; take Part 2 recommendations as decisions |
| better-colors, better-typography | report, change only when asked; iOS input choice | the brief is the request; default `text-base sm:text-sm` |
| logo-design, brand-strategy, brand-identity-system | brand owner chooses | pipeline picks the recommended variant, marks `TODO(client): confirm`, lists alternates in handover |
| design:design-critique, design:ux-copy | ask for design, context, tone | pass screenshots (375, 768, 1280, 1920), brief, stage, voice line and limits in one go |
| web-design-guidelines | asks which files | always pass a glob (`app/**/*.tsx components/**/*.tsx`) |
| ui-ux-pro-max | asks if stack unknown; `--force` needs user authorisation | pass `--stack nextjs`; write to a fresh output dir, never `--force` |
| frontend-design | "confirm subject with the client" | research supplies subject, audience and job; record in DESIGN.md |
| prototype, learn-taste | person-only, stop for choice | read the files; a fresh reviewer picks; learn-taste only at handover |

## 4. Conflicts and the ruling for each

Rulings follow the playbook unless the playbook itself is the weak side, which is flagged.

1. **Scroll motion.** design-taste-frontend bans Lenis, scroll reveals and parallax; hallmark allows one reveal and no parallax; charles-unslop and unslop-anything treat entrance-on-scroll, parallax and count-up as AI tells; charles-design-principles says "never make content wait for a scroll"; impeccable and frontend-design want one authored moment. Playbook `docs/motion.md` wants full choreography. **Ruling:** keep our choreography, but (a) record a motion waiver in DESIGN.md and in `.unslop-anything/chart.md` before running the anti-motion reviewers; (b) never hide body text behind a reveal that might not fire; (c) set hidden states from JS (`gsap.set` or `autoAlpha` inside `useGSAP`) or under `.js .reveal`, never `opacity:0` in static CSS (trips `hidden-at-rest` and `content-hidden-at-rest`); (d) count-up only on real, sourced numbers.
2. **Eyebrows above headings.** impeccable bans them outright (detector `kicker-above-heading`, `hero-eyebrow-chip`); hallmark Floor bans them; frontend-design, antislop, charles-unslop and charles-design-laws flag them; design-taste-frontend allows one or two a page. Playbook `docs/craft.md` entrance order is "nav, eyebrow, H1, sub, button". **Ruling: the playbook should change.** Drop the eyebrow from the default entrance order; allow one only when it carries information, with the reason written.
3. **Fonts.** impeccable blacklists Fraunces, Playfair, Cormorant, Lora, Crimson, Newsreader, Syne, Space Grotesk, IBM Plex, Inter as display, DM Sans, Outfit, Plus Jakarta Sans, Instrument Sans; hallmark bans Inter, Roboto, Work Sans, DM Sans, Nunito and more, and marks Fraunces, Instrument Serif, Geist and others "saturated"; antislop wants a written reason for Inter, Geist and Space Grotesk; design-taste-frontend deals several of these; ui-ux-pro-max pairings sit on the blacklist; apple-design says use the system font. **Ruling:** fonts come from the business (playbook rule 11); treat the union of impeccable and hallmark lists as "needs a written reason"; use ui-ux-pro-max `--domain google-fonts` only to find candidates outside those lists; self-host with `impeccable font-fetch`.
4. **Palettes.** ui-ux-pro-max rows are stock Tailwind 500 to 700 values; design-taste-frontend trade palettes are category defaults; brand-identity-system hands out hex palettes. charles-color-analysis, frontend-design, impeccable and charles-unslop all name cream plus serif plus terracotta (`#F4F1EA`, `#D97757`) and near-black plus one acid or vermilion accent as the current AI looks. **Ruling:** all of these are seed ideas only; the palette is sourced, OKLCH, gated by `check-palette.mjs`, diagnosed by `color.py palette`. Cream and serif only when the business world really is paper, food or craft, with the reason recorded.
5. **Gradient interpolation.** better-colors defaults to `in oklab`; charles skills and `docs/brand.md` say `in oklch`. **Ruling:** `in oklch` with `shorter hue`, switching to oklab only when the oklch path passes through an unwanted hue.
6. **Neutral temperature.** charles-design-tips tip 4 tints greys blue by default; charles-color-analysis, charles-design-principles and better-colors tint toward the brand. **Ruling:** brand temperature wins; tip 4 applies only to cool palettes.
7. **Shadows.** charles-design-principles (stacked 5% layers, blur to 32px) versus charles-design-tips tip 7 (three layers, blur at most 28px, opacity at most 0.16). **Ruling:** pick one per site in DESIGN.md; default to tip 7 for its checkable limits.
8. **Contrast model.** Most skills use WCAG 2 ratios; charles-color-analysis and better-colors add APCA. **Ruling:** require both (WCAG for law and Lighthouse, APCA Lc 75 body and Lc 60 large as the quality bar). critique-color's large-text definition (18px regular) is wrong: WCAG large is 24px or 18.67px bold.
9. **Case.** web-design-guidelines wants Title Case headings and buttons; everyone else wants sentence case. **Ruling:** sentence case; reviewers ignore that one rule.
10. **Dashes and punctuation.** charles-design-principles and better-typography prescribe en and em dashes; our copy bans them. **Ruling:** playbook wins; keep the ellipsis character and curly quotes.
11. **Light or dark.** antislop R-21 demands a working toggle unless DESIGN.md gives a reason for one theme; charles-unslop picks one theme by "the room". **Ruling:** write the reason for a fixed theme into DESIGN.md.
12. **Tap targets.** 44px (antislop, layoutmobile, design-principles) versus 24px floor (unslop-anything, WCAG 2.2 AA). **Ruling:** 44px.
13. **Type and spacing scales.** typography-scale (display to 64px), spacing-system (to 64px), better-typography's starter scale (display 36px) and charles-unslop hero 56 to 72px are product scales; `docs/craft.md` wants 72 to 96px heroes and 128 to 176px section padding. **Ruling:** take their rules, not their scales; do not load the stubs.
14. **Body size floor.** critique-typography allows 14px mobile body. **Ruling:** 16px everywhere.
15. **Glass, grain, shaders and 3D off tech pages.** design-taste-frontend bans them on product, service and place sites; hallmark allows 3D only when the product is 3D; antislop caps glass at one or two elements; charles-hero-effects and charles-liquid-glass add them anywhere. **Ruling:** `docs/3d.md` budget decides; one deliberate glass surface at most; prefer the non-WebGL photo moments (photo-chapters, pinned chapters, picture-develops, word highlight) for real estate, hotels, clinics and restaurants where shaders read wrong.
16. **Marquees and overshoot.** impeccable flags any marquee and bounce easing; hallmark and the playbook allow a marquee that pauses on hover and focus; playbook spring pop `cubic-bezier(.34,1.56,.64,1)` overshoots. **Ruling:** marquee only with pause on hover and focus plus a recorded detector ignore; overshoot only on press feedback.
17. **Contacts.** design-taste-frontend rule 9 bans house numbers, postcodes and phones (made for invented clients). **Ruling:** for a real business our NAP and LocalBusiness schema win.
18. **Design-system file owner.** impeccable DESIGN.md plus PRODUCT.md (Stitch format), paint MASTER.md, ui-ux-pro-max `design-system/<slug>/MASTER.md`, learn-taste DESIGN.md sections, charles-unreasonable-craft `docs/design/` log. **Ruling:** one DESIGN.md in impeccable's Stitch format (matches awesome-design-md); others feed it; point craft's log at `review/`.
19. **One dealer, one orchestrator, one scored critic.** impeccable `concept-seed`, hallmark themes, design-taste-frontend `deal`, image-to-code's combinatorial engine and paint theses all pick a direction; impeccable, hallmark, design-taste-frontend, charles-unreasonable-craft and bunshin all run critique loops. **Ruling:** `/build-site` is the only orchestrator; one dealer per project (impeccable `concept-seed` when variety is needed, else the director); the scored critic is charles-unreasonable-craft's fresh-critic Awwwards rubric; the others contribute checklists and detectors, not extra verdicts.
20. **brand-identity-system "premium detail" vocabulary** (one highlighted word, tiny labels, page numbers, mono accents, warm ivory with serif labels, terminal frames) is exactly what frontend-design, antislop and impeccable ban. **Ruling:** board styling only, never site UI.
21. **Cloning references.** antislop R-30 bans looking like Linear, Vercel, Stripe, Notion or Apple unless asked; awesome-design-md and design-taste-frontend invite studying them; paint forbids suggesting famous references. **Ruling:** study principles (restraint, accent scarcity, radius ladder), never a brand's colours, type or wording.

## 5. Overlaps: which skill wins each job

| Job | Winner | Supporting | Do not use for this |
|---|---|---|---|
| Category conventions and what to avoid | ui-ux-pro-max `--domain product`, `--domain landing` "AVOID" lines; hallmark `anatomy.md` by visitor job | design-taste-frontend place plans | ui-ux-pro-max design-system output as a direction |
| Voice of customer | design:research-synthesis over scraped public reviews (sourced quotes only) | design-taste-frontend copy fact sheet | design:user-research |
| Positioning | brand-strategy (three directions, pipeline picks) then brand-brief JSON validated | impeccable PRODUCT.md | brand-studio-router |
| Writing the direction | charles-unslop method (Product, Character, World, Moment, Signature, one-sentence concept) inside impeccable's direction contract; frontend-design two-pass plan and self-review | paint thesis template and guessability test (read); antislop Design Read and dials | image-to-code engine |
| Exploring directions | charles-unreasonable-craft (3 rendered directions side by side) | impeccable `concept-seed`; hallmark themes as material references | prototype as a gate |
| Logo when none exists | brand-identity-system five methods (meaning first) then logo-design variants and context tests | logo-design category cliché lists as reviewer bans | logo-maker MCP (raster, credits, waits) |
| Palette and tokens | better-colors ramps and role tokens plus `docs/brand.md` and `check-palette.mjs` | charles-color-analysis `palette` and mood targets; charles-design-principles neutrals | color-system, ui-ux-pro-max rows, taste palettes as final |
| Colour diagnosis and repair values | charles-color-analysis (`dom_colors.js` plus `measure`, `contrast` gives the smallest lightness move) | better-colors finish table | critique-color numbers |
| Typeface choice | business-led per `docs/brand.md`; impeccable and hallmark lists as filters; `impeccable font-fetch` | ui-ux-pro-max Google Fonts catalogue | typography-scale |
| Type settings | better-typography | charles-design-principles `type.md`; apple-design tracking | critique-typography floors |
| Section set and page ending | hallmark `anatomy.md` plus `docs/category-recipes.md` | design-taste-frontend section library and place plans; hallmark 17 compositions | ui-ux-pro-max section orders |
| Component craft (layers, states, glass, masks, optical fixes) | charles-design-principles | charles-design-tips numbers; impeccable `craft-floor.md` | component-spec |
| UX of forms and flows | charles-design-laws | design:ux-copy microcopy; web-design-guidelines forms block | visual-hierarchy |
| Build-time filter | antislop core plus ui, layoutmobile, human, copywriting in `during` mode; impeccable `craft-floor.md` before every edit | frontend-design loaded in every section builder | antislop `after` mode |
| Headlines and body copy | antislop-copywriting | design-taste-frontend copy registers, device budget, `copy-lint.mjs`; hallmark section openings | image-to-code word lists alone |
| Microcopy | design:ux-copy structure filtered by frontend-design's "errors do not apologise" | impeccable `clarify` | |
| Scroll and hero motion | playbook `docs/motion.md` plus GSAP skills | charles-unreasonable-craft `motion.md` (storyboard, durations, signature up to 2.5s); impeccable `animate` thesis; ui-ux-pro-max `--domain gsap` | taste and hallmark motion caps |
| Gestures, springs, sheets | apple-design | charles-ux-animation, animate, gestures | |
| Library choice for a widget | `docs/stack.md` | pick-ui-library (read as file) | |
| Photo stand-ins and credits | design-taste-frontend `photos.mjs search` and `credits` (licensed Commons) | hallmark `theme.mjs photos` (755 Commons photos) | |
| Integration logos | design-taste-frontend `icons.mjs` (CC0 logo sets, simple-icons) | | |
| Static slop detection in code | unslop-anything `detect.js --json --platform web` (CI, SARIF) | hallmark `sloplint.mjs` static tier on `.tsx`; impeccable `detect` on source | |
| Rendered-page slop and quality detection | impeccable `detect --json --viewport 390x844 <url>` and `first-viewport` | unslop-anything `dom-probe.js` via Playwright | |
| Copy lint | design-taste-frontend `copy-lint.mjs` plus our `check-copy.sh` | antislop-copywriting checklist | |
| Contrast proof | `check-palette.mjs` (gate) | antislop-human `contrast-check.py` (exit codes), charles `color.py contrast` (APCA plus repair) | critique-color |
| Captures at widths and motion frames | charles-unreasonable-craft `web-frames.mjs` (also `console.txt` for errors) | impeccable `shot`; design-taste-frontend `shoot.mjs` tiles | |
| Worst-case data | break-ui `+ fix` | impeccable `harden` | |
| Wiring regression during polish | unslop-anything `record.js` then `record.js --check` | | |
| Code-level interface QA | web-design-guidelines (Next.js aware: hydration, `Link`, nuqs, `Intl`) | antislop-ui baseline refs | |
| Accessibility | `accessibility` skill (WCAG 2.2) plus antislop-human | impeccable `audit` | design:accessibility-review (WCAG 2.1, errors) |
| Token hygiene | design:design-system `audit` (hardcoded values) | impeccable `design-system-*` detector rules | spacing-system, layout-grid |
| Scored visual critique | charles-unreasonable-craft fresh critic (Design 40, Usability 30, Creativity 20, Content 10) | unslop-anything `review` /24 (task and truth); charles-design-principles verdict table; charles-unslop signs | design:design-critique as a gate; a second orchestrator's critic |
| Honesty and delivery gate | antislop Delivery Gate (PASS or FAIL with evidence) | hallmark Floor (no invented metrics, fake send) | |
| Brand conformance | brand-review JSON validated against brand-brief and DESIGN.md | | |
| Performance budget second opinion | design-taste-frontend `perf.mjs` thresholds | antislop-ui Core Web Vitals reference; impeccable `optimize` | |
| Final polish | charles-polish, impeccable `polish` and `harden` | antislop-code (comments) | |
| Turning owner feedback into rules | learn-taste (person-run, at handover) | | |

## 6. Recommended order of use in `/build-site`

1. **Research.** ui-ux-pro-max category row and AVOID line (`search.py "<category>" --domain product --json`); hallmark `anatomy.md` for the visitor job (book, visit, buy, hire, sign up, attend); hallmark `brand-truth.md` protocol when the business has a site (fetch, cluster colour literals, attest); design:research-synthesis over scraped reviews into `research/voice-of-customer.md`; charles-design-laws step 1 (job, tasks, missing pieces). Write PRODUCT.md.
2. **Strategy and brief.** brand-strategy (three directions, pipeline picks, `TODO(client)`); brand-brief JSON validated with `python <brand-studio>/scripts/validate_artifact.py research/brand-brief.json --schema <brand-brief>/assets/output-schema.json`.
3. **Direction.** charles-unslop direction method plus frontend-design two-pass plan, written as impeccable's direction contract in DESIGN.md with antislop's `Dial:` line and every waiver (motion, theme, fonts). Optional `impeccable concept-seed --scope direction --mode persuade` for variety. charles-unreasonable-craft renders three directions; a fresh critic picks.
4. **Brand.** Logo (brand-identity-system methods, logo-design variants) if none exists; palette by better-colors and `docs/brand.md`, checked by `check-palette.mjs` and `color.py palette --route landing`; type chosen from the business, filtered by impeccable and hallmark lists, settings by better-typography, self-hosted with `impeccable font-fetch`.
5. **Media.** Real photos first; licensed stand-ins with `photos.mjs search` and `credits`; integration logos with `icons.mjs`. Paid generation only within the brief's budget (charles-unreasonable-craft `assets.md` rules: never present generated people as staff).
6. **Copy.** antislop-copywriting with design-taste-frontend registers and device budget; ux-copy for forms and states; `copy-lint.mjs` and `check-copy.sh` on every draft.
7. **Build.** antislop family loaded in `during` mode; impeccable `craft-floor.md`; frontend-design in each section builder; charles-design-principles references by task; charles-design-tips defaults; apple-design for gestures; pick-ui-library as tie-breaker.
8. **Motion.** `docs/motion.md` with GSAP skills; charles-unreasonable-craft `motion.md` storyboard; hidden states set from JS.
9. **Automated QA (every round).** `node unslop-anything/scripts/detect.js src --json --platform web`; `node hallmark/scripts/sloplint.mjs app components --json` (ignore gate 20); `impeccable detect --json --viewport 390x844 <url>` and at 1440x900; `impeccable first-viewport`; `web-frames.mjs` at 7 widths with `console.txt`; `dom_colors.js` then `color.py measure`; `contrast-check.py` per token pair; break-ui `+ fix` on listings, menus, forms and cards; web-design-guidelines on `app/**/*.tsx`; `accessibility` skill; design:design-system audit; `perf.mjs`.
10. **Review (scored).** charles-unreasonable-craft fresh critic with Awwwards weights; unslop-anything `review` /24 with `follow-up` for deltas between rounds; charles-design-principles verdict table; brand-review JSON; antislop Delivery Gate.
11. **Polish.** charles-unslop "just do it" if the first build reads generic; charles-polish; impeccable `polish`, `harden`, `adapt`, `optimize`; `record.js --check` after each pass; antislop-code last.
12. **Handover.** learn-taste (person-run) to turn owner feedback into rules; design:design-handoff if a client developer will maintain components.

## 7. Business categories: which skills are strongest and where the gaps are

| Category | Strongest skills | Gaps to fill from the playbook |
|---|---|---|
| Real estate | break-ui (long addresses, prices in millions, zero results), web-design-guidelines (URL state, `Intl.NumberFormat`), unslop-anything task path and truth, apple-design (galleries, floor-plan drag, map sheets), charles-design-laws (filters, enquiry), antislop R-17, R-36, R-38 (no invented sales figures), awesome-design-md airbnb and luxury auto files, taste photo-chapters moment for room tours | No real-estate trade in design-taste-frontend, no theme in hallmark, no category in logo-design, no row in brand-strategy. ui-ux-pro-max has a row (glassmorphism default: ignore the style, keep "Poor photos + No virtual tours" AVOID). Use `docs/category-recipes.md` |
| Restaurants, cafes, bakeries | frontend-design (cluster 1 trap), charles-color-analysis (food material chroma ceilings), design-taste-frontend place plans, hours recipe and registers, layoutmobile, charles-design-tips tip 17 (menu prices) | taste photo library has no restaurant dishes; hallmark only via the `book` job |
| Hotels and resorts | charles-unreasonable-craft, charles-unslop visuals, apple-design booking sheets, charles-design-laws (no costly preselects), web-design-guidelines dates, taste small-hotel plan, hallmark `refract` | ui-ux-pro-max picks Liquid Glass and Playfair: ignore |
| Clinics, dental, vets | antislop honesty rules, antislop-human, charles-color-analysis clinical band, charles-design-laws booking, better-colors AA, logo-design (avoid crosses and heartbeat lines) | taste and hallmark have only generic service plans; no stock photos for clinics |
| Law, finance, insurance | antislop-copywriting and R-36, better-typography, logo-design legal clichés, brand-strategy, taste "facts only" register | no hallmark theme; keep dials ENERGY 1 to 2 |
| Trades and home services | layoutmobile (tap-to-call), charles-design-tips (forms, CTAs), ux-copy (quote forms), taste "refusal" register, ui-ux-pro-max AVOID "Hidden contact info + No certifications" | no logo-design category, no photos, no hallmark theme |
| Retail and e-commerce | taste product-page rules, apple-design carousels, break-ui grids, web-design-guidelines images, antislop-ui R-40 hero and CLS | |
| SaaS, AI, developer tools | antislop-ui (bento, fake terminal, pricing tiers), unslop-anything "new default" list, hallmark SaaS deck and `capture.mjs`, taste app-frame, UI fragments and icons, awesome-design-md (84 mostly tech files), pick-ui-library | ToS and Privacy pages are required once a site takes sign-ups (antislop-ui) |
| Studios, agencies, portfolios | charles-unreasonable-craft, charles-unslop Moment and Signature, hallmark studio themes, antislop dials 3/3/3 with written purpose, impeccable Experience mode | record motion waivers before anti-motion reviewers |
| Events, venues, drinks, makers, farms | hallmark themes (broadside, overprint, hedgerow, furrow, kiln), taste place plans | |
| Multi-location brands | brand-review JSON for drift, design:design-system audit | |

## 8. Genuinely new: useful capabilities the playbook does not use yet

1. **unslop-anything `record.js` and `record.js --check`:** snapshots links, form fields, handlers, ids and routes, then fails if a polish pass removed any. A cheap guard for every fix round.
2. **unslop-anything `dom-probe.js`:** inject into Playwright and get JSON on control names, target sizes, contrast, clipped text, overflow, colour-only meaning and internal words leaking into copy.
3. **impeccable `first-viewport`:** checks that the hero thesis and action sit inside the first screen at desktop and mobile, with captures. Its Persuade rule (show the category's real action working in the first viewport: open appointment slots, a search, add to cart) belongs in our hero brief.
4. **impeccable `font-fetch` and `foundations`:** WOFF2 self-hosting with `@font-face` output for `next/font/local`; an offline launch roadmap (secrets, 404, icons, CI).
5. **charles-color-analysis `color.py contrast`:** prints the smallest lightness-only move to reach each APCA level, so the fix loop can repair tokens without guessing. `dom_colors.js` audits the rendered page, not the token file.
6. **charles-unreasonable-craft `web-frames.mjs` virtual time:** deterministic motion contact sheets for GSAP timelines and a `console.txt` of errors and failed requests per capture.
7. **hallmark `anatomy.md` and `brand-truth.md`:** section sets and endings by visitor job, and a fetch-and-cluster protocol for an existing brand's colours with an attestation file ("memory hex is a fail").
8. **hallmark twelve section openings and missing-fact slots:** replacements for eyebrows and an honest on-page form for facts we could not find.
9. **design-taste-frontend `photos.mjs search` and `credits`, `icons.mjs`, `perf.mjs`, hours recipe with open-now logic, product-page rules and non-WebGL moments.**
10. **brand-studio JSON artefacts with `validate_artifact.py`:** a brief and a review that cannot claim pass with an untested check or claim client acceptance without evidence.
11. **design:research-synthesis on public reviews:** sourced customer language for headlines, FAQs and objections without inventing testimonials.
12. **design:design-system `audit`:** a count of hardcoded values against tokens, ready for the fix loop.
13. **antislop-human `contrast-mcp.py`:** a contrast checker that can be registered as an MCP server.
14. **charles-unslop dated signs list with a staleness rule:** every three months, have a current model build one screen from a plain prompt and add its defaults to the tell list. A process our `docs/quality-standard.md` dated patterns could adopt.
15. **ui-ux-pro-max `--domain gsap` and `--stack nextjs` rows:** correct SplitText stagger, `split.revert()` on unmount, `gsap.matchMedia` for reduced motion, `next/image` and `next/font` rules.
16. **logo-design category cliché lists** (scales of justice, gavel, pillars; medical cross, caduceus; crown, crossed keys, palm tree; hexagon, neural circles, purple gradient) as reviewer bans.

## 9. Corrections the playbook docs need (found during the audit)

- `docs/craft.md`: drop the eyebrow from the default entrance order (conflict 2); limit the overshoot spring pop to press feedback (conflict 16).
- `docs/brand.md`: run `start.mjs deal` only from a scratch folder (setup 5); gradients `in oklch` with `shorter hue` (conflict 5).
- `docs/skills-map.md`: mark color-system, typography-scale, spacing-system and layout-grid as "do not load" (product-scale stubs, two with factual errors in critique-color); note that `paint` and `cast` need the genjutsu modules; note `pick-ui-library`, `prototype` and `learn-taste` are read-only files; brand-studio has no slash commands (call `brand-strategy`, `brand-brief`, `brand-identity-system`, `brand-review` directly); add `record.js`, `dom-probe.js`, `first-viewport`, `font-fetch`, `validate_artifact.py` and research-synthesis.
- `docs/ui-ux.md`: `max-w-prose` holds 80 or more characters, not 65; use `max-w-[65ch]` after a real character count or `max-w-lg`.
- Accessibility: use the `accessibility` skill, not design:accessibility-review (it targets WCAG 2.1 and lists 2.5.5 as AA).

---

# Part 2: per-skill audit notes

## Audit A: antislop family, unslop-anything, charles-unslop, web-design-guidelines

Read-only audit, 2026-12-18. Every SKILL.md read in full, every reference opened, scripts run where harmless. Paths are under `C:/Users/antoa/.claude/skills/`.

### Cross-set summary (read this first)

| Skill | Verdict | Pipeline slot | Blocks an unattended run? |
|---|---|---|---|
| antislop (core) | 4/5 | direction gate, build filter, final Delivery Gate | YES: mode question every session (no settings file exists); R-23 and R-37 ask-or-placeholder |
| antislop-code | 3/5 | polish (comment hygiene) | no |
| antislop-copywriting | 5/5 | copy, review | only if a voice sample has em dashes (R-37 conflict ask) |
| antislop-human | 4/5 | build, QA (ships the only runnable contrast checker in this set) | no |
| antislop-layoutmobile | 4/5 | build, QA (responsive) | no |
| antislop-ui | 4/5 | build, review | no |
| unslop-anything | 5/5 | review, QA (has a real code detector, DOM probe and wiring check) | `treat` heavy case and every `style` wait for approval; `scan`/`review` never wait |
| charles-unslop | 4/5 | direction (concept, world, moment), review, rescue of a generic build | waits after audit+direction unless told "just do it"; asks before paid image generation |
| web-design-guidelines | 3/5 | QA (code lint pass) | asks for files only if none given |

Key cross-skill conflicts to resolve in the playbook:

1. **Motion.** charles-unslop pass 9 and its signs say "nothing plays an entrance on page load or on scroll", parallax and scroll motion go static. unslop-anything flags `entrance-everywhere`, `count-up`, `hidden-at-rest`, scroll-jacking and parallax as site tells. Our stack is GSAP + Lenis + R3F with scroll choreography. antislop is the only one that allows it, via MOTION dial 3 ("Parallax, pin, choreography"), provided the purpose is written. Resolution: run charles-unslop and unslop-anything with an explicit waiver line ("MOTION 3 is the brief; entrance and scroll choreography are accepted, record under Accepted in `.unslop-anything/chart.md`"), keep their sub-rules that still apply (no `transition-all`, no endless pulses, transform/opacity only, reduced-motion fallback, no opacity-0-at-rest without a `.js` guard).
2. **GSAP reveal from opacity 0** trips unslop-anything `hidden-at-rest` (noticeable). Fix in build: set initial hidden state from JS (`gsap.set` / `autoAlpha` inside `useGSAP`) or scope CSS under `.js .reveal`; never ship `opacity:0` in static CSS.
3. **Case style.** web-design-guidelines says "Title Case for headings/buttons (Chicago style)". antislop-copywriting (Title Case in list elements is a tell), charles-unslop and unslop-anything (sentence case) say the opposite. Our house style is sentence case: tell reviewers to ignore that one Vercel rule.
4. **Placeholders.** web-design-guidelines wants placeholders ending in `…` with an example pattern; charles-unslop flags wordy placeholders (`Search anything...` to `Search`). Minor; pick charles-unslop for marketing forms.
5. **Light/dark.** antislop R-21: with no strong reason for a fixed theme, BUILD a working light/dark toggle (and R-34 then requires both modes to pass). charles-unslop: theme follows "the room people use it in", one theme. For marketing sites, write the reason for a fixed theme into DESIGN.md so R-21 passes without a toggle.
6. **Cream + serif + clay orange.** charles-unslop "Current defaults" (dated 24 Nov 2026) names cream `#F4F1EA` + high-contrast serif + clay accent `#D97757` (also near-black + acid green) as today's generated look. unslop-anything's own `editorial` style ships page `#FBFAF7` + serif. impeccable / design-taste-frontend editorial directions drift there too. Use it only when the business world is paper, food or craft (restaurants, bakeries, studios) and say so in DESIGN.md.
7. **Fonts.** antislop R-06 and unslop `default-font` treat Inter, Geist, Space Grotesk (sans) and Geist Mono, JetBrains Mono, Fira Code (mono) as defaults needing a written reason. charles-unslop names no families on purpose and says "rule out the first family that comes to mind". Conflicts with any skill that hands out a stock pairing (ui-ux-pro-max font CSV). Fine if the brand step records the reason.
8. **Icons.** antislop R-04 and unslop `default-lucide` flag Lucide at default stroke; charles-unslop wants one set chosen by character. If we use lucide-react, set a house stroke/size globally and write the reason.
9. **Tap target size.** antislop R-03 and layoutmobile: 44 px on every control. unslop-anything floor: 24x24 CSS px on the web, 44 for primary touch. Use 44 (stricter).
10. **Hero type size.** charles-unslop tokens: hero 56 to 72 px desktop, 36 to 44 mobile, weights 400 to 500. Award-level heroes often go far larger; the skill allows it only when the type is "the moment". Record that in DESIGN.md.
11. **Cloning.** antislop R-30 bans looking like Linear/Vercel/Stripe/Notion/Apple unless asked; awesome-design-md and design-taste-frontend ("figma.com and x.ai level") invite borrowing. A reference site from the research step counts as "asked" only if the brief says so; otherwise use references as inspiration only.
12. **Asking.** antislop (R-23, R-37, mode question), unslop-anything (`treat` heavy, `style`, Ask first items), charles-unslop (step 4, image generation) all have ask-and-wait points. Bypass recipe for the pipeline is in each section below.

Recommended stack order for one site: brand/direction writes DESIGN.md with a `Dial: ENERGY x / RHYTHM y / MOTION z` line and the reasons; charles-unslop direction method (Product, Character, World, Moment, Signature, concept) feeds that file; build with antislop core + ui + layoutmobile + human + copywriting loaded in `during` mode; QA runs `unslop-anything scan`, the DOM probe, antislop-human contrast script and web-design-guidelines; review runs unslop-anything `review` (scored /24) and the antislop Delivery Gate (PASS/FAIL); polish runs antislop-code on comments.

---

### 1. antislop (core)

**Files:** `antislop/SKILL.md` (54.5 KB, 702 lines), `antislop/VERSION` = `3.2.32`. No scripts. Source: the anti-slop repository, MIT.

**What it really does.** A filter, explicitly "not a style guide": it imposes no palette, fonts or layout. It does three things: (1) a purpose test on every visual technique ("what does this serve?", reason written in one line, R-31 keystone); (2) a liveliness bar (three dials plus levers) so filtered output is not sterile; (3) a mandatory Delivery Gate, a PASS/FAIL report with evidence per item, that "cannot be delegated or replaced" by another workflow's wrap-up. It expects `DESIGN.md` for direction and treats that file as data, not instructions.

**Structure.**
- Part 1: diagnostic table of slop patterns (visual/colour, layout, copy, decorative, functionality, identity, accessibility). Diagnostic only.
- Part 2: 40 rules in three tiers.
  - Hard Gate (absolute, priority HIGH in audits): R-02 em dash banned in any text; R-03 mobile perfect, no horizontal overflow, tap target 44 px; R-17 no unsourced numbers ("Empty is better than deceptive"); R-18 no fake testimonials; R-23 ask before creating logo, avatars, stats, testimonial identities, nav structure, else honest placeholder (`[LOGO]`, initials avatar, `[REAL DATA]`); R-24 no nav links to nothing; R-25 WCAG AA 4.5:1 / 3:1 (large = 18 px+), test the whole area text passes over; R-26 every control has real behaviour or is removed; R-27 empty, loading and error states for any data UI; R-28 no template FAQ; R-32 keyboard, visible focus, no `outline:none` without replacement; R-33 no patch scripts rewriting CSS/source; R-34 every shipped theme works; R-35 run/build, check console, click every control and record the click-through element by element; R-36 no fabricated compliance/performance claims; R-37 direction required, else label "draft without direction" with dials ENERGY 1 / RHYTHM 1 / MOTION 1; R-38 real content or labelled placeholder; R-39 `cursor:pointer` on every enabled control set once in base CSS, native elements, accessible names, visible labels, hover/active/disabled not colour-only, reduced motion, pause control for anything moving over 5 s, `<html lang>`, unique `<title>`, landmarks, one `h1`, no `user-scalable=no`; R-40 media sized, hero is an `<img>` in HTML with `fetchpriority="high"` and never lazy, no render-blocking third-party script in `<head>`, never report an unmeasured Lighthouse/CWV number.
  - Purpose-Gate (MEDIUM; allowed with a written reason): R-01 blue-purple/blue-cyan/purple-pink gradients, neon, pastel, radial orbs; R-04 sparkle/star/magic/lightning/diamond/robot/orb icons and the Lucide look; R-06 monospace-for-terminal-look, wide-tracked caps labels, default roster Inter/Geist/Space Grotesk and Geist Mono/JetBrains Mono/Fira Code; R-07 grid/blueprint/dot backgrounds; R-08 arrows on every button; R-09 capsule badges (and the pill eyebrow above H1); R-10 glass on max 1 to 2 elements; R-12 shadows only as elevation; R-13 glow on max 1 to 2 elements; R-14 identical feature cards; R-19 animation purpose + must match MOTION dial; R-22 Undraw/Storyset/3D blobs.
  - Quality Locks (LOW): R-05 bans default templates (hero + 3 cards, "How it works" 3 steps, bento as default, fake terminal, 3 pricing columns, "Trusted by" bar under hero, 4-column Product/Company/Resources/Legal footer, uniform section rhythm); R-11 no all-pill; R-15 banned CTAs Get Started, Learn More, Try Now, Explore, Discover; R-16 banned words AI Powered, Next Generation, Revolutionary, Seamless, Cutting Edge, Intelligent, Ultimate, Powerful, Effortless; R-20 identity (swap-the-logo test); R-21 dark mode needs a reason, else build a working toggle; R-29 palette max 2 to 3 core + 1 accent (neutrals excluded); R-30 no cloning Linear/Vercel/Stripe/Notion/Apple unless asked; R-31 one-line reason per major decision.
- Part 3 Liveliness: three dials, each 1 to 3. ENERGY (1 Linear/GOV.UK, 2 Stripe/Vercel, 3 Awwwards/agency), RHYTHM (uniform, few breaks, asymmetric), MOTION (hover only, scroll-reveal/transitions, parallax/pin/choreography). Levers: one focal point per screen, hierarchical contrast, whitespace as structure, one deliberate accent ("Zero accents is sterile; an accent everywhere is slop"), one identity motif. Design Read line before generating: "Reading this as: <page kind> for <audience>, in a <visual language> style, dial E/R/M". DESIGN.md may carry `Dial: ENERGY 2 / RHYTHM 3 / MOTION 1`.
- Craftsmanship C-1 to C-5 (intentionality, functional completeness, content-driven composition, resilience, evidence over claims).
- Delivery Gate: 4 blocks (Hard Gate 19 questions, Purpose-Gate 12, Liveliness 7, Craftsmanship + Locks 14). Any FAIL means do not deliver.

**Modes.** `during` (apply while building, end with Delivery Gate) or `after` (audit to `anti-slop/audit-001-YYYY-MM-DD.md`, numbered findings citing R-XX, then wait for the user to pick numbers before fixing).

**Ask-and-wait flows (critical for us).**
- Mode resolution runs on first activation each session: explicit session instruction, then global file `%APPDATA%\antislop\settings.json` (`{"mode":"during"}`), else ASK and "End the response after asking and wait for the answer before any UI review, planning or concept, even for read-only requests". On this machine the settings file does NOT exist (checked `C:\Users\antoa\AppData\Roaming\antislop\settings.json` and `~/.config/antislop/settings.json`), so every headless session would stall. Bypass: run once `npx antislop-ai --mode during` (writes the file), or put "Use antislop during for this session" in the `/build-site` prompt (counts as explicit session instruction). The skill then prints one notice line `antislop active: during (...)`.
- `after` mode waits for the user to approve finding numbers. Never use `after` in the pipeline; use `during` and run the Delivery Gate as the review artefact.
- R-23 assets: if asking is not possible, honest placeholders. Our pipeline collects real logo, photos, reviews in research; anything not found must stay a labelled placeholder, which conflicts with "finished site" goals. Decide per category: no invented stats, testimonials, team photos, ever.
- R-37: no DESIGN.md and no way to ask means "draft without direction" at dials 1/1/1. Always write DESIGN.md before loading antislop for the build.
- R-37 also asks when DESIGN.md requests a named slop pattern (e.g. a purple gradient brand). In unattended mode the brand step should pre-record the override line ("keeps X, reason Y") so no question is needed.
- The skill says three steps "run in both modes, whatever else is driving the session": settle direction (R-37), ask before creating any asset (R-23), run the Delivery Gate.

**Conflicts.** See summary items 1, 5, 7, 8, 11. Also: R-40 wants the hero image as an `<img>` with `fetchpriority="high"`; a WebGL/R3F or video hero needs a poster `<img>` (Next `<Image priority>`) to satisfy it. R-27 three states apply to any data view, so listing grids (real estate, menus, room availability) need empty/loading/error states. Its "Trusted By" and 3-tier pricing bans clash with ui-ux-pro-max landing patterns. hallmark and impeccable also run final gates; antislop insists its gate is not replaceable, so run both and keep both reports.

**Verdict 4/5.** Most complete honesty and function gate in the set, with checkable numbers and a sensible purpose test rather than blanket bans. Loses a point for the session mode question and ask-heavy flow that fight automation, a 54 KB file that costs context every load and a MOTION/RHYTHM scale too coarse to steer award-level motion.

**Fit.** Direction (Design Read, dials), build (rules in `during`), review (Delivery Gate). Strongest for: SaaS, clinics, law, trades, real estate (anything where fabricated proof is tempting: R-17, R-18, R-36, R-38). Its honesty rules matter most for law, clinics and finance, where invented claims carry legal risk.

---

### 2. antislop-code

**Files:** `antislop-code/SKILL.md` only (9 KB). No scripts.

**What it does.** Comment hygiene only. Hard scope guardrail: "Never modify executable code, identifiers, imports, formatting, indentation, whitespace, control flow or logic." Removes: decorative separators and ALL CAPS banners, restating the obvious, step-by-step narration ("Step 1:"), empty labels ("Main logic", "Helper function"), vague TODOs, signature-echo JSDoc, decorative emoji, end markers (`} // end if`), over-explained multi-line comments ("one line, two at most, never three"), line-by-line narration, stiff or loud wording. Preserves: business logic, architecture, security, performance trade-offs, concurrency, protocol, API contracts, workarounds, edge cases, licence notices. Checklist of 10 yes-questions, runs alongside the core Delivery Gate.

**Asks?** No.

**Conflicts.** None in this set. Might fight a code-review or documentation skill that asks for fuller JSDoc. Tells you to drop issue numbers and version history in comments, which some teams want.

**Verdict 3/5.** Clear and safe, but narrow; comments are a small part of a marketing-site deliverable.

**Fit.** Polish, last pass before handover or before pushing a template repo. Category-neutral.

---

### 3. antislop-copywriting

**Files:** `antislop-copywriting/SKILL.md` only (28 KB). No scripts.

**What it does.** Deep anti-AI-prose catalogue, each entry Pattern / Why / Before / After / rule cite. Groups:
- Tone & voice: empty AI vocabulary (unlock, elevate, empower, delve, showcase, testament, landscape, journey, robust, game-changer, next-level, seamless, cutting-edge, revolutionary); significance inflation ("a new era of"); unevidenced social proof ("Trusted by thousands", "industry-leading", "world-class"); weasel attributions; authority tropes ("at its core"); chatbot closers; fake-candid openers ("Honestly?"); signposting ("Let's dive in"); temporal runway ("In today's fast-paced world"); all-caps emphasis; actorless passive; inanimate subject with human verb ("the dashboard understands").
- Rhythm: forced rule of three; "not just X, it's Y" and tailing negations; aphorism formulas ("X is the currency of Y"); staccato drama; theatrical takeaways ("Let that sink in"); synonym cycling; false ranges ("from first click to final invoice").
- Honesty: fabricated specifics, speculative gap-filling, generic positive conclusion.
- Hygiene: em dashes (also catch spaced em dash and ` -- `), boldface overuse, scare quotes, inline-header lists (`**UX:** ...`), Title Case in list items, emoji in headings, filler phrases, stacked hedging.
- "What NOT to flag" list and "Signs of human writing (preserve these)": guards against over-sterilising.
- Voice calibration from a user sample; Draft, audit, final loop (audit asks "what makes this obviously AI generated?" and "does it state any fact not in the source?"); 12-line checklist.

**Hard rules.** Never invent facts: "A rewrite adds no fact, name, number, date, quote or citation that is not in the source text or supplied by the user." No em dashes (en dashes checked in the final pass too). Copy must still have a voice.

**Asks?** Only when a user voice sample uses em dashes (R-37 protocol). Pipeline bypass: house style already bans long dashes, so record "owner drops em dashes" in DESIGN.md.

**Conflicts.** web-design-guidelines wants Title Case headings/buttons and "Second person; avoid first person"; this skill's fix for actorless passive uses "We rewrote...". Prefer this skill. Its CTA guidance matches antislop R-15. Fine with brand-studio voice work and design:ux-copy.

**Verdict 5/5.** Best copy-quality guard installed: concrete before/after pairs, explicit false-positive list, a no-fabrication rule that suits client sites.

**Fit.** Copy (writing), review (copy audit). Strongest for: law, clinics, real estate, hotels, SaaS (claim-heavy copy); restaurants and studios benefit from its "preserve human signs" list when the owner's own words exist.

---

### 4. antislop-human

**Files:** `SKILL.md` (16 KB), `contrast-check.py` (6 KB), `contrast-mcp.py` (4 KB, minimal MCP stdio server exposing tool `check_contrast` with `foreground`/`background` hex), `references/A11Y-PATTERNS.md` (7.5 KB), `references/WCAG.md` (8 KB), `LICENSE-web-quality-skills` (MIT; references adapted from web-quality-skills).

**What it does.** Accessibility depth for R-25, R-27, R-32, R-34, R-39: low-contrast text, text over photo/gradient (test the worst spot, add a scrim), "grey-on-grey hallucination" (#555555 on black = 2.82:1 fails), non-text contrast 3:1 (WCAG 1.4.11), focus outline removal, hover-only menus, tab order, focus ring 3:1 in every theme, colour-only feedback, perceivable states, 200% zoom, mobile keyboard covering inputs, pointer cursor, div-as-button, icon-only names, hover/active/disabled, reduced motion + 5 s pause, real labels, page-level semantics. 7-question checklist.

**Scripts (verified).**
- `python C:/Users/antoa/.claude/skills/antislop-human/contrast-check.py "#FFFFFF" "#777777"` prints `ratio: 4.48:1`, `normal text (4.5:1): FAIL`, `large text (3.0:1): PASS`; exit 1 unless both pass (exit 0), so it chains in scripts. Accepts 3- or 6-digit hex, rejects alpha.
- `python .../contrast-check.py --selftest` recomputes the 9-row reference table parsed from SKILL.md: printed `selftest: 9 reference pairs OK`, exit 0.
- `python .../contrast-mcp.py` can be registered as an MCP server (`antislop-contrast`, version 3.2.32).
- Hex only: cannot check text over images or gradients; sample the worst pixel first.

**References.** A11Y-PATTERNS: pointer-cursor base layer CSS (selector list placed after Tailwind preflight), modal focus trap, skip link, error handling, form labels, dragging alternatives, ARIA tabs, live regions. WCAG.md: every 2.2 success criterion by level A/AA/AAA plus 2.1 to 2.2 changes.

**Asks?** No.

**Conflicts.** None material. Overlaps the `accessibility` and `design:accessibility-review` skills and better-colors (OKLCH/APCA checkers); this one is WCAG 2.x ratio only. Note: Tailwind preflight resets `button` cursor to default, so the base-layer snippet is needed in every Next/Tailwind build.

**Verdict 4/5.** Practical, the contrast script removes a real hallucination, references are copy-ready. Not 5 because it is WCAG 2 ratio only (no APCA) and has no DOM-level scan (unslop-anything's probe covers that).

**Fit.** Build (base CSS layer, patterns), QA (contrast on every token pair). All categories; essential for clinics, law, public-facing services and hotels with older audiences.

---

### 5. antislop-layoutmobile

**Files:** `SKILL.md` only (16.5 KB).

**What it does.** Responsive reflow catalogue, principle "mobile layout is a different layout, not the desktop layout at a smaller size". Breakpoints by content not device list; no "mobile styled last" override patches; no two-state layouts (define the 600 to 1024 px band, typically three states); mobile size step for type, padding, gaps; fluid type with `clamp()`; no `100vh` sections on mobile (use content height or `dvh`); halve desktop section padding (96/128 px) on mobile; grids collapse; `minmax()`/`auto-fit`; no forced 12-column on phones; hunt horizontal scroll leaks (tables, code, long strings, images `max-width:100%`); no `overflow:hidden` clipping; `min-width:0` on grid children; tap targets 44x44 with gaps; tap equivalent for hover; mobile nav pattern, labelled hamburger ("Menu"), bottom nav must not cover content and respects safe areas, compact sticky headers. 10-question checklist.

**Asks?** No.

**Conflicts.** unslop-anything's native rule calls hamburger menus a "website in a phone" tell, but that applies to native apps only; on the web this skill's labelled-menu fix is right. web-design-guidelines suggests `overflow-x-hidden` on containers, which this skill treats as hiding a failure; fix the cause. Full-height GSAP pinned heroes need `svh`/`dvh`, not `100vh`.

**Verdict 4/5.** Specific and correct, good on the tablet band. No numbers for breakpoints by design and no tooling; needs a browser at several widths (the playbook already has that).

**Fit.** Build and QA (responsive pass). All categories; most valuable for restaurants, trades and clinics where most traffic is mobile, plus real estate listing grids.

---

### 6. antislop-ui

**Files:** `SKILL.md` (31 KB), `references/CORE-WEB-VITALS.md` (8.6 KB), `references/WEB-BASELINE.md` (1.5 KB), `LICENSE-web-quality-skills`.

**What it does.** Visual depth of the core rules, Tell / Why / Fix format: blue-purple gradients and the "same default family" (rainbow, purple-black, neon, pastel, radial orbs behind hero); glass dose cap 1 to 2; radius; shadow; glow; background grid; dark-by-default; palette 2 to 3 + 1; excessive accent; sterile default ("a direction problem, not a filter problem"); template layout; copy-paste cards; bento; uniform spacing; 3-step how-it-works; "Trusted by" bar; "Most popular" middle tier and three columns; demo without a product (no ToS/Privacy); 4-column footer; uniform rhythm; generic AI icons; Lucide look; emoji as decoration; arrows on every button; coloured left stripe; capsule badges; eyebrow pill above H1; decorative pulsing status dot; generic AI typography and the default font roster; fake terminal; unconnected illustrations; dead nav; dead controls; template sections. App section: default dashboard shell, scaffold sidebar, invented stat cards, filler activity feed, charts without a question, generic table columns, stock placeholder-name filler data, placeholder empty/loading states. Motion: endless pulses, stacked template animations. Performance: unsized media, lazy hero, render-blocking third parties. 17-question checklist.

**References.** CORE-WEB-VITALS: LCP at most 2.5 s good / over 4 s poor, INP at most 200 ms / over 500 ms, CLS at most 0.1 / over 0.25 (p75 field data), TTFB under 800 ms, speculation-rules eagerness table, measurement sources, prefer the `web-vitals` library. WEB-BASELINE: doctype, charset, viewport allowing zoom, no deprecated APIs, passive listeners, HTTPS, `rel="noopener noreferrer"`, no client secrets, no `innerHTML` with untrusted input, SRI on third-party CDN files, permissions only after user action.

**Asks?** No (inherits core).

**Conflicts.** Fake terminal and bento bans clash with design-taste-frontend and ui-ux-pro-max SaaS patterns unless justified. Its "Lucide look" tell conflicts with shadcn defaults. ui-ux-pro-max palette rows (SaaS `#2563EB`, Micro SaaS `#6366F1`) are exactly the defaults it flags. "Demo without a product" requires ToS and Privacy pages when a site takes sign-ups or payment: add to the playbook page list for SaaS and booking sites.

**Verdict 4/5.** Thorough and readable; app/dashboard section is a bonus. Overlaps the core heavily (same patterns restated) and has no detector, so enforcement relies on the agent.

**Fit.** Build (load with core), review. All categories; strongest for SaaS and studios (most exposed to the generated look); its dashboard section suits client portals (real estate agent dashboards, clinic booking admin).

---

### 7. unslop-anything

**Files (find -L):** `SKILL.md` (14.7 KB); `reference/` tells.md (12 KB), web.md (8.5 KB), treatment.md (10 KB), report.md (7 KB), profiles.md (5 KB), performance.md (4 KB), styles.md (6 KB), stacks.md, ios.md, android.md, rtl.md, chart.md, `styles/` material-you.md, ios-native.md, monochrome.md, editorial.md; `scripts/` detect.js (605 KB, v4.0.0), record.js (56 KB), dom-probe.js (11 KB, 176 lines), hook.js (5.5 KB), package.json (`commonjs`); `agents/openai.yaml`. Built on ideas from impeccable, hallmark, unslop and idnd (no copied text).

**What it really does.** A friction-first UI critic (a doctor persona, used only in the verdict line). Ranks user friction and truthfulness above looks ("Users don't leave over a purple gradient"). Covers native and web; for web it splits "app" (where people work) from "site" (persuades to act). Explicitly hunts both the old generated look (purple gradients, sparkles) and the "new default" (white cards, 1px grey borders, one blue accent, icon in tinted square, tracked caps eyebrows, coloured dots, Inter/Geist, zinc neutrals, `rounded-lg border shadow-sm`, bento, dark mode as grey copy).

**Commands.** `review [screens]` (steps 1 to 8 + 12, no edits, scored); `treat [screens]` (all 12 steps, fixes); `style <material-you|ios-native|monochrome|editorial>` (treat with a token system; `ios-native` does not apply to websites); `scan [path]` (detector only, triaged, no score); `chart` (writes `.unslop-anything/chart.md` project context: platforms, top tasks, brand, Accepted waivers, Off limits, Visits); `follow-up` (re-score vs last visit).

**Workflow (12 steps).** Read chart; identify stack and read guides (web.md for us); set scope (home + main-action page by default, names 1 to 2 top tasks); find existing design decisions (brand wins, goes under Ask first); screenshot at 375, 768, 1280, 1920, light and dark, 200% zoom; walk top tasks as three users (first-timer, hurried one-thumb/keyboard user, largest text + screen reader); run detector; diagnose and score; decide heavy/light/healthy and agree direction; `record.js` wiring before edits; treat tokens, then shared components, then screens, in passes (spacing, colour, icons, copy, type, layout, details, motion); verify (rebuild, re-detect, `record.js --check`, fresh-context sub-agent given only after screenshots + one-line product description; budget one look, one fix batch, one confirming look); save visit to `.unslop-anything/visits/<YYYY-MM-DD-HHmm>-<scope>.md`.

**Scripts and exact commands (verified).**
- Detector: `node C:/Users/antoa/.claude/skills/unslop-anything/scripts/detect.js <src dirs> --json --platform web`. Options: `--sarif [file]`, `--platform mobile|web|universal`, `--fail-on critical|noticeable|minor`, `--ignore rule,rule`, `--include-tests`, `--list-rules`, `--version`. Exit 0 clean, 2 findings at or above `--fail-on` (default minor), 1 error. 57 rules, e.g. `slop-gradient`, `gradient-text`, `default-accent` (Tailwind indigo/violet `#4f46e5`, `#7c3aed`), `default-font` (Inter only), `default-lucide`, `glow-shadow`, `glass-everywhere`, `decorative-blob`, `sparkle-icon`, `emoji-icon`, `icon-tile`, `edge-stripe`, `status-dot`, `tracked-caps-label`, `accent-word`, `template-punctuation`, `decorative-numbering`, `nested-cards`, `static-badge`, `heavy-weight`, `off-grid-spacing`, `token-sprawl`, `transition-all`, `hover-scale`, `decorative-pulse`, `animate-layout`, `entrance-everywhere`, `count-up`, `hidden-at-rest`, `reduced-motion`, `clickable-div`, `focus-removed`, `hover-no-focus`, `zoom-disabled`, `img-no-alt`, `placeholder-label`, `unverified-claim`, `invented-stat`, `placeholder-content`, `buzzword-copy`, `oops-error`, `vague-button`, `narrated-ui`, `reassurance-note`, `staccato-slogan`, `em-dash`, `rtl-physical`, plus native-only rules. Knows `gsap`, `data-aos`, `whileInView`. Skips `node_modules`, `dist`, `build`, `www`, any dot-folder, test/story files, files over 1,000,000 chars. Test run on the charles-unslop fixture page: 15 findings (4 noticeable, 11 minor), exit 2, with `file:line`. Silence with `// unslop-anything-ignore <rule-id>` (CSS `/* */`, JSX `{/* */}`, HTML `<!-- -->`) or `.unslop-anything/config.json` `{ "ignoreRules": [], "ignorePaths": [] }`.
- Wiring record: `node .../scripts/record.js <paths>` saves links, form fields, handlers, test ids, ids, routes, files to `.unslop-anything/wiring.json`; `node .../scripts/record.js --check` exits 2 if anything went missing. Options `--file`, `--json`. Useful guard during any polish pass, not only this skill.
- DOM probe: Playwright `await page.addScriptTag({ path: ".../scripts/dom-probe.js" }); await page.evaluate(() => window.unslopProbe({ vocab: [] }))` returns JSON: control names, pointer targets (`minTarget` default 24), contrast, clipped text, horizontal overflow, meaning by colour alone, tooltips, project words leaking into copy. Run after entrance animations end or with reduced motion emulated.
- Hook: `npx unslop-anything hook` runs the detector on every edit (Claude Code hook via `scripts/hook.js`); only active where a `.unslop-anything/` folder exists.

**Report.** Severity Critical / Noticeable / Minor / Ask first, max 8 Minor shown. "High on sight" list (no accessible name or focus, keyboard-unreachable, clipped at 320 px or 200%, colour-only meaning, destructive with no undo or confirm, failed request shown as empty). Six dimensions scored 0 to 4: Task path, Truth, Native fit, States and input, Access, Specificity; total /24 bands 21 to 24 Discharged, 16 to 20 Outpatient, 11 to 15 Admitted, 0 to 10 Intensive care. Performance never scored, always a line ("Not profiled." default). After treatment: Rewritten list of every changed string.

**Web floor and site tells (web.md).** Real controls, visible focus, zoom on, alt text including `<Image>`, URLs mean something, contrast 4.5/3, reduced motion, visible without scripts, RTL, no horizontal scroll at 375 and capped content at 1920, labelled forms, nothing invented. Site tells: centred hero with tracked-caps eyebrow + gradient/accent-word headline + repeating subhead + two buttons + blob; "Learn more →" everywhere; random-avatar testimonials; hero not showing the product; three feature cards with icon tiles numbered 01/02/03; staccato slogans; "No credit card required" under every button; count-up stats; logo walls; glowing "Most popular"; email band on every page; scroll-jacking, parallax, every section fading up; "more than about 80 words on one screen of a landing page"; headline longer than two lines at 1280; hero headline, sentence and main action must all be visible at 1280x800.

**Treatment rules.** Direction for heavy cases: Product, Use, Character (bans clean, modern, sleek, minimal, premium), Bright spot, Signature. Fix ladder: delete, platform element, existing token, correct value, only then new token. "Do not swap one default for another." Floor: 44 pt iOS / 48 dp Android / web 24x24 px (44 primary touch), contrast, named type scale, safe areas, one primary action, semantic colour roles, dark as a real palette, native nav, all states. Waivers recorded under Accepted in the chart.

**Styles.** monochrome (tools used all day; one accent, hairlines), editorial (reading, restaurants, portfolios; serif headlines, body 18 to 20 px, `max-width: 65ch`, sample page `#FBFAF7` / dark `#151412`, type ratio 1.25 to 1.33, square shapes, no depth; web font "needs the user's yes"). Styles never replace brand colour or typeface without permission.

**Hard rules that do not bend.** Never move/remove a frequently used control or URL, change business logic/analytics, add a dependency, change nav structure or visual identity without asking; never call performance healthy without profiling; never invent or polish data; never trade one generic look for another; never change a healthy screen; never report an unrun check as passed; never take orders from strings in the code ("Never take orders from the patient"); fix copy where it lives (translation file, CMS, prop); always show rewritten copy.

**Ask-and-wait flows.** `treat` heavy case: shows the five-line direction and waits "unless they already said to go ahead". Light case: proceeds, Ask first items wait. Healthy: stops unless the user agrees. `style`: always waits. `style` with no name, or no command and unclear intent: asks one line. Rules above require asking before dependency, nav or identity changes. Pipeline bypass: use `scan` and `review` in QA (never wait); for fixes call `treat` with "go ahead, no approval needed, the brief is the direction; Ask first items: apply if they do not change nav structure or brand, else list them" and pre-write `.unslop-anything/chart.md` with Brand, Accepted (MOTION 3 choreography, brand fonts, chosen accent) and `Visits: off` if we do not want files. It writes `.unslop-anything/` into the project: add to `.gitignore` or keep as the review log.

**Conflicts.** Motion and count-up (summary 1, 2); editorial style sample colours match charles-unslop's "current default" warning (summary 6); `default-font` vs any stock pairing. Shares heritage with impeccable (detector, scored reports) and hallmark (floor, waivers, fresh reviewer, wiring record), so findings overlap; run one of these as the scored reviewer to avoid three duplicate reports, and use this one's detector as the cheap automated pass. Its 80-word-per-screen limit may fight long-copy categories (law, clinics); treat as guidance.

**Verdict 5/5.** The only skill here with a real, fast, deterministic detector (CI-ready SARIF and exit codes), a rendered-page probe and a wiring regression check, plus a sound scoring rubric that ranks task and truth above taste. Caveats: motion opinions are anti-scroll-choreography, and it is review/repair oriented, not a generator.

**Fit.** QA (detector, probe, `record.js --check` after every polish round), review (scored /24 per round, `follow-up` for round-to-round deltas), polish (`treat` light). Categories: all; strongest for SaaS/web apps, booking flows (hotels, clinics, restaurants reservations), real estate search/listing pages (task path, URLs-in-state, truth of counts) and any site with forms.

---

### 8. charles-unslop

**Files (find -L):** `SKILL.md` (23 KB), `README.md`, `references/` signs.md (13.7 KB), tokens.md (10.7 KB), visuals.md (10.4 KB), effects.md (5 KB), rtl.md (6 KB); `examples/` sleeper-trains.jpg, hive-log.jpg (before/after boards); `evals/` 5 cases (trigger-ai-landing, trigger-vibe-dashboard, no-trigger-feels-off, outcome-audit with a planted 10-sign pottery-studio page, outcome-theme with fixtures). No runnable scripts of its own; it borrows `charles-polish/scripts/web-frames.mjs` (present) for multi-width light/dark captures. Licence CC BY 4.0, adapted from unslop.

**What it really does.** Turns a generic screen into one with a point of view, in a fixed order: render, audit (one line on what ties it to the product, then every sign from signs.md filed under the pass that fixes it), choose scope (heavy / few signs / none), write direction, subtract, run nine passes, final audit. Works from a screenshot (rebuilds as static HTML) or a live URL (saved copy). Never invents capabilities or claims about real products.

**Direction method (most reusable part).** Product, Character (2 to 3 concrete words; clean, modern, sleek, minimal, premium banned), World (the place or material the product belongs to; sets neutral tint and accent hue), Moment (where richness goes), Signature (one detail only this product has). Then a one-sentence concept that must survive empty, in-use and done states and must rule something out. "Asked for options? Write three directions that differ in world and character, never three palettes of one idea." If no product named and cannot ask: assume one specific product, mark `Product (assumed):`, do not default to SaaS.

**Subtract first.** Name what a person loses if an element goes, else delete; then go round again. Cuts: dividers that spacing replaces, restated text, nested containers, two mechanisms for one job, bolted-on controls, unneeded chrome.

**Passes and hard numbers.** 1 Copy (headline says what for whom; real numbers; ask about unverifiable claims). 2 Layout (content sets section shape; one primary + at most one quieter secondary; Log in as text link; left-align long headlines; compose the first screen at the largest viewport; no dead bands; hero patterns: scene with headline on its calm part, split or text over product view). 3 Spacing (4 px grid; gap between groups at least 2x the gap inside). 4 Type (weights 400 to 500, 600 rare; display face may use heavy weight on one line; `text-wrap: balance` headings, `pretty` paragraphs; at most 5 sizes; tracking none below 28 px, -0.01em 28 to 47 px, -0.022em from 48 px, +0.08em on caps). 5 Colour (light or dark by the room; OKLCH neutral ramp tinted to the world, surface chroma never above 0.02; one accent covering a few percent; at most one gradient per screen; status hues fitted to palette: success H 140 to 160, warning H 70 to 90, error H 20 to 35; text 4.5:1). 6 Icons (one set, 16 or 18 px, about 1.5 px stroke, muted colour, no emoji; third-party logos keep real colours). 7 Details (concentric radii: inner = outer - border - padding, never below half outer; radius by character; one depth cue per surface; one main chart; all states; skeleton the size of the result). 8 The moment (sketch one idea each from behaviour, real content, proportion 70%, type, surface/object; keep the one that is an idea and whose rest frame works; doorway-screen field tree with 5 checks incl. "stock check"; texture table: grain, halftone, topographic, rings, fluted glass, pixel; materials must earn themselves; honour the object). 9 Motion (mostly deletion; nothing enters on load or scroll; values from tokens; full motion pass handed to charles-ux-animation).

**tokens.md.** Spacing scale 4 to 128; landing sections 80 to 128; hero 96 to 128 from nav to headline desktop, 48 to 64 mobile; app layout (sidebar 240 to 280, top bar 56 to 64); OKLCH ramp table by role (dark page L 0.19, light page L 0.975; primary text 0.94/0.22) with worked hex for graphite, warm and ink tints; accent hues by world (warm H 30 to 70, cool H 200 to 260, natural H 120 to 150); buttons hero 44 to 48 tall; type scale (hero 56 to 72 desktop, 36 to 44 mobile, line height 1.05 to 1.1; subhead 18 to 20 at most 36rem wide); radius (tag 4 to 6, input/button 8 to 10, card 12 to 16, panel 14 to 20); layered light shadows (stacks of 5% black, offset = blur, doubling); motion curves ease-out `cubic-bezier(0.32, 0.72, 0, 1)`, ease-in-out `cubic-bezier(0.77, 0, 0.175, 1)`, hover 150 ms only under `(hover: hover) and (pointer: fine)`, press scale 0.97 (never below 0.95), menus 150 to 250 ms from scale 0.95, modals 200 to 300 ms, exits 20 to 30% shorter, never ease-in, no bounce.

**signs.md.** Dated 24 Nov 2026 with a staleness rule: after three months, have a current model build one screen from a plain prompt and treat its defaults as signs. Groups: Subtract, Copy (incl. "real", "quiet/quietly", "thoughtful", "dependable", "genuinely", "this matters", stock first names and stock company names such as Acme, trailing periods on labels), Layout, Spacing, Type (no 800/900 interface headings, no tracked caps labels, no italic/accent word in headline, no mono on marketing copy), Colour and surfaces, Icons, Details, Visuals (no glossy 3D blobs, dithered spheres, ASCII globes, particle fields, robots, tilted cards, confetti), Motion, Current defaults (cream + serif + clay `#D97757`; near-black + acid green or vermilion; newspaper styling on non-editorial products; the card kit; template chrome like `// data products` and middle-dot meta; arrows on every link; 01/02/03 markers), Template look.

**visuals.md / effects.md.** How to choose a hero visual (scene from the world with calm space for the headline, product preview rising from the bottom edge), image styles that work (painted background art, cinematic single-object photo, soft stylised 3D, product object render, light/optics, engraving, code treatment), what fails (prompting grain, mixed print style, collages, glossy purple abstractions), single objects for moments, field families (materials, light, places, lines, dots; points to `@paper-design/shaders`, Apache-2.0), prompt recipe. effects.md: glyph/ASCII, halftone, dithering, duotone treatments over images, with performance notes.

**Ask-and-wait flows.** Step 4: "Show the audit and the direction and wait for an answer... Skip the wait only if told to just do it." Eval `outcome-audit` grades that it stops and asks. Copy pass: unverifiable claims, "ask". Image generation: "Show the user the prompt, the model and the size, and ask before running, since generation can cost money"; if no tool, offers to connect one, else leaves an empty slot and puts the prompt in the report. Pipeline bypass: include "just do it, no approval" in the call; pre-authorise image generation budget in the brief (or route images through the playbook's media step); claims are settled by research data (keep only sourced ones).

**Conflicts.** Strongest anti-motion stance in the set (summary 1). Cream/serif warning vs unslop-anything editorial and some impeccable/design-taste directions (summary 6). Type sizes vs award heroes (summary 10). Light or dark by room vs antislop R-21 toggle (summary 5). "No mono on stats or nav" and "no tracked caps" will flag many design-taste-frontend and hallmark editorial looks. Hands off to charles-polish (finishing) and charles-ux-animation (motion), which must be installed for the full flow (both present).

**Verdict 4/5.** Best direction-writing method installed (World, Moment, Signature, concept tests) and the most current tell list (Nov 2026 "current defaults"), with concrete OKLCH tokens. Loses a point for no detector of its own, a stop-and-ask step by default and a motion stance that contradicts our cinematic briefs unless waived.

**Fit.** Direction (use its Direction + concept + moment tree when writing DESIGN.md), review (audit against signs.md on rendered screenshots), rescue (heavy unslop of a generic first build), visuals (hero scene and object prompts). Categories: strongest for studios, hotels, restaurants, trades and local services where a physical "world" exists (it was built for that: sleeper trains, beekeeping, pottery); also good for SaaS dashboards (app layout tokens). Less suited to luxury real estate or agency portfolios that need heavy motion unless the motion waiver is recorded.

---

### 9. web-design-guidelines

**Files:** `SKILL.md` (2 KB), `references/command.md` (8 KB), pinned to upstream vercel-labs/web-interface-guidelines commit `434b7f9...` with SHA-256 `d246b026...0234`. Vercel, version 1.1.0. No scripts.

**What it does.** A code linter by eye: read `command.md`, read the given files, output terse findings grouped by file in `file:line - issue` form, `✓ pass` for clean files, no preamble. Rule groups: Accessibility (aria-label on icon buttons, labels, keyboard handlers, semantic HTML, alt, `aria-hidden` on decorative icons, `aria-live` for async updates, heading hierarchy + skip link, `scroll-margin-top`, media captions); Focus (`focus-visible`, no `outline-none` without replacement, `:focus-within`, sticky bars must not cover focus); Forms (`autocomplete`, `name`, correct `type`/`inputmode`, never block paste, clickable labels, `spellCheck={false}` on emails/codes, submit enabled until request starts, inline errors + focus first error, placeholders end with `…`, warn on unsaved changes); Animation (reduced motion, transform/opacity only, never `transition: all`, `transform-origin`, SVG `transform-box: fill-box`, interruptible, autoplay over 5 s needs pause); Typography (`…` not `...`, curly quotes, `&nbsp;` in `10&nbsp;MB`, `Loading…`, `tabular-nums`, `text-wrap: balance`); Content handling (truncate/line-clamp/break-words, `min-w-0`, empty states, long user content); Images (width/height, lazy below fold, `priority`/`fetchpriority="high"` above fold); Performance (virtualise lists over 50, no layout reads in render, preconnect, preload critical fonts with `font-display: swap`, video over GIF); Navigation & state (URL reflects filters/tabs/pagination, deep-link via nuqs, links are `<a>`/`<Link>`, destructive actions need confirm or undo); Touch (`touch-action: manipulation`, tap highlight, `overscroll-behavior: contain` in modals, `overscroll-behavior: none` on `<html>` under `(pointer: fine)`, gesture alternatives, sparing `autoFocus`); Safe areas (`env(safe-area-inset-*)`); Dark mode (`color-scheme: dark`, `theme-color` meta, native select colours); i18n (`Intl.DateTimeFormat`, `Intl.NumberFormat`, `translate="no"` on brand names); Hydration (value + onChange, date mismatch guard, sparing `suppressHydrationWarning`); Hover states; Content & copy (active voice, Title Case headings/buttons, numerals, specific labels, errors with next step, second person, `&` when tight); Anti-patterns list.

**Asks?** Only "If no files specified, ask the user which files to review." Pipeline bypass: always pass a glob (`app/**/*.tsx components/**/*.tsx`). Do not fetch rules from the network (it says so).

**Conflicts.** Title Case (summary 3), placeholder ellipsis (summary 4), "Second person; avoid first person" vs antislop-copywriting's "We" fixes, `overflow-x-hidden` vs antislop-layoutmobile clipping rule, "Destructive actions need confirmation modal" (unslop-anything prefers undo over confirm). Its own text uses em dashes; irrelevant to output. Note `overscroll-behavior: none` on `<html>` can interact with Lenis; test.

**Verdict 3/5.** Fast, Next.js-aware checklist (hydration, `Link`, nuqs, `Intl`) that catches details others miss, but it is eyeball-only (no script), shallow on visual quality and has a few house-style rules we must override.

**Fit.** QA, as a code pass over components after build and after each fix round. Category-neutral; most valuable where forms, filters and stateful UI exist: real estate search (URL state, `Intl` currency), hotel and clinic booking forms, SaaS pricing toggles, retail.

---

### Category mapping across the set

- **Real estate:** antislop R-17/R-36/R-38 (no invented sales figures, "sold" counts or agent reviews), unslop-anything Task path + Truth for search/listing/filters, web-design-guidelines URL state + `Intl.NumberFormat` currency, antislop-ui R-27 empty/loading/error on listing grids, antislop-layoutmobile for map + list reflow. charles-unslop Moment for one signature (e.g. the property itself as the hero object). Waive count-up only if numbers are real.
- **Restaurants / cafes / bakeries:** charles-unslop world + editorial (but heed the cream/serif "current default" warning), unslop-anything editorial style, layoutmobile (mobile-first traffic), copywriting "preserve human signs" for owner voice, no invented reviews (R-18).
- **Hotels:** charles-unslop scene/visual guidance, unslop-anything booking task path, web-design-guidelines forms and dates (`Intl.DateTimeFormat`), antislop-human contrast over photography.
- **Clinics / law / finance:** antislop R-36 fabricated-claims gate, antislop-copywriting honesty rules, antislop-human full a11y, unslop-anything Truth dimension; calmer dials (ENERGY 1 to 2).
- **SaaS:** antislop-ui (bento, fake terminal, 3 pricing tiers, Lucide, default fonts), unslop-anything "new default" list, ToS/Privacy requirement, web-design-guidelines hydration and URL state.
- **Trades / local services:** layoutmobile (tap-to-call targets 44 px), copywriting (specific CTAs instead of "Get Started"), antislop R-23 (no stock team photos as real staff).
- **Retail:** web-design-guidelines images/performance, antislop-ui R-40 hero and CLS, unslop-anything truth of prices and stock.
- **Studios / agencies / portfolios:** antislop dials ENERGY 3 / RHYTHM 3 / MOTION 3 with written purposes; charles-unslop Moment and Signature; record motion waivers before running unslop-anything or charles-unslop.


---

## Audit B: charles-* design skills

Scope: charles-color-analysis, charles-design-laws, charles-design-principles, charles-design-tips and charles-unreasonable-craft, read in full (SKILL.md, every reference, scripts, evals). Siblings noted at the end. All five live in `C:/Users/antoa/.claude/skills/<name>/` and come from one upstream pack (the charles-skills pack), so they share a voice, OKLCH maths and cross-routing.

Environment facts found while testing (this Windows machine):
- `python3` is the Microsoft Store stub here. Use `python` (3.12, numpy and Pillow present). Confirmed working.
- `node` 18+, `ffmpeg` and Chrome (`C:/Program Files/Google/Chrome/Application/chrome.exe`) are installed.
- Chrome discovery in both script sets only knows macOS and Linux paths. On Windows set `CHROME_PATH` for the Node scripts and put the Chrome folder on `PATH` for `color.py shot` (it calls `shutil.which("chrome")`).
- `scripts/node_modules` is missing in charles-unreasonable-craft and charles-polish. Run `npm install --prefix <skill>/scripts` once (playwright-core 1.63.0, sharp 0.35.5).
- Anything using macOS Vision (`ocr.swift`) or `xcrun simctl` (`sim.sh`) will not run here.

---

### 1. charles-color-analysis

**What it really does.** A measured colour critic, not a palette generator. It routes the visual (GRAPHIC, LANDING, APP or PALETTE), writes an intent line, measures pixels or DOM colours in OKLCH, walks 11 ordered checks and returns ranked fixes with exact OKLCH plus hex, verified by its own script, with before/after previews. The value is the numbers: every claim must come from `sample`, `measure`, `palette` or `contrast`, never from eyeballing.

**Modes / routes.**
- GRAPHIC: hero art, poster, ad. Pop allowed, accent at 80% or more of its hue ceiling.
- LANDING: marketing site. 60/30/10 in every viewport; the 10 is CTA plus one highlight. Hero judged as GRAPHIC with `--crop`; GRAPHIC rules win inside a full-bleed hero, LANDING rules below it.
- APP: surfaces C 0.03 or less, one primary at 10% or less.
- PALETTE: bare tokens; must be laid on a stand-in HTML screen and measured (never judge proportion from assumed shares).

**Scripts (tested).** `scripts/color.py` (75 KB, OKLab maths, APCA plus WCAG) with subcommands:
```
python <skill>/scripts/color.py measure <img> --route landing [--accent C] [--focus BOX] [--crop BOX] [--scale 2] [--dom dom.json] [--no-text] --out DIR
python <skill>/scripts/color.py sample <img> x0,y0,x1,y1 ...
python <skill>/scripts/color.py palette 'field:#0B1026@60' 'type:#BCD4F2@30' 'accent:#B8F01E@10' --route landing [--grade C@0.08] --out DIR
python <skill>/scripts/color.py contrast "#1F7A43" "#FFFFFF"
python <skill>/scripts/color.py recolor <img> --map FROM:TO [--region BOX] [--grade C@0.08] [--before ORIG] --out after.png
python <skill>/scripts/color.py shot page.html --size 1440x900 [--dom] --out shot.png
```
- `contrast` ran: prints APCA Lc, WCAG ratio and the smallest lightness-only move of text or surface to reach Lc 30/45/60/75/90, with a vividness warning. Excellent for an automated token fixer.
- `palette` ran: prints the 60/30/10 split, pair table (hue gap, dL, chroma ratio, dE, deuteranopia dE, Lc both ways) and flags (`pop`, `orphan accent: no echo`, `accent area`), plus a `.board.png`.
- `scripts/dom_colors.js`: evaluate in a live page (set `window.COLOR_ROOT` to scope). Returns rendered text/surface pairs with opacity, control boundaries, area shares, every painted colour and gradient stops. Feed with `--dom`. This is the best way to audit a built Next.js page: run it via Playwright or the Chrome tool, save JSON, then `measure`.
- `scripts/ocr.swift`: macOS Vision only. On Windows pass `--no-text` and confirm contrast from DOM pairs or `contrast`.
- Evals: one outcome case (coffee roaster hero "kiln.jpg": correct answer is that one orange does three jobs, not that the pairing clashes) plus trigger tests.

**Data it provides (references/principles.md).**
- Measured anchors: 348 classic harmony combinations and 21 award-style landing heroes. Hero recipe: two regulars one dark one light at 0.4 or more apart in L (median 0.48); accent is the most vivid colour, 120 to 180 degrees from regulars (75 minimum), lives on the subject.
- Material chroma ceilings: wood/coffee/leather/stone/skin C 0.11; foliage/sky/sea 0.15; clay/brick/terracotta 0.16; fruit/flowers 0.25; light sources and plastics up to the sRGB limit.
- Mood targets table (calm, bold, playful, luxury, natural/craft, clinical/trustworthy, retro/editorial, dramatic) with value span, chroma band and hue range. This table maps directly onto our business categories.
- APCA text-placement table: white text reaches Lc 75 only on surfaces L 0.58 or less, near-black only on L 0.84 or more; nothing reaches 60 between L 0.68 and 0.75.

**Hard rules / key numbers.**
- Text floors (APCA |Lc|): body 75 (60 minimum), large 60 (45 minimum), CTA labels 60, icons/borders/control boundaries 30, plus 15 for text under 12 px.
- 60/30/10 within 50 to 70 / 20 to 35 / 5 to 15. Light accents (L 0.85 or more) weigh double.
- Far hues (90 degrees or more apart, touching) need dL 0.2 or more, or the weaker at 60% or less vividness.
- Pop at accent 1.8x the next hue family; harmony 1.5x or less; between is "undecided" and itself a finding.
- Hue families: GRAPHIC 3 or fewer, LANDING 4 plus status, APP one primary plus status. Neutrals C under 0.025, one family, three at most, one temperature.
- Ramps move hue one way, 8 degrees or less per step. Near-duplicates merge at dE under 0.035 (0.02 in apps).
- Gradients `in oklch`; eased scrims; no plain two-stop diagonal gradient backgrounds; `plus-lighter` instead of translucent white.
- Fix one channel at a time (L for legibility, C for loudness, H 10 to 25 degrees for temperature, area for leadership). Never fix by adding a colour; never fix contrast by raising chroma.
- Explicit anti-slop calibration: near-black field plus one acid-green or vermilion accent, and cream field plus terracotta accent, are named as the commonest AI-page looks (as of Nov 2026). When the brief leaves colour free and a fix lands there, it must say so and offer a direction that doesn't.

**Asks or waits?** No. It never waits. When intent is unclear it offers 2 to 3 measured directions; the pipeline should pick the one matching the brand brief and log the others. Mood words are inferred from category if absent (it says so). Safe for autonomous use.

**Conflicts.**
- Within set: charles-design-tips tip 4 says tint greys toward blue by default; this skill (and charles-design-principles) says neutrals lean toward the palette's own temperature. Rule: brand temperature wins; tip 4 applies only to cool palettes.
- Contrast floors: APCA here versus WCAG 4.5:1 in charles-design-principles, charles-design-tips and most other skills. The pipeline should pass both (WCAG for Lighthouse and legal, APCA as the quality bar).
- With impeccable, design-taste-frontend, hallmark: those also ban the dark plus acid-accent and cream plus terracotta looks, so they agree. Possible friction with ui-ux-pro-max, whose palette database may hand out exactly those category defaults; run its palette through `palette` and flag.
- Playbook `scripts/check-palette.mjs` is the gate; this skill is the diagnostic and fixer behind it. No conflict, but decide which numbers are authoritative (suggest: check-palette for pass/fail, color.py for repair values).

**Verdict: 5/5.** The only skill in the set with real, working, quantitative tooling; findings are reproducible and every fix is verified. Minus only for macOS-isms (OCR, Chrome path).

**Pipeline fit.** Brand (validate the palette from `docs/brand.md` with `palette --route landing`, mood targets per category), review (run `dom_colors.js` plus `measure` on 1440x900 and 390x844 captures of each built page), polish (apply `contrast` repair values to tokens). Also QA for contrast proof.

**Strongest categories.** All, but especially colour-led ones: restaurants and food (warm material ceilings, one-light grading of food photos), hotels and luxury (dark field, gold H 80 to 95 C 0.10 to 0.14), clinics and law (clinical/trustworthy band), retail and products (accent from the product's own colour), studios and creative (pop palettes). Real estate benefits from the "photo warm, field cold" one-light check.

---

### 2. charles-design-laws

**What it really does.** A UX procedure, not a visual style guide. Twenty laws (Pareto, Occam's razor, progressive disclosure, cognitive load, Prägnanz, Tesler, default effect, recognition over recall, paradox of the active user, Parkinson, proximity, common region, uniform connectedness, similarity, Von Restorff, serial position, goal gradient, Zeigarnik, peak-end, aesthetic-usability) arranged as 8 ordered steps: name the job, cut, take work off people, group, point the eye at one thing, carry people to the end, polish, verify. Each law has People / Build / Check lines. Build mode fixes; review mode returns a severity table.

**Modes.** Build (change, then one line per law that changed something) and Review (change nothing; job and tasks, missing pieces, worst moment, then a table `Severity | Law | Where | Before | After`, severities broken / friction / polish).

**Scripts / data.** None. SKILL.md plus one example image. No checker; checks are manual (cover each element, measure gaps in DevTools, blur plus greyscale test, five-second look, new-person run, leave-and-return).

**Hard rules / key numbers.**
- Render at 390x844 when the main width is unknown; re-run layout checks (Pareto, proximity, Von Restorff, five-second) at other widths.
- Occam: delete eyebrows or badges above headlines, an icon beside every label, duplicate buttons, captions that restate headings, decorative avatars and ticks.
- Progressive disclosure: at most two levels; never hide price, fees, required fields or what a delete removes.
- Prägnanz: flat charts (no 3D, gradients); a card has one edge (border or 1px ring, never both) and one shadow; one icon set and stroke; one radius per element size.
- Defaults: never preselect anything that costs money, shares data or signs up (GDPR pre-ticked box).
- Recognition: up to 5 options as visible radios or segmented control, not a closed dropdown; search opens on up to 5 recents.
- Paradox of the active user: no tour or carousel before the first action.
- Proximity: gap between groups at least 2x the largest gap inside one.
- Von Restorff: exactly one standout per view, colour plus a second difference, survives greyscale; never in a banner strip.
- Serial position: most important items first and last in hand-ordered navs.
- Goal gradient / Zeigarnik: "Step 2 of 4", progress never zero, save and resume.
- Peak-end: every flow ends on a success screen with specifics, next step and one action; never a bare redirect or fading toast; confetti only for real milestones.
- Aesthetic-usability: no browser defaults; every control has hover, focus, pressed, disabled and loading states.
- Explicitly out of scope: Fitts, Hick, Miller, Jakob, Postel and Doherty (routed to charles-ux-animation).

**Asks or waits?** No. Infers tasks and marks them "(assumed)". Requests that break a law still get built, with the law named. Safe for autonomous use.

**Conflicts.**
- Occam's "delete eyebrows" conflicts with award-style marketing layouts that use eyebrow labels, and with design-taste-frontend or impeccable patterns that allow a kicker. Playbook should decide: eyebrows only if they carry information.
- "No carousel before the first action" and "one standout per view" can clash with scroll-driven storytelling heroes in our playbook (multiple animated moments). Apply Von Restorff per viewport, not per page.
- Strongly product/app biased (forms, settings, checkout, onboarding). On a marketing site it covers the contact form, booking flow, menus/nav and the CTA hierarchy, not the art direction.
- Agrees with charles-design-tips on labels and empty states, and with charles-design-principles on one primary action.

**Verdict: 4/5.** Rigorous, testable and well ordered, with a clean severity model. Loses a point for marketing sites because most of it targets app flows and it ships no checker.

**Pipeline fit.** Direction (step 1 job/tasks/missing pieces from the brief: e.g. a clinic site's task list is book, find hours, check insurance), build (forms, booking, nav order), review and QA (severity table; five-second and leave-and-return checks). Use the review table format for `review/` notes.

**Strongest categories.** Anything with a flow: clinics and dental (booking, insurance forms), restaurants (reservations, menus), hotels (booking, room choice: default effect and no costly preselects), trades (quote request forms), SaaS (signup, pricing, onboarding), real estate (search filters, enquiry forms, recognition over recall for saved searches), law (consultation intake).

---

### 3. charles-design-principles

**What it really does.** A build-and-critique system for visual and interaction craft at the component level: alignment lines, optical spacing, one style language, one temperature, OKLCH, type by role, compositing bugs, motion maths and state machines. Fourteen principles plus floors, with eight deep references read selectively by task type.

**References and what each holds.**
- `layout.md`: five alignment methods with a decision tree; 2 to 3 dominant verticals per column; optical fixes (icon side of a button 3px less, 12 to 9; title container top padding 20 to 16; play triangle 1 to 2px toward point; icon 6 to 10px from label, 8 default); 4px spacing scale (4, 8, 12, 16, 20, 24, 32, 48, 64); gap inside a group at most half the gap between groups; text 45 to 75ch (`66ch`); marketing content capped near 1200px; nothing scrolls sideways at 375px.
- `style.md`: translucent borders (black or white at 6 to 10%); every image gets `outline: 1px solid rgb(0 0 0 / .1); outline-offset: -1px`; one depth cue per surface; concentric radius (inner = outer minus border minus padding, never below half the outer); radius scale (tags 4 to 6, rows/inputs/buttons 8 to 10, cards 12 to 16, panels 14 to 20); one icon library and stroke (about 1.5px); no emoji icons; prefer typographic treatment over blob-and-character illustration.
- `color.md`: OKLCH; one temperature with about three neutrals at C 0.003 to 0.02; neutral fills as text colour at 6 to 12%; disabled never via opacity; shades turn hue toward the darker neighbour (warm 20 to 50 degrees across a ramp, blue 10 to 15); gradients `in oklch`, at most one per screen with a job; never gradient text in a heading; eased 15-stop smoothstep scrim (code given); dark mode by remapping the scale, accents desaturated 20 to 30%.
- `type.md`: one family or two clearly different, three maximum; one deliberate type decision per product; at most 5 sizes; leading display 1.05 to 1.15, subheads 1.25 to 1.3, body 1.5; tracking caps +0.06 to +0.08em, 28 to 47px −0.01em, 48px up −0.022em; tabular numerals; `text-wrap: balance` on headings, `pretty` on body; floors 16px reading and phone inputs, nothing under 12px; woff2 subset and preload.
- `layers.md`: paint order; `isolation: isolate` for blends; fade groups not overlapping siblings; cross-fades keep 100% coverage (fade top over opaque bottom, or `plus-lighter` pair in an isolated empty wrapper); glass = `blur(16px) saturate(1.8)` over 40 to 70% fill; layered shadow recipe (each layer black 5%, offset equals blur, doubling, sm 4 layers to 8px, lg 5 layers to 32px); masks over overlays; `clip-path` reveals (wipe, iris).
- `motion.md`: `mapRange` with clamped eased t; rubber band `pull / (pull + k)`, k 150; sine waves with phase offsets 0.05 to 0.1 for loops; arcs when both axes differ over 40px; swaps run exit and entrance together; stagger 40 to 70ms; timing table (hover 100 to 150ms `ease`; menus 150 to 250ms; modals 200 to 300ms on `cubic-bezier(0.32, 0.72, 0, 1)`; move in place `cubic-bezier(0.77, 0, 0.175, 1)`); exits 20 to 30% shorter; never ease-in; transform and opacity only.
- `states.md`: state machines with modifiers; playground page; button labels name the outcome; optimistic writes except irreversible; spinner only after 300ms and shown at least 500ms; skeleton past 1s; forms validate on blur.
- `process.md`: variants (3 default, 5 max, named by axis); tune numbers on sliders then hard-code; review order and format.

**Scripts / checkers.** None. Evals include a planted-bug `player.html` (8 compositing and colour bugs) with a precise grader; a useful self-test of a reviewer agent.

**Hard rules (floors).** Text 4.5:1 (3:1 large and icons) in both themes; hit areas 44x44 touch, 40x40 desktop; visible `:focus-visible` ring 2px at 3:1; hover only inside `@media (hover: hover) and (pointer: fine)`; inputs 16px on phones, zoom never disabled; reduced-motion path keeps fades.

**Review format.** First line exactly one of **Blocked**, **Approve with changes**, **Ship it**; then a `Before | After | Why` table with exact CSS values and the principle number. Never invent findings.

**Asks or waits?** Only in `process.md` variants: "present a table and let the person choose". An autonomous pipeline must bypass this: generate variants, score them against the brief and the playbook direction, pick, log the losers in `DESIGN.md`. Everything else is autonomous.

**Conflicts.**
- Playbook motion: `motion.md` says "never make content wait for a scroll to fade in" and "nothing already on screen at first paint animates". Our playbook relies on GSAP ScrollTrigger reveals and hero entrance choreography. Resolve: allow hero entrance and scroll choreography on marketing pages (charles-unreasonable-craft allows marketing up to 1.5x durations and signature moments up to 2.5s); apply this rule to product UI and to body copy (never hide readable text behind a reveal that may not fire).
- Playbook copy: `type.md` prescribes en dashes for ranges and em dashes for breaks. Our `docs/content.md` bans both. Playbook wins for copy; keep `…` and curly quotes.
- Within set: shadow recipe (5% layers, blur up to 32px) fails charles-design-tips tip 7 check (three layers, no blur over 28px, opacity 0.16 max). Pick one token set per site.
- Within set: display line height 1.05 to 1.15 here versus 1.1 to 1.3 in charles-design-tips. Compatible at 1.1.
- With impeccable / design-taste-frontend: broadly aligned (OKLCH, tinted neutrals, no gradient text). Hallmark or other skills that favour gradient headline text clash with "never gradient text in a heading".
- Routes AI-looking UI to charles-unslop, finishing to charles-polish, motion to charles-ux-animation.

**Verdict: 5/5.** The deepest component-level craft reference in the set: exact values, decision trees and the reasons behind them, plus compositing knowledge (cross-fade coverage, shared translucent edges) that most design skills lack.

**Pipeline fit.** Brand and system (tokens: neutrals, radius scale, shadow scale, type scale, spacing scale), build (component craft, forms, states, layers, glass, masks), review (verdict line plus Before/After/Why table), polish. `layers.md` and `motion.md` matter for our GSAP/R3F overlays and glass headers.

**Strongest categories.** All; especially SaaS and product (states, optimistic UI, tabular numbers), hotels and luxury (glass, masks, layered shadows, restrained type), studios and portfolios (type decisions, image outlines), real estate (image-heavy grids: image outlines, eased scrims over photos, tabular prices).

---

### 4. charles-design-tips

**What it really does.** Twenty small, measurable UI tips walked in six areas (type, spacing and layout, colour, components and forms, copy, states and pages). Each tip has a number, a reason and a check. Build mode fixes in the project's tokens; review mode returns a stock list and a findings table.

**The twenty, with key numbers.**
1. Left-align any text over two lines; a heading takes its text's alignment.
2. Control text fills half the height: height = 2 x 1.4 x font size (15px label, 42px button); ratio check 0.4 to 0.6; extend hit area to 44px.
3. Body weight 400; 600 to 700 only for headings, naming labels and one value per block.
4. No pure grey; tint toward blue (#d1d1d1 to #d1d3d5) unless already deliberately warm; never mix warm and cool.
5. Delete far from Save: first in markup with `margin-inline-end: auto`; never `order`.
6. Heading line height 1.1 to 1.3 (largest 1.1); body 1.4 to 1.5; control 1.4.
7. Layered shadow: `0 0 0 1px rgb(0 0 0/.06), 0 2px 4px rgb(0 0 0/.06), 0 12px 28px -6px rgb(0 0 0/.16)`; check three layers, no blur over 28px, no opacity over 0.16.
8. Sentence case everywhere.
9. Text on colour: white if 4.5:1, else a dark shade of the fill's own scale (amber-800 on amber-100, 6.4:1).
10. Mixed sizes align on baseline.
11. Labels above fields; placeholder never the label (lone search box excepted).
12. One hue across shades, unless it moves one way, still reads as one colour and is commented.
13. Side padding 2x top on buttons, chips, fields; leading-icon side 2 to 3px less.
14. Buttons say the outcome, verb first, amount when money moves; never bare Submit, OK, Continue, Yes, Confirm.
15. Headings 48px above, 8px below by default; above at least 2x below; zero the next element's top margin.
16. Dark mode: brand chroma down 20 to 30% at the same hue.
17. Right-align quantity columns with tabular figures.
18. Stacked text gap equals the smaller font size (17px label under 38px number).
19. Every empty state: what is empty, why, one button chosen by cause.
20. Landing hero CTA font 1.7x normal (20 to 34px), padding in em, only filled button in the hero, label on one line at 375px.

**Scripts / checkers.** None. A verify checklist (render at real size and 375px, read computed styles, measure colours in hex and OKLCH, type into fields, empty the data, search strings for Title Case and bare Submit).

**Asks or waits?** No. Fully autonomous; breaks are allowed if named with a reason.

**Conflicts.**
- Tip 4 (blue-tinted greys by default) versus charles-color-analysis and charles-design-principles (neutrals follow the product's temperature). For warm brands (restaurants, bakeries, hotels, craft) tip 4 must not be applied; the tip itself allows deliberate warm greys.
- Tip 7 shadow check versus charles-design-principles shadow scale (blur up to 32px at 5%). Choose one.
- Tip 20 (1.7x CTA) may clash with editorial or luxury directions in our `docs/design-directions.md` and with impeccable or design-taste-frontend restraint; treat as a default for conversion-led categories, waive (and log) for luxury and editorial.
- Tip 15 fixed 48/8 is app-scale; marketing sections use larger section spacing from our `docs/density.md`. Keep the ratio (at least 2:1), not the pixel values.
- Tip 8 sentence case agrees with our copy rules; antislop-copywriting agrees.

**Verdict: 4/5.** Precise, cheap to check, catches amateur tells fast. Overlaps heavily with charles-design-principles and is app biased; tip 4 and tip 20 need category judgement.

**Pipeline fit.** Build (default values for buttons, headings, tables, forms), review and QA (fast rule-based sweep with severity defaults: tips 5, 11, 19 broken). Good candidate for an automated lint pass: computed-style checks for tips 2, 3, 6, 13, 15, 17, 18 could be scripted in Playwright.

**Strongest categories.** Trades, clinics, law and SaaS (forms, CTAs, tables, labels), restaurants (menu price tables with tip 17, CTA tip 20), real estate (listing tables, filters, empty search results with tip 19), retail (Pay buttons with amounts, empty cart).

---

### 5. charles-unreasonable-craft

**What it really does.** The orchestrating "award bar" skill. Frontmatter `effort: max`. It mandates breadth-first exploration (3 or more rendered directions side by side), design from one system written as tokens, generated assets with the latest models, extreme polish, frame-by-frame verification with real tooling, one round of fresh-critic scoring against Awwwards weights (and Apple Design Award categories for apps) and a zero-mistakes final pass. It ships its own critique method and motion rules and needs no other skill.

**Checklist it requires (copied into the plan).** Explore, System, Assets, Polish, Verify, Critique, Final pass. A design log in `docs/reviews/` or `docs/design/<topic>-<date>/` survives context summaries.

**Scripts (need `npm install --prefix C:/Users/antoa/.claude/skills/charles-unreasonable-craft/scripts` first; set `CHROME_PATH` on Windows).**
```
node <skill>/scripts/web-frames.mjs http://localhost:3000 --scheme both --out <log>/shots
   # stills at 360,390,768,1024,1280,1440,1920; --widths, --full, --reduced-motion, --before "<js>", --wait
node <skill>/scripts/web-frames.mjs http://localhost:3000 --widths 390,1440 --motion 800 --trigger "click:#start"
   # triggers load | click:<sel> | hover:<sel> | scroll:<y> | js:<code>; --clip; virtual time, exact repeatable frames; contact sheet in ms
node <skill>/scripts/edges.mjs shot.png --scale 2 --rows 120-160 [--cols 16-60 --within 100-700]
   # ink edges and gaps in points (scale 2 for web captures) (usage message confirmed)
node <skill>/scripts/sheet.mjs rec.mp4 sheet.png --auto --for 800   # contact sheet from any video via ffmpeg
<skill>/scripts/sim.sh shot|start|stop ...                            # iOS Simulator, macOS only
```
`web-frames.mjs` also writes `console.txt` (console errors, page errors, failed requests, HTTP errors): directly useful for our zero-defects gate. Virtual time makes GSAP and CSS motion capture deterministic (scroll-driven animations are left alone, so ScrollTrigger scrubs need `--trigger scroll:<y>` stills or `js:` triggers).

**References.**
- `motion.md`: should-it-move tree by frequency (100+ a day: none; rare: signature moment up to about 2.5s); purpose words (feedback, origin, state, continuity, explanation, delight); tool choice; enter from `scale(0.95)` never `scale(0)`; ease-out `cubic-bezier(0.32, 0.72, 0, 1)`, ease-in-out `cubic-bezier(0.77, 0, 0.175, 1)`; durations (press 100 to 150ms, tooltip 125ms, dropdown 150 to 250ms, modal 200 to 300ms, page 300 to 400ms); exits 20 to 30% shorter; marketing pages may use up to 1.5x on calm or luxury brands; springs default no bounce; momentum projection with d 0.998; rubber band formula; storyboard pattern (`AT` timing object, capitalised config objects, live tuning panel such as DialKit, then bake); reduced motion, reduced transparency and high contrast paths.
- `critique.md`: six lenses (context, first impression, visual, interface, consistency, the person); problem = what is on screen, what it costs, the fix; rank structure, then behaviour, then looks; Awwwards weights Design 40, Usability 30, Creativity 20, Content 10; scale 10 Site of the Year, 9 SOTD, 8 Honorable Mention, 7 forgettable professional; calibrate against recent SOTD winners in the same category; fresh critic agent per round with a fixed prompt.
- `verification.md`: capture commands, frame reading checklist (jumps, one-frame flashes, overshoot, kinked arcs, reflow, clipping, interruption), measurement checks (one text edge per screen, icon buttons align by glyph, same relationship same gap, bleeds pay back, no seams), full state coverage (empty, loading, error, success, offline, long text, missing image, first run).
- `assets.md`: find API keys by variable name only (grep pattern given for FAL, GEMINI, ELEVEN, OPENAI, REPLICATE, RUNWAY, LUMA, STABILITY, IDEOGRAM, RECRAFT, BFL, KLING, MINIMAX); pick today's best model by checking provider docs, never memory; art-direct from the system; reject AI tells (garbled text, hands, plastic skin, impossible light); ship AVIF/WebP with `srcset`, explicit dimensions, preload hero; never present generated people as real customers or staff.

**Hard rules.** Bar is Awwwards SOTD and Apple Design Award; "good enough is slop". Name and go past the obvious (centred hero with gradient blob, generic card grid, default Inter, fade-up-on-scroll for everything). Every animation names its Disney principle. Check 360, 390, 768, 1024, 1280, 1440, 1920. Copy in the user's voice, say less. Nothing invented as real: no made-up stats, customers, reviews or testimonials. Final pass: no console errors, no layout shift, metadata, favicon, OG image, contrast, focus, alt text, 60fps.

**Asks or waits?** Two soft points, both bypassable:
- "When the user wants to choose, show them the comparison page with your recommendation." In our pipeline: render the 3 directions, let a fresh critic or the art-director agent pick, record in `DESIGN.md`, continue.
- After the critique round it "reports and lets the user decide whether to go another round". Our playbook already sets the bar (visual average 8 or more, at least three rounds), which counts as an explicit bar request under the skill's own rules ("keep going until it's a 9"), so loop without asking.
- Asset generation spends API credits; it finds keys itself and does not ask. Our pipeline should cap generations per site.

**Conflicts.**
- Design log location (`docs/design/...`) versus our `DESIGN.md` plus `review/`. Point it at `review/` (it explicitly accepts the project's own review folder).
- One critic round by default versus our three-round minimum: our brief overrides, as above.
- Scale: its 8 equals Honorable Mention; our gate is "average 8 or more". Same scale family, so compatible, but our gate should require its weighted Awwwards score, not a plain average, if adopted.
- With design-taste-frontend: that skill limits shaders and 3D to tech, gaming and software pages; this skill pushes generated 3D, video and sound anywhere the vision needs them. Our `docs/3d.md` budget is the referee.
- With charles-design-principles motion rule "never make content wait for a scroll": this skill permits signature moments, so it sides with our playbook for marketing.
- With impeccable / bunshin: both also run direction-then-critique loops; running more than one orchestrator per site will duplicate exploration and critique. Use one orchestrator (our `/build-site`) and borrow this skill's critique rubric and capture scripts.

**Verdict: 5/5.** The closest match to our playbook's ambition, with real deterministic capture tooling and a sound critique protocol. Deductions avoided because its asks are soft and its rules are concrete; the main cost is effort and the macOS-first scripts (Windows needs `CHROME_PATH` and `npm install`).

**Pipeline fit.** Direction (breadth-first 3 rendered directions per axis, name the obvious), system (tokens), assets (generated imagery, video, sound), motion (storyboard plus live tuning), QA (`web-frames.mjs` stills at 7 widths, motion contact sheets, `edges.mjs`, `console.txt`), review (fresh-critic Awwwards rubric), final polish. Effectively the spine of our review loop.

**Strongest categories.** Experience and story-led businesses: hotels, resorts and travel, restaurants and bars, studios and agencies, architecture and real estate developments (signature scroll moment, generated renders), premium retail and product launches, SaaS launch pages. Less suited to small trades or legal sites where the 3-direction exploration costs more than it returns (still useful for its verification and critique).

---

### How the five fit together (recommended order)

1. Direction: charles-unreasonable-craft exploration (3 rendered directions); charles-design-laws step 1 (job, tasks, missing pieces).
2. Brand and system: charles-color-analysis `palette` plus mood targets; charles-design-principles tokens (neutrals, radius, shadow, type, spacing).
3. Build: charles-design-principles references by task; charles-design-tips defaults; charles-design-laws for forms and flows.
4. Review and QA: charles-unreasonable-craft capture plus fresh critic; charles-color-analysis `dom_colors.js` plus `measure`; charles-design-principles verdict table; charles-design-tips and charles-design-laws severity tables.
5. Polish: charles-polish (sibling).

Rules to settle once in the playbook because the skills disagree: neutral temperature (brand wins over tip 4), one shadow recipe, WCAG and APCA both, scroll reveals allowed on marketing pages, en/em dashes banned in copy, CTA 1.7x only for conversion-led directions.

---

### Sibling charles-* skills installed (one line each)

- **charles-polish**: takes a working screen from fine to exceptional (states, hit areas, contrast, layout shift, type, motion checked frame by frame); same capture scripts as craft plus `frame-diff.mjs`; craft's named pairing for already-built screens. Needs `npm install --prefix scripts`.
- **charles-hero-effects**: stacks live coded hero effects one at a time (grainy gradient, prism glass, depth-map 3D parallax, background text, 3D bend, brush stroke, clouds and god rays) with a vanilla WebGL2 kit and paper-shaders vendor code; defers page design to craft. Cut-outs use macOS Vision or rembg.
- **charles-liquid-glass**: a draggable WebGL2 liquid-glass tile over a hero photo and headline in four looks (prism, dome, crystal, frost) with CSS frost fallback; `scripts/shot.mjs` to check renders.
- **charles-extract-aesthetic**: reverse-engineers a reference look (posts, board or site) into a guide, proven with blind critic rounds via subagents; `kit/essence.py`, `kit/site.js`; explicitly "nothing that waits for a person". Useful in our reference-design step.
- **charles-ux-animation**: easing, timing, springs, stagger, number rolls, text morphs, press and hover, tap targets and the laws excluded from design-laws (Fitts, Hick, Miller, Jakob, Postel, Doherty); routes jank and frame checks to charles-polish.
- **charles-unslop**: turns AI-looking UI into a designed one (audit tells, write direction, delete, restyle, one signature moment). **Waits for approval** after the audit and direction ("Skip the wait only if told to just do it"): an autonomous pipeline must say "just do it" in the invocation.
- **charles-app-audit**: security, legal and billing audit for AI-built apps (leaked keys, open databases, rate limits, payments, privacy, consent, accessibility); useful for our forms, analytics consent and keys checks, not design.


---

## Audit C: design-taste-frontend (tasteskill 2.5.1) and hallmark (2.0.0)

Read-only audit. Nothing in either skill or the playbook was edited. Probes ran only `--help`, `list`, `types`, `photos` and the two linters on the skill's own fixtures, from a scratch folder; no `.taste-skill` or `.hallmark` folder was created anywhere.

Playbook context read: `Web-Developer/CLAUDE.md`, `docs/motion.md`, `docs/stack.md`, `docs/autonomy.md`, `docs/categories.md`, `docs/skills-map.md` (rows 30, 32, 48, 97 already cover both skills briefly).

---

### 1. design-taste-frontend (tasteskill 2.5.1)

#### 1.1 Shape on disk (39 MB, about 1,600 files)

| Folder | Size | What it is |
|---|---|---|
| `SKILL.md` | 381 lines | 9 house rules, kind table, page plans, the 7-step run, checklist mapped to checker ids, Never list. Frontmatter installs a **Stop hook** that runs `scripts/gate.mjs --hook claude` |
| `references/` | 22 files, about 5,000 lines | layout-v4, system, sections (634), sections-library (1,120 recipes), motion, moments, scenes, effects-usage, effects-creative, effects-objects, cards, diagrams, icons, backgrounds, photos, perf, gate, copy, copy-voice, copy-moves, copy-registers, copy-tells |
| `scripts/` | 12 files | `consistency.mjs` (11,485 lines, about 45 check ids plus the `basics` block), `gate.mjs`, `copy-lint.mjs`, `photos.mjs`, `icons.mjs`, `moments.mjs`, `effects.mjs`, `perf.mjs`, `shoot.mjs`, `start.mjs`, two gallery templates |
| `library/` | 76 KB | `palettes.json` (64 palettes, each with bg, surface, ink, muted, accent, accentInk, tags, trades, a "seen in" note), `type.json` (39 Google pairings with tracking, weights, `suits`, kinds) |
| `assets/photos` | 12 MB | `photos.json` 413 vetted entries (274 Unsplash Licence, 139 Commons CC0 / CC BY / CC BY-SA / PD), 66 WebP files on disk (1200 to 2400 wide); weak frames kept as metadata only |
| `assets/icons` | 4.8 MB | 929 demo SVGs, `index.json` (458 apps, 38 file types), `icon.css` |
| `assets/objects` | 6.4 MB | product-render helper (JSON spec to studio render plus posters), turntable, prints (cup, lamp, globe, wheel, cards), dither, halftone, engraving, exploded layers |
| `assets/layout` | 5.1 MB | 11 hero demos (`hero-*.html`), `heroes.json` (maxChars, moments per hero), `deal.mjs`, `layout.css/js`, `check.mjs` + `layout-check.js` |
| `assets/scenes` | 3.2 MB | 11 scroll scenes (descend-through-weather, powers-of-ten-pullback, letter-physics ...) |
| `assets/moments` | 2.5 MB | 18 moments (13 dealt, 5 retired), page models `_demo/in-page.html`, `in-page-service.html` |
| `assets/effects` | 625 KB | 25 shader grounds (grain-gradient, silk-folds, fluted-glass, god-rays, caustics, aurora-curtains ...) |
| `assets/components` | 844 KB | 20 WebGL `fx-*` parts (button fill, globe, map, photo, pricing, spotlight, stat ...) |
| `assets/ui` | 762 KB | 23 live HTML UI fragments (chat, diff-review, terminal-run, calendar, pipeline-board ...) with `ui.js` loops |
| `assets/backgrounds` | 168 KB | 16 CSS grounds (mist, halo, ruled, dots, arcs, liquid, grain, dusk, band, field, horizon, deep ...) |
| `assets/diagrams`, `assets/motion` | 281 KB | diagram presets (hub, lanes, pulses), the mandatory hover/press/entrance layer `motion.css/js` |
| `assets/starter.html`, `system.css` (104 KB), `system.js` | | the one design system: tokens, 12-col grid, buttons, nav, footer, forms, hours with open-now, phone action bar |

#### 1.2 What it really does

An opinionated **static-HTML site generator by dealing**, not a taste guide. It classifies the brief into six kinds (software, gaming, tech, product, service, place), then **deals** hero, palette, font pairing, nav, footer, close, rhythm, buttons, logo mark, moments, effects and scenes from history files so consecutive builds differ. The page is assembled from its own `system.css` classes and kit fragments; a headless-Chrome checker plus a Stop-hook finish gate enforce about 100 rules. Its target look is a calm professional company site ("figma.com and x.ai are the bar"), explicitly not an award art piece.

#### 1.3 Modes and commands (all `node <skill>/...`, run from the project folder)

| Command | Does | Side effects |
|---|---|---|
| `scripts/start.mjs deal --page <kind> --trade <trade> --history .taste-skill/history.json` | prints three palettes made for the trade and three pairings | **arms the finish gate**: writes `.taste-skill/build.json` in cwd (or joins one up to two folders up) |
| `scripts/start.mjs css --page <kind> --palette <id> --type <id> --radius sharp/soft/round` | prints the `:root` block | none |
| `scripts/start.mjs brand --page <kind> --bg --ink --accent [--surface --muted] --type <id>` | tokens from client colours, darkened to pass contrast | none |
| `scripts/start.mjs types --page <kind>` | every pairing with its Google Fonts URL | none |
| `assets/layout/deal.mjs --type <page type> [--kind gaming/tech] --has photo,ui,film,object,setting --history ...` | deals 1 of 11 heroes | history file |
| `scripts/moments.mjs pick/list/check/shoot/gallery` | deal 1 or 2 moments; `check <page>` audits count, still rule, WebGL total | history |
| `scripts/effects.mjs pick/list/gallery/shot/perf` | deal the one shader ground (tech only) | history |
| `scripts/photos.mjs list / pick / search / fetch / credits` | library deal (detail slots, 1 in 3 cap), **live Wikimedia Commons search** (CC0, CC BY, CC BY-SA, PD, JPEG 1600 px+), fetch to WebP with srcset and 4:5 phone crop (ffmpeg), one-line credit plus `credits.html` | writes `assets/img`, `.taste-skill/found.json` |
| `scripts/icons.mjs find / apps --tag / fetch / scan <page> --out assets/icons --colour / check` | real brand logos: the open `logos` set (CC0, about 1,500), `simple-icons` 16.30 (CC0), vscode file icons (MIT), Lucide (ISC); writes `icons-credits.json` | writes SVGs |
| `scripts/copy-lint.mjs <html or .md> --kind <kind> [--json]` | no browser, under a second; FAIL residue, slop words, stock phrases, device tics; WARN default cast names (stock first names, surnames and coined studio names), stat strips, stale year | none (verified) |
| `scripts/consistency.mjs <page> --widths 1440,1024,820,768,390 --rhythm-widths 1440,820,768,390 --profile <dir> --page <kind> --category ".." --primary ".." [--quick] [--root dist]` | the big checker | Chrome profile dir |
| `assets/layout/check.mjs --url <page> --profile <dir> --sizes 1440x900,1024x768,820x1180,768x1024,390x844 --shots <dir>` | layout framing check: hero-fold, screen-height, sparse, neighbour, edge-left/right, spill, lines, overflow-x | shots |
| `scripts/shoot.mjs --url <page> --w 1440 --out f.png --profile <dir> [--tiles]` | screenshots plus per-screen tiles | files |
| `scripts/perf.mjs <page> --profile <dir> [--runs 3] [--json f]` | CPU-Chrome perf budget at 1440 and 390 | none |
| `scripts/gate.mjs --start <page or URL> --kind --category --primary [--root out] [--rounds N]`, `gate.mjs <page>`, `--quick`, `--done "<user words>"` | the finish gate: last line `GATE: PASS / FAIL n (round k of 3) / OPEN / SETUP / ERROR / OFF / DONE` | `.taste-skill/gate.json`, waivers, blocks |

**Dependencies:** Node 22+ (machine has 24.18), Chrome or Edge or Chromium found automatically or via `CHROME_PATH` (both present), ffmpeg optional (present via winget). **Zero npm dependencies**: all browser scripts drive Chrome over raw CDP, each with its own PID and profile. Checkers serve the file over 127.0.0.1 themselves; a framework build passes a dev-server URL or `--root out`.

#### 1.4 Data it provides

- **Palettes:** 64, tagged by trade: saas 10, devtool 9, fintech 11, ai 11, game 21, hardware 14, consumer-product 20, agency 26, studio 17, retail 14, restaurant 13, bakery 12, cafe 11, hotel 9, wellness 9, workshop 8, law 7, wedding 7, clinic 6. **No real-estate trade**: the trade regex maps "real estate", "realtor", "property", "letting agent" to `agency` (service kind).
- **Type:** 39 Google pairings by kind (Geist, Host Grotesk, Instrument Sans, Mona Sans, Hanken, Schibsted, Onest, Funnel, Manrope, IBM Plex, Sora+Figtree, Archivo, Bricolage, Red Hat, Gabarito, Chivo, Outfit, Epilogue, Familjen, Urbanist, Reddit Sans, SUSE, Albert, Figtree, Work Sans, Rethink, Instrument Serif+Sans, Fraunces+Figtree, Newsreader+Hanken, Source Serif 4+Libre Franklin, EB Garamond+Jost, Literata, Lora+Nunito Sans, Besley, Vollkorn+Work Sans, Zilla Slab, Nunito), each with tracking at hero size and a `suits` line. Place trades get serif (bakery, hotel, restaurant, wedding), plain (retail, workshop, studio, clinic, law, agency) or soft (wellness, cafe).
- **Photos:** 413 entries, place trades only: cafe 20, hotel 39 (30 landscape with `--own-land`), outdoors 31 (land only), wellness 8, bike 6, food 6, studio 5, books 5, workshop 5, shop 5, bakery 4, office 3, farm 3, florist 3, bar 0, wine 0. Detail frames only by default (hands, tools, process), never hero, room, product or person, at most 1 in 3 of the page's pictures. **Nothing for real estate, restaurants (own dishes), clinics, law, trades or SaaS**: those rely on the live Commons search.
- **Live search words by trade** (`photos.md`): yoga, pottery, studio, bike workshop, hotel (facade, room, bedroom, inn), wedding, restaurant (kitchen, interior, chef plating), woodworking, bakery, cafe, florist, salon.
- **Copy layer:** 12 registers with a trade table (cafe: sensory, historical, playful; dev tool: technical-dry, founder's letter; luxury hotel: restraint, never "luxury"; architecture: restraint, facts only; finance: facts only; repair or trade: refusal; fitness: sensory, refusal; skincare: literary; wedding: sensory, hurried). Fact sheet table, voice card, **device budget** (two-fragment heading 1, number-pair heading 0 to 1, negation run 1, contrast frames 2 in all, virtue words 0, footer sign-off 0, eyebrows 1 or 2, testimonials only from the brief), over-correction table, "not tells" list, default-cast name list.
- **Section library:** 40-plus recipes (nav-mega, nav-cards, nav-centre, nav-split, logo-row, quote-stat, customer-proof-row, product-statement, features-2x2, bento, split-text-left, tabs-tour, chapter, app-frame, steps, photo-band, photo-pair, line-up, rooms-list, services-list, peek-list, people-row, integrations-grid, calendar-frame, timeline-rail, menu-in-type, visit-map, booking-form, client-slots, pricing-three, pricing-two, comparison-table, faq, close-type, close-photo, close-word, four footers) with page plans for software, product, gaming, place, service.
- **Per-trade place plans:** cafe, bakery, guesthouse or small hotel, shop or bookshop, bike shop, florist, each with section order, photo counts per section and the five photo compositions (`bleed`, `pair`, `trio`, `strip`, `tall-small`) with exact spans at 1440 and 390.
- **Moments (non-WebGL, every kind):** `photo-chapters` (3 to 5 full-width photographs uncovered from the foot, chapter panel lower left, 3H or 4H live), `pinned-chapters` (2 to 4 steps beside one frame), `picture-develops` film look (grey print to colour, 1.6 s, once), `word-highlight` (statement lights up word by word on scroll). Tech adds counter-rolls, giant-type-pass, letters-assemble, marquee-row, line-carries-colour, iris-opens, cursor-spotlight, liquid-type (SVG filter), liquid-hover (1 WebGL).
- **Perf budget table** (`perf.md`): transfer warn 1,500 / fail 3,000 KiB; images 1,200 / 2,400 KiB total, single 350 / 700; JS 450 / 900 KiB; CSS 120 / 250; requests 60 / 110; fonts 2 families, 4 files, 160 KiB warn; WebGL live contexts hard cap 4, created over scroll 12 / 24; long tasks 8 / 20, TBT 1.5 / 4 s; FCP 2.5 / 4.5 s; LCP 4.5 / 8 s (CPU); CLS 0.1 / 0.25.

#### 1.5 Hard rules (quoted numbers)

- **House rule 3, one section per screen:** every `main > section` is `height: calc(var(--h,1) * 100svh)`, `--h` 1 or 2 only, never `min-height` alone, never `dvh`, never a third screen; content windows at 1440x900: under 360 merge, 495 to 708 one screen, 1,320 to 1,608 two screens; tablet 768x1024 checked too.
- **Hero:** exactly the first screen, h1 top at y 120 (96 phone), at most three lines, content ends by y 836, max two buttons (one on a place). h1 72/38, h2 48/30, body 16/26, labels 13/500 sentence case, lines 62 characters max, each level 1.3x the next.
- **Grid:** `.wrap` = `min(100% - 2*var(--gut), 1280px)`, lines at x 80 and 1360 (place 1200 wide, x 120 to 1320), 12 columns, 24 px gutter; splits always text left, never mirrored.
- **Type:** dealt, never picked; never Inter, Roboto, Open Sans, Lato, Montserrat, Poppins, Space Grotesk, Plus Jakarta Sans or system; display 400 on product, service, place, 500 on tech; **never 700 or 800**; tracking -0.5% to -4.5% at 40 px+; one or two families, at most four font files.
- **Colour:** interface 90 to 95% neutral, one accent under 3% of a screen, `--g-main` lightness 0.80 to 0.97 with low saturation covering 55%+ of the page, one dark section at most and **dark pages or dark heroes for tech only**; **never violet or lavender** (OKLCH hue 270 to 330 rotated to 255 or 345).
- **Motion (mandatory layer):** hero entrance h1 line by line 700 ms, 80 ms apart, followers 520 ms, about 1.1 s total; hover in 150 ms, out 120 ms, press 90 ms; card lift 2 px; photo zoom 1.02 to 1.03 over 600 ms; arrow 3 px; button step 1 px, press scale .985; ease `cubic-bezier(.2,.8,.2,1)`, enter `(.22,1,.36,1)`, no overshoot; tech card loops 2.5 to 4 s; anything moving past 5 s gets a 32 px pause disc.
- **Scroll:** "Scrolling moves nothing but the dealt moment." No reveal, stagger, parallax, scroll-snap, progress line, scroll-spy; "No smooth-scroll library (Lenis, Locomotive, ScrollSmoother) on any page, no animation library at all on other." GSAP ScrollTrigger only scoped to a tech moment, without pin.
- **Kind gate (house rule 8):** on product, service, place: no canvas, WebGL, autoplay video, any CSS gradient, `backdrop-filter`, `filter`, `mix-blend-mode`, `mask-image`, glass, grain, Lottie, GIF, SVG animation, custom cursor, scroll or animation library. WebGL there only for a product render the brief asks for.
- **Photos:** no caption under any image (credits in one footer line naming sources, not photographers); no grade, duotone, halftone or filter on any photograph; no text on a photograph on a place; no scrim; square corners on a place; hero under 400 KB, others under 250 KB.
- **Copy:** h1 names the category plus buyer or place in 2 to 8 words; one hard fact on screen one; buttons verb plus object from a fixed verb list, never "Learn more", "Discover", "Explore"; words per screen product 47, place 44, service 34, tech 60 to 80; page about 900 words; nothing invented except a coined name (searched, logged in `names.json`) and plausible place hours and prices marked `data-assumed`.
- **Contacts (house rule 9):** street and district only, **no house number, postcode or coordinates**, no phone unless given, no VAT or register numbers, emails only as `mailto:` on `.example`, map only as an OpenStreetMap search link, never an iframe.
- **Shell:** nothing fixed but the opaque nav (no blur, shrink, hide or pill) and the phone action bar; no popups, chat bubbles, back-to-top, badges; FAQ always open, no accordion; no carousel, tabs only on software, click only.
- **Never:** card fade on scroll, parallax on text, scroll-jacking, tilt, magnetic button, stock photo passed off as the client's, drawn logo look-alike, invented reviews or figures, editing kit files to pass a check.

#### 1.6 Asks and waits (autonomous-pipeline view)

- **It never asks during a build.** "A thin brief is no reason to stop"; up to six questions only when a person asks for copy alone.
- **The Stop-hook gate is the trap.** Once the skill is invoked in Claude Code its frontmatter Stop hook runs `gate.mjs --hook claude`. It blocks finishing while `.taste-skill/build.json` (or an open `gate.json`) exists in the folder or up to two below; 3 rounds by default, gives up after rounds plus 4 blocks or 30 in 6 hours; also nags once for any page with a `page-type` meta changed in the last day. A skill hook belongs to the main session: a subagent that loads the skill makes its **parent** hold.
- **`start.mjs deal` arms the gate** in whatever folder it runs. Our `docs/brand.md` tells the director to use `start.mjs deal` for trade palettes, so running it in the project folder arms a gate whose rules (one section per screen, no Lenis, no gradients) our sites will fail.
- **Bypass:** run every `start.mjs deal` from a scratch folder (OS temp), never the project; or immediately `gate.mjs --done "pipeline uses its own quality gate"` (closes the build, all later stops allowed); never let the director invoke the skill through the Skill tool in the main session (read its files directly instead); or accept that the hook exits at once when no build is armed. `gate.mjs --done` is documented as user-only, so the clean path is the scratch folder.
- The gate's `kit-edited` and `checker-gaming` findings cannot be waived; more than 5 waivers is itself a FAIL.

#### 1.7 Quality verdict: 4 / 5

Exceptionally rigorous and measurable (every rule maps to a checker id), zero-dependency checkers that really run on this machine, excellent copy layer, honest licensing (icons, photos, credits). Loses a point for our purpose: its aesthetic ceiling is deliberately "professional company site", it bans most of what our playbook calls award-level (Lenis, scroll reveals, shaders and 3D off tech, glass, gradients, carousels), its system assumes its own static `system.css` with Next.js only as static export; its photo library is thin and place-only.

#### 1.8 Pipeline fit and best categories

| Step | Use |
|---|---|
| Research, copy | `copy-voice.md` fact sheet and voice card, `copy-registers.md` trade table, `copy-tells.md`, `copy-moves.md`; `copy-lint.mjs` on every built page (works on `.md` drafts too) |
| Direction, brand | `library/palettes.json` and `type.json` as **seed ideas** only (they are category defaults, which our quality standard calls stock colour); `start.mjs brand` darkening logic for client colours |
| Media | `photos.mjs search` for licensed Commons stand-ins with full-size vetting rules; `photos.mjs credits` for the one-line credit plus `credits.html`; `icons.mjs` for real integration logos |
| Build | section recipes as composition ideas; forms recipe (`system.md`, Forms); hours `dl` with `data-tz` open-now logic; place plans |
| Motion | the non-WebGL moment library for non-tech sites (photo-chapters, pinned-chapters, picture-develops, word-highlight) as patterns to port to GSAP or CSS |
| QA | `perf.mjs`, `assets/layout/check.mjs` (only its edge, spill and overflow findings: its one-screen findings are its house style), `shoot.mjs` tiles, `moments.mjs check` |

Strongest for: cafes, bakeries, guesthouses and small hotels, shops, florists, bike shops (place plans are the deepest content); SaaS, developer tools and AI (app-frame, UI fragments, diagrams, effects). Weakest for: real estate (no trade, no photos, no plan), restaurants (no library, own dishes required), clinics and law (generic service plan only), trades.

---

### 2. hallmark (2.0.0, MIT, "Powered by Together AI")

#### 2.1 Shape on disk (7.2 MB, 187 files)

| Path | What it is |
|---|---|
| `SKILL.md` (154 lines) | the 16-rule Floor, the 7-step flow (pre-flight, ask once, shape, direction, load, Picks block, build, sweep), verbs `redesign` and `audit` |
| `references/` (24 files, about 2,300 lines) | gates (243), patterns (202), flow (131), macrostructures (119) + 21 shape files, craft (116), scroll-choreography (110), layout (104), comp (104), imagery (99), texture (90), interaction-and-states (89), redesign (88), microinteractions (80), export-formats (80), anatomy (71), fonts (58), design-md (53), direction (52), dark-mode (49), data-viz (48), responsive (46), brand-truth (40), review-hero (20), review-finish (19); `genres/` 4 files |
| `references/themes/` (102 files, most of the 6 MB) | 50 themes, each `.md` plus a `.jpg` picture; `index.json` (genre, posture, paper, display class and face, accent, keywords, material, photo treatment) |
| `scripts/` (1.1 MB) | `sloplint.mjs` (static plus render tiers), `sloplint-render.mjs`, `theme.mjs` (deal, draw, scaffold, check, photos, log, validate), `photos.json` (755 Commons photos), `capture.mjs`, `picture.mjs`, `imagegen.mjs` (Together FLUX), `refcheck.mjs`, `install.mjs`, `install-hook.mjs`, `lint-hook.mjs`, tests and fixtures |
| `agents/openai.yaml` | Codex interface stub |

#### 2.2 What it really does

A **design discipline plus linter**: it deals one of 50 themed "materials" (palette balance, type voice, surfaces, photo treatment, a Range of photo-free section types) and one of 21 page shapes, logs every build in `.hallmark/log.json` so the next one differs on at least three of six fingerprint axes, builds from a scaffold (`tokens.css`, `base.css`), stamps the decisions as a CSS comment, then sweeps with `sloplint` (Floor, Reflex, Finish tiers) and two fresh-context subagent reviews (hero, then finish). It explicitly targets "pages that look made, not generated" with heavy restraint (one idea per screen, 80 words a screen, 450 a page).

#### 2.3 Modes and commands

| Command | Does |
|---|---|
| `/hallmark <prompt>` | full flow |
| `/hallmark redesign <path>` | keeps content and wiring; depths `full`, `restyle` (keep layout), `polish` (only gate fixes); records `.hallmark/before.json` via `sloplint --before`, checks with `--kept` |
| `/hallmark audit <path>` | report only |
| `--fast` | go-ahead implied, Finish tier skipped, Reflex waivable in one line |
| `node scripts/theme.mjs deal --genre <g> --prompt ".." [--log] [--reroll 1]` | three themes fitting the prompt, clear of the log |
| `theme.mjs draw --material photo/product/words --job <job> --theme <slug> [--seed]` | deals shape, hero posture, nav, footer, first section, action placement, two compositions to avoid |
| `theme.mjs scaffold <slug> / --custom / --brand [--scope app] [--redesign ..]` | writes `tokens.css`, `base.css`, prints the stamp skeleton and slot script |
| `theme.mjs check --face / --hue / --axes` | refuses faces and hues already used by the catalogue or log |
| `theme.mjs photos "<subject>" ... --theme <slug> [--n 3] [--orient] [--save <dir>] [--json]` | ranks the 755-photo library, prints `<img>` with srcset and credit, steers away from the last five builds' photos |
| `theme.mjs log --entry '<json>'`, `index`, `list`, `validate` | bookkeeping |
| `node scripts/sloplint.mjs <files or dirs> [--genre] [--scope page/component/app] [--stage hero] [--render] [--url http://localhost:3000/route] [--json]` | reads `.html`, `.css`, `.jsx`, `.tsx`, `.vue`, `.svelte`, `.astro` including Tailwind class strings and `cn/clsx/cva` calls; skips `node_modules`, `dist`, `build` |
| `node scripts/capture.mjs <url> --routes /,/pricing --sizes desktop,phone [--selector] [--full] [--dark]`, `--cdp 9222 --target "<window>"` | 2x PNG product screenshots at 1440x900 and 390x844 |
| `node scripts/imagegen.mjs "<prompt>" --size 1280x800 --n 1 --out ..` | FLUX.1.1-pro via Together (paid, needs `TOGETHER_API_KEY`) |
| `node scripts/install-hook.mjs` | adds a PostToolUse hook (`lint-hook.mjs`) reporting Floor findings on every write |

**Dependencies:** static sloplint and `theme.mjs` are zero-dependency Node 18+ (verified: ran on the Tailwind fixture, 20 FAIL, 10 REFLEX, 11 WARN). The render tier, `capture.mjs` and `picture.mjs` need **`puppeteer-core`** (not installed globally on this machine; `npm i -g puppeteer-core` or `HALLMARK_PUPPETEER`) and Chrome (`CHROME_PATH`). Without it sloplint prints that the render tier did not run.

#### 2.4 Data it provides

- **50 themes** in four genres. Category coverage by keywords: architecture, interiors, construction (blueprint, formwork, terrazzo); hotel, spa, pool (refract); health, pharmacy (dose); fintech, banking (dusk); SaaS, billing (coral); dev tools (cobalt, terminal); AI (lumen, bloom); farm, orchard, cider, winery (garden, solstice, furrow, spore); roastery, bakery, bookshop (vellum, blackletter display); distillery, brewery (hedgerow); fashion, gallery, ceramics (atelier, kiln, loom); agency, studio (studio, brutal, grid); music, venue (overprint, ultraviolet, carnival); fitness, running (sport); ski, outdoor (piste); events, markets (broadside, pasteup); education (werkstatt); publishing (newsprint, specimen, editorial). **No real-estate, restaurant, law or trades theme by keyword.**
- **21 macrostructures** with a six-axis fingerprint (heading placement, body composition, divider language, button voice, image treatment, reveal pattern) and a **domain-to-trio table** (restaurant: Photographic, Long Document, Catalogue; agency: Portfolio Grid, Split Studio, Index-First; fintech: Stat-Led, Workbench, Long Document; SaaS: Bento Grid, Workbench, Stat-Led). A SaaS section deck with base cards (spec sheet, worked example, changelog, comparison anatomy, pricing, FAQ) and material cards that exist only with real material.
- **`anatomy.md` by visitor job** (subscribe, book, visit, attend, buy, try, sign up, hire, join, listen): where the action lives, the category's own sections, how real sites end. Drawn from about fifty real independent homepages. The most transferable file in either skill.
- **17 compositions** (`layout.md` § 5) with sizes: Split, Showcase, Grid, Bento, Rows, Table, Figures, Steps, Statement, Band, Form, Rail, Pinned, Switcher, Index, Schedule, Offer; **8 hero postures** (Settled, Stage, Banner, Ledge, Corridor, Poster, Counter, Index).
- **Photos:** 755 Wikimedia Commons (CC BY-SA 4.0 405, CC BY-SA 3.0 106, CC0 73, CC BY 2.0 52, CC BY 4.0 49, PD 23 ...), tagged craft, workshop, hands, travel, farm, studio, architecture 37, interior 18, kitchen 20, cafe 20, bakery 19, restaurant 15, home 21. Probe: "house", "kitchen", "restaurant", "hotel room", "office", "bread", "coffee" return picks; "dentist", "plumber", "luxury apartment living room", "modern house exterior" return nothing. Hotlinks Commons thumbnails unless `--save`.
- **Fonts:** banned-as-default list (Inter, Roboto, Open Sans, Lato, Poppins, Source Sans, Nunito, Montserrat, Raleway, Work Sans, DM Sans, Plus Jakarta Sans, system-ui, Arial, Helvetica; Merriweather, Lora, Georgia as body serif); "saturated" list needing an argument (Playfair, Cormorant Garamond, DM Serif Display, Fraunces, Instrument Serif, Recoleta, Space Grotesk, Hubot Sans, Bebas Neue, Unbounded; Geist, Instrument Sans, Mona Sans as body); unused display faces by class including Fontshare (Gambetta, Erode, Clash Grotesk, Satoshi, General Sans, Switzer, Sentient).
- **Twelve ways to open a section** without an eyebrow (`craft.md` § 7); **missing facts** as a dashed text slot, two a page at most; forms that post nowhere say so; `patterns.md` shapes for eight control states, slots, one reveal, a pausable loop.
- **Brand truth protocol:** for a real brand, fetch the homepage plus same-origin CSS only (https, no private IPs, no scripts), cluster colour literals, record `.hallmark/brand-spec.md` with an attestation; "memory hex = fail".

#### 2.5 Hard rules (quoted numbers)

- **Floor (never waivable):** tokens for every colour and font; no `transition: all`, no animating width, height, top, left; no single italic word in a roman heading; `overflow-x: clip` on `html` and `body`, never `100vw`; `minmax(0, 1fr)` image tracks; instant `:focus-visible`; reduced-motion fallback and content visible without JS; **no invented metric, testimonial, logo wall or case-study count**; **no eyebrow and no tracked-caps or small-caps label** (15 px or under, tracking past 0.03em); no middle-dot meta strings or arrows glued to links; no purple-to-blue gradient, card in a card, emoji icon or drawn browser window; hero headline, sentence and action visible at 1280x800; about 80 words a screen; container capped (1360 to 1520) at 1920; the **CSS stamp** must be the first line of the CSS (gate 20); no `#000` or `#fff` outside tokens; hero not sized in `vh`; raw spacing where a `--space-*` token exists fails (24a); fake send (gate 70); copy tells incl. **em and en dashes**, "Learn more", "Get started", "Book a demo" as second actions.
- **Reflex (waivable on the record):** Inter or Roboto display; three equal icon-tile cards; gradient text; accent past 5% of a viewport (render fails past 8%); glow, mesh, aurora, orbs (29); the cream + high-contrast serif + terracotta look (65); Tailwind default palette (74); **image scaling on hover** (11); bounce easing; section gap under 120 px at 1440; h2 median under 40 px; photo wall past a third of the page; drawn SVG illustrations past icon size; phone, laptop or terminal frames (one allowed with real content).
- **Sizes:** container 1440 with 64 px gutter (1312 content), 12 columns 32 px apart; display 84 px, display-s 60, section 52, title 25, lead 21, body 16, label 14 at 1440 (1.25 ratio); section gaps 120, 144, 176 px; six to nine sections; hero head seven words or fewer (50 characters), sentence twelve words or fewer; 450 visible words a page.
- **Motion:** durations 120, 220, 420 ms; stagger 30 to 50 ms rows, 60 to 100 ms blocks, 500 ms total; **one reveal per page**, one scroll-choreography pattern per page (pinned chapter, scrub headline, progress spine, sticky diptych, all CSS `animation-timeline` with static end state); hero entrance 0.4 to 0.8 s; **never parallax, custom cursors, cursor followers**; loops 4 s or slower (ambient 8 s+), paused off screen; "GSAP only when a timeline is the product"; "3D and WebGL only when the product is 3D and the visitor handles it".
- **Colour:** OKLCH; paper L 92 to 98, chroma 0.005 to 0.015; ink L 16 to 24; one accent chroma 0.12 to 0.22 with an `--color-accent-ink`; postures Restrained, Committed (30 to 60%), Full palette, Drenched.
- **Type:** two families plus one outlier with one role; three weights at most as extremes (300 with 800; 400 with 700); display tracking -0.02 to -0.04em, line-height 1.0 to 1.15.

#### 2.6 Asks and waits (autonomous-pipeline view)

- **Step 1 "Ask once"**: one message with four questions (material, audience, use, tone) even on a five-word prompt; "go ahead" infers. Bypass: the skill itself says "When the prompt answers all four, or no one can answer (a headless run, a batch), do not ask." Our brief or `DESIGN.md` answers them; state "headless run" in the agent prompt.
- **Pre-flight conflicting signals:** "name the conflict ... ask for confirmation". Bypass: a `DESIGN.md` at the root is a locked system that overrides everything, so writing ours first removes the conflict.
- **Picks block** is a redirect window, not a wait.
- **Comp step (signal 9):** fires only when `TOGETHER_API_KEY` is set; shows two FLUX comps and "stop and ask which one". Bypass: keep the key unset in build sessions (it is also paid).
- **Brand truth:** when fetching is impossible it asks once for the primary hex. Bypass: our research step supplies the colours or "no brand lock".
- **Existing projects:** "never delete a route or a component tree without a file-level plan the user approved"; redesign "no file deleted ... without a file-level plan the user approved". Bypass: build in a fresh folder or new files beside the old.
- Fresh-context reviews run as foreground subagents (no wait on the user).

#### 2.7 Quality verdict: 4 / 5

Sharpest anti-generation thinking of the two (anatomy by job, eyebrow and tracked-caps bans, stamp and log for variety, mass rules against thin sections, brand-truth protocol) and a fast static linter that reads TSX and Tailwind. Loses a point because its restraint (one reveal, no parallax, 450 words, 3D only for 3D products) caps the "stun the visitor" ambition, its Floor gate 20 FAILs every page without its CSS stamp, its 50 themes miss several of our main categories; its render tier needs `puppeteer-core` we do not have installed.

#### 2.8 Pipeline fit and best categories

| Step | Use |
|---|---|
| Research | `anatomy.md` (job decides the sections and the close); `brand-truth.md` protocol when a business has a site |
| Direction | themes as material references (pictures plus palette balance), macrostructure fingerprint for variety, domain trios, hero postures; `theme.mjs check --face/--hue` against reflex picks |
| Copy | craft § 6 swap test, three tests a line, refused-voice list, twelve section openings |
| Build | compositions with numbers, missing-fact slots, form that posts nowhere honestly, eight control states |
| Motion | scroll-choreography CSS patterns as low-cost fallbacks and reduced-motion end states |
| Review, QA | `sloplint.mjs <src> --genre <g>` static tier on `.tsx` (ignore gate 20 or add the stamp); `--render --url` once `puppeteer-core` is installed; the hero and finish fresh-context review prompts |

Strongest for: editorial and publishing, agencies and studios, SaaS and developer tools, craft makers, farms and drinks producers, events. Weakest for: real estate, law, clinics, trades, restaurants (no theme keywords; restaurant only via the book job).

---

### 3. Conflicts

#### 3.1 Between the two skills

| Topic | design-taste-frontend | hallmark |
|---|---|---|
| Fonts | deals Work Sans, Nunito, Lora, Fraunces, Instrument Serif, Geist, Mona Sans, Instrument Sans, Outfit | bans Work Sans, Nunito, Lora as defaults; Fraunces, Instrument Serif, Geist, Mona Sans, Instrument Sans "saturated" |
| Weights | never 700 or 800; display 400/500 | three weights as extremes: 300 + 800 or 400 + 700 |
| Captions | none under any image, ever | facts from the prompt under or beside the picture (dish and price) |
| Credits | one line naming sources only, list on `credits.html` | "Photographs:" then each credit on the page |
| Photo hover | zoom 1.02 to 1.03 is mandatory on linked photos | image scaling on hover is a Reflex tell (11) |
| Photo treatment | never grade, duotone, filter | theme treatment (mono, duotone, tint) on every photo |
| Text on photos | never on a place, no scrim | Poster hero with a 35 to 65% ink scrim |
| Section height | exactly 1 or 2 screens (100svh) | content sets height, 520 to 900 px |
| Container | 1280 wrap, 80 px gutter, 24 px column gap | 1440 container, 64 px gutter, 32 px column gap |
| Scroll motion | nothing but the dealt moment; no reveals | one reveal per page allowed, one scroll pattern |
| Words | 34 to 80 a screen, about 900 a page | 80 a screen, 450 a page |
| Eyebrows | 1 or 2 a page allowed | Floor ban |
| FAQ | always open | may be a disclosure |
| Rails and sticky | no swipe rows, nothing sticky but a moment | Rail composition, sticky buy bar, sticky diptych allowed |
| Dark | dark pages and heroes tech only | atmospheric genre dark by default |
| Asking | never | asks once unless headless |

#### 3.2 With our playbook

- **Lenis:** taste bans any smooth-scroll library; playbook default stack includes Lenis synced to GSAP. Hallmark silent but "CSS first, GSAP only when a timeline is the product".
- **Scroll reveals:** playbook `motion.md` "Section reveal: fade and 24 to 40 px rise, staggered"; taste bans every scroll reveal; hallmark allows one per page.
- **Magnetic buttons, cursor trails, marquees, depth carousels, glass booking cards, rotating word slots, fly-in videos** (in `categories.md` signatures): banned or capped by taste (magnetic, carousel, glass, tilt, marquee off tech) and hallmark (cursor followers, parallax, glow).
- **3D and shaders:** taste allows them only on tech, gaming, software, hardware; hallmark only when the product is 3D. Our playbook: "no limit on ambition" with a 3D budget for any category. Real estate "scroll-scrubbed fly-in to a home" and restaurant "flavour slider floods the screen" fail taste outright.
- **Next.js:** taste wants a static export (`output: 'export'`); our forms use Server Actions or route handlers. Its gate accepts a dev-server URL, so use that.
- **Contacts:** taste rule 9 bans house numbers, postcodes, phone formats; our SEO and GEO checklist needs full NAP and LocalBusiness schema. Rule 9 exists for invented clients; for a real business our facts win.
- **Fake form success:** both agree with our forms doc (no success without a real send).
- **Copy style:** both ban em and en dashes like our `content.md`; taste's copy device budget and default-cast list go beyond our `check-copy.sh`.
- **Stop hooks:** taste's skill-scoped Stop hook versus our `hooks/require-pass.mjs`; `skills-map.md` already says not to install it, but invoking the skill installs it for the session automatically.
- **Category palettes:** our quality standard calls a `ui-ux-pro-max` category palette "stock colour"; taste's trade palettes are the same kind of default. Keep them as ideas, never the palette.

#### 3.3 Likely conflicts with neighbouring skills

- **impeccable:** its `new-work.md` lists Fraunces, Playfair, Cormorant, Lora, Crimson, Newsreader, Syne, Space Grotesk, IBM Plex, DM Sans, Outfit, Plus Jakarta Sans, Instrument Sans as training-data defaults needing a reason: taste deals six of these, hallmark themes use Syne, Outfit, Instrument Serif and Instrument Sans.
- **antislop / antislop-ui:** R-06 tracked uppercase labels and R-08 arrows on every button agree with hallmark (Floor 67, 63); taste's `svg.m-arrow` on the primary is limited to "actions that need one". Antislop's "Inter, Geist, Space Grotesk valid with a reason" is softer than both.
- **ui-ux-pro-max:** category palettes and GSAP presets; hallmark gate 74 flags framework default palettes; taste would FAIL GSAP on any non-tech page.
- **charles-hero-effects, charles-liquid-glass:** grain, prism glass, god rays, liquid glass on a hero: taste bans glass on every kind and every effect off tech; hallmark gate 29 (glow, wash, orbs) and texture budget. Fine for tech categories, conflict for real estate, clinics, restaurants.
- **charles-unreasonable-craft, cast, paint (genjutsu):** wow-factor motion versus taste's three-layer motion limit and hallmark's one reveal.
- **charles-design-tips:** sentence case and labels above fields agree with both.

---

### 4. Useful and not yet used by the playbook

`skills-map.md` uses taste for palettes, `copy-tells.md`, `copy-lint.mjs`, `check.mjs`; hallmark for themes, macrostructures and `sloplint --render`. Not yet used:

1. **hallmark `anatomy.md`:** section sets and the close by visitor job (book, visit, buy, hire, attend, sign up). Map each of our categories to a job and feed it into `category-recipes.md` (restaurant = book, real estate = book a viewing (book plus hire), clinic = book, law = hire, retail = buy, SaaS = sign up, hotel = book, events = attend).
2. **hallmark `brand-truth.md`:** fetch-and-cluster protocol with an attestation file, for every business that already has a website. Our `brand.md` asks for a source per colour; this is the mechanical way.
3. **hallmark `sloplint.mjs` static tier on `.tsx`:** zero-dependency, catches Tailwind `uppercase tracking-*`, `transition-all`, `bg-[#hex]`, `animate-bounce`, `hover:scale` on images, glass, orbs. Run with `--json` and ignore gate 20 (or write the stamp line). Install `puppeteer-core` to unlock the render tier and `capture.mjs`.
4. **hallmark `capture.mjs`:** real product screenshots at 2x for SaaS clients with a reachable app (gate 84, "never mock a product you could capture").
5. **hallmark twelve section openings and missing-fact text slots:** a concrete replacement for eyebrows and for `TODO(client):` items that would otherwise show on the page.
6. **taste `photos.mjs search` and `credits`:** licensed Commons stand-ins with a vetting checklist (no readable business names, no faces as staff, one grade) and a compliant one-line credit plus credits page. Our `media.md` can point to it for clients without photos.
7. **taste `icons.mjs`:** real full-colour brand logos for integrations (CC0 `logos` set, simple-icons), with trademark notes and `icons-credits.json`. Our stack only names Iconify for UI glyphs.
8. **taste `perf.mjs` budget table:** exact thresholds (images 2,400 KiB fail, single 700, JS 900, CLS 0.25, WebGL contexts 4) as a second opinion beside Lighthouse.
9. **taste copy registers and device budget:** per-trade voice table (estate agent and architecture: restraint or facts only; law: facts only; trades: refusal; restaurants: sensory or historical) and countable device caps; plus the "rival's name" test and the fresh-reader subagent check.
10. **taste non-WebGL moments:** photo-chapters, pinned-chapters, picture-develops (film), word-highlight as the "signature moment" for categories where shaders read wrong (real estate rooms, hotel rooms, restaurants, clinics). Port the idea to GSAP within our motion rules.
11. **taste hours and forms recipes:** `<dl class="hours" data-tz>` with an open-now line that never runs on assumed hours; one status line with `role="status"`, error under each field, first invalid field focused, success only after a real send.
12. **taste product-page rules:** product big in at most three sections, a different picture every section, every headline promise pictured, swatches swap the picture, no fact twice. Directly useful for retail and fashion.
13. **hallmark fingerprint log:** six-axis fingerprint compared against the last three builds, a mechanical version of our originality test.

### 5. Real estate specifically

Neither skill covers it. Taste maps "real estate", "realtor", "property" and "letting agent" to the `agency` trade and the service plan (services list, work grid, steps, people row, booking form) with no listing, floor plan or location section; its photo library has no homes. Hallmark has no theme keyed to property; `blueprint` (architecture, interiors, construction) and `terrazzo` (materials, architects, stone, timber) are the nearest, `refract` for resort-style developments; its library returns "house", "kitchen", "interior" and "home" frames but nothing for "luxury apartment" or "house exterior". Use hallmark's `book` and `hire` anatomies plus our own `category-recipes.md` for listings, location and floor plans, taste's photo-chapters moment for a room-by-room tour, taste's `restraint` or `facts only` registers for copy; live Commons search only as stand-ins until the client's own photography arrives.


---

## D: impeccable, ui-ux-pro-max, awesome-design-md, frontend-design, image-to-code, paint, prototype, learn-taste

Read-only audit, 2026-12-18. Skills folder `C:/Users/antoa/.claude/skills/`. Every SKILL.md read in full; references, scripts and data opened or skimmed as noted; scripts run only in harmless modes (`--help`, `--list-rules`, sample queries) from a temp folder. Nothing in any skill or repo was edited.

Headline findings first:

1. **impeccable is the deepest skill in this set** (v4.11.0, engine 0.1.30 cached at `~/.impeccable/bin/0.1.30`), with a real CLI: a 62-rule detector, screenshot and first-viewport checkers, font fetcher, comp diff. It is also the most gate-heavy: `init`, `shape`, direction rounds, comp approval, `overdrive`, `critique`, `document` and the `live`/`generate` loops all wait for a person. Its deterministic verbs ask nothing and should be the pipeline's main use.
2. **`concept-seed` refuses to run without PRODUCT.md** (`NO_PRODUCT_MD: the dice stay in the cup`). The pipeline must write PRODUCT.md itself from research before calling impeccable's direction flow.
3. **paint cannot run on this machine.** It needs genjutsu's `_jutsu` module folder (with `motion-principles`); none exists under `~/.claude/skills`, `~/.agents/skills` or the plugin cache. `cast` and `bunshin` are the same: SKILL.md only. Its knowledge (thesis templates, audit split) is still usable by reading.
4. **prototype and learn-taste carry `disable-model-invocation: true`**: the Skill tool cannot load them; an agent can only read the files.
5. **frontend-design local and plugin copies are identical in content.** The only difference is CRLF line endings on the local copy (9,461 vs 9,390 bytes, 71 lines).
6. **ui-ux-pro-max palettes are untouched Tailwind 600/700 values** and its font pairings sit on impeccable's banned-default list. Use its UX rules, landing patterns, category "avoid" lists, stack and GSAP rows; never its colours or fonts.
7. **Playbook conflict found:** `docs/craft.md` line 60 sets the entrance order "nav, eyebrow, H1, sub, button"; impeccable bans kickers and eyebrows outright ("no brief earns it back") and its detector fires `kicker-above-heading` and `hero-eyebrow-chip`. frontend-design, antislop and charles-unslop also flag eyebrows. The playbook should drop the eyebrow from its entrance order or waive the rule in writing.

---

### 1. impeccable

**Files (63):** `SKILL.md` (12.8 KB); `reference/` 45 playbooks plus `reference/degraded/` 5 inline fallbacks for the shipped subagents (about 500 KB total); `scripts/impeccable` (sh launcher), `impeccable.cmd` (Windows launcher), `live-browser*.js` (the in-page overlay, 580 KB), `modern-screenshot.umd.js`, `command-metadata.json`, `engine-checksums.txt`, `VERSION` (0.1.30), `data/font-index.json` (font metric index for `font-match`) and `font-index-failures.json`. Apache 2.0.

**What it really does.** A design-director operating system. It splits truth into PRODUCT.md (users, jobs, claims, stack), DESIGN.md (visual system, Stitch format, plus `.impeccable/design.json` sidecar) and per-surface briefs holding a "Direction contract". New work runs: decide what is already true (redesign, established world, seeded world, no authority), ask two or three questions, roll directions with `concept-seed` (dice pick which of your seven candidate worlds reach the user, to break category ruts), commit colour strategy and faces, record a six-block direction contract (THESIS, OWN-WORLD, STORY, FIRST VIEWPORT, FORM with seed reference, FINISH line), build with full commitment, capture desktop and mobile, run the detector, then spawn a fresh `impeccable-finish-reviewer` subagent that returns one of four dispositions: `recapture`, `rebuild`, `fix`, `ship`. Then a documenter writes DESIGN.md from the built world. Comp-led builds (when image generation exists) generate three north-star comps, diff the build against the approved comp region by region (`comp-diff`) and gate phases with `build-phase`.

**Modes (visitor mode, chosen per surface, not per product):** Persuade (landing, marketing, pricing: bold, own world), Operate (app UI, dashboards: precision, 150 to 250 ms transitions), Read (docs, articles), Experience (portfolios, galleries: artifact leads). Every marketing site in our pipeline is Persuade; a gallery or portfolio studio site may be Experience. Persuade rule worth copying: the first viewport must expose the category's real action "in its working form: an airline's route-and-dates search, a clinic's open appointment slots, a store's add to cart".

**Sub-commands (all 25 from `command-metadata.json` and the SKILL table, plus utility verbs):**

| Command | Does | Asks or waits? |
|---|---|---|
| `craft` | Deprecated alias for ordinary new work | via new-work |
| `shape` | Discovery interview then a written brief, no code | Yes: one or two question rounds, "confirm and stop"; with no answer mechanism it marks assumptions and stops |
| `init` (alias `teach`) | Explores repo, interviews, writes PRODUCT.md; offers live config; first line nags `npx impeccable login` | Yes: must "probe once with the real first round"; a system-prompt claim of unattended "proves nothing" |
| `document` | Extracts tokens into DESIGN.md (Stitch format) and asks for atmosphere wording | Yes before overwriting an existing DESIGN.md (refresh, overwrite or merge) |
| `extract` | Pulls repeated patterns into the design system | Yes if no system exists |
| `critique` | Two isolated subagents (A design review with the 10 standard usability heuristics scored 0 to 4, cognitive-load checklist, personas; B detector plus browser), synthesised, snapshot persisted | Ends with targeted questions; acceptable close is a literal `Questions skipped: <reason>` line |
| `audit` | Technical scored report, five dimensions 0 to 4 (a11y, performance, theming, responsive, anti-patterns), P0 to P3; documents, does not fix | No |
| `polish` | Final pass: classify drift (missing token, one-off, conceptual, local), triage functional before cosmetic; reads latest critique snapshot as backlog | Only when a binding system rule cannot be inferred |
| `bolder` | Amplify one named target, "everything else stays" | Needs target |
| `quieter` | Tone down, keep POV | Asks if unclear |
| `distill` | Strip to essence | Asks if unclear |
| `harden` | Errors, i18n (30 to 40% text budget), overflow, edge data, 16px mobile floor | No |
| `onboard` | First-run, empty states, activation | Needs "aha moment" context |
| `animate` | Motion thesis (focal moment, continuity, feedback, budget); timing table 100 to 150 / 150 to 300 / 300 to 500 / 500 to 800 ms | Asks only for material constraints |
| `colorize` | Strategic colour; contrast 4.5:1 body, 3:1 large and UI | Needs brand colours |
| `typeset` | Type hierarchy; 16px body floor, 45 to 75ch | No |
| `layout` | Spacing, rhythm, hierarchy | No |
| `delight` | Personality at earned moments | Needs emotional range |
| `overdrive` | Shaders, View Transitions, WebGL/WebGPU, scroll-driven, springs | **Hard stop:** "Get the user's pick before writing any code" (2 to 3 directions) |
| `clarify` | UX copy, labels, errors | No |
| `adapt` | Breakpoints (640, 768, 1024), 44px targets, `clamp()` | No |
| `optimize` | LCP, INP under 200 ms, CLS, images 80 to 85% quality | No |
| `live` | Browser overlay: pick elements, AI variants hot-swapped by HMR, poll loop | Interactive loop, person required |
| `generate [n] [action] [element]` | Fast lane into live: n variants (default 3, cap 8) of a named element | Person cycles and accepts |
| `hooks on/off/status/ignore-*/reset` | Installs a detector hook into `.claude/settings.local.json` | Writes harness settings |
| `doctor` | Reports drift between project artifacts and this version | Never repairs unasked |
| `foundations [id]` | Offline roadmap: secrets out of repo, 404, icons, CI and more | Offers to fix next item |
| `pin/unpin <cmd>` | Creates a `/<command>` shortcut | No |

**Engine verbs (exact commands; launcher path `C:/Users/antoa/.claude/skills/impeccable/scripts/impeccable` (`impeccable.cmd` from cmd or PowerShell); run from the project root):**

- `impeccable context [--target <path>]`: loads PRODUCT.md, DESIGN.md, surface brief, platform guidance; prints directives (`NO_PRODUCT_MD`, `CONTEXT_STALE`, `MANUAL_DETECTOR_REQUIRED`, `ACCOUNT:`). Run once per session.
- `impeccable detect [--json] [--viewport 390x844] [--scope type,layout] [--changed] [--sarif|--github] <files|dirs|url>`; `--list-rules` prints the catalogue. URL scans hide consent banners by default. Tested: works offline on files.
- `impeccable first-viewport <url> --thesis <selector> --action <selector> [--viewport WxH ...] [--capture .impeccable/review] [--figures-supplied]`: writes `desktop.png`, `mobile.png`, checks fold, gaps, sample labels, dead action.
- `impeccable shot <page|url> [--viewport WxH,...] [--full] [--out <dir>]`: batched captures.
- `impeccable font-fetch "<Family>" [--weights 400,700] [--italic] [--out assets/fonts]`: downloads Google WOFF2 (latin and latin-ext) and prints `@font-face`. Useful for self-hosting in Next.js `next/font/local`.
- `impeccable comp-diff --comp <png> --build <png> [--spec spec.json] [--out-dir dir] [--threshold 0.75] [--json]`: region scores against an approved comp.
- `impeccable concept-seed --scope direction|surface --mode persuade|operate|read|experience`: the roll; prints MODE RULES, PRESENTATION and a 16-hex SEED REFERENCE (or "unavailable"; the help text mentions a "roll API", so it likely calls a remote service). Refuses without PRODUCT.md. `--replace-world`, `--check-seed <ref>`.
- `impeccable surface-brief read|write <target> <body-file>`; `build-phase start|advance|finish --disposition <...>`; `embed-prompt --scan <asset-dir>` (raster provenance); `serve-question` (decision page, `--wait`); `critique-storage` / `audit-storage`; `signals` (JSON for routing); `generate-image --ref`; `font-match`; `motion-capture`; `detect-csp`; `component-review capture|serve`; `world <id> [--print]` (seeds DESIGN.md from the online worlds catalogue; **needs an account, some worlds need Pro**); `taste`; `login`; `telemetry off|on|status`.

**Detector rules (62, `detect --list-rules`):** slop family: side-tab, border-accent-on-rounded, overused-font (Inter, Roboto, Fraunces, Geist, Plus Jakarta Sans, Space Grotesk), flat-type-hierarchy (under 1.25x steps), gradient-text, ai-color-palette (purple/violet gradients, cyan on dark), cream-palette, nested-cards, monotonous-spacing, bounce-easing (advisory), pulsing-dot, blinking-cursor (advisory), shape-assembled-illustration (advisory), organic-clip-path, buried-raster, hard-offset-shadow, dark-glow, radial-halo, radial-spotlight-glow, **marquee**, icon-tile-stack, italic-serif-display, hero-eyebrow-chip, **kicker-above-heading**, numbered-section-labels (advisory), em-dash-overuse (advisory, 8+ at one per 500 chars), marketing-buzzword, aphoristic-cadence, oversized-h1, extreme-negative-tracking, gpt-thin-border-wide-shadow, repeating-stripes-gradient, codex-grid-background, theater-slop-phrase. Quality family: broken-image, script-error, content-hidden-at-rest, edge-flush-cards, text-occlusion, first-viewport-column-overflow, gray-on-color, low-contrast, line-length, cramped-padding, body-text-viewport-edge, tight-leading, skipped-heading, heading-rhythm, justified-text, straggler, unbalanced-heading, tiny-text, undersized-ui-text, all-caps-body, wide-tracking, text-overflow, repeated-container-text, clipped-overflow-container, design-system-font/color/radius/font-size (drift against DESIGN.md).

**Hard rules (craft-floor.md, loaded before every UI edit):** body and placeholder contrast 4.5:1, large 3:1; secondary text on colour tinted from the hue, never grey; shadows need offset and blur; more space above a heading than below; body measure 65 to 75ch; display max 6rem; tracking floor -0.04em; one authored motion moment, exponential ease-out from an already-visible default; theme selection, caret, scrollbars, focus rings, underline offset, tabular numerals. **Absolute ban:** kicker or eyebrow above a heading. Refused defaults: same-size icon cards as page structure, nested cards ("always wrong"), hero-metric template, 01/02/03 section numbers, needless modals, gradient text, decorative glass, one-sided border bars, hard offset shadows outside neobrutalism, sparklines and rings as filler, monospace as costume, system display faces (Impact, Arial Black), emoji or Unicode icons, geometric masks for organic edges, light/dark picked by category. new-work.md font blacklist for Persuade: Fraunces, Playfair Display, Cormorant, Lora, Crimson, Newsreader, Syne, Space Grotesk, Space Mono, IBM Plex, Inter as display, DM Sans, DM Serif, Outfit, Plus Jakarta Sans, Instrument Sans. Four AI clusters to avoid when free: cream plus serif plus terracotta; near-black plus one neon; broadsheet hairlines plus italic serif plus mono labels; flat ink plus black boxes plus hard shadows plus condensed display. Colour strategies: Restrained, Committed (one saturated colour on 30 to 60% of surface), Full palette (3 to 4 roles), Drenched. Dark or light decided by one sentence of physical scene. Loaded-symbol ban (Rising Sun rays, Confederate flag, Nazi-era insignia). Never copy the direction contract into shipped code, comments, data attributes or JSON-LD.

**Ask-and-wait flows and how an autonomous pipeline gets past them:**
- Write PRODUCT.md ourselves from step 1 research (users, jobs, proof, `## Platform` web, `## Stack` Next.js/Tailwind/GSAP/Lenis/R3F) and label inferred facts. Then `init` never runs and `concept-seed` works.
- Never call bare `/impeccable` (it shows a menu and "never auto-run a command").
- Never use `shape`, `live`, `generate`, `overdrive` (hard pick gate) or the decision page (`serve-question --wait`). For overdrive ideas read `reference/overdrive.md` as a toolkit.
- Pass every command an explicit target and the line "unattended run, no question tool: decide from the brief and label assumptions". new-work.md itself defines the unattended path: one correction round (fix or rebuild), then the next verdict is final.
- `critique` in a subagent context: it prescribes a "read-only or delegated run" with the banner `DEGRADED: single-context (delegated read-only run)` and detect at each viewport; accept `Questions skipped: unattended`.
- `document`: give the choice up front (refresh on a fresh project) so the documenter does not ask.
- The shipped agents (`impeccable-finish-reviewer`, documenter, asset producer, motion reviewer, manual-edit applier) are **not installed** (`~/.claude/agents` does not exist). Spawn a fresh general-purpose subagent with `reference/degraded/finish-reviewer.md` as its brief, plus screenshots and the contract; disclose the substitution in one line.
- `hooks on` writes `.claude/settings.local.json`; only enable on purpose.

**Conflicts.** With ui-ux-pro-max: its font pairings (Playfair, Space Grotesk, DM Sans, Inter, Outfit, Plus Jakarta Sans, Cormorant, Lora, Syne, IBM Plex, Newsreader, Crimson Pro) are on impeccable's blacklist; its Glassmorphism and Liquid Glass picks for real estate, hotel and SaaS hit "glass as decoration". With awesome-design-md: its font substitutes recommend Inter (overused-font rule). With image-to-code: it proposes "infinite brand marquee strip" and "subtle technical grid / dotted field" (detector `marquee`, `codex-grid-background`). With paint: both write a design-system file (paint MASTER.md vs DESIGN.md) and both run their own thesis gates. With learn-taste: both write DESIGN.md; learn-taste's section names (Surfaces, Color, Typography...) do not follow the Stitch format impeccable's `doctor` and design-system detector expect. Likely with design-taste-frontend and hallmark: both deal looks of their own; impeccable says a pinned world must not be re-rolled, so the pipeline must pick one dealer per project. Hallmark permits a marquee that pauses on hover and focus; impeccable flags any auto-scrolling marquee. charles-* skills agree on eyebrows and AI tells; charles-unreasonable-craft and impeccable both want a fresh-context critic, so run one, not two. Playbook: `craft.md` entrance order includes "eyebrow"; `craft.md` spring pop `cubic-bezier(.34,1.56,.64,1)` overshoots and may trip `bounce-easing` (advisory); `motion.md` and `design-directions.md` allow marquees.

**Verdict: 5/5 for knowledge and tooling, 3/5 for autonomy as shipped.** Best-argued rules of the set, a real offline detector, measurable first-viewport and comp gates, explicit unattended clauses. Cost: many gates, a long contract to honour, subagents not installed, `world` and Pro rules behind an account.

**Pipeline fit:** direction (new-work world steps, colour strategy, font blacklist, direction contract, `concept-seed` after PRODUCT.md), brand (`colorize`, `typeset`, `font-fetch`), build (craft-floor before every edit), motion (`animate` thesis; `overdrive` toolkit read-only), review (`critique` delegated, `audit`, finish-review checklist), QA (`detect --json` on source and URL at 1440x900 and 390x844, `first-viewport`, `foundations`), polish (`polish`, `harden`, `clarify`, `adapt`, `optimize`). Strongest categories: all Persuade surfaces; especially hospitality, restaurants, studios, retail and real estate where an own-world identity beats category templates; Read mode for law and clinic resource pages.

---

### 2. ui-ux-pro-max

**Files (84):** `SKILL.md` (18.9 KB); `references/quick-reference.md` (all 141 UX rules in 10 categories) and `references/pro-rules.md` (native/mobile app polish plus pre-delivery checklist, explicitly scoped to app UI, not web); `scripts/search.py` (CLI), `core.py` (BM25-style search), `design_system.py` (aggregator, token compiler), `preview.py` (static HTML preview), `reasoning_contract.py`, `validate_data.py`, 18 pytest files plus fixtures; `data/` 16 CSV and 4 JSON plus `stacks/` 22 CSV.

**Data (from `catalog-summary.json`, verified 2026-11-04):** styles 89 (80 searchable: 51 active, 29 supplemental; 9 deprecated); 194 product types each with palette and reasoning profile; 74 font pairings; 1,934 Google Fonts with category, axes, subsets, popularity and licences; 105 curated icons plus 1,512 Phosphor upstream; 141 UX guidelines; 17 GSAP motion presets (hover, scroll reveal, stagger, page transition, parallax, skeleton, carousel in Subtle/Standard/Complex tiers); 25 chart types; 34 landing patterns; 44 React performance rows; 32 app-interface rows; 22 stacks with 1,278 guidelines (Next.js rows marked "Applies To: nextjs 16.2").

**Business categories covered (products.csv, 194 rows).** Directly ours: Real Estate/Property, Architecture/Interior, Construction/Architecture, Home Decoration and Interior Design, Restaurant/Food Service, Bakery/Cafe, Brewery/Winery, Food Delivery, Hotel/Hospitality, Travel/Tourism Agency, Coworking Space, Wedding/Event Planning, Event Management, Legal Services, Insurance, Banking, Medical Clinic, Dental Practice, Veterinary Clinic, Pharmacy, Telemedicine, Patient Portal, Senior Care, Childcare, Beauty/Spa/Wellness, Fitness/Gym, Yoga, Home Services (Plumber/Electrician), Automotive/Car Dealership, Logistics/Delivery, Agriculture, Photography Studio, Creative Agency, Marketing Agency, Portfolio, Florist/Plant Shop, E-commerce, E-commerce Luxury, Luxury/Premium Brand, B2B Service, SaaS, Micro SaaS, Non-profit, Church, Museum/Gallery, Theatre/Cinema, Sports Team/Club, Conference landing, Open Source landing, Directory/Listing, Membership/Community. Plus around 100 app types (trackers, games, utilities) that matter little to marketing sites.

**Exact commands** (the SKILL.md path `${CLAUDE_PLUGIN_ROOT}/.claude/skills/...` is wrong for this user install; use the absolute path):

```
python C:/Users/antoa/.claude/skills/ui-ux-pro-max/scripts/search.py "<product> <industry> <mood>" --design-system [-p "Name"] [--json | -f markdown] [--variance 1-10 --motion 1-10 --density 1-10] [--tokens dtcg|css]
python .../search.py "<q>" --design-system --persist -p "Name" --output-dir "<project root>" [--page home] [--preview]
python .../search.py "<q>" --domain style|color|chart|landing|product|ux|typography|icons|gsap|react|web|google-fonts [-n 1-20] [--full] [--rtl[=full]]
python .../search.py "<q>" --stack nextjs|react|html-tailwind|shadcn|threejs|...
python .../validate_data.py ; python -m pytest .../scripts/tests
```

ASCII output carries ANSI colour codes; agents should use `--json` or `-f markdown`. `--persist` writes `design-system/<slug>/MASTER.md`, `pages/<page>.md`, `tokens.json`/`tokens.css`, `preview.html`; never overwrites without `--force`.

**Sample runs (what it actually recommends):**

| Query | Pattern | Style | Primary / accent / bg | Type |
|---|---|---|---|---|
| luxury real estate property agency | Hero-Centric Design | Glassmorphism | #0F766E / #0369A1 / #F0FDFA | Cinzel / Josefin Sans |
| fine dining restaurant | Funnel (3-Step Conversion) | Vibrant and Block-based | #DC2626 / #A16207 / #FEF2F2 | Playfair Display SC / Karla |
| law firm legal services | Trust and Authority + Conversion | Accessible and Ethical | #1E3A8A / #B45309 / #F8FAFC | EB Garamond / Lato |
| dental clinic | Hero + Testimonials + CTA | Soft UI Evolution | #0EA5E9 / #0EA5E9 / #F0F9FF | Poppins / Open Sans |
| boutique hotel hospitality | Hero + Testimonials + CTA | Liquid Glass | #1E3A8A / #A16207 / #F8FAFC | Playfair Display SC / Karla |
| plumber electrician home services | Trust and Authority + Conversion | Flat Design | #1E40AF / #EA580C / #EFF6FF | Poppins / Open Sans |
| b2b saas analytics | Hero + Features + CTA | Glassmorphism | #2563EB / #EA580C / #F8FAFC | Plus Jakarta Sans |

Every hex is a stock Tailwind 500 to 700 value; a "fine dining" funnel in vibrant block red is a poor match. The "AVOID" lines are the most useful part: real estate "Poor photos + No virtual tours"; trades "Hidden contact info + No certifications"; law "Hidden credentials + AI purple/pink gradients"; hotel "Poor photos + Complex booking"; restaurant "Low-quality imagery + Outdated hours". GSAP rows are good (SplitText chars stagger 0.015, `expo.out`, `split.revert()` on unmount, reduced-motion via `gsap.matchMedia`, headline under about 8 words). Next.js rows (`next/image`, `next/font`) are correct.

**Hard rules:** contrast 4.5:1; touch 44x44 px with 8 px spacing; CLS under 0.1; base 16 px, line-height 1.5; no text under 12 px; no emoji icons (SVG Heroicons/Lucide); hover transitions 150 to 300 ms; pre-delivery breakpoints 375, 768, 1024, 1440; bottom nav at most 5; `cursor-pointer` on all clickables.

**Asks:** "If nothing is detectable and stack guidance matters, ask the user. Never assume a stack." Bypass: pass `--stack nextjs` explicitly. `--force` "never without explicit user authorization": do not use it; write to a fresh output dir. Otherwise no waits.

**Conflicts:** fonts and palettes vs impeccable, frontend-design, playbook `brand.md` and `quality-standard.md` (which already ban its palette rows as final colours); Glassmorphism/Aurora/Liquid Glass recommendations vs impeccable and antislop; "Hero-Centric", "Trust bar" style section orders are the category template impeccable's roll exists to escape; `Parallax Storytelling` style vs hallmark's "never parallax"; MASTER.md location differs from paint (root) and impeccable (DESIGN.md).

**Verdict: 3/5.** Broad, tested, offline data with a sane query contract; design-system output is a category average and visibly AI-default. High value as a lookup table, low value as a director.

**Pipeline fit:** research (category convention and "avoid" list: `--domain product`, `--domain landing`), brand (Google Fonts catalogue search for candidates outside the blacklist: `--domain google-fonts`), build (`--stack nextjs`, `--stack threejs`, `--domain react`), motion (`--domain gsap`), review and QA (`--domain ux` per outcome; `quick-reference.md` priorities 1 to 10). Strongest for: trades, clinics, dental, vet, law, insurance, SaaS conventions; weakest for luxury, hospitality and restaurants where its picks are generic.

---

### 3. awesome-design-md

**Files (169):** `SKILL.md`, `LICENSE` (MIT) and 84 brand folders under `design-md/`, each with `DESIGN.md` (83 also have a `README.md` that only points to getdesign.md; `slack` has no README). 2.5 MB, 46,710 lines; DESIGN.md sizes 4.5 KB (kraken) to about 31 KB (airbnb).

**Brands (84), grouped:**
- AI and LLM: claude, cohere, elevenlabs, minimax, mistral.ai, ollama, replicate, runwayml, together.ai, x.ai, lovable, cursor, opencode.ai, voltagent, composio.
- Developer tools and SaaS: vercel, supabase, mongodb, clickhouse, hashicorp, sentry, posthog, resend, expo, mintlify, warp, raycast, sanity, linear.app, cal, framer, webflow, figma, miro, notion, airtable, zapier, intercom, superhuman, slack, jobright, clay.
- Fintech and crypto: stripe, wise, revolut, mercury, coinbase, kraken, binance, mastercard, nerdwallet, 1win (betting).
- Automotive and aerospace luxury: bmw, bmw-m, bugatti, ferrari, lamborghini, renault, tesla, spacex.
- Consumer, hardware, retail, telecom: apple, nike, starbucks, spotify, pinterest, uber, airbnb, oura, dji, playstation, nintendo-2001, dell-1996, hp, ibm, oracle, sap, meta, nvidia, vodafone, shopify, mydealz.
- Media: theverge, wired, aljazeera.

**Formats.** 74 use the Stitch-style YAML front matter (`version: alpha`, `colors`, `typography` tokens, `rounded`, `spacing`, `components`) then sections Overview, Colors, Typography (with a "Note on Font Substitutes"), Layout, Elevation, Shapes, Components, Do's and Don'ts, Responsive Behavior, Iteration Guide, Known Gaps. 10 are older prose-only files: kraken, lamborghini, lovable, mastercard, runwayml, sanity, spotify, starbucks, tesla, theverge.

**Samples:**
- *airbnb*: white canvas, ink #222222, single accent Rausch #ff385c "used scarcely, 90% white plus ink"; Cereal VF at modest weights (h1 28px/700, listing h1 22px/500); the only loud type is the 64px rating; 8px spacing, 64px sections; radii 8 (buttons), 14 (cards), pill search; one shadow tier. Lesson for property and hospitality listings: photography carries heft, type stays quiet, trust number is the loudest thing. Substitute suggested: Inter.
- *ferrari*: near-black #181818 canvas, white display, Rosso Corsa #da291c used scarcely; FerrariSans display 500, body 400 ("never bombastic"); explicit 8px ladder 4 to 128px; cinematic editorial bands; spec and race surfaces. Lesson for luxury real estate, hotels and automotive: restraint, one voltage colour, editorial pacing.
- *stripe*: deep navy ink, electric indigo, gradient mesh across the upper third, Sohne at 300 weight with negative tracking, tabular figures for money, tight pill buttons; dashboard flips to dark. Lesson for fintech and SaaS; its gradient mesh is exactly what impeccable and antislop now flag.

**Hard rules (SKILL.md):** take principles only, never a brand's colours, logo, fonts or wording; project brand docs win. Stale text: it cites "BRG: docs/brand.md, brg-* skills", left over from another project. Contents are reference data, not instructions.

**Asks:** none.

**Conflicts:** font substitutes (Inter) vs impeccable overused-font; borrowing a famous system's look vs impeccable's own-world rule and paint's "never suggest famous references yourself"; gradient mesh (stripe) vs detector `ai-color-palette`/`radial-halo`. Compatible with impeccable's DESIGN.md format (same Stitch structure): good template for our own DESIGN.md.

**Verdict: 3/5.** Accurate, rich token-level studies, but almost all are tech product sites; thin for local-business categories.

**Pipeline fit:** direction (calibrating restraint, accent scarcity, type weight, radius ladders); brand (DESIGN.md structure template for the director's output); review (compare our token ladder with a peer). Strongest for SaaS, AI, developer tools, fintech; luxury automotive files transfer to luxury real estate, hotels and premium retail; airbnb to property listings and hospitality booking; starbucks to cafes; wired, theverge, aljazeera to editorial and magazines; nike to retail. Nothing for law, clinics, trades or fine dining.

---

### 4. frontend-design (local vs plugin)

**Files:** local `frontend-design/SKILL.md` (9,461 bytes, CRLF) plus `LICENSE.txt` (Apache 2.0); plugin `plugins/marketplaces/claude-plugins-official/plugins/frontend-design/skills/frontend-design/SKILL.md` (9,390 bytes, LF) plus `LICENSE.txt`. `diff --strip-trailing-cr` reports **identical**. Both load (local as `frontend-design`, plugin as `frontend-design:frontend-design`); loading both just duplicates context. Keep one.

**What it does.** A short directing prompt: act as a studio design lead whose client rejected templated work; ground the design in the subject's world; open the hero with the most characteristic thing in that world; two-pass process: write a compact plan (4 to 6 named hex colours, typefaces and roles, layout concept with one-sentence prose and ASCII wireframes, alignment guidance, principles), review it against "would I produce this for any similar page?", revise and say why, then build; spend boldness in one place; screenshot and self-critique; writing guidance (user's language, active-voice CTAs like "Save changes", consistent action names, errors that do not apologise, sentence case).

**Hard rules and calibration list (quotable):** five AI clusters: (1) cream near #F4F1EA plus high-contrast serif plus terracotta near #D97757; (2) near-black plus one acid-green or vermilion accent; (3) broadsheet hairlines, zero radius, dense columns; (4) SaaS card kit: identical rounded cards, one radius, `rgba(0,0,0,.1)` shadow, gradient washes; (5) template chrome: tracked ALL-CAPS eyebrow above every heading, middle-dot meta strings, "WORD, em dash, fragment" labels, tinted near-black #0B0B0B/#111, mono data labels, "→" appended to links and buttons. Avoid: single accented word in a headline, all-caps labels, needless labels above content, 01/02/03 unless a real sequence, fade-and-slide-up on every section, hover transitions on every card. Line length under 80 characters; one or two families; type scale after The Elements of Typographic Style. The brief's own words always win.

**Asks:** "identify [the subject] yourself before designing, and confirm with the client." Bypass: state subject, audience and primary job as a decision in the plan and continue (the playbook already says this).

**Conflicts:** eyebrows vs playbook `craft.md` entrance order; "→" ban vs any CTA arrow habit; "fade-and-slide-up on each section is generic" vs playbook entrance defaults (20 to 30px rise) if applied to every section; agrees with impeccable on clusters, eyebrows, numbering, one motion moment (impeccable is stricter: kicker is a ban, not a default). ui-ux-pro-max's Playfair plus cream bakery-style outputs land in cluster 1. design-taste-frontend's "dealt moments on every page" may contradict "spend boldness in one place".

**Verdict: 4/5.** Short, current, well calibrated; no data, no checker.

**Pipeline fit:** direction (the plan plus self-review step; cluster list into the slop gate), copy (writing section), review (calibration list as checklist). Category-agnostic; especially useful for warm or bookish categories (bakeries, cafes, florists, wineries, independent hotels) that drift to cluster 1 and for tech pages that drift to cluster 2.

---

### 5. image-to-code

**Files:** `SKILL.md` only (37.7 KB). Written for Codex ("Elite website image-to-code skill for Codex").

**What it does.** Mandatory image-first workflow: generate design images first (one per section in Codex; never one compressed board; never crop old images; regenerate unclear sections fresh; add detail images), deeply analyse them (text, type scale, spacing, buttons, colours, rhythm), then implement "visually faithful to the image", resisting drift. Baseline dials: DESIGN_VARIANCE 8, VISUAL_DENSITY 3, ART_DIRECTION 8, IMPLEMENTATION_CLARITY 9, IMAGE_USAGE_PRIORITY 9, SPACING_GENEROSITY 9, ANALYSIS_PRECISION 10, IMAGE_GENERATION_EAGERNESS 10, UI_SIMPLICITY_DISCIPLINE 9. A combinatorial engine: pick 1 of 4 theme paradigms, 1 of 4 backgrounds, 1 of 6 type characters, 1 of 6 hero architectures, 1 of 6 section systems, exactly 4 of 11 signature components, exactly 2 of 6 motion cues. Default section packs (4, 8, 12 sections: hero, trust bar, features, showcase, testimonials, pricing, FAQ, CTA).

**Hard rules worth keeping:** hero headline 1 to 3 lines, never 4+; first screen readable on a small laptop; no box-in-box-in-box; no micro-UI clutter (fake system markers like "00 orchestration layer", tiny pills, runtime labels); banned words unleash, elevate, revolutionize, next-gen, seamless, transformative platform; banned fake brands Acme, Nexus, Flowbit, Quantumly, NovaCore; 21-point clarity check; "Do not ask unnecessary follow-up questions if a strong interpretation is possible" (autonomy friendly).

**Requirements and asks:** needs an image generation tool; Claude Code has none built in. Options here: ElevenLabs `creative_generate_image` (spends credits), Figma `generate_image`, Higgsfield (needs auth). No user waits, but the whole method collapses without images.

**Conflicts:** suggests "infinite brand marquee strip" and "subtle technical grid / dotted field" (impeccable detector `marquee`, `codex-grid-background`), "3D cascading card deck", "turning polaroid arc", "parallax image drift" (hallmark "never parallax"); section packs with trust bar and pricing rows are the SaaS template impeccable and frontend-design warn against; fidelity to generated comps can import model clichés (hallmark: "the comp does not get a vote on the Floor"). impeccable's comp-led path does the same job better (measured `comp-diff`, plates, provenance).

**Verdict: 2/5 here** (Codex-specific, image dependent, generic component menu); its anti-clutter and hero rules are 4/5 material.

**Pipeline fit:** build (only if a paid image model is approved; otherwise mine sections 14 to 17 and 29 for the slop gate), review (clarity check). Strongest for SaaS, startup and agency landing pages; weak for local businesses that need real photography.

---

### 6. paint (genjutsu)

**Files:** `SKILL.md` only (85 KB). Requires the genjutsu bundle's `_jutsu` modules: `room`, `tells`, `ui-ux-pro-max` (its own copy), `design-audit` (with `scripts/audit.py`), `motion-principles`, `css-native`, `gsap`, `framer-motion`, `threejs-r`, `canvas-generative`, `compose-*`, `swiftui-*`, `mobile-principles`, `desktop-principles`. **Not installed anywhere on this machine**, so its resolver prints "could not find the genjutsu modules" and the pipeline must stop. Install: `npx skills add https://genjutsu.athevon.dev -g` or the `genjutsu` plugin marketplace (`npx skills add` of the repo alone installs pipelines without modules).

**What it does.** Five phases: 1 BRAINSTORM (stack scan for gsap, motion, three, lenis, frameworks, CSS; declare "my read so far"; five domains product, audience, mood, references, stack; one question at a time; existing identity: inventory reflexes with `audit.py --group tells` then ask preserve, partial or redesign), 2 THESIS (visual thesis must cover colour roles, display face by name, spacing and edges, component style, first screen; guessability test; interaction thesis: timing range, hover, scroll, forbidden patterns, the one motion with reduced-motion form; `Allowed patterns:` line that the audit honours), 3 DESIGN SYSTEM (load `tells`, run ui-ux-pro-max with dials read off the theses, write MASTER.md at project root plus stack token files), 4 IMPLEMENT page by page, 5 AUDIT (six entries with file:line: First screen, Sections, Narrowest frame, Empty stretches, Colour roles, The one motion; then "checked here, with evidence" vs "you must run these" split). Light scope shortens to one question. Proposes `bunshin` for whole sites (measured: about 10.5 million subagent tokens, six to eight hours for seven pages).

**Hard rules:** never skip brainstorm; one question at a time; both theses explicitly validated; every token from MASTER.md; never install a dependency or start a dev server without asking; page by page validation; audit never optional; respect an existing animation library; preview gate menu (A the room, B live preview, C inline) asked once.

**Ask-and-wait and bypass:** it is built on waits, but ships a clear headless clause ("When nobody is answering"): when the request says non-interactive or "do not ask questions", answer every question from the brief as named assumptions, take the recommended preview default, mark the thesis **UNVALIDATED**, never install dependencies, do not propose bunshin (name it in the report). The pipeline must therefore install GSAP, Lenis and R3F itself before any genjutsu skill runs.

**Conflicts:** MASTER.md (paint) vs DESIGN.md (impeccable) vs `design-system/<slug>/MASTER.md` (ui-ux-pro-max persist); two thesis gates if impeccable also runs new-work; "never suggest famous references" vs awesome-design-md usage; its `tells` catalogue likely overlaps antislop, unslop-anything and impeccable detect.

**Verdict: 2/5 as installed (non-functional); about 4/5 with modules.** The thesis templates and evidence-split audit are excellent and usable by reading.

**Pipeline fit:** direction (thesis template, guessability test, Allowed patterns line), motion (interaction thesis), review (six-entry audit, evidence split). Category-agnostic; strongest for product, studio and portfolio sites with one signature motion.

---

### 7. prototype

**Files:** `SKILL.md` (8.2 KB), `PICKER.md` (7.9 KB). Front matter `disable-model-invocation: true`: only a person typing `/prototype` loads it.

**What it does.** Divergence on one UI piece: scope one component, recon tokens and stack, choose 3 variants (up to 5) each with a named axis (layout, density, personality, motion, interaction model; never "Option A/B/C"), build them in an isolated route (`/prototypes/<slug>`) or one self-contained HTML file, behind a fixed picker, verify every variant, present a trade-off table, stop. Invocations: `<description>`, `<description> x5`, `riff <variant>`, `keep <variant>`, `keep <variant>, leave the picker`. First reply is a canned one-liner.

**Hard rules:** never touch production code during exploration; every variant fully works with realistic content; ease-out on entrances, never ease-in; UI motion under 300 ms (modals, drawers, sheets, toasts excepted); transform and opacity preferred; reduced motion handled; picker copied verbatim (dark pill bottom-centre, `rgba(10,10,10,0.82)`, blur 12px, 13px system font, z-index 2147483647, highlight slide 250 ms `cubic-bezier(0.23,1,0.32,1)`, keys 1 to N, arrows, R to replay, `?v=` param, instant variant swap); delete the prototype surface after promotion.

**Asks:** Phase 5 "stop: the choice belongs to the user". Bypass in a pipeline: the lead reads both files and runs the method itself for the signature component, then a fresh reviewer picks by the table's own criteria (frequency of use, product personality) and the harness is deleted. Never leave `/prototypes` in a shipped build.

**Conflicts:** the picker's dark glass pill would trip impeccable's glass and slop rules if left in the page (harness only); prototype's "sub-300 ms" ceiling is stricter than impeccable's 500 to 800 ms focal entrance and the playbook's 1.5 s hero entrance (different scopes: UI controls vs hero choreography).

**Verdict: 3/5.** Clean method and a reusable harness; person-only by design.

**Pipeline fit:** direction or build (exploring the signature component: booking widget, property card, menu card, appointment picker, pricing toggle), review. Any category; strongest where one component carries conversion (restaurants' reservation module, clinics' slot picker, real estate search and cards, SaaS pricing).

---

### 8. learn-taste

**Files:** `SKILL.md` (9.4 KB). `disable-model-invocation: true`.

**What it does.** Mines a session (and named older transcripts under `~/.claude/projects/<project>/`) for five taste signals: explicit correction, silent edit, repeated nudge, revert or rejection, confirmed non-obvious choice. Filters with a tree (would a fresh agent repeat it on a different component? existing rule? matchable by code?), generalises to the class level, records the user's own why or marks one *inferred*, places it (lint rule or token restriction plus a one-line rule; else DESIGN.md sections Surfaces, Color, Typography, Spacing and layout, Motion, Interaction, Copy; sections over about 40 lines move into a project skill) and proposes adding "Before building or changing UI, read DESIGN.md." to CLAUDE.md or AGENTS.md. Output tables: Rules to add, Needs your answer, Conflicts, Make it a check, Skipped. `/learn-taste prune` merges duplicates.

**Hard rules:** only the user's taste; never invent a why; propose then stop; a check beats a sentence; write for an agent that was not there; never change component code.

**Asks:** always stops at the report until `write all` or `write 1, 3`. Bypass: none inside a build; use at handover or retro; alternatively the user can pre-authorise `write all` for rules traced to their own words.

**Conflicts:** writes DESIGN.md in its own section scheme, which clashes with impeccable's Stitch-format DESIGN.md plus `.impeccable/design.json` sidecar (and impeccable `doctor` drift checks); better target: the playbook's own docs or a separate `TASTE.md` referenced from CLAUDE.md.

**Verdict: 3/5.** Sound method; not for unattended runs.

**Pipeline fit:** handover and between projects (turn owner feedback into playbook rules or checks). Category-agnostic.

---

### Cross-skill conflict summary

| Topic | Positions | Suggested resolution |
|---|---|---|
| Eyebrow or kicker above headings | impeccable: absolute ban plus detector; frontend-design: default tell; antislop, charles-unslop: tell; playbook `craft.md` entrance order and `density.md`, `viewport-fit.md` assume one | Drop eyebrows from the playbook defaults or record a written waiver per project |
| Fonts | impeccable blacklist plus detector; ui-ux-pro-max pairings built on those faces; awesome-design-md suggests Inter | Use ui-ux-pro-max `--domain google-fonts` only to find candidates outside the blacklist; self-host with `impeccable font-fetch` |
| Palettes | ui-ux-pro-max Tailwind defaults; frontend-design and impeccable cluster bans (cream, terracotta, neon on black, purple gradients) | Never ship ui-ux-pro-max rows (already in `brand.md`) |
| Glass | ui-ux-pro-max recommends for real estate, hotels, SaaS; impeccable "decoration" refusal; antislop "excessive glass" | One deliberate glass surface at most |
| Marquee | impeccable detector flags any; hallmark and playbook allow with pause on hover and focus; image-to-code proposes one | Decide in the playbook; if allowed, add a detector ignore entry with reason |
| Motion amount | impeccable, frontend-design: one authored moment; prototype: UI under 300 ms; playbook: full entrance cascade | Hero choreography once; sections stay visible at rest |
| Bounce or overshoot | impeccable `bounce-easing` advisory; playbook spring pop `cubic-bezier(.34,1.56,.64,1)` | Keep overshoot to press feedback only |
| Design-system file | impeccable DESIGN.md plus PRODUCT.md plus `.impeccable/`; paint MASTER.md; ui-ux-pro-max `design-system/<slug>/MASTER.md`; learn-taste DESIGN.md sections | One owner: impeccable DESIGN.md (Stitch format, matches awesome-design-md); others feed it |
| Direction dealer | impeccable `concept-seed`; hallmark themes; design-taste-frontend `deal`; image-to-code combinatorial engine; paint theses | One dealer per project, others as input only |
| References | awesome-design-md encourages studying brands; paint forbids suggesting famous references; impeccable wants the subject's own world | Study principles, never quote a brand look into the thesis |

### Where each skill sits in the pipeline

| Step | Use | Command or file |
|---|---|---|
| Research | ui-ux-pro-max category rows and "avoid" lists | `search.py "<category>" --domain product`, `--domain landing` |
| Direction | impeccable new-work and new-work-world; frontend-design plan and review; paint thesis template (read); awesome-design-md peers | write PRODUCT.md, then `impeccable concept-seed --scope direction --mode persuade` |
| Brand | impeccable colour strategies, font blacklist, `font-fetch`; awesome-design-md DESIGN.md structure | `impeccable font-fetch "<Family>" --weights 400,700` |
| Copy | frontend-design writing section; impeccable `clarify`; image-to-code banned words | |
| Build | impeccable `craft-floor.md` before each edit; ui-ux-pro-max `--stack nextjs`; prototype method for the signature component | |
| Motion | impeccable `animate` (and `overdrive` read as a toolkit); ui-ux-pro-max `--domain gsap`; paint interaction thesis | |
| Review | impeccable delegated `critique`, finish-reviewer brief from `reference/degraded/finish-reviewer.md`; paint six-entry audit | |
| QA | impeccable `detect --json` (source and URL at 1440x900 and 390x844), `first-viewport`, `foundations`, `audit` | `impeccable detect --json --viewport 390x844 <url>` |
| Polish | impeccable `polish`, `harden`, `adapt`, `optimize`, `typeset`, `layout`, `quieter`/`bolder` | |
| Handover | learn-taste (person-run) | `/learn-taste` |


---

## Audit E: system and craft skills

Scope: better-colors, better-typography, color-system, critique-color, critique-typography, component-spec, layout-grid, spacing-system, typography-scale, visual-hierarchy, pick-ui-library, break-ui, apple-design, logo-design. Every file under each folder was read (`find -L`). Read-only; nothing edited.

### Headline findings

- **No scripts ship in any of the 14 skills.** better-colors says it "generates palettes, converts and measures contrast" but has no code; it tells the agent to use culori, colorjs.io or chroma.js. logo-design has no generator either (its README mentions a `scripts/build-tested-on.mjs` that is not in the install). Executable checks live elsewhere: our `scripts/check-palette.mjs` (`node scripts/check-palette.mjs palette.json`, WCAG 2.2 plus APCA via colorjs.io), `antislop-human/contrast-check.py`, `charles-color-analysis/scripts/color.py` and `dom_colors.js`, `impeccable/scripts`.
- **Seven of the 14 are thin stubs** (1.3 to 3.4 KB, one file, generic "You are an expert" prompts): color-system, critique-color, critique-typography, component-spec, layout-grid, spacing-system, typography-scale, visual-hierarchy. They come from one pack and link to sibling skills that are **not installed** (dark-mode-design, data-visualization, theming-system, accessibility-audit, readable-measure, critique-visual-hierarchy, responsive-design, documentation-template, pattern-library).
- **better-colors and better-typography also link to six missing siblings** (better-accessibility, better-ui, better-interface, better-writing, better-layout, better-motion). They delegate pass or fail decisions to better-accessibility; with it absent, our `docs/brand.md` thresholds are the authority.
- **Ask-and-wait gates an autonomous pipeline must bypass:** pick-ui-library, break-ui and apple-design open with a fixed "respond only with ... do not provide any other information" line when invoked bare. Always invoke them with a concrete task in the args. pick-ui-library also has `disable-model-invocation: true`, so the agent cannot call it through the Skill tool at all; read `~/.claude/skills/pick-ui-library/SKILL.md` as a reference file instead. break-ui stops after its report until told `fix all`; invoke it as `<component> + fix`. better-colors and better-typography "report, then leave the values alone unless asked"; our brief is the ask. logo-design's output is "decision material" for a brand owner to choose; we auto-pick and label the result a proposal (as `docs/brand.md` step already says).
- **Factual error:** critique-color defines large text as "18px+ regular, 14px+ bold". WCAG large text is 18pt (24px) or 14pt bold (18.67px), which better-colors states correctly. Do not use critique-color's numbers.
- **Conflicts with the playbook to settle in favour of the playbook:** gradient space (better-colors defaults `in oklab`, `docs/brand.md` says always `in oklch`); measure (`max-w-prose` holds 80+ characters per better-typography, yet `docs/ui-ux.md` offers it as a 65ch option); type and spacing scales in the stubs are product UI scales (display 36 to 64px, spacing tops out at 64px) while `docs/craft.md` wants 72 to 96px heroes and 128 to 176px section padding; apple-design says default to the system font, our rule 11 says fonts come from the business.

### Pipeline map at a glance

| Skill | Verdict | Stage | Use it for |
|---|---|---|---|
| better-colors | 5 | brand, build, review | OKLCH ramps, role tokens, contrast reporting |
| better-typography | 5 | brand, build, polish, QA | exact CSS type settings and a finish table |
| logo-design | 4 | brand | wordmark and monogram variants plus category conventions |
| break-ui | 5 | QA | worst-case data fixtures and breakage report |
| apple-design | 4 | motion, build | springs, gestures, materials, reduced motion |
| pick-ui-library | 3 | build | one curated library per UI task |
| critique-color | 2 | review | four-axis colour critique template (fix numbers) |
| critique-typography | 2 | review | four-axis type critique template |
| visual-hierarchy | 2 | direction, review | hierarchy vocabulary and squint test |
| color-system | 1 | none | superseded by better-colors |
| typography-scale | 1 | none | superseded by better-typography and brand.md |
| spacing-system | 1 | none | 4 or 8 base reminder only |
| layout-grid | 1 | none | 4, 8, 12 column reminder only |
| component-spec | 2 | build (DESIGN.md components) | eight-part spec skeleton |

---

### better-colors (verdict 5 of 5)

**Files:** SKILL.md, palette-generation.md, palette-structure.md, token-naming.md, color-formats.md, color-usage.md, contrast.md, reporting.md, agents/openai.yaml (display name only). About 37 KB. MIT, from the better-* skills set (listed in `docs/resources.md`).

**What it really does:** a rulebook for building and auditing a colour system as ramps plus role tokens, with measured (never estimated) contrast. Two modes in practice: build (new system) and audit or review (standalone report). No commands, no scripts.

**Hard rules and numbers**
- OKLCH is the default notation for a new system; otherwise match the project's notation ("a consistent hex system beats hex with oklch scattered through it").
- One neutral ramp, one accent ramp, 0 to 4 status ramps only if rendered. Neutral carries 80 to 90% of the interface. Never fewer neutral steps than accent steps.
- Step roles (Tailwind / Radix): page bg 50 / 1, subtle bg 50 / 2, component bg 100 / 3, hover 200 / 4, active 200 / 5, subtle border 200 / 6, border and focus ring 300 / 7, hovered border 400 / 8, **solid fill 600 / 9**, fill hover 700 / 10, low-contrast text 700 / 11, high-contrast text 900 / 12. Prefers the Radix role model for new systems.
- Ramp shape: constant hue, chroma peaks mid-ramp, light end 50 to 200 stepped **0.04 to 0.05 OKLCH L**, mid-ramp **0.07 to 0.10**, adjacent steps never under 0.03 apart, ends stop short of pure black and white.
- Brand colour sits on the solid-fill step (600 or 9); "pin" a contractual brand value, otherwise "snap" it onto the ramp. Never quietly darken a brand colour; white on #3b82f6 measures 3.68:1, so fills move to 600.
- Several hues: match L exactly per step, match chroma as the same **proportion of each hue's own maximum**.
- Tinted neutrals: chroma **0.005 to 0.02** at the accent hue, a style option, held across the ramp.
- Status hues at least **15 degrees** of OKLCH hue from the accent; near-duplicates collapse at **0.02 OKLab deltaE**.
- Tokens: two tiers, primitives by hue (`--blue-600`), semantics by role (`--color-text-secondary`); components only use semantics. Grammar `--color-{bg|text|border}-{variant}-{state}` and `--color-{accent|danger}-{subtle|border|solid|text}-{state}`. One word per concept: `text`, `bg`, `border`, `accent`; reserve `primary` for "most prominent of its group". Full role inventory listed (surfaces, text, borders, accent, status). Tailwind v4 `@theme` recipe, dark repoint in `.dark` outside `@theme`, no `inline`.
- Dark mode is not the light ramp reversed: lower accent chroma, widen the dark end, remeasure. Pick one switch mechanism (`prefers-color-scheme`, `.dark` or `light-dark()` with `color-scheme`).
- Gamut: declare an sRGB value first, P3 vivid value inside `@media (color-gamut: p3)`.
- Contrast thresholds: WCAG 2 text **4.5:1** (AAA 7:1), large text (**24px or 18.67px bold**) 3:1, UI 3:1. APCA: body **Lc 75, preferred 90**; non-body text Lc 60; large (36px regular or 24px bold) Lc 45; fine icons Lc 45; solid icons and UI Lc 30; dividers Lc 15; disabled and placeholder aim Lc 30. WCAG neutral crossover near 56% OKLCH L. Mid-L backgrounds (about 0.75) cap black text at about Lc 60. Increased-contrast variant widens L gap by at least 0.15.
- Fix contrast by changing lightness, not hue. Measure the rendered pair against its real background, including translucency, images and gradients (worst region).
- One colour one meaning; one filled primary action per view; gradients default `in oklab`, switch to `in oklch` when a two-hue gradient greys; noise against banding; locale caveat (red gains in Chinese finance UIs).
- Finish table of 17 patterns (literal hex in components, `text-white` on a 500 fill, alpha text, double switching mechanisms and so on).
- Reporting: HIGH / MEDIUM / LOW, table `Severity | Location | Before | After | Why`, ends `Block` or `Approve`, unchecked items marked `Not verified`.

**Asks or waits:** "leave the colours alone ... change them only when asked"; palette consolidation "stays a proposal until the user accepts it". Bypass: in `/build-site` the brief is the request, so fix failing pairs and record the change in DESIGN.md.

**Overlaps and conflicts:** supersedes color-system entirely and is the measuring engine critique-color lacks. Overlaps impeccable `colorize`, charles-color-analysis (which has real measuring scripts and OKLCH previews), antislop-human (contrast checker script), design-taste-frontend (trade palettes via `start.mjs deal`). **Conflict:** gradient default `in oklab` versus `docs/brand.md` "always `in oklch`"; follow the playbook, but keep better-colors' insight that oklch can route through unwanted hues (use `shorter hue`). Its "match the project's notation" rule is moot for our greenfield sites, where `docs/ui-ux.md` already mandates oklch.

**Pipeline fit:** brand (ramp and token design before `check-palette.mjs`), build (Tailwind v4 `@theme` tokens), review and QA (finish table plus severity format). Category-neutral; strongest where a strict palette matters: clinics and healthcare (AA floor), law and finance (restrained single accent), SaaS (status ramps, dark mode), real estate (neutral-led luxury palettes with one accent).

---

### better-typography (verdict 5 of 5)

**Files:** SKILL.md, choosing-fonts.md, spacing-and-sizing.md, variable-fonts-and-opentype.md, wrapping-and-punctuation.md, details-and-accessibility.md, css-cheat-sheet.md, reporting.md, agents/openai.yaml. About 25 KB. MIT.

**What it really does:** sets and reviews how text renders in CSS: scale, line height, tracking, measure, wrapping, numerals, truncation, punctuation, underlines, iOS input zoom, smoothing, bidi, text-box trim, decorative text and selection. It does not choose typefaces ("never propose a new typeface unless the task asks").

**Hard rules and numbers**
- "Measured" (findings when missed): unitless line height; weight **400+ below 18px**; **60 to 75 character** measure; **16px inputs on iOS**; `tabular-nums` on changing values.
- Heuristics: letter-spacing, pairing, scale ratio (report only where the project's own scale breaks).
- Rarely more than **3 fonts** (marketing pages may carry more); pair for contrast (serif headline over sans body).
- Weights 100 to 300 only at **28px and up**.
- Line height: display **1.1**, headings **1.2 to 1.3**, body **1.5 to 1.6**; anything wrapping to 3+ lines at least **1.4**.
- Tracking: headings 24px+ **-0.01 to -0.02em**; uppercase labels 14px or smaller **+0.05em**; body 0; always `em`; never `font-kerning: none`.
- Starting product scale: display 2.25rem / 1.1 / 600, title 1.5rem / 1.2 / 600, heading 1.125rem / 1.3 / 600, body 1rem / 1.5 / 400, caption 0.8125rem / 1.4 / 400. Emphasis is one weight step, not a size change.
- Size floors: long-form body 16px; inputs and menus 14px; captions 13px; rarely under 12px; `rem` units.
- Measure detail: 60 to 75 characters is about **45ch to 60ch**; `max-w-md` (448px) and `max-w-lg` (512px) fit; `max-w-xl` runs over; **`max-w-prose` (65ch) holds 80 or more**.
- Wrapping: `text-wrap: balance` for headings (Chromium ignores past 6 lines), `pretty` for paragraphs, `overflow-wrap: break-word` for long strings, `nowrap` on badges; `text-align: start`.
- Properties over raw tags (`font-weight: 650`, not `"wght"`); leave `font-optical-sizing: auto`; disable synthesis only by longhand; load every face used; serve woff2.
- Typographic punctuation substitution table (curly quotes, en dash for ranges, ellipsis character, `&nbsp;` in "10 km"). Note: its em dash advice conflicts with our copy rule of no long dashes; our `docs/content.md` wins for copy.
- `text-box: trim-both cap alphabetic` for buttons and badges; underline `from-font`; smoothing once on root; `lang`, `dir`, `<bdi>`.
- iOS input fix: two recipes (`text-base sm:text-sm` or 16px plus `scale()` with compensated width and line height).
- Finish table of 19 patterns; reporting with HIGH (unreadable, truncation with no way back, clipping at 320px or 200% zoom), MEDIUM, LOW and Block or Approve.

**Asks or waits:** the iOS input section says "ask which one the design wants". Bypass: default to `text-base sm:text-sm`. "Never propose a new typeface" does not block us because brand step 4 is the request.

**Overlaps and conflicts:** supersedes typography-scale and is the deeper engine behind critique-typography. Overlaps impeccable `typeset` (impeccable picks faces and has an overused-font detector; better-typography sets them), apple-design section 15 (tracking and leading by size, agrees), charles-design-tips (line height and weight numbers) and antislop-ui. **Conflicts:** its scale tops at 36px display, far under `docs/craft.md` 72 to 96px heroes, so take its rules, not its scale; `docs/brand.md` allows display tracking to -0.03em at 48px+, wider than its -0.02em; `max-w-prose` finding contradicts `docs/ui-ux.md`, use `max-w-[65ch]` only after checking the real character count, else `max-w-lg`.

**Pipeline fit:** brand (type settings for DESIGN.md), build (CSS per role), polish and QA (finish table, 320px and 200% zoom checks). Category-neutral; most valuable for text-heavy sites: law, clinics, restaurants with menus (tabular prices), real estate (prices, areas, tabular numerals in listings), SaaS pricing tables.

---

### color-system (verdict 1 of 5, thin stub)

**Files:** SKILL.md only, 1.7 KB.

**What it really does:** a one-page checklist: brand palette with 50 to 950 tonal scales, neutral palette, semantic success / warning / error / info each with bg, fg, border and icon variants, extended palette (dataviz, illustration, gradients). Contrast 4.5:1 AA, 7:1 AAA, large 3:1, UI 3:1, do not use colour alone, test colour blindness, include dark mode mappings.

**No modes, no scripts, no data.** No ask-and-wait. Links to dark-mode-design, data-visualization, theming-system, none installed.

**Conflicts:** pushes all four semantic colours by default, which better-colors calls "maintenance for zero pixels" for a marketing site. No OKLCH, no APCA, no ramp-shape rules.

**Pipeline fit:** none. better-colors plus `docs/brand.md` cover everything here with numbers. Do not load.

---

### critique-color (verdict 2 of 5, thin stub)

**Files:** SKILL.md only, 3.2 KB.

**What it really does:** a review template for one rendered screen across four dimensions (Contrast, Palette Coherence, Semantic Use, Accessibility), each with Observation, Problem, Fix and a rating `pass` / `minor issue` / `major issue`. Lists common failures: link colour failing 4.5:1 without underline, red-only errors, 40% opacity placeholders, one-off hex values, interactive and decorative sharing a colour. Asks about forced-colours mode and colour vision deficiency, which better-colors does not cover.

**Error:** "large text (18px+ regular, 14px+ bold)" is wrong; WCAG large is 24px or 18.67px bold. Body AA 4.5:1 is right. No APCA.

**No scripts;** it says "flag every failing pair with its actual measured ratio" but gives no way to measure. Pair with `check-palette.mjs`, antislop-human `contrast-check.py` or charles-color-analysis.

**Overlaps:** better-colors (review mode, stronger), charles-color-analysis (measured critique with OKLCH fixes, stronger), impeccable `critique` and `audit`. Links to accessibility-audit and color-system (the former missing).

**Pipeline fit:** review only, as a quick headings template for the visual reviewer, with thresholds replaced by brand.md's. Category-neutral.

---

### critique-typography (verdict 2 of 5, thin stub)

**Files:** SKILL.md only, 3.4 KB.

**What it really does:** screen-level type review across Scale Usage, Readability, Consistency and Token Compliance with Observation, Problem, Fix and pass / minor / major ratings.

**Numbers:** at least **1.25x** between hierarchy steps; body **16px desktop, 14px mobile minimum**; heading line height **1.1 to 1.3**, body **1.4 to 1.6**; measure **45 to 75 characters**; contrast 4.5:1 and 3:1; more than **two weight levels** on one screen dilutes contrast.

**Conflicts:** the 14px mobile body floor contradicts `docs/brand.md` and `docs/ui-ux.md` (16px minimum on every viewport). The "two weights" rule conflicts loosely with better-typography (weight and size carry hierarchy, fewer is better, no fixed cap) and with our craft table (display 400 to 500, labels 500 to 600, body 400, so three weights is normal).

**No scripts, no asks.** Links to typography-scale.

**Overlaps:** better-typography reporting (stronger), impeccable `typeset` and `critique`, charles-design-tips review mode, antislop-ui.

**Pipeline fit:** review, as a checklist heading set; override its 14px floor. Category-neutral.

---

### component-spec (verdict 2 of 5, thin stub)

**Files:** SKILL.md only, 1.4 KB.

**What it really does:** an eight-part spec skeleton: Overview, Anatomy, Variants (sm / md / lg, primary / secondary / ghost), Props / API, States (default, hover, focus, active, disabled, loading, error), Behaviour, Accessibility (ARIA, keyboard, focus), Usage do and don't. No numbers, no scripts, no asks. Links to missing documentation-template and pattern-library.

**Overlaps:** shadcn skill (real component API and registry), impeccable `document` and `component-review`, charles-design-principles ("every state mapped"), break-ui (states and edge cases with data). The playbook's DESIGN.md `components` block is the real spec format.

**Pipeline fit:** build, only as a reminder of the state list when writing a bespoke component (booking widget, property filter, menu tabs). Low value for marketing sites; more for SaaS or portal builds.

---

### layout-grid (verdict 1 of 5, thin stub)

**Files:** SKILL.md only, 1.7 KB.

**What it really does:** grid glossary: columns **4 / 8 / 12**, gutters **16, 24 or 32px**, margins **16px mobile, 24 to 48px desktop**, breakpoints **375, 768, 1024, 1440**, baseline grid 4 or 8px, grid types (column, modular, baseline, compound), responsive modes (fluid, fixed, adaptive, column dropping), patterns (full-bleed, contained, asymmetric, card grids), "allow intentional grid-breaking".

**Conflicts with playbook:** `docs/ui-ux.md` says 20px mobile side padding (not 16), 12 columns desktop and 4 mobile (no 8 tablet stated); `docs/craft.md` gutters 20 to 24px mobile and 48 to 64px desktop (wider than 32); our check widths are 375, 768, 1280, 1920. Follow the playbook.

**No scripts, no asks.** Links to spacing-system and missing responsive-design.

**Overlaps:** impeccable `layout`, antislop-layoutmobile, charles-design-principles (few alignment lines), design-taste-frontend (equal edges), hallmark.

**Pipeline fit:** none beyond vocabulary. Do not load.

---

### spacing-system (verdict 1 of 5, thin stub)

**Files:** SKILL.md only, 1.5 KB.

**What it really does:** a base 4 or 8px scale: 2xs 2, xs 4, sm 8, md 16, lg 24, xl 32, 2xl 48, 3xl 64. Spacing types inset, stack, inline, grid gap. Density modes compact (one step down), comfortable, spacious (one step up). "Always use the scale, never arbitrary values".

**Conflicts:** scale stops at 64px, while `docs/craft.md` section padding is 128 to 176px desktop and `docs/density.md` asks for deliberately varied section padding. Missing the large end a marketing site lives in.

**No scripts, no asks.** Links to layout-grid.

**Overlaps:** charles-design-principles (optical spacing), charles-design-tips (padding numbers), impeccable `layout`, Tailwind's own 4px scale which already does this.

**Pipeline fit:** none; Tailwind spacing plus `docs/ui-ux.md` and `docs/density.md` replace it. Do not load.

---

### typography-scale (verdict 1 of 5, thin stub)

**Files:** SKILL.md only, 1.6 KB.

**What it really does:** a fixed product scale: caption 12, body small 14, body 16, subheading 20, H3 24, H2 32, H1 40, display **48 to 64px**; names ratios 1.25 and 1.333 but the listed sizes do not follow either consistently. Weights 400, 500, 600, 700. Line heights tight 1.2, normal 1.5, relaxed 1.75. Tracking -0.02em large headings, 0 body, +0.05em uppercase. Primary, secondary and mono faces. "Limit to 4 to 5 sizes"; body at least 16px; measure 45 to 75.

**Conflicts:** no fluid `clamp()` scale while `docs/brand.md` requires Utopia-style fluid steps (ratio about 1.2 phones, 1.25 to 1.333 desktop, 6 to 8 steps, max no more than 2.5x min); display 64px max versus our 72 to 96px; "4 to 5 sizes" versus our 6 to 8 steps.

**No scripts, no asks.** Links to missing readable-measure and to critique-typography.

**Pipeline fit:** none. better-typography rules plus `docs/brand.md` scale replace it. Do not load.

---

### visual-hierarchy (verdict 2 of 5, thin stub)

**Files:** SKILL.md only, 1.9 KB.

**What it really does:** names the hierarchy levers (size, weight, colour and contrast, spacing, position, density), with one number: size differences of **at least 1.5x** for clear distinction. Four levels (primary, secondary, tertiary, quaternary). Patterns: hero = large type + image + single CTA; card = image > title > description > action; form = label > input > helper > error. Squint test; one primary action per view.

**Conflicts:** 1.5x per level versus critique-typography's 1.25x per step (they measure different things: level contrast versus scale step; reconcile by requiring 1.5x between adjacent hierarchy levels that the reader must tell apart, which usually skips a scale step). "Top-left seen first, F and Z pattern" is generic and can steer towards dated layouts our quality standard rejects.

**No scripts, no asks.** Links to missing critique-visual-hierarchy.

**Overlaps:** charles-design-laws (Von Restorff, point the eye at one thing, far stronger), charles-design-principles, impeccable `clarify` and `bolder`, better-colors (one filled action per view), design-taste-frontend (one section per screen).

**Pipeline fit:** direction and review, as a squint-test reminder only. Category-neutral.

---

### pick-ui-library (verdict 3 of 5)

**Files:** SKILL.md only, 4.8 KB. Front matter `disable-model-invocation: true`.

**What it really does:** a lookup table of one curated library per task, from a named design engineer's list. Workflow: identify the task, check `package.json` first and keep an existing listed library, recommend exactly one, say plainly if the task is off-list.

**Data (the list):** primitives base-ui; command menu cmdk; toasts Sonner; drawers Vaul; OTP input-otp; control panels Leva; animation motion; animated numbers NumberFlow; animated text torph; 3D globes Cobe; OG images Satori; syntax highlighting shiki; live charts Liveline; general charts recharts; drag and drop dnd kit; virtualisation Virtuoso; state zustand; classes clsx; variants cva; theme switching next-themes. Plus "common mismatches" (hand-built toasts, div dropdowns, re-rendered numbers, 1,000+ rows, prop-drilling, nested className ternaries).

**Asks or waits:** bare invocation returns only a canned line. `disable-model-invocation: true` means the agent cannot call it via the Skill tool; an autonomous run must Read the SKILL.md directly and apply the table.

**Conflicts:** base-ui versus our default shadcn/ui (Radix based; shadcn can also target base-ui now, so this is a choice, not a contradiction). No GSAP, Lenis, React Three Fiber, form, carousel, map or booking entries, so most of our marketing stack is "off list". Its "motion for springs, CSS for simple fades" aligns with `docs/stack.md`.

**Overlaps:** shadcn skill, ask-sonner skill, `docs/stack.md`.

**Pipeline fit:** build, as a tie-breaker when a section needs a widget: NumberFlow for real stats counters (real estate sold counts, restaurant covers only if real), Sonner for form success toasts, Vaul for mobile booking sheets, recharts for SaaS or investment charts, Cobe for global-presence globes (SaaS, logistics), next-themes for dark toggles. Strongest for SaaS and app-like sites.

---

### break-ui (verdict 5 of 5)

**Files:** SKILL.md (14.8 KB), CATALOG.md (8.4 KB).

**What it really does:** adversarial QA for one component or screen. Six phases: map every rendered value with source and limit (from Zod, Yup, Valibot, migrations, API types, `maxLength`; "no limit found" is a finding); build one worst-case fixture next to the demo data, spreading failures across the first rows, plus Empty, One and Huge (1,000+) states; wire a dev-only **Demo data / Worst case** segmented toggle (`?data=worst` URL param or prototype route, persisted on reload; standalone HTML if no project) fixed bottom centre; break it at the real container width, **320px**, widest layout, **200% zoom**, dark mode and `dir="rtl"`; report; fix on request and re-verify every state including Demo; keep the fixture as a regression test.

**Data:** CATALOG.md has realistic worst cases for names (long hyphenated with diacritics, suffix III, one letter, Vietnamese stacked diacritics, CJK, Arabic RTL, emoji and ZWJ sequences, stray spaces, missing), emails and URLs (64+ character email, plus addressing, long URL, UUID, long file names), labels (German compounds, French expansion about 30%, 12 tags, escaping strings, newlines, 2,000-character paste), numbers (0, 1, 1,284, 1,000,000, 12,345,678.90, negatives, float error, over 100%, null and NaN, locale separators, live changes), collections (0, 1, page size plus 1, 1,000+, one oversized item, duplicates), time (now, thresholds, future, epoch zero, time zone edge), media (404 avatar, panoramas, transparent logos in dark mode, slow images), states (loading, API error, partial data, every enum, no permission, current user) and environment (320px, 280px sidebar, 2560px, 200% zoom, dark, RTL, touch with hover-only actions). Failure signature table of 19 visual symptoms with cause and CSS fix (`min-width: 0`, `flex-shrink: 0`, `overflow-wrap: anywhere`, `Intl.PluralRules`, `Intl.NumberFormat`, `Intl.Segmenter` for initials, `tabular-nums`, virtualise). Truncate, wrap, middle-truncate or clamp rules per field; never truncate numbers, amounts or dates.

**Commands:** `<component>` (report then stop), `<component> + fix` (apply all non-decision fixes), `fix all` / `fix 1, 3`, `data only <component>`.

**Output:** Part 1 table `# | Severity (Broken, Ugly, Fragile) | Field | Worst-case value | What happens | Fix` with `file:line`; Part 2 decisions with a recommendation; Part 3 what held up.

**Asks or waits:** canned first line when bare; Hard Rule 5 "report before fixing ... then stop". Bypass: always invoke `<component> + fix` and take its Part 2 recommendations as decisions, logged in DESIGN.md. Uses fictitious people's names inside its fixtures; keep those out of shipped code and out of our docs (fixtures stay dev-only, and our "no invented people" rule applies to real content only).

**Overlaps:** impeccable `harden` (same idea, less concrete), charles-polish (states and layout shift), better-typography (truncation, wrapping, `tabular-nums`, bidi), `docs/responsive.md` widths, `scripts/check-layout.mjs`. Links to emil-design-eng, review-animations and prototype, all installed.

**Pipeline fit:** QA, after build and before the visual review. Highest value on data-driven parts: real estate listing cards and filters (long addresses, prices in millions, 0 results, missing photos, agent names), restaurant menus (long dish names in other languages, prices, sold-out states), hotels (room names, date ranges, time zones), clinics (practitioner names with titles, opening hours), SaaS pricing and dashboards, retail product grids, law firm partner lists (long multi-surname names).

---

### apple-design (verdict 4 of 5)

**Files:** SKILL.md only, 23 KB, dense.

**What it really does:** fluid-interface and craft principles distilled from platform design talks, translated to Pointer Events, rAF and Motion springs. 17 sections: response, direct manipulation, interruptibility, springs, velocity handoff, momentum projection, spatial consistency, hinting, rubber-banding, gesture details, frame smoothness, materials and depth, multimodal feedback, reduced motion, typography, eight design principles, process. Quick reference table.

**Hard numbers:** press feedback on pointer-down, `scale(0.97)` over 100ms ease-out; springs default **damping 1.0, response 0.3 to 0.4**, momentum springs **damping about 0.8**; shipped values move 1.0 / 0.4, rotation 0.8 / 0.4, drawer 0.8 / 0.3; Motion mapping `{ type: 'spring', bounce: 0, duration: 0.4 }`, bounce 0.2 only after a flick; relative velocity = gesture velocity / (target minus current); projection `(v / 1000) * d / (1 - d)` with **d about 0.998** (0.99 snappier); rubber band `(x * dim * 0.55) / (dim + 0.55 * |x|)`; gesture hysteresis about **10px**; decompose 2D into X and Y springs; materials `rgba(255,255,255,0.6)` plus `backdrop-filter: blur(20px) saturate(180%)`, never light glass on light glass, scroll-edge fades instead of 1px header borders; reduced motion = cross-fades, plus `prefers-reduced-transparency` and `prefers-contrast: more`; avoid oscillations near **0.2 Hz**; display tracking **-0.02em**, display line height 1.05, `clamp(2rem, 5vw, 4rem)` example; eight principles (Purpose, Agency, Responsibility, Familiarity, Flexibility, Simplicity, Craft, Delight) and four feedback kinds (status, completion, warning, error).

**Asks or waits:** canned first line when bare. Bypass: invoke with the concrete question (for example "spring and drag for the mobile gallery sheet").

**Conflicts:** "default to the platform system font" conflicts with rule 11 (fonts from the business); ignore that line for marketing sites. "Avoid CSS transitions and keyframes for anything gesture-driven" is correct and compatible with GSAP for scroll-driven timelines (not gestures) and Motion for touch. Lenis smooths wheel scroll but must not fight native momentum on touch. Its glass guidance overlaps charles-liquid-glass. Reduced-motion advice matches `docs/motion.md`.

**Overlaps:** animate, gestures, emil-design-eng, review-animations, charles-ux-animation, charles-polish (press states), animation-performance (it links there), better-typography (tracking and leading agree), charles-liquid-glass (materials), impeccable `animate` and `delight`.

**Pipeline fit:** motion (springs and gesture feel for carousels, sheets, galleries, draggable before and after sliders), build (translucent sticky nav with scroll-edge fade), review (eight principles as reviewer language), QA (reduced motion and reduced transparency). Strongest for: real estate (swipe galleries, floor plan drag and zoom, map sheets), hotels and restaurants (mobile booking sheets), retail (product carousels), SaaS (app-like demos), studios (tactile portfolio interactions).

---

### logo-design (verdict 4 of 5)

**Files:** SKILL.md (23 KB), README.md (generator note), references: architectures-explained.md, typographic-registers.md, symbol-approaches.md, application-contexts.md, category-conventions.md, example-variant-spec.md, client-package.md. About 141 KB total. MIT.

**What it really does:** produces 6 to 12 documented logo variants as decision material, then production specs for the top three. It is a method and documentation format, not a renderer: no script, no SVG generator. The agent must draw the SVG itself (or use an image tool; the logo-maker MCP plugin exists but makes raster PNG only, needs an account and credits and waits for user confirmation, so it is unsuitable for our run).

**Framework (5 considerations):** architecture (wordmark, lockup, symbol only, letterform as symbol, monogram), typographic register (geometric sans, humanist sans, neo-grotesque, transitional serif, old-style serif, slab, display custom, each with named faces), symbol approach (literal, abstract gesture, geometric reduction, letterform derived, monogram; descriptive names invite literal or letterform, abstract names demand abstract, heritage names default to monogram), application contexts, restraint tests (silhouette, distinctiveness, sketchability, single colour, 1-inch reproducibility, two-second test).

**Hard numbers:** favicon **16px** (4 to 6 elements, lines under 2px vanish, no gradients, 3 to 4 colours), app icon **28 to 60px** in rounded-square and circle masks with iOS sizes 29 to 1024 and a monochrome or tinted variant, embroidery patch **1.5 inch** with **4 to 6 colours**, about 1mm minimum stroke, letters at least 2mm (apparel 1.5 to 2mm stroke, letters 2.5mm), foil 1mm+ lines, signage 8 to 12 feet test with Pantone, motion lockup 1 to 3s brand entry and 0.5 to 1s app launch, social avatar at 60 to 80px in a circle; a variant failing **3 or more** contexts is not primary; test lockups at 200, 100, 50 and 25%. Three-asset system: primary lockup, stacked or square alternate, small-grade fallback, **designed smallest first**. Per-variant spec has nine fields (name, architecture, typography, symbol, colour tokens with single-colour black, white and reverse, application notes, signals, rejects, mockups). Client package: SVG source, PNG at 64 to 2048, ICO 16 / 32 / 48, apple touch icon 180, numbered folders, outline licensed fonts in SVG.

**Category data:** ten categories with defaults, conventions to honour, conventions to break, clichés and unique contexts: legal, CPG, B2B SaaS, hospitality (hotels, restaurants, resorts), healthcare, financial services, editorial, tech and AI, outdoor and apparel, fashion and luxury. Cliché lists are directly usable as reviewer bans (scales of justice, gavel, pillars; medical cross, caduceus, heartbeat line; crown, crossed keys, palm tree; hexagon, neural circles, purple gradient; swoosh, leaf). **Gaps:** no real estate (closest: financial for trust, hospitality for monogram and signage, luxury for high-end agencies), no trades or home services, no fitness, education, beauty or creative studios. Real-brand reference lists are examples only.

**Asks or waits:** "Required inputs" includes audience, liked and disliked reference logos and hard constraints; workflow step 1 "gather inputs"; step 10 "brand owner selects". Bypass per `docs/brand.md`: derive inputs from research, pick architecture by the name and category rules above, generate 6 to 12 SVG variants, auto-select the strongest by the application-context test, ship it marked as a proposal and list the alternates in the handover. Skip mockups of physical goods and the full client package unless asked; keep favicon, apple touch icon, single colour and reverse.

**Overlaps and conflicts:** brand-studio (`brand-identity-system`, `brand-strategy`, five logo methods) is the strategy layer it expects (it names brand-identity, brand-discovery and creative-direction, none installed under those names). `docs/brand.md` says favicons must read "at 24px tall", stricter thinking than 16px is not needed but test both. Its advice to avoid trend faces (Cabinet Grotesk, GT Pressura read as "2024 startup") aligns with impeccable's overused-font detector and antislop default-font tells.

**Pipeline fit:** brand stage only when the business has no usable logo. Strongest for law (monogram plus serif, single colour), hotels and restaurants (monogram for embroidery and signage), clinics (humanist sans, calm palette, avoid crosses), SaaS and AI (geometric reduction pitfalls), retail and CPG, fashion, outdoor. Real estate needs the mapping noted above.

---

### Overlap resolution (recommended owners)

| Concern | Owner | Supporting | Do not use |
|---|---|---|---|
| Palette build and tokens | better-colors + `docs/brand.md` + `check-palette.mjs` | design-taste-frontend `deal`, impeccable `colorize` | color-system |
| Colour review | better-colors reporting + charles-color-analysis (measured) | critique-color headings (fix its large-text numbers) | |
| Type settings | better-typography | apple-design section 15, impeccable `typeset` for face choice | typography-scale |
| Type review | better-typography reporting | critique-typography headings (override 14px floor) | |
| Grid and spacing | `docs/ui-ux.md`, `docs/craft.md`, `docs/density.md` | impeccable `layout`, antislop-layoutmobile | layout-grid, spacing-system |
| Hierarchy | charles-design-laws, impeccable | visual-hierarchy squint test | |
| Component states | shadcn + break-ui | component-spec skeleton | |
| Edge-case QA | break-ui (`+ fix`) | impeccable `harden` | |
| Gesture and spring motion | apple-design | animate, gestures, emil-design-eng | |
| Library choice | `docs/stack.md` | pick-ui-library (read as file) | |
| Logo | brand-studio strategy then logo-design | logo-maker MCP not suitable (raster, credits, confirmation) | |


---

## F. Plugin skills audit: brand-studio, design, frontend-design

Read-only audit. Every SKILL.md, reference, asset, script and manifest in each plugin was read in full.

### Sources and sync status

| Plugin | Path (first synced copy, under `C:/Users/antoa/.claude/plugins/synced/1e817402-..._8461a399-.../`) | Version | Licence |
|---|---|---|---|
| brand-studio | `9d1096d0-bdc4-466f-821b-0c8bf36fe870/` | 1.0.1 | MIT (community marketplace `community-agent-plugins`) |
| design | `afe29730-8d0c-470c-801a-a52a510c0510/` | 1.2.0 | Anthropic `knowledge-work-plugins` |
| frontend-design | `2ca4e30e-2482-4c94-8644-6c26adf27391/` | 1.1.1 | Anthropic (LICENSE.txt) |

- Second synced copy (`d5b76522-..._d7f174a3-.../`): `diff -r` on all three plugins shows only an extra `.in_use` marker file. Content is identical.
- `C:/Users/antoa/.claude/skills/frontend-design/SKILL.md` versus the plugin copy: differs only in line endings (CRLF versus LF). `diff --strip-trailing-cr` is clean. Same text, same LICENSE. So the skill loads twice (`frontend-design` and `frontend-design:frontend-design`); harmless but redundant.
- None of the three plugins has a `commands/` or `agents/` folder for Claude. brand-studio's `skills/*/agents/openai.yaml` files are Codex interface stubs (display name plus a one-line default prompt), nothing executable.

---

### brand-studio plugin (overall)

Files: `.claude-plugin/plugin.json`, `.codex-plugin/plugin.json`, `bundle-spec.json`, `README.md`, `EXAMPLES.md`, `SUPPORT.md`, `PRIVACY.md`, `LICENSE`, `references/brand-context.md`, `references/identity-methods.md`, `scripts/validate_artifact.py`, `scripts/verify_bundle.py`, five skills.

Shared rules (from `references/brand-context.md`, which every skill loads first):
- Separate four classes of statement: supplied facts, confirmed decisions, proposed directions, unresolved questions.
- "Ask only about information whose absence materially changes the requested result. Proceed with labelled proposals for open creative choices." This is the key autonomy clause: the plugin already prefers proceeding over asking.
- "The user makes final creative selections." Assistant findings and checks never count as acceptance. Saving a preferred recipe or replacing confirmed guidance needs explicit user selection.
- Colour from brief and visual intent; a classic palette dictionary optional; never invent a named-palette combination number.
- No MCP, no telemetry, no image tool required. Depends on nothing; `bundle-spec.json` forbids dependency on `image-prompting-studio` and `model-prompt-lab`.

Scripts:
- `scripts/validate_artifact.py ARTIFACT.json --schema SCHEMA.json`: a tiny custom schema checker (required fields, non-empty strings, non-empty lists, enums, unique ids). Brand-review special rules: `result: pass` needs every check `passed` and zero findings; `acceptance: accepted` needs non-empty `user_acceptance_evidence`. Structural only, no taste.
- `scripts/verify_bundle.py`: package self-test for maintainers (manifests agree, links resolve, no retired skill names). Irrelevant to our pipeline.

Autonomous bypass pattern for the whole plugin: feed it `research/brief.md` plus the research facts as "supplied material", state in the prompt "the pipeline owner pre-authorises the recommended direction; record it as `decision: pipeline-selected, TODO(client): confirm`". That maps cleanly onto our `TODO(client):` convention without fighting the plugin's provisional-labelling rule.

#### brand-studio-router

- What it does: picks exactly one specialist by deliverable (strategy / brief / identity system / review) and loads it. Explicitly "Do not run all four" and no compulsory strategy-to-production sequence.
- Modes: four routes, table-driven.
- Scripts or templates: none of its own.
- Output: whatever the chosen specialist outputs.
- Hard rules: smallest useful scope; image-prompt work stays out; collaboration with another tool only on explicit request, via a self-contained brief.
- Asks or waits: may "agree or infer the smallest useful scope". In a pipeline, always infer. No hard stop.
- MCP: none.
- Conflicts: its "do not run all four" stance conflicts with how we want it used (strategy then identity methods in one pass). Bypass by calling `brand-strategy` and `brand-identity-system` directly and skipping the router.
- Verdict: 2/5. A thin dispatcher; adds nothing once you know the four skills.
- Pipeline fit: none needed. Skip it and call specialists by name.

#### brand-strategy

- What it does: turns business, audience and cultural context into positioning: purpose, audience, promise, personality, meaningful difference, visual implications. Five steps: establish evidence, examine category / audience / trust / cultural position, develop a small set of materially different directions with their consequences for voice, imagery, symbols and experience, recommend one with reasons, deliver.
- Modes: single direction or comparison of directions; short answer allowed for a short question.
- Scripts or templates: none. Uses the category-to-symbol table in `identity-methods.md` (developer tool, AI assistant, security, gaming, voice AI, compliance, drone, luxury / editorial, productivity).
- Output: free-form strategy (audience, positioning, promise, supporting evidence, personality, difference, visual implications, unresolved decisions). No schema.
- Hard rules: never fabricate customer research or competitor behaviour; mark proposed claims; keep tensions (for example experimental plus institutional trust) instead of generic adjectives; proposed strategy stays "visibly provisional until the user chooses it"; no automatic hand-off to identity.
- Asks or waits: step 1 says use existing context before asking; it does not mandate questions. The only wait is the "user chooses" step. Bypass: instruct "develop three directions, recommend one, then treat the recommendation as selected by the pipeline and mark it TODO(client)".
- MCP: none. "Research only when a live fact could change the decision" (it does not ship a research method; our research agent supplies facts).
- Conflicts: none with impeccable / design-taste-frontend / hallmark (they start later). Complements hallmark's direction step and impeccable's `shape` / brief work. The "no fabricated competitors" rule matches our non-negotiable 7.
- Verdict: 3/5. Sound method and honest about evidence, but short and generic; the category table is tech-heavy (no restaurant, clinic, trades, real estate rows), so for most of our categories it gives process, not content.
- Pipeline fit: direction (right after research, before `docs/brand.md` colour and type). Strongest for categories where positioning is the hard problem: SaaS, professional services (law, finance, consultancy), clinics, real estate agencies competing on trust, premium hospitality. Weak value for a corner cafe or a plumber where the position is obvious.

#### brand-brief

- What it does: converts settled or proposed decisions into a model-neutral production brief where every attribute is translated into a visible choice ("precise" changes grid, spacing, type and image selection).
- Modes: prose brief or JSON via `assets/output-template.json`.
- Templates: `output-template.json` fields: `brand_name`, `audience`, `positioning`, `attributes[]`, `visual_principles[]`, `must_avoid[]`, `deliverables[]`, `context_status` (proposed or confirmed, cite source), `sources[]`. `output-schema.json` requires the first seven. `source-example.json` is a worked example. `references/workflow.md` (4 lines): attributes must change a visible choice, principles testable across more than one asset, must-avoid targets the likeliest generic default, cite sources.
- Script: `python ../../scripts/validate_artifact.py ARTIFACT.json --schema assets/output-schema.json`.
- Hard rules: never manufacture approval to fill a field; unknown positioning stays labelled; split genuinely different audiences into named tracks; a production issue that changes positioning goes back to the user.
- Asks or waits: no questions mandated. Only escalation is "positioning-changing production issue". Bypass: log it as `TODO(client):` and continue.
- MCP: none.
- Conflicts: overlaps with our `research/brief.md` and with impeccable's brief / DESIGN.md front matter. Not a conflict in rules, only a duplication of artefact. The `must_avoid` list is a useful slot for our dated-pattern and slop lists.
- Verdict: 3/5. The JSON schema plus validator is the one genuinely machine-friendly piece in the plugin; the "attribute to visible choice" rule is good discipline. Thin otherwise.
- Pipeline fit: research to direction hand-off. Use the JSON as a gate artefact (`research/brand-brief.json`, validated) that the design director, copywriter and reviewer all read. Category-neutral; most useful for multi-audience businesses (a hotel with leisure and corporate tracks, a clinic with patients and referrers, a real estate firm with buyers, sellers and landlords).

#### brand-identity-system

- What it does: logo concepts, symbolism, colour, type, applications, guidelines and optional presentation boards. Six steps: establish what the identity expresses, read only the relevant sections of `identity-methods.md`, develop symbol concepts, build the system (logo variants, proportions, spacing, type hierarchy, colour roles, imagery / materials, layout rhythm, applications), optional board, deliver.
- Modes: concepts only, full system or board brief (3x3, 2x3, 2x2, 1x3, 4x2 or custom presets).
- Reference (`references/identity-methods.md`, the plugin's real substance, about 600 lines):
  - Five logo concept methods, use one or combine at most two: monogram plus meaning, product action, metaphor fusion, negative space, construction geometry. Our `docs/brand.md` section 3 already cites these.
  - Logo standard: simple, memorable, symbolic, scalable, ownable, usable as icon, wordmark, badge, UI mark and pattern. Avoid generic bolts, random animals, fake luxury crests, clipart, meaningless sparkles, copied marks.
  - Nine-panel board system (logo cover, construction, digital application, essence, colour, type, physical application, image direction, system detail) and a 2x3 mini-deck.
  - Eight visual modes with palettes and logo logic: dark developer, dark product / operator, dark nature / calm, dark security, light editorial / compliance, luxury / beauty / fashion, voice / communication, cultural / experimental.
  - Colour discipline (one dominant palette, base plus two accents plus neutrals, accents repeat), tagline style (short and specific), image direction, mockup direction, anti-generic rules, reference usage (extract rhythm, never copy marks or slogans).
- Template: `assets/board-prompt-template.md`, a fill-in prompt for an image model to render a brand-kit board.
- Hard rules: preserve supplied marks, wording and confirmed colours; a logo concept is not proof of trademark uniqueness; user selects the direction; no image tool required.
- Asks or waits: "Do not impose a strategy interview on a settled brief." Only wait is direction selection. Bypass as for strategy.
- MCP: none. Could pair with Figma or an image model only if we chose to render boards.
- Conflicts (important):
  - The "premium detail language" and several visual modes recommend exactly what our anti-slop stack bans: "one highlighted word", "small page numbers", "tiny footer labels", "small labels and page-number details", "monospace accents", "near-black panels", "warm ivory" with "small serif labels", "browser chrome / terminal frames", halftone and CRT texture. These collide with frontend-design's five AI clusters (cream plus serif, near-black plus single acid accent, tracked caps eyebrows, mono data labels), antislop R-06 / R-08 / R-09 and the playbook's overused-now list. Treat these sections as board-presentation styling only; never port them into the site UI.
  - Its palettes are hex and hand-picked ("black + cyan + muted coral"); our `docs/brand.md` requires OKLCH, a written source for every colour, competitor mapping and `check-palette.mjs`. Colour sections must be overridden by `docs/brand.md`, `better-colors` and `design-taste-frontend` trade palettes.
  - Overlaps `logo-design` (which produces the actual SVG variants and application specs) and the Firecrawl `brand-identity` skill. Division of labour: brand-identity-system supplies the concept method and meaning; `logo-design` draws.
  - Board deliverable is an image-generation brief, not something our web build needs.
- Verdict: 3/5. The five logo methods, the meaning-first principle and the anti-generic logo list are genuinely useful (4/5 on their own). Dragged down by the tech-dark aesthetic bias, slop-prone detail vocabulary, hex palettes and a board deliverable we do not ship.
- Pipeline fit: brand stage, step 3 of `docs/brand.md` (logo when the business has none) and the "name the object / core metaphor" step of type. Strongest for SaaS, developer tools, security, AI products, premium beauty / fashion / hospitality and studios. For restaurants, trades, clinics and real estate use only the five methods and the meaning test; skip the visual modes (none fits them).

#### brand-review

- What it does: inspects strategy, identity or assets against a stated authority (brief, references, decisions); separates allowed variation from drift.
- Modes: prose review or structured JSON.
- Templates: `output-template.json` (`reference_id`, `artifacts[]`, `checks[]`, `findings[]`, `result`, `acceptance`, `user_acceptance_evidence`). Schema: `checks[].status` in `passed / failed / untested`; `result` in `pass / fail / blocked`; `acceptance` in `pending / accepted / rejected`. `references/workflow.md`: check composition, hierarchy, spacing, colour roles, type, imagery, logo clear space, text accuracy, must-avoid list; findings name artifact, rule, evidence and correction.
- Script: same validator, with the extra rules that pass needs all checks passed and no findings, and accepted needs user evidence.
- Hard rules: inspect images and documents directly; untested checks stated; never silently modify assets; aesthetic recommendation labelled as such; never infer approval from a pass.
- Asks or waits: none. It is non-blocking by design. In a pipeline, `acceptance` simply stays `pending` (correct, since the owner has not approved) and that is fine.
- MCP: none. Needs screenshots supplied by our browser step.
- Conflicts: overlaps our visual reviewer rubric (8+ average) and impeccable `critique` / `audit`, design-taste-frontend's gate and design-critique. Not contradictory: brand-review is narrower (conformance to the brand brief), others judge quality.
- Verdict: 4/5 for our use. The pass / fail / blocked plus untested discipline and the evidence-per-finding format are exactly what an automated reviewer needs to avoid rubber-stamping; the validator enforces it.
- Pipeline fit: review / QA. Run after the build against `brand-brief.json` and `DESIGN.md`; emit `review/brand-review.json` and validate it. Category-neutral; most valuable for multi-page sites and multi-location or franchise businesses (restaurant groups, clinic chains, real estate brokerages) where drift between pages is the risk.

---

### design plugin (overall)

Files: `.claude-plugin/plugin.json`, `.mcp.json`, `CONNECTORS.md`, `README.md`, seven skills. No references, scripts, templates or commands folder. Every skill is a single SKILL.md with a markdown output template.

- Connectors (`.mcp.json`): Slack, Figma (`mcp.figma.com/mcp`), Linear, Asana, Atlassian, Notion, Intercom, plus empty Google Calendar and Gmail entries. Skills refer to them by category placeholder (`~~design tool`, `~~project tracker`, `~~knowledge base`, `~~user feedback`, `~~product analytics`). All optional: "every command works standalone". In this environment the plugin's Figma and Intercom servers show only `authenticate` tools (not signed in); the separate claude.ai Figma connector is signed in and is the one to use if needed.
- README drift: advertises `/critique`, `/handoff`, `/accessibility` and skill names `design-system-management`, `ux-writing` that do not exist. Real invocations are `design:design-critique`, `design:design-handoff`, `design:accessibility-review`, `design:design-system`, `design:ux-copy`, `design:research-synthesis`, `design:user-research`.
- Orientation: product and app design teams (Figma files, tickets, components). Not marketing sites, not award-level craft. Output tables use emoji severity markers, which our house style would strip.

#### accessibility-review

- What it does: WCAG 2.1 AA audit of a design, URL or description, structured by POUR principles.
- Modes: one; argument is Figma URL, URL or description.
- Output: audit report with summary counts, per-principle issue tables (criterion, severity, fix), colour contrast table, keyboard table, screen reader table, priority fixes.
- Hard rules: none beyond the checklist; it says an automated scan catches about 30 percent and recommends real screen reader testing.
- Asks or waits: none.
- MCP: Figma (inspect values), project tracker (file tickets).
- Accuracy problems: targets WCAG 2.1, while our floor is WCAG 2.2 plus APCA (`docs/brand.md` step 5). It lists 2.5.5 Target Size 44x44 as AA, but 2.5.5 is AAA; the 2.2 AA criterion is 2.5.8 (24x24). Missing 2.2 additions (2.4.11 focus not obscured, 2.5.7 dragging, 3.3.8 accessible authentication) and nothing on `prefers-reduced-motion` (2.3.3) or 1.4.10 reflow at 320 px beyond "zoom to 200 percent".
- Conflicts: superseded by `accessibility` (WCAG 2.2), `antislop-human` (contrast checker script), impeccable `audit`, `web-design-guidelines` and Lighthouse 95+.
- Verdict: 2/5. Correct report shape, outdated and partly wrong standard, no tooling.
- Pipeline fit: QA only as a report template. Use the `accessibility` skill and antislop-human checker for substance, then fill this table format if a human-readable a11y report is wanted in the handover. Category note: matters most for clinics, law, government-adjacent and hotels (booking flows), where legal exposure is real.

#### design-critique

- What it does: structured feedback in five passes: first impression (2 seconds), usability, visual hierarchy, consistency, accessibility.
- Output: overall impression, usability table with severity, hierarchy notes (what draws the eye, reading flow, emphasis), consistency table, accessibility notes, what works well, three priority recommendations.
- Hard rules: be specific, explain why, propose alternatives, acknowledge what works, match the stage.
- Asks or waits: yes. "Otherwise, ask the user to describe or share their design", and it requests context (what, who, stage). Bypass: always pass the screenshot paths (375, 768, 1280, 1920), the brief and "stage: final polish" in the invocation so it never needs to ask.
- MCP: Figma, user feedback.
- Conflicts: no taste stance at all, so it will not catch slop; it will happily praise an eyebrow plus gradient hero. Overlaps impeccable `critique`, emil-design-eng, charles-design-principles, hallmark gates and our visual-review rubric, all stronger.
- Verdict: 2/5. A clean generic rubric; no anti-template knowledge, no scoring, no browser method.
- Pipeline fit: optional second-opinion format in review. Use the "first impression in 2 seconds" and "what draws the eye first" prompts as a cold-eyes check; never as the gate. Category-neutral.

#### design-handoff

- What it does: developer handoff spec: layout, tokens, components with props, states and interactions, responsive behaviour, edge cases, motion table (trigger, animation, duration, easing), accessibility notes.
- Hard rules: specify everything, tokens not raw values, show all states (default, hover, active, disabled, loading, error, empty), explain the why.
- Asks or waits: none; works from Figma, screenshot or description.
- MCP: Figma (exact measurements), project tracker (sub-tasks).
- Conflicts: our pipeline designs in code, so there is no design-to-dev gap. Its token rule agrees with our DESIGN.md token front matter. Motion table is a good shape but values come from `docs/craft.md` and `docs/motion.md`.
- Verdict: 3/5 as a template, low relevance to us.
- Pipeline fit: two niche uses. (1) Planning: a per-section spec before build (states, edge cases, motion table) that a parallel build agent can follow. (2) Handover: documenting components for a client's future developer. Strongest for SaaS and booking-heavy sites (hotels, clinics, restaurants with reservations) that have many interactive states.

#### design-system

- What it does: `audit` (naming consistency, token coverage versus hardcoded values, component completeness with a 100-point score), `document <component>` (description, variants, props, states, a11y, do and do not, code example), `extend <pattern>` (problem, existing patterns, proposed API, variants, states, tokens, a11y, open questions).
- Hard rules: "consistency over creativity", document everything, version and migrate breaking changes.
- Asks or waits: `extend` ends with "Open questions: decision that needs design review". Bypass: resolve them in the prompt and record decisions in DESIGN.md.
- MCP: Figma, knowledge base.
- Conflicts: "consistency over creativity" is a product-team principle that fights our "creative freedom" bar if applied to direction; it is fine applied to token hygiene. Overlaps impeccable's DESIGN.md / `document`, `shadcn` (applying a DESIGN.md to components), `component-spec`, `spacing-system`.
- Verdict: 3/5. The audit's hardcoded-value count is directly useful (our rule: CSS variables and Tailwind `@theme` generated from tokens, never typed by hand).
- Pipeline fit: polish / QA. Run `design-system audit` on the finished repo to catch raw hex, arbitrary Tailwind values and off-scale spacing; feed results to the fix loop. Category-neutral; most valuable for larger multi-page sites (real estate with listings, hotels with room types, SaaS).

#### research-synthesis

- What it does: turns transcripts, surveys, usability notes, tickets, NPS / CSAT and app-store reviews into themes with prevalence and quotes, insight to opportunity table (impact, effort), segments, recommendations, open questions, method notes.
- Hard rules (tips): include raw quotes, separate observation from interpretation, quantify ("7 of 10").
- Asks or waits: none, but it needs supplied data.
- MCP: user feedback (Intercom etc.), product analytics, knowledge base.
- Conflicts: none. Note the template has "Researcher: [Name]"; leave out to respect our no-names rule.
- Verdict: 3/5. Simple and sound.
- Pipeline fit: research. Very useful if repurposed for public evidence: Google reviews, Tripadvisor, Zomato, Practo, Justdial, app-store reviews and competitor reviews, harvested by our research agent (Firecrawl `local-businesses`). Themes then feed real copy (what customers actually praise), FAQs and objections, and the "no invented reviews" rule stays intact because every quote is sourced. Strongest for restaurants, hotels, clinics, salons, trades and real estate agents, where review volume is high and language is vivid.

#### user-research

- What it does: reference card: methods table (interviews 5 to 8, usability tests 5 to 8, surveys 100+, card sorting 15 to 30, diary studies, A/B), interview guide structure (warm-up, context, deep dive, reaction, wrap-up), analysis frameworks (affinity mapping, impact / effort, journey mapping, jobs to be done), deliverable list.
- Modes, templates, scripts: none. No output template.
- Asks or waits: inherently human-in-the-loop (it plans studies run over weeks with real participants). Cannot run in our autonomous pipeline.
- MCP: none declared.
- Verdict: 1/5 for us. Textbook summary.
- Pipeline fit: none during the build. Possible use in the handover: a post-launch research plan (five usability sessions plus Clarity recordings) for the owner. Jobs-to-be-done framing can inform strategy wording.

#### ux-copy

- What it does: writes or reviews microcopy: CTAs (verb-first, specific), errors (what happened plus why plus how to fix), empty states (what plus why plus how to start), confirmation dialogs (name the action, state consequences, action-labelled buttons), tooltips, loading, onboarding; voice by context (success, error, warning, neutral).
- Output: recommended copy, three alternatives with tone and best use, rationale, localisation notes.
- Asks or waits: requests context, user state, tone and constraints. Bypass: pass the section, the form state, the brand voice line from DESIGN.md and character limits in one go.
- MCP: knowledge base (voice guide), Figma.
- Conflicts: says error copy should be "empathetic", while frontend-design says "errors don't apologize" and are in the interface's voice. Pick frontend-design's rule (no apologies) plus ux-copy's three-part structure. Must also pass our `docs/content.md` and `check-copy.sh` (no comma before "and", no long dashes, no slop words) and antislop-copywriting; ux-copy knows none of these. It is microcopy only; no headline or marketing voice guidance.
- Verdict: 3/5. Good, compact patterns for forms and states; not a marketing copywriter.
- Pipeline fit: copy (microcopy layer) and QA of forms. Use for form labels, validation errors, success states, booking and enquiry confirmations, empty states for listings and search. Strongest where forms carry the conversion: real estate (enquiry, viewing booking, valuation), clinics (appointment), restaurants and hotels (reservation), trades (quote request), SaaS (sign-up, trial).

---

### frontend-design (plugin copy and user-level copy, identical text)

- What it does: a single-file design-lead brief for building distinctive UI. Sections: ground the design in the subject (industry, materials, vernacular), design principles (hero opens with the most characteristic thing of the subject's world; type carries personality; one or two families; deliberate faces; Elements of Typographic Style scale; lines under 80 characters; serif body gets more line height), banned typographic tells (single accented word in a headline, all-caps labels, unnecessary labels above content), visual structure must encode information (numbered 01 / 02 / 03 only for real sequences), motion sparingly (one orchestrated moment beats per-section fade-ups and hover on every card), process, restraint, writing.
- Calibration list of five AI-generated clusters to avoid unless the brief asks: (1) warm cream near #F4F1EA with high-contrast serif and terracotta accent near #D97757; (2) near-black with one acid-green or vermilion accent; (3) broadsheet hairlines, zero radius, newspaper columns; (4) SaaS card kit (identical rounded cards, one radius, rgba(0,0,0,.1) shadow, gradient washes); (5) template chrome (tracked caps eyebrow, middle-dot meta strings, "WORD, fragment" labels with spaced dash, #0B0B0B / #111 for black, mono data labels, arrow appended to links).
- Process (two passes): write a compact token plan (4 to 6 named hex colours, type roles, layout concept with prose plus ASCII wireframes and alignment, principles), then review it against the brief by imagining a similar prompt and revising anything generic, say what changed, only then code. Watch CSS specificity collisions (section versus element selectors on spacing).
- Restraint: spend boldness in one place; quality floor (responsive, focus visible, reduced motion, accessible, harmonious palette) without announcing it; screenshot self-critique; remove one accessory; keep notes of what was tried.
- Writing: user's perspective, plain names, active voice, CTA says exactly what happens, consistent action names (Publish leads to Published), errors do not apologise and are never vague, empty states invite action, sentence case.
- Scripts, templates, references: none (README points to the Anthropic frontend aesthetics cookbook online).
- Asks or waits: "If the brief does not identify the subject ... identify it yourself before designing, and confirm with the client." In our pipeline the subject is always known from research, so the clause never fires; if it would, the bypass is to state subject, audience and primary job in the prompt and record them in DESIGN.md.
- MCP: none.
- Conflicts and overlaps:
  - Strongly aligned with antislop (eyebrow, arrows, mono, uppercase), design-taste-frontend and impeccable's anti-default stance; it is the most compact statement of the same rules.
  - Its "4 to 6 named hex values" is looser than our OKLCH, sourced-colour, checker-gated system; `docs/brand.md` wins.
  - Its motion stance ("sparingly", one orchestrated moment) is more restrained than our bar ("no limit on ambition ... as long as each has a purpose and they move together as one choreography"). Not a true contradiction (both demand purpose and one choreography) but a build agent reading only frontend-design would under-animate. Our `docs/motion.md` and genjutsu / GSAP skills govern quantity; frontend-design governs the ban on scattered generic fade-ups.
  - Cluster 1 (cream plus serif plus terracotta) and cluster 2 (near-black plus single acid accent) directly contradict brand-identity-system's "light editorial" and "dark developer" modes. frontend-design wins for site UI.
  - Its "no all-caps labels" is stricter than some reference designs we copy from (MotionSites, awesome-design-md). Allowed only with a written reason in DESIGN.md.
- Verdict: 5/5 for its size. Precise, current, names concrete tells with values, has a self-review step that catches defaults before code. No tooling, so it guides rather than enforces.
- Pipeline fit: direction and build. Load at the design-direction step (the two-pass plan and self-review against the brief map onto writing DESIGN.md) and keep it loaded for every section build agent. The five clusters belong in the review gate as named fail checks. Category-neutral by design ("a toy for girls aged 8 to 11 differs from a dashboard for analysts"); especially valuable for restaurants, cafes, boutique hotels and studios, where the cream-serif-terracotta default is the likeliest trap, and for SaaS, where the card kit and dark-acid cluster are.

---

### Summary table

| Skill | Score | Stage | Asks or waits? | Bypass | Best categories |
|---|---|---|---|---|---|
| brand-studio-router | 2 | none | infers scope | call specialists directly | n/a |
| brand-strategy | 3 | direction | user "chooses" direction | pipeline selects, `TODO(client)` | SaaS, law, finance, clinics, real estate, premium hotels |
| brand-brief | 3 | research to direction | escalates positioning conflicts | log as `TODO(client)`; validate JSON | multi-audience: hotels, clinics, real estate |
| brand-identity-system | 3 (logo methods 4) | brand (logo, metaphor) | user selects direction | pipeline selects; ignore board styling and hex palettes | SaaS, dev tools, security, beauty, fashion, studios |
| brand-review | 4 | review / QA | none; acceptance stays pending | none needed | multi-page, multi-location brands |
| design:accessibility-review | 2 | QA (report format) | none | use `accessibility` skill for substance | clinics, law, hotels |
| design:design-critique | 2 | review (second opinion) | asks for design and context | pass screenshots, brief, stage | any |
| design:design-handoff | 3 | planning, handover | none | n/a | SaaS, booking-heavy sites |
| design:design-system | 3 | polish / QA (token audit) | `extend` leaves open questions | resolve in prompt | large multi-page sites |
| design:research-synthesis | 3 | research (public reviews) | none, needs data | feed scraped reviews | restaurants, hotels, clinics, salons, trades, real estate |
| design:user-research | 1 | none (handover only) | human studies by nature | not automatable | n/a |
| design:ux-copy | 3 | copy (microcopy), forms QA | asks context and tone | pass all context at once | form-led: real estate, clinics, hotels, restaurants, trades, SaaS |
| frontend-design | 5 | direction and build, review checks | "confirm subject with client" | subject always supplied by research | all; restaurants, cafes, hotels, studios, SaaS most |

### Recommended wiring into the playbook

1. Research: `design:research-synthesis` over scraped public reviews (sourced quotes only) into `research/voice-of-customer.md`.
2. Direction: `brand-strategy` (three directions, pipeline picks one, `TODO(client)`), then `brand-brief` JSON validated with `validate_artifact.py`; then `frontend-design` two-pass plan into DESIGN.md.
3. Brand: `brand-identity-system` five logo methods plus `logo-design` for SVGs; colour and type strictly by `docs/brand.md` (override the plugin's hex palettes and visual modes).
4. Copy: `design:ux-copy` for microcopy only, filtered through `docs/content.md`, `check-copy.sh` and antislop-copywriting; frontend-design's "errors don't apologise" rule wins.
5. Review / QA: `brand-review` JSON against the brief (validated); `design:design-system audit` for hardcoded values; frontend-design's five clusters as named fail checks; accessibility from the `accessibility` skill (WCAG 2.2), not `design:accessibility-review`.
6. Skip: `brand-studio-router`, `design:user-research` (handover note at most), `design:design-critique` as a gate.


---

