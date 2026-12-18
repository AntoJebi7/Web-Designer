# Skills audit: motion, interaction and component skills

Audit date: December 2026. Scope: 27 installed skills in `~/.claude/skills/`. Every SKILL.md was read in full together with the references, recipes, examples, scripts and data files it points to (vendored shader internals were listed, not read line by line). Nothing in the skills was edited or run. Target stack: Next.js App Router, Tailwind, GSAP with ScrollTrigger, Lenis and React Three Fiber, building marketing sites for any business category.

Contents

1. Verdict at a glance
2. The motion-craft family (animate, choreograph, gestures, review and upkeep skills)
3. The GSAP family
4. motionsites-web-builder
5. The signature-effect skills (charles-hero-effects, charles-liquid-glass)
6. The finishing skills (charles-polish, charles-ux-animation)
7. cast (genjutsu)
8. Component skills (shadcn, ask-sonner)
9. Ask-and-wait flows we must bypass
10. Conflicts between skills and with the playbook, with rulings
11. Overlaps: which skill wins for each job
12. Recommended order of use, concept to review
13. Business categories: which skills and effects suit which
14. Genuinely new, not yet used by the playbook
15. Setup and licence actions

---

## 1. Verdict at a glance

| Skill | What it is | Quality | Best fit | Load in pipeline |
|---|---|---|---|---|
| animate | Build one animation: gate, purpose, tool, properties, curve, interruption, exit | High | Micro-interactions, UI components | Yes, for every component with motion |
| animation-performance | Diagnose dropped frames; property tiers; main thread vs compositor | High | Performance pass | Yes, in QA and when anything stutters |
| animation-vocabulary | Glossary: vague description to exact motion term | Good, narrow | Writing briefs and prompts | Optional reference |
| ask-emil | Router over the motion-craft family | Good, narrow | Choosing a skill | No (user-only, see section 9) |
| ask-sonner | Sonner toast library guide plus full API | High, narrow | Toasts in forms and booking flows | When a site has toasts |
| cast | genjutsu orchestrator: scan, thesis, load modules, build, audit | High design, broken install | Signature moment | Not until genjutsu modules are installed |
| charles-hero-effects | Photo hero that gains up to three WebGL effects in sequence | Very high, well evidenced | Signature hero | Yes, for photo-led heroes |
| charles-liquid-glass | Draggable WebGL glass tile that refracts the real hero DOM, four looks | Very high, niche | Secondary signature; frost as a component | Selectively |
| charles-polish | Fine to exceptional loop, details table, deterministic frame capture | Excellent | Review and finishing gate | Yes, every build |
| charles-ux-animation | Six questions per interaction, laws of UX, 20 recipes | Excellent | Micro-interactions, flows, review | Yes, every build |
| choreograph | Relationships between moving parts: roles, overlap, sequence, timeline table | Excellent | Hero entrances, section groups | Yes, every build |
| emil-design-eng | Core design-engineering philosophy and review table | High | Fallback reference | Reference only |
| find-animation-opportunities | Read-only finder with a strict gate and a rejected list | High | Pre-review sweep | Yes, once per site |
| gestures | Drag, swipe, sheets: track phase vs release phase | High | Carousels, sheets, before/after sliders | When the site has drag |
| gsap-core | Tweens, eases, defaults, matchMedia, reduced motion | High | Every GSAP job | Always |
| gsap-frameworks | Vue, Nuxt, Svelte lifecycles | Fine, irrelevant | None | Never |
| gsap-performance | Transforms, quickTo, batching | Thin | QA, cursor followers | QA only |
| gsap-plugins | SplitText, Flip, DrawSVG, MorphSVG, Observer, Draggable, Inertia, ScrollSmoother and more | Excellent, current | Signature text and SVG moments | When a signature uses a plugin |
| gsap-react | useGSAP, scope, contextSafe, SSR | Correct, shallow on App Router | Every component | Always |
| gsap-scrolltrigger | Triggers, scrub, pin, batch, horizontal scroll | Strong, one broken recipe | Section motion | Always |
| gsap-timeline | Position parameter, labels, nesting | Correct, thin | Intros, preloaders | For multi-step moments |
| gsap-utils | mapRange, interpolate, wrap, distribute and more | Accurate | R3F scroll mapping, marquees, grids | When needed |
| improve-animations | Audit plus self-contained plans for a cheaper executor | High | Upkeep, client redesigns | For redesigns of existing sites |
| motionsites-web-builder | Reference-first builder: 16 designs, 58 techniques, screenshot QA | High, most value-dense | Signature design, techniques, QA | Yes |
| remove-animations | Subtraction only, with removal hazards | High | Over-animated builds | When a build feels slow |
| review-animations | Strict review: ten standards, block or approve | High | Motion review gate | Yes, read directly (section 9) |
| shadcn | Official shadcn/ui CLI, composition rules, DESIGN.md to design system | Authoritative | Functional UI, forms, booking | Yes, for functional UI only |

---

## 2. The motion-craft family

Twelve skills that share one philosophy and one set of tokens: animate, animation-performance, animation-vocabulary, ask-emil, ask-sonner, choreograph, emil-design-eng, find-animation-opportunities, gestures, improve-animations, remove-animations, review-animations. They were written as a suite and cross-reference each other and three more installed skills that sit outside this audit (pick-ui-library, prototype, learn-taste). They are mostly about product UI; marketing pages get explicit extra latitude. None mentions GSAP, Lenis or R3F; their tool ladder is CSS, then WAAPI, then Motion.

### Shared tokens and values (quoted exactly across the suite)

- Easing: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`; `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`; `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`.
- Easing decision: entering or exiting `ease-out`; moving on screen `ease-in-out`; hover or colour `ease`; constant motion `linear`; default `ease-out`. Never `ease-in` on UI.
- Durations: press 100 to 160ms; tooltip 125 to 200ms; dropdown 150 to 250ms; modal and drawer 200 to 500ms; marketing can be longer. UI under 300ms; modals, drawers, sheets and toasts are the exceptions. Toasts: 400ms `ease`.
- Springs: `{ type: "spring", duration: 0.5, bounce: 0.2 }` (recommended) or `{ mass: 1, stiffness: 100, damping: 10 }`. Bounce 0.1 to 0.3 and only for drag release or playful moments.
- Press: `scale(0.97)` on `:active`, `transition: transform 160ms var(--ease-out)`; range 0.95 to 0.98.
- Entrances from `scale(0.9 to 0.97)` plus opacity 0, never `scale(0)`.
- Stagger 30 to 80ms in product UI, total under about 300ms; marketing heroes 100 to 150ms steps on 0.5 to 0.6s entrances.
- Blur under 20px; 2 to 5px masks a crossfade.
- Drag dismiss on distance or velocity above about 0.11 px/ms.
- Hover gated by `@media (hover: hover) and (pointer: fine)`. Reduced motion means gentler, not zero: keep opacity, drop movement.
- Frame budget 16.7ms at 60Hz, 8ms at 120Hz; design for the smaller one.
- Motion 14.2 or later hardware-accelerates `x`, `y`, `scale` and `rotate`; layout animations, `onUpdate`, `useTransform` and drag always run on the main thread.

### animate

- Does: builds one animation through a fixed seven-step sequence. (1) Should it animate (frequency gate: 100+ a day never; tens a day near-imperceptible; occasional standard; rare is the delight budget). (2) Name the purpose (feedback, spatial consistency, state indication, preventing a jarring change, explanation, delight). (3) Cheapest tool (CSS transition, `@starting-style`, CSS animation, WAAPI, Motion). (4) Properties (transform and opacity; clip-path sanctioned; height only for accordions). (5) Curve, duration or spring. (6) Interruption and exit (transitions not keyframes for anything fired twice a second; exit the way it entered; asymmetric timing). (7) Reduced motion and hover gating ship with it.
- Ships RECIPES.md: button press, dropdown/popover, tooltip (with `data-instant` for neighbours), modal (centred origin), drawer (500ms drawer curve), toast (`@starting-style`, 400ms `ease`), accordion, stagger (50/90/120ms), hold to confirm (clip-path 2s linear, 200ms release), tab indicator via a clipped duplicate, scroll reveal (clip-path `inset(0 0 100% 0)` 600ms ease-in-out, once), drag to dismiss, blur-masked crossfade, WAAPI clip reveal.
- "Never ship" table mirrors review-animations blocks.
- Asks: the initial-response rule (see section 9). Otherwise it decides and writes code; it says "never present options as a menu".
- Fit: micro-interactions and UI components on every site. Its scroll reveal is CSS and IntersectionObserver; port to ScrollTrigger on our stack.

### animation-performance

- Does: diagnostic only. Symptom table (stutter, choppy shadow, jank only while loading, Motion x/y drops, setState per frame, drag slows as list grows, Safari blur lag, unexpected properties, 1px shift).
- Property tiers: composite (transform, opacity); paint (box-shadow, border-radius, colour); layout (width, height, padding, margin, top, left, border-width). Swap shadow for `filter: drop-shadow()`.
- Where it runs: rAF drivers (GSAP, Motion layout) always on the main thread; CSS and WAAPI can run on the compositor. Motion during page load or hydration should be CSS or WAAPI.
- Traps: inherited CSS variables driving child transforms (style recalculation storm); `setState` per frame; blur over 20px.
- `will-change` last, only after a seen shift or measured drops, only on the animating element.
- Workflow: inventory (element, driver, properties, plays during), diagnose in a fixed order, report each finding with cause, before, after and "verified from code / needs device recording".
- Fit: QA pass for every site. It is the only skill that explains why a GSAP hero intro can stutter during hydration.

### animation-vocabulary

- Glossary of about 100 terms in 12 groups (entrances, sequencing, transforms, state transitions, scroll, feedback, easing, springs, loops, polish effects, performance, principles). Returns the term verbatim plus one or two alternates.
- Fit: writing motion briefs for the build agents and naming a reference effect. Not a builder.

### ask-emil

- Router: main flow is prototype, then pick-ui-library, animate, choreograph, gestures, ask-sonner, then break-ui, review-animations, mobile-native, animation-performance, then learn-taste. Upkeep: improve-animations (bad motion), find-animation-opportunities (missing motion), remove-animations (too much motion).
- `disable-model-invocation: true`, so the model cannot call it through the Skill tool. Its map is reproduced in section 12 instead.

### choreograph

- Does: decides the relationships between two or more moving parts.
- Hard rules: one entrance per container (never animate a panel and stagger its children); never stagger high-frequency or keyboard UI; uniform stagger is forbidden; choreography never blocks interaction; every sequence survives interruption.
- Step 1 casts each element as Lead (moves first, travels furthest), Support, Decoration (fade only) or Static. More than one lead means a hierarchy problem.
- Step 2 picks Together, Overlap, Sequence or Carry for each pair through a decision tree. An exiting element leaves the layout at once (`AnimatePresence mode="popLayout"`).
- Step 3 syncs secondary motion to the lead's start, impact or settle. Accents land in the last 20% (`times: [0.7, 0.9]`), with lines 40ms apart. A repeat action skips the build-up.
- Step 4 scales duration by distance, e.g. `clamp(0.15s, Δheight / 500, 0.27s)`, and scales bounce inversely with size.
- Step 5: direction follows the mental model (forward moves content left); exits are simultaneous and shorter and match their entry; pass direction through `custom`.
- Attention loops: first run after about 2.5s, `repeatDelay` about 6s, stop while the user interacts.
- Reduced motion collapses the choreography (no delays, no movement, opacity only).
- Required output: a timeline table (element, role, start, duration, motion, relationship), what does not move and why plus a feel check.
- RECIPES.md: CSS `--delay` stagger with shrinking gaps (0, 0, 120, 200ms; `animation-fill-mode: both`), Motion variants with `delayChildren: stagger(0.06, { ease: "easeOut" })` and per-role variants, popLayout exits, resizing crossfade with distance-scaled fade, direction-aware steps, sequential SVG draw (checkmark starts 0.1s before the square ends), duplicate-view morph, Carry through a parent, `useAnimate` with a stop-before-play guard.
- Fit: every hero entrance and every section group. Its timeline table is the best brief format we have for handing a signature moment to a build agent. Already named in the playbook (CLAUDE.md, quality-standard.md, motion.md).

### emil-design-eng

- The philosophy everything above draws from: taste is trained, unseen details compound, beauty is leverage. Mandatory review format: one Before / After / Why table.
- Extra content not in the narrower skills:
  - clip-path patterns: hold to delete, tab colour duplicate, image reveal on scroll, comparison slider.
  - Spring mouse-tracking via `useSpring(stiffness 100, damping 10)`, decorative only.
  - CSS 3D orbit with `preserve-3d`.
  - The Sonner principles: good defaults beat options, handle edge cases invisibly, cohesion of motion with personality.
  - Exit faster than entry (enter 250ms, exit 200ms).
  - Debugging: 2 to 5 times slow motion, frame by frame, real devices, review the next day.
- Fit: fallback reference. Use the review table format in our reviewer agents.

### find-animation-opportunities

- Read-only. Every candidate passes four gates (frequency, purpose, speed, function). Output is capped at 5 to 7 suggestions per app, with exact values, a required "rejected candidates" list and a verdict.
- Hunt list:
  - feedback gaps (no `:active`, destructive clicks);
  - teleporting state;
  - missing spatial story;
  - group entrances;
  - gesture seams;
  - the delight budget (first-run, empty, success).
- Fit: run once per site after the build and before review. It catches flat success states on enquiry forms. Its rejected list stops agents gold-plating.

### gestures

- Does: drag, swipe and sheets. Default to Vaul for drawers rather than hand-rolling.
- Two phases:
  - Track phase: 1:1, no easing; motion value or direct transform; no React state; rubber band with `dragElastic` about 0.2.
  - Release phase: spring seeded with release velocity. Dismiss on distance (40 to 50%) or velocity (Motion `info.velocity > 500`). Bounce only at the end of a drag, never on a button-closed element. Fast snap-back.
- Interruptible always; never keyframes on anything a gesture touches.
- Linked values from one source (`useTransform(y, [0, h], [1, 0])` for overlay opacity).
- Vaul curve `cubic-bezier(0.32, 0.72, 0, 1)` over 500ms for edge sheets. Small floating drawers use 200ms `cubic-bezier(0.165, 0.84, 0.44, 1)`. Mark children `data-vaul-no-drag`.
- Hold gestures: linear during the hold, fast ease-out cancel.
- Touch checklist: real phone, hit targets of at least 44px via `::before`, `touch-action` on the axis, hover gating.
- Fit: draggable carousels, before/after sliders (renovation, cosmetic clinics, landscaping), mobile filter sheets on property search, menu sheets for restaurants. It uses Motion drag; GSAP Draggable plus Inertia (gsap-plugins) is the alternative when the page is already GSAP-heavy.

### improve-animations

- Read-only advisor with five phases:
  1. Recon (stack, tokens, personality, frequency map).
  2. Audit in eight categories from AUDIT.md (purpose and frequency, easing and duration, physicality and origin, interruptibility, performance, accessibility, cohesion and tokens, missed opportunities), fanning out to up to 8 subagents at deep effort.
  3. Vet every finding at its file and line.
  4. Severity table (HIGH feel-breaking, MEDIUM noticeably off, LOW polish).
  5. Plans written to `plans/NNN-slug.md` from PLAN-TEMPLATE.md, plus a README index.
- Variants: `quick`, `deep`, a category focus, `plan <description>`, `execute <plan>` (a subagent implements it in a worktree, then the diff is reviewed against review-animations STANDARDS.md) and `reconcile`.
- Plans are written for the weakest executor: exact values, current code verbatim, boundaries, a feel check and a commit stamp.
- Fit: redesigns of an existing client site, and handing motion fixes to a cheaper model. The plan template is a strong pattern for our own build agents.

### remove-animations

- The only family member that edits code, and only to subtract.
- Gate tree: keyboard-triggered, delete; 100+ a day, delete; functional data, delete unless it shows a real change; no nameable purpose and not a rare moment, delete; tens a day, reduce; over budget, reduce.
- Reduction table:
  - hovers become colour or opacity only, at most 150ms;
  - frequent entrances become opacity only, 150ms;
  - over-budget motion drops to 200 to 250ms;
  - staggers are capped at 30ms;
  - infinite loops run once.
- Removal hazards: hidden start states left at opacity 0, `onAnimationEnd` waits, AnimatePresence exits delaying unmount, layout animations hiding a jump, focus timed after motion and tests.
- Cleanup: orphaned keyframes, `motion.div` back to `div`, unused variants.
- Key line for us: "Marketing pages get more latitude than product UI: explanation and a single hero entrance can stay. Repeated scroll reveals on every section still fail." See the ruling in section 10.
- Fit: when a build feels slow, and as a lens in review.

### review-animations

- Strict reviewer. Ten non-negotiable standards:
  1. Justified motion.
  2. Frequency-appropriate.
  3. Responsive easing.
  4. Sub-300ms UI.
  5. Origin and physical correctness.
  6. Interruptibility.
  7. GPU-only properties.
  8. Accessibility.
  9. Asymmetric enter and exit.
  10. Cohesion.
- It also lists aggressive escalation triggers and a nine-step remedy ladder that starts with deleting the animation.
- Output: a Before / After / Why table, then a verdict by impact tier ending in Block or Approve. STANDARDS.md holds every value.
- `disable-model-invocation: true`, see section 9.
- Fit: the motion review gate for every build, in a fresh agent.

### ask-sonner

- Covered in section 8.

---

## 3. The GSAP family

The official pack, MIT. There are eight single-file skills with no scripts. None asks the user anything. None mentions Lenis, Motion, R3F, `"use client"` or the App Router. Five carry a "recommend GSAP when no library is named" bias.

### gsap-core

- Methods: to, from, fromTo, set. Transform aliases (x, y, xPercent, rotation, with `_short`, `_cw`, `_ccw` suffixes). Also autoAlpha, clearProps, CSS variables, function-based and relative values plus stagger objects (`{ amount, each, from: "center" | "edges" | "random" | index }`).
- Defaults: duration 0.5, ease `power1.out`, overwrite false. immediateRender is true for from and fromTo; set it false on later stacked tweens. CustomEase accepts a cubic-bezier string.
- matchMedia (3.11+) with a conditions object including `reduceMotion: "(prefers-reduced-motion: reduce)"`. The only GSAP skill that covers reduced motion. Do not nest `gsap.context()` inside matchMedia.
- Load: always.

### gsap-timeline

- Position parameter (`"<"`, `">"`, `"+=0.5"`, `"-=0.2"`, labels, `"label+=0.3"`), timeline defaults, nesting.
- Rule: sequence with timelines, not delay chains. ScrollTrigger only on the top-level timeline.
- Missing: keyframes, `call()`, timeScale.
- Load: hero intros and preloaders.

### gsap-scrolltrigger

- Defaults: start `"top bottom"` (`"top top"` when pinned); end `"bottom top"`; toggleActions `"play none none none"`; pinSpacing true; resize refresh debounced 200ms.
- `scrub: true` locks to scroll; `scrub: 1` is the recommended smooth lag.
- Config reference: snap, callbacks, getVelocity, `ScrollTrigger.batch()` (start `"top 80%"`, 0.15 stagger, interval 0.1, batchMax 4), scrollerProxy, containerAnimation for fake horizontal scroll (ease `"none"`, no pin or snap on inner triggers).
- Rules: never scrub and toggleActions together; animate children, not the pinned element; create triggers top to bottom or set refreshPriority; refresh after fonts, images and async content; no markers in production.
- Broken recipe: the horizontal-scroll example uses `Max.max` (verified at line 235). It also feeds a pixel value to `xPercent` and omits the `scrub` it describes. Do not copy it. Corrected pattern: `x: () => -(track.scrollWidth - innerWidth)`, ease `"none"`, `scrub: true`, pin the wrapper, `invalidateOnRefresh: true`.
- Missing: invalidateOnRefresh guidance, anticipatePin, fastScrollEnd, preventOverlaps, normalizeScroll, ignoreMobileResize and any Lenis integration.
- Load: always.

### gsap-react

- `npm i gsap @gsap/react`, `gsap.registerPlugin(useGSAP)`.
- `useGSAP(fn, { scope, dependencies, revertOnUpdate })`: automatic cleanup, `contextSafe` for event handlers. Fallback is `useEffect` plus `gsap.context()` and `ctx.revert()`.
- No GSAP during server render.
- Missing: `"use client"`, where to register plugins in the App Router, route-change refresh, matchMedia inside useGSAP, R3F interplay.
- Load: always.

### gsap-plugins

- States that every plugin is free for commercial use and installs from public `gsap`. Forbids the old private registry and tokens. Register once at top level.
- Covers: ScrollTo, ScrollSmoother (only the `#smooth-wrapper > #smooth-content` structure, no settings), Flip, Draggable, Inertia, Observer, MotionPath, MotionPathHelper, CustomEase, EasePack, CustomWiggle, CustomBounce, Physics2D, PhysicsProps, GSDevTools (never ship) and PixiPlugin.
- SplitText:
  - `SplitText.create`; split only what you animate.
  - `autoSplit` plus `onSplit` returning the animation (3.13+) so it re-splits on font load and resize.
  - `mask: "lines"` for reveals; `aria: "auto"`.
  - Wait for `document.fonts.ready`; set `font-kerning: none`; avoid `text-wrap: balance`.
- ScrambleText, DrawSVG (needs a stroke), MorphSVG (shapeIndex `"log"`, v3.14 smooth).
- Small error: registers `MotionPathHelperPlugin` (verified at line 331); the import is MotionPathHelper.
- Load: whenever a signature moment uses text splitting, SVG drawing or morphing, Flip or Observer.

### gsap-utils

- clamp, mapRange, normalize, interpolate, random, snap, shuffle, distribute (grid staggers), wrap, wrapYoyo, pipe, toArray, selector.
- Omit the last argument to get a reusable function.
- Load: R3F camera driven by scroll progress, marquees with `wrap()`, grid staggers.

### gsap-performance

- Transforms only; `will-change` sparingly; batch reads before writes; `gsap.quickTo` for pointer followers (duration 0.4, ease `"power3"`); small scrub; debounce refresh; kill offscreen tweens.
- Missing: lagSmoothing, the ticker, measurement.
- Load: QA pass, and for cursor followers and magnetic buttons.

### gsap-frameworks

- Vue, Nuxt and Svelte. It has a duplicate TypeScript type and points to missing example folders.
- Never load. The one idea worth borrowing is lazy-loading rarely used plugins per route.

### What the playbook must carry itself (not in any GSAP skill)

- Lenis bridge with no scrollerProxy:
  - `lenis.on('scroll', ScrollTrigger.update)`;
  - `gsap.ticker.add((t) => lenis.raf(t * 1000))`;
  - `gsap.ticker.lagSmoothing(0)`.
- One smoother per site: Lenis (our default, plays well with R3F) or ScrollSmoother, never both.
- `"use client"` plus one plugin-registration module.
- matchMedia reduced-motion inside useGSAP. Under reduced motion, stop Lenis and drop pins and scrub smoothing.
- SplitText `autoSplit`/`onSplit` with `mask: "lines"` as the default headline pattern.
- `ScrollTrigger.refresh()` after fonts, images, R3F canvas mount and route change.

---

## 4. motionsites-web-builder

### What it does

- A reference-first builder in six steps:
  1. Read the brief and decide; don't interrogate.
  2. Pick ONE reference from the MotionSites MCP or `examples/INDEX.md`.
  3. Make it ours: new copy, palette and media; keep the signature.
  4. Build: background on html and body is the first CSS rule; semantic HTML, alt text, focus states, reduced motion; no lorem, placeholder boxes or emoji icons.
  5. Screenshot with `shoot.py`, check against `review.md`, fix every blocking item plus the two weakest scores, shoot again.
  6. Deliver.
- Other modes: upgrade an existing page, add sections below a hero, or write a prompt for another builder (Lovable, Bolt, v0).
- Default scope is a hero only, and default output is one self-contained `index.html`. It does say to build inside an existing project's stack.

### scripts/shoot.py

- Run: `python scripts/shoot.py <file or http://localhost:3000> shots/ [--wait 2.5] [--full]`.
- Needs Python and Playwright (`pip install playwright && python -m playwright install chromium`). It prefers the real Chrome channel, because bundled Chromium cannot decode H.264 and videos render black. The headless Chrome fallback only knows Linux and macOS paths, so on Windows, Playwright is required.
- Output:
  - desktop 1440x900 and mobile 390x844 (touch) shots;
  - a `desktop-early.png` at 350ms to catch a white flash;
  - a JSON QA report: console errors, failed requests, horizontal overflow with the first 5 offenders, video state, broken images, loaded fonts plus the H1 text, size and family.
- Gaps: no Lighthouse or Core Web Vitals, no mid-scroll frames; pinned sections are not captured.

### The 16 example designs

Licence: © MotionSites. Use them to build sites; never copy them into the public repo.

| Example | Signature | Tech | Suits |
|---|---|---|---|
| 3D Jack Portfolio | Giant gradient name, magnetic 3D portrait, floating objects | React, Tailwind, Framer Motion (the only React example) | Creators, freelancers, personal brands |
| Agent Wave | Black single viewport, animated wave, liquid-metal buttons | CSS; forbids video and WebGL | AI, SaaS, fintech, B2B, dark law or consulting |
| AXON | GPU particle logo stirred by a cursor fluid sim | three.js 0.150 | Tech labs, dev tools, studios |
| Facet Glass | Smoked-glass shards carry the content; page shatters | three.js 0.169, RoomEnvironment | Premium tech, architecture, luxury products |
| Folio Books | 32 3D books on a diagonal with a cursor spring wave | three.js r160 | Bookshops, publishers, product shelves |
| Freight Scroll Hero | Sticky aerial video scrubbed by scroll, big type rising | Vanilla, all-keyframe encode | Logistics, construction, trades, infrastructure |
| Honey Bee | GLB bee flying a scroll path | three.js; 19MB GLB (too heavy) | Playful, food, kids' brands |
| Laptop Portfolio | Camera dives into a laptop playing case videos | Hijacks scroll (conflicts with Lenis) | Designer and agency portfolios |
| Lumen Roof | House cut-out sinks into fog; day swaps to night | Raw WebGL2 fog shader | Real estate, solar, home services, hotels |
| Moss Island | Five-beat pinned scroll story over a scrubbed fly-in | Canvas frame cache, Kling video | Resorts, destinations, developments |
| Orvante Agency | Monochrome editorial; manifesto fills grey to white on scroll | Vanilla | Agencies, law, consultancies, architects |
| Reelmark | Frame-unit locked layout, arched row of video cards | Vanilla | Marketplaces, creator platforms, apps |
| Smoothie Slider | Full-screen flavour slider, 970ms panel wipe | Vanilla; locks scroll | Food and drink, cosmetics, product variants |
| Vasari VHS Shelf | Endless VHS shelf, CSS 3D tape turn, ink-bleed detail | Vanilla, CSS 3D | Film, music, galleries, menus, archives |
| Vell Lookbook | Models walk forward through haze; depth table on one float | Vanilla, sprite sheets | Fashion, retail, luxury, room carousels |
| Wild Pill | Hairline in a wordmark opens into a pill video window | Vanilla | Travel, rentals, hotels, tourism |

### Technique catalogue

There are 58 recipes in 7 files. Rule: one signature per page, 2 to 4 quiet supports, at most one heavy effect.

- video-and-media:
  - cinematic background video (scale 1.05 settling over 1.8s, paused offscreen, HLS);
  - manual opacity-fade loop;
  - framing tricks;
  - eased many-stop late bottom scrim;
  - progressive bottom blur;
  - cursor-scrubbed video with a seek queue;
  - scroll-scrubbed video through a canvas frame cache (12 fps, 24 to 90 frames, at most 960px, lerp 0.12);
  - boomerang loop;
  - crossfading scene switcher.
- surfaces-and-buttons: CSS liquid glass with a mask-composite rim, a frosted kit, liquid metal, halo and jewel pills, text-roll button, sliding fills, an `@property` conic ring, media card hover, grain, noise in type, halftone, dot grid.
- type-and-text-motion:
  - six blur-rise timelines;
  - a fail-safe entrance system (`.is-in` releases the transform afterwards);
  - word blur-in (0.7s, 100ms stagger);
  - masked split lines;
  - serif italic accent words;
  - gradient and shine text;
  - scramble (25ms tick) and typewriter (35 to 38ms);
  - rotating word slot;
  - scroll-linked word fill;
  - giant display type;
  - SVG wordmark assembly;
  - count-ups and a 000 to 100 preloader.
- scroll:
  - in-view reveal (threshold 0.15);
  - sticky cinematic stage with a `segment()` scroll-window helper (lerp 0.14);
  - panel slide-over;
  - pinned heading with counter-drifting columns (the only GSAP snippet);
  - sticky stacking cards (scale 1 minus 0.03 per card, 28px offset);
  - opposing marquee rows;
  - 3D tilted text crawl.
- depth-and-interaction: depth carousel (650ms), magnetic hover (strength 1/3, 150px zone, 0.3s pull, 0.6s return), pointer parallax layers (lerp 0.12), spotlight mask (260px), cursor image trail, exclusion-blend fixed UI, orbit rings, SVG sand-dissolve transition.
- layout-and-ui:
  - hero composition patterns A to H;
  - frame-unit locked hero (`--u = min(100vw/1440, 100vh/1080)`);
  - floating pill navs and an expanding glass capsule menu;
  - mobile menus with ARIA, inert and scroll lock;
  - avatar trust cluster and chip group;
  - in-page app-window mockup;
  - grid that becomes a scroll-snap rail;
  - constant-speed marquee and an infinite card slider.
- 3d-and-webgl:
  - real GLB hero: setViewOffset framing onto a `[data-stage]` element, fov 30, quaternion drag 0.006 rad/px with inertia, RoomEnvironment PMREM, NeutralToneMapping, a real progress loader and a PNG fallback;
  - shader backdrop: swirl, pointer chroma blob, fluted glass, grain.

### Exact values

- Easings:
  - expo `cubic-bezier(.16,1,.3,1)`;
  - quint `(.22,1,.36,1)`, the default entrance (same as our craft.md);
  - material `(.4,0,.2,1)` for state changes;
  - reveal `(.25,.1,.25,1)`;
  - cubic `(.215,.61,.355,1)`;
  - spring overshoot `(.34,1.56,.64,1)`;
  - sheet `(.32,.72,0,1)`.
- Springs: capsule 350/28; chip 300/20.
- Durations: entrance 0.6 to 1.1s with everything done by about 1.5s; hover 150 to 350ms; panels 400 to 700ms; menus 280 to 500ms.
- Staggers: 30ms per character, 60 to 80ms per word, 100 to 150ms per card.
- Typography: H1 72 to 96px desktop, 36 to 48px mobile, never bold; mega type 14 to 28vw.
- Spacing: section padding 128 to 176px.
- Colour: one accent; page background equals the media's edge colour; no purple gradients or glow orbs.
- Media budgets: clips 6 to 12s and at most 5 to 8MB; GLB at most 3 to 5MB via `gltf-transform optimize --compress draco --texture-compress webp --texture-size 2048`; DPR capped at 2 for models and 1.5 for shaders.
- Hero encode: `ffmpeg -i in.mp4 -an -vf "scale=1920:-2,fps=24" -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart hero.mp4`. Mobile version 960px wide at crf 28. Scrub clips use `-g 6` or all-intra.
- Review rubric:
  - Blocking: console errors, mobile overflow, white flash, contrast below 4.5:1, font not loaded, nav wrapping, CTA below the fold, placeholder copy.
  - Ten scores from 1 to 10; target an average of 8 or more with nothing under 7.

### Asks, library choices and conflicts

- Asks: only "when you truly can't proceed" (e.g. the real company name) and "ask once" for the client's own assets. Our pipeline supplies both, so neither fires. The step 2 announcement does not wait.
- Library choices:
  - Vanilla JS with IntersectionObserver and rAF lerp loops; raw three.js from pinned CDN import maps.
  - Framer Motion only in one example.
  - No Lenis, ScrollSmoother or R3F.
- Conflicts with our stack:
  - Its own lerp smoothing double-smooths under Lenis. Port scroll recipes to ScrollTrigger scrub and drop the internal lerps.
  - Laptop Portfolio and Smoothie Slider set `overflow: hidden` on html and body. Use them only as a single-screen route with Lenis stopped.
  - The three.js recipes need translating to R3F (useThree camera, Environment preset "room", useGLTF with Draco, frameloop "demand").
  - The fail-safe CSS entrance and GSAP from-tweens must not both run.
- Media shelf (MEDIA.md): about 166 entries on Higgsfield and other CDNs. Real estate: Black Villa, Golden Skyscrapers, Sunset Villa, Towers Above Clouds, Waterfront Skyline. Also travel, wellness and interiors entries. Download, re-encode and self-host for production. The examples were made with paid generators (Higgsfield, Kling), but the skill itself needs no paid service.
- Licence: skill text and scripts are MIT; examples and media are © MotionSites (client work allowed, no redistribution). The credit line goes in chat only, never in client code.
- Verdict: the most value-dense motion reference installed.
- Weaknesses:
  - hero-centric;
  - vanilla-biased;
  - thin on restaurants, clinics, law and trades.

---

## 5. Signature-effect skills

### charles-hero-effects

- Does: a hero opens as a clean "state 0" page, then gains up to three coded WebGL effects one at a time, smallest first and biggest last.
- The 8 effects: Grainy gradient, Prism (fluted glass), 3D parallax from a depth map, Background text, 3D bend, Brush stroke, Clouds, God rays. Extras: text behind the subject, halftone, dithering, water caustics.
- Choice is driven by the photo:
  - Subject that can be cut out: parallax, plus grain gradient on a plain wall, clouds on open sky, god rays where light exists, background text when a quarter of the frame is empty.
  - A scene: clouds, whole-photo parallax, god rays.
  - No photo: background text, bend, brush.
  - Prism lost every blind test; use it only if glass is the brand.
  - Never brush or bend a photo, and never lay an effect over the type.
- Values:
  - 0.7 to 1.2s per step; autoplay waits 0.8s, then 0.9s between steps.
  - Parallax shift 0.06 of hero width (86px at 1440), zoom 0.1 to 0.28, layers `inset: -6%`.
  - Bend zone 0.22, perspective 0.9, angle 80.
  - Grain intensity 0.2, noise 0.75 (under 0.4 on sky).
  - God rays full to 30% height and gone by 68%.
  - Every state must read at 390px within 1s.
  - Easings in `kit/hero.js`: snappy `(0.32,0.72,0,1)`, soft `(0.45,0,0.2,1)`, swift `(0.2,0.8,0.2,1)`.
  - Touch: figure-of-eight sway (0.6, 7s period).
  - Reduced motion jumps to the final state and freezes shaders.
- Kit API: `createHero([{ name, dur, ease, apply(p) }])` with `play()`, `to(n)`, `set(n)`; `?state=n` and keys 0 to 9 for capture. Also depthLayer, `paper(el, shader, params)`, flutedGlass, grain, bendSheet, rollLayer, brushStroke.
- Vendored Paper Shaders 0.0.82 (Apache-2.0, keep LICENSE and NOTICE), about 30 shaders including grain-gradient, god-rays, fluted-glass, liquid-metal, mesh-gradient, water, halftone, dithering and smoke-ring.
- Examples: `wendel` (lookout tower on a new sky: grain plus clouds, then parallax, then god rays) and `atelier` (paper sheet: background text, then bend, then brush).
- Scripts (Node 20+, Chrome, uv):
  - Screenshot check: `npm i -D playwright-core`, then `node <skill>/scripts/shots.mjs index.html --moves --photo '#photo'`. It must print "autoplay PASS".
  - Depth map: `depth.py` via `uv run --with torch --with transformers ...` (2GB or more), or `depth-web.mjs` (transformers.js in Chrome, about 50MB). Then `depth_prep.py --mask --shift 86`.
  - Cut-out on Windows: `uvx --from "rembg[cpu,cli]" rembg i -m u2net` (about 1.3GB first run), then `prep.py`. `cutout.swift` is macOS only.
  - Also `darken.py`, `stroke_prep.py`, `serve.mjs`, `install-canvas-ui.sh`.
  - React port: `npm i @paper-design/shaders@0.0.82`, one useEffect per layer.
- Asks: never. It installs Python packages freely.
- Conflicts:
  - The roughly 5.5s autoplay on every load breaks charles-polish and charles-ux-animation (2.5s or less in total, nothing plays just for being there) and our craft.md (done by about 1.5s).
  - `loop()` runs rAF forever with no offscreen pause.
  - Each layer opens its own WebGL context; combined with an R3F canvas it risks the context cap.
  - Lenis is not addressed.
- Licences: Canvas UI (Clouds, Bend) is MIT plus Commons Clause, so install it per client site and never vendor it. Depth Anything Base and Large are CC-BY-NC; use Small only.
- Verdict: the best tool we have for a photo-led signature hero.

### charles-liquid-glass

- Does: a draggable glass tile (96 to 360px; default the smaller of 28.17% of the hero's short side and 2.6 times the headline cap height). A dependency-free WebGL2 engine (`kit/liquid-glass.js`, MIT) redraws the marked hero DOM into a canvas and refracts it. Anything it cannot redraw falls back to a frosted CSS tile and logs why.
- The four looks:
  - prism: outer third bends, RGB dispersion 1.094/1/0.9055; over bold type on flat or dark ground.
  - dome: 9.6% blur, sharp bent rim; headline strokes must be at least 11% of the tile.
  - crystal: middle 62% true; readable text under it.
  - frost: even 4.1% blur, no bend; the only look allowed over live UI, via `kit/frost.css`.
  - When unsure, use frost, or prism if the page exists to impress.
- API:
  - Attributes `data-glass`, `data-glass-mode` (drag, follow, demo) and `data-glass-layer`.
  - `LiquidGlass.attach(el, opts)` with setLook, `refresh()`, `audit()` (Safari dry run) and destroy.
  - React example (StrictMode-safe) and d.ts. Needs `'use client'`.
- Measured motion constants (do not re-tune):
  - press to 0.945 in 83ms;
  - lift spring to 1.044 (ζ 0.708, ω 44.5);
  - release squash 0.965 in 83ms, then settle spring (ζ 0.536, ω 31.8);
  - tilt 0.142° per unit of speed, at most 3.25°.
- Fallback triggers: cross-origin images without CORS, blur or drop-shadow filters, pseudo-element overlays, SVG inside marked text, video or canvas backgrounds. An R3F or video hero under the glass therefore forces the fallback.
- Check: `npm install --prefix <skill>/scripts` (playwright-core 1.63.0), then `node <skill>/scripts/shot.mjs page.html out --root .`. It must print "WebGL glass", "redraw matches the page", "drag: lifts, follows and lands" and "Safari: same redraw", and it writes a redraw-diff image.
- Asks: never.
- Verdict: very high engineering quality, but a niche effect. Frost is broadly useful for booking, search and reservation cards over photo heroes. Prism and crystal suit luxury and creative work.

---

## 6. Finishing skills

### charles-polish

- Does: a loop of render, score, structure, states, details, motion, verify, climb, one level per pass, until two passes change nothing.
- Score anchors: 3 generic; 5 designed at rest; 7 every state designed and motion correct; 8 one screenshot-worthy thing; 9 a rival would copy it; 10 never self-awarded.
- Climb moves include spawning a fresh critic agent with only the brief, captures and `references/critique.md`. Review mode is findings only, by severity.
- Details table:
  - Tracking: caps +0.08em; none below 28px; −0.01em at 28 to 47px; −0.022em from 48px.
  - At most 5 type sizes; measure 45 to 75ch; balance on headings, pretty on body.
  - Press 0.97 on 150ms ease-out; surfaces over 200px change background instead.
  - Hover 150ms `ease`, gated.
  - Focus ring 2px at 3:1. Nested radius = outer minus padding.
  - Stacked 5% shadows; 1px rings at 8% black.
  - Spinner only after 300ms and held 500ms; skeleton past 1s.
- Motion values:
  - ease-out `(0.32,0.72,0,1)`; ease-in-out `(0.77,0,0.175,1)`.
  - Hover 100 to 150ms; dropdown 150 to 250ms; modal, drawer and toast 200 to 300ms; page transitions 300 to 400ms.
  - Rare moments: at most 500ms per move and 2.5s in total. Exits 20 to 30% shorter.
  - Rubber band: 12px dead zone, then `64·d/(d+150)`.
  - Number roll: 0.6em over 340ms `(0.33,1,0.68,1)`.
  - `<MotionConfig reducedMotion="user">`.
- Scripts: `npm install --prefix <skill>/scripts` (playwright-core, sharp; ffmpeg for video).
  - `node web-frames.mjs <url> --motion 1200 --trigger click:<sel> --widths 390,1440`: deterministic 60fps frames on a virtual clock plus a contact sheet labelled in ms. Also supports `--reduced-motion` and `--scheme dark`, and writes `console.txt`, which must be empty.
  - `frame-diff.mjs` plots spikes and dead stretches.
  - `sheet.mjs` turns a video into a sheet.
  - `edges.mjs` measures pixel spacing.
  - `sim.sh` is macOS only.
- Asks: never. GSAP and Lenis are not mentioned.
- Verdict: excellent. Its frame capture is the most valuable QA tool in this audit, because it makes motion review objective, including GSAP timelines.

### charles-ux-animation

- Does: walks every interaction through six ordered questions:
  1. Should it move?
  2. Does it answer at once?
  3. Where should the eye go?
  4. How should it move?
  5. Can people find, hit, choose and type into it?
  6. Can they finish?
- Also applies the laws of UX: proximity, Fitts, Hick (7 or fewer), Doherty (400ms), peak-end and others. Review mode classes each finding as broken, friction or polish.
- Library rule: state changes stay CSS transitions. Motion only for unmount exits, layout and finger-driven springs. "A change a CSS transition can do never pulls in a library."
- Brand-feel tree (directly useful for categories):
  - product UI: as written;
  - speed brands (dev tools): the low end of every range;
  - calm, trust or luxury: up to 1.5 times the table on `ease`;
  - young or loud: ease-in-out on entrances.
- Values:
  - First tooltip waits 600 to 700ms, then neighbours open instantly.
  - Undo toast at least 5s.
  - Stagger 40 to 70ms on the first 6 items only; section parts 80 to 100ms apart; hero headline words 80ms apart.
  - Error shake: translateX 0, −10, 10, −6, 6, −3, 0 over 360ms.
  - Arcs bow 10 to 20%; squash keeps area.
  - 3D perspective 600 to 1000px.
  - Loops: ±10px, paused offscreen. Hit areas `::before` max(100%, 44px).
- recipes.md:
  - modal 220/160ms;
  - drawer 280/200ms with flick above 0.1px/ms;
  - popover 160/120ms, 4px drift, scale 0.95;
  - tooltip 125/90ms;
  - toast 240/170ms, rising 16px;
  - entrances (8px rise, 2px blur, `staggerChildren 0.09`) and exits (about 150ms, popLayout);
  - grid `0fr` to `1fr` expander (250/190ms);
  - icon swap, async button, press with an opt-out, number roll, text morph, layoutId fluid morph, scaleX progress bar, sliders, carousels;
  - theme switch that kills transitions for two frames.
- techniques.md:
  - curve families;
  - spring starters 300/30, 350/28, 500/25;
  - arcs, mapRange (header 1 to 0.5 over 128px, card tilt ±14°), rubber banding, sine loops, mask reveals, plus-lighter crossfades;
  - storyboards, live tuning and a symptom table.
  - Warning: defining `--ease-out` inside Tailwind v4 `@theme` retimes every `ease-out` utility.
- Asks: only when usage frequency is unknown. "Fresh eyes" says never sign off in the session that built it.
- Verdict: excellent. The best skill for booking, enquiry and contact flows.

---

## 7. cast (genjutsu)

- Does: an orchestrator pipeline:
  1. Scan package.json for gsap, motion, framer-motion, three, @react-three/fiber, lenis, locomotive-scroll and others.
  2. Propose bunshin for whole sites.
  3. Discover, one question at a time.
  4. Scope: light, medium or full.
  5. Thesis: one sentence plus an "Allowed patterns:" line.
  6. Load sub-skills.
  7. Implement 2 to 3 variants (subtle, balanced, impressive).
  8. Audit, split into checked with evidence and UNVERIFIED handoffs.
- It respects whatever library it detects, so on our stack it will use GSAP.
- Broken here: its LOAD step needs the genjutsu `_jutsu` module folder (motion-principles, tells, gsap, framer-motion, css-native, threejs-r3f, room and others). No `_jutsu` folder exists anywhere under `~/.claude` (verified). The skill then says "stop the pipeline". bunshin and paint are installed as stubs that need the same modules. As installed, cast only scans, discovers and writes a thesis.
- Ask-and-wait gates: the most of any skill (listed in section 9). It has a built-in "When nobody is answering" mode that assumes answers, marks the thesis UNVALIDATED and never installs dependencies.
- Verdict: good process design (the thesis line and the honest audit split are worth copying), unusable until the modules are installed with `npx skills add https://genjutsu.athevon.dev -g`. Do not put it in the pipeline yet.

---

## 8. Component skills

### shadcn (official)

- Does: CLI workflows and strict composition rules. `user-invocable: false`: it auto-loads when `components.json` exists and runs `npx shadcn@latest info --json`.
- Rules:
  - styling: gap over space, `size-*`, semantic tokens, `cn()`, no manual dark overrides;
  - forms: FieldGroup, Field, ToggleGroup for 2 to 7 options, `data-invalid` with `aria-invalid`;
  - composition: Dialog, Sheet and Drawer need a Title; Button with Spinner; sonner for toasts;
  - icons: `data-icon`;
  - base vs Radix: `render` vs `asChild`;
  - a chat kit.
- CLI: init, apply, add (`--dry-run`, `--diff`), search, view, docs, info, build, preset. Styles: nova, vega, maia, lyra, mira, luma, rhea, sera. Templates include next.
- DESIGN.md to design-system pipeline: pick the style by geometry, map roles to variables, `type-*` via `@utility` plus a showcase page with `data-preview` pinned states, a state matrix and a live-contrast colour pair.
- Coverage check: `node <skill>/scripts/showcase-coverage.mjs src/components/ui src`, pure Node, must report nothing missing. Verify at 375 and 1280.
- Asks: about the registry, about preset switches and before `--overwrite`. CLI traps: `init` without `--preset` or `--base` prompts even with `-y`; always pass `-y --no-monorepo --base`.
- No motion rules.
- Verdict: authoritative for functional UI: enquiry and booking forms, property search and filters, appointment flows, calculators, intake forms, AI concierges. Do not use it for hero or editorial art; its "never override component colours" rule fights bespoke sections.

### ask-sonner

- Setup: one `<Toaster />` in `layout.tsx` (works inside server components); `toast()` is client-only, so a server action returns a result and the client toasts.
- Call table: plain, typed, loading, promise, action, custom, headless.
- Styling ladder: defaults and `richColors`, then inline, then classNames with `!important`, then headless `toast.custom()` (recommended for a design system).
- `theme` defaults to light, so pass `resolvedTheme`.
- Troubleshooting table: duplicates under StrictMode, toasts behind modals, lost styles.
- API.md has every prop: duration 4000, visibleToasts 3, offset 24px, mobileOffset 16px, gap 14, hotkey Alt+T.
- Asks: initial-response rule only.
- Fit: form confirmations on any site. Note the craft family wants 400ms `ease` toasts, while charles-ux-animation's recipe uses 240/170ms. Sonner's own timing wins when Sonner is used.

---

## 9. Ask-and-wait flows we must bypass

| Skill | Flow | Bypass |
|---|---|---|
| animate, animation-performance, animation-vocabulary, ask-sonner, choreograph, emil-design-eng, find-animation-opportunities, improve-animations, remove-animations, review-animations | "Initial Response": when invoked without a specific question, reply with one line and wait | Always invoke with the concrete task in the same message |
| review-animations, ask-emil | `disable-model-invocation: true`: the Skill tool cannot call them | Reviewer agent reads `review-animations/SKILL.md` and `STANDARDS.md` directly as files |
| improve-animations | Phase 3 stops for the user to pick findings | Its own rule: non-interactive runs default to the top 3 to 5 by leverage; say "non-interactive" in the prompt |
| remove-animations | Asks before removing a dependency | Never remove dependencies in the pipeline; log the proposal |
| charles-ux-animation | Asks when usage frequency is unknown | Supply a frequency map (marketing pages: everything is occasional or rare except nav and hover) |
| motionsites-web-builder | Asks only for the real company name or the client's own assets | The brief always supplies name, facts and assets (or the shelf/generated media policy) |
| cast | Thesis validation; one question per message; preview menu ("A. The room / B. Live preview / C. Inline"); discovery read; bunshin proposal; variant pick; revise-or-keep; no install, no dev server without asking | Prompt states "non-interactive run, do not ask questions; thesis approved: ..." which triggers its "When nobody is answering" mode. Blocked anyway until modules exist |
| shadcn | Registry choice; preset overwrite, partial, merge or skip; `--overwrite` approval; CLI prompts | Name the registry explicitly; never switch presets on an existing site; always pass `-y --no-monorepo --base` and `--preset` |
| charles-hero-effects, charles-liquid-glass, charles-polish, GSAP family | No asks | None needed; note hero-effects installs Python packages without asking |

---

## 10. Conflicts and rulings

1. **Easing tokens.** There are four ease-out curves in play:
   - the craft family's `(0.23,1,0.32,1)`;
   - charles-polish and charles-ux-animation's `(0.32,0.72,0,1)` (the craft family calls this the drawer curve);
   - motionsites and our craft.md's quint `(0.22,1,0.36,1)`;
   - motionsites expo `(.16,1,.3,1)`.

   Ruling:
   - Keep `(0.22,1,0.36,1)` for marketing entrances and reveals. Expo is optional for heavy panels.
   - Use `(0.23,1,0.32,1)` for UI micro-interactions (press, popover, menu).
   - Use `(0.32,0.72,0,1)` for sheets and drawers.
   - Use `(0.77,0,0.175,1)` for on-screen moves.
   - Use plain `ease` for hover colour.
   - Retire craft.md's `(0.4,0,0.2,1)` for state changes; every craft skill flags it as a weak default.
   - In GSAP, register the same curves with CustomEase so `power2.out` approximations do not drift from the CSS tokens.
2. **Tailwind v4 token name collision.** Declaring `--ease-out` inside `@theme` retimes every `ease-out` utility. Name ours `--ease-entrance`, `--ease-ui`, `--ease-sheet` and `--ease-move`, or keep them outside `@theme`.
3. **Scroll reveals on every section.** remove-animations says repeated reveals on every section fail. Our motion.md lists "section reveal" as a pattern.
   - Ruling: reveal only where the motion carries meaning (a group entering, an image unmask, a stat band). Fire once. Content is never held back: the rest state is visible, and fast scrollers never wait.
   - Plain text sections simply appear. This matches choreograph's "one entrance per container".
4. **Hero entrance length.** hero-effects autoplays for about 5.5s. polish and ux-animation cap rare moments at 2.5s, and craft.md says done by about 1.5s.
   - Ruling: hero text entrance is done by about 1.5s. The effect ladder may continue behind readable text but plays once per session (sessionStorage flag), then `set(final)` on revisits. Reduced motion jumps to final.
5. **Motion vs GSAP.**
   - The craft and charles skills use CSS and Motion; the GSAP pack pushes GSAP for everything; cast follows whatever it detects.
   - Ruling: CSS transitions for state changes (hover, press, focus). Motion only for React presence, layout and gesture springs (AnimatePresence exits, layoutId, drag sheets). GSAP for scroll, timelines, SplitText, SVG and anything synced to Lenis. Never animate one element with both.
   - The craft-family values are the spec in either tool.
6. **Lenis vs ScrollSmoother.**
   - No skill compares them; gsap-scrolltrigger only offers the outdated scrollerProxy.
   - Ruling: Lenis bridged through `gsap.ticker` with `lagSmoothing(0)`. ScrollSmoother is never used alongside Lenis. Stop Lenis under reduced motion (ux-animation: "nothing plays by itself, including smooth scrolling").
   - motionsites scroll recipes drop their own lerps when ported. Pages that hijack scroll stop Lenis.
7. **One render loop.** hero-effects `loop()`, liquid-glass, Lenis and R3F each want rAF.
   - Ruling: drive everything from `gsap.ticker` (R3F with `frameloop="demand"` and `invalidate()`, or `useFrame` reading shared progress). Pause offscreen with IntersectionObserver.
8. **WebGL contexts.**
   - hero-effects opens a context per layer, the glass cannot see an R3F canvas while R3F needs its own context.
   - Ruling: one WebGL engine per hero (hero-effects, or R3F, or glass over a DOM/photo hero), never stacked.
9. **Duration philosophy.**
   - The craft family says UI under 300ms; motionsites uses 0.6 to 1.1s entrances; ux-animation allows 1.5 times for luxury.
   - These do not truly conflict. UI controls follow the craft table on every site. Marketing entrances and reveals follow craft.md and motionsites. The brand-feel multiplier applies to both (luxury, hotels, real estate, law, clinics slower on `ease`; dev tools fastest).
10. **Toast timing.** Craft says 400ms `ease`; ux-animation says 240/170ms. Ruling: with Sonner, keep its defaults. A custom toast follows ux-animation.
11. **Stagger.**
    - Craft says 30 to 80ms in UI; marketing heroes 100 to 150ms; ux-animation says 40 to 70ms on the first 6 items; GSAP batch examples use 0.15s; our craft.md says 0.06 to 0.1s.
    - Ruling: cards and list items 60 to 80ms, capped after 6. Hero beats 100 to 150ms, non-uniform and shrinking.
12. **GSAP recipe bugs.**
    - gsap-scrolltrigger horizontal scroll (`Max.max`, xPercent, missing scrub) and gsap-plugins `MotionPathHelperPlugin`.
    - Ruling: the playbook ships its own corrected snippets (section 3).

---

## 11. Overlaps: which skill wins for each job

| Job | Winner | Also consult |
|---|---|---|
| Choose the one signature moment | motionsites-web-builder (examples and techniques) | charles-hero-effects for photo heroes; gsap-plugins for text and SVG signatures |
| Photo-led hero effect | charles-hero-effects | motionsites Lumen Roof, Wild Pill |
| Choreograph hero and section groups | choreograph | charles-ux-animation stagger values, gsap-timeline |
| Scroll-driven sections (pin, scrub, parallax, horizontal) | gsap-scrolltrigger plus playbook Lenis bridge | motionsites scroll.md for ideas; gsap-utils for mapping |
| Headline reveals and text motion | gsap-plugins (SplitText autoSplit, mask) | motionsites type-and-text-motion.md |
| One UI micro-interaction | animate (recipes) | charles-ux-animation recipes |
| Flows: forms, booking, enquiry, async buttons | charles-ux-animation | shadcn, ask-sonner |
| Drag, swipe, sheets, carousels | gestures | gsap-plugins Draggable plus Inertia on GSAP-heavy pages |
| Functional components | shadcn | ask-sonner for toasts |
| Glass surfaces | charles-liquid-glass (frost for UI, prism/crystal for showpieces) | motionsites surfaces-and-buttons.md (CSS glass) |
| React wiring and cleanup | gsap-react | gsap-core matchMedia |
| Performance diagnosis | animation-performance | gsap-performance, motionsites budgets |
| Missing motion sweep | find-animation-opportunities | none |
| Too much motion | remove-animations | none |
| Motion review gate | review-animations (read as files) | emil-design-eng table format |
| Visual and motion QA with evidence | charles-polish (web-frames, frame-diff) | motionsites shoot.py and review.md rubric |
| Redesigning an existing site's motion | improve-animations | remove-animations |
| Naming an effect for a brief | animation-vocabulary | none |
| Whole-site orchestration | Our own build-site skill | cast and bunshin once genjutsu is installed |

---

## 12. Recommended order of use, concept to review

1. **Concept.**
   - Read motionsites-web-builder `examples/INDEX.md` and `techniques/INDEX.md`, plus `craft.md`. Pick one reference and one signature per page, 2 to 4 quiet supports, at most one heavy effect.
   - For photo heroes, run the charles-hero-effects decision tree on the actual photo.
   - Name effects with animation-vocabulary where the brief is vague.
   - Write a one-line interaction thesis with an "Allowed patterns:" line (borrowed from cast).
2. **Choreography spec.** Run choreograph on the hero and on every section group. Output the timeline table (role, start, duration, motion, relationship) and the "does not move" list. Apply the brand-feel multiplier from charles-ux-animation.
3. **Foundation code.**
   - gsap-react, gsap-core and gsap-scrolltrigger, plus the playbook's own Lenis bridge, plugin module, matchMedia reduced motion and refresh points.
   - Easing tokens per section 10, ruling 1.
   - shadcn init for functional UI (non-interactive flags).
4. **Signature build.**
   - gsap-plugins and gsap-timeline for text and SVG signatures.
   - charles-hero-effects kit (React port) for photo heroes.
   - R3F with motionsites 3d-and-webgl.md values for model heroes.
   - charles-liquid-glass only where the hero is a DOM/photo hero.
5. **Section motion.** gsap-scrolltrigger (batch for groups, pins for walkthroughs, the corrected horizontal pattern) plus gsap-utils. Port motionsites scroll recipes without their lerps.
6. **Micro-interactions and flows.**
   - animate recipes for buttons, menus, popovers and accordions.
   - charles-ux-animation recipes for forms, async buttons and number rolls.
   - gestures for carousels, sliders and sheets.
   - ask-sonner for toasts.
7. **Sweep.**
   - find-animation-opportunities (non-interactive, rejected list required) for flat success and empty states.
   - remove-animations lens on anything that feels slow (log only, or apply subtractions).
8. **Performance.** animation-performance workflow (inventory, diagnose, report) plus gsap-performance. Check WebGL context count and the single ticker. Profile on a mid-range phone.
9. **Evidence capture.**
   - charles-polish `web-frames.mjs` on the hero intro, a pinned section and each key interaction at 390 and 1440, plus `--reduced-motion`, then `frame-diff.mjs`.
   - motionsites `shoot.py` against localhost for the QA JSON and early-frame white flash.
10. **Review in a fresh agent.**
    - Read review-animations `SKILL.md` plus `STANDARDS.md` and output Block or Approve.
    - charles-polish review mode for the score (target 8: one screenshot-worthy thing, every state designed).
    - motionsites `review.md` rubric (average of 8 or more, nothing under 7).
    - Fix and reshoot until approved.
11. **Upkeep after launch.** improve-animations `quick` with `plan` files for any later motion fixes; `reconcile` on each revisit.

---

## 13. Business categories

Brand feel from charles-ux-animation: calm, trust and luxury run up to 1.5 times slower on `ease`. Speed-selling brands use the fast end. Young and loud brands may use ease-in-out entrances.

| Category | Signature candidates | Supports | Functional UI | Timing feel |
|---|---|---|---|---|
| Real estate (agents, developments, luxury listings) | hero-effects parallax plus clouds and god rays on a cut-out building (wendel is this exact case); motionsites Lumen Roof day-to-night fog swap; Moss Island style pinned fly-in for developments; Vell depth table as a room or property carousel | Freight-style scrubbed aerial video; image unmask; count-up stats; frost glass search bar | shadcn search, filters, mortgage calculator, enquiry form; gestures for gallery sheets and before/after; Sonner confirmations | Calm, up to 1.5x, `ease` |
| Hotels, resorts, travel | Wild Pill wordmark video window; hero-effects clouds and god rays; Moss Island story | Crossfading scene switcher; boomerang loop video; frost booking bar | shadcn date picker and reservation form | Calm, up to 1.5x |
| Restaurants, cafes, bars | hero-effects dish cut-out with parallax plus background text; Smoothie Slider for menus with variants (single screen, Lenis stopped); Vasari shelf as a menu | Serif italic accents; marquee; cursor image trail on a menu page | Reservation form; gestures for menu sheets on mobile | Young or loud may use ease-in-out entrances; fine dining stays calm |
| Clinics, dental, cosmetic, wellness | Subtle hero-effects portrait parallax plus background text; no bend or prism | Before/after slider (gestures, clip-path); calm reveals | shadcn appointment and intake forms; async button recipe; Sonner | Calm, trust; no bounce |
| Law, accounting, consulting | Orvante editorial manifesto fill; SplitText masked line headline | Pinned heading with counter-drifting columns; count-ups | shadcn intake forms | Calm, crisp; no playful motion; avoid bending glass |
| Trades, construction, logistics, industrial | Freight Scroll Hero (scrubbed aerial); hero-effects whole-scene parallax | Sticky stacking cards for services; stat count-ups | Quote form; gestures before/after for renovation | Standard; direct |
| SaaS, AI, dev tools | Agent Wave; AXON particles; gsap-plugins DrawSVG or MorphSVG product diagrams; Flip feature transitions | In-page app-window mockup; pinned walkthrough; liquid metal buttons | shadcn throughout; chat kit for AI concierges | Speed brand: low end of every range |
| Retail, fashion, products | Vell Lookbook; Folio Books shelf; Facet Glass for premium goods | Media card hover; magnetic buttons; marquee | Cart and filter sheets (gestures, Vaul) | Young or loud allowed; luxury calm |
| Portfolios, agencies, studios | 3D Jack; Laptop Portfolio (single screen); hero-effects sheet with background text, bend and brush (atelier); liquid-glass prism or crystal | Cursor trail; exclusion-blend cursor; scramble text | Contact form | Can be expressive; rare moments only |
| Opticians, perfume, glass, jewellery | hero-effects Prism; liquid-glass prism or crystal; Facet Glass | Shine text | Booking form | Luxury calm |

---

## 14. Genuinely new, not yet used by the playbook

The playbook already names choreograph, emil-design-eng, review-animations, animation-performance, motionsites (examples, recipes, shoot loop) and shadcn. Not yet used:

1. **Deterministic frame capture for motion QA** (charles-polish `web-frames.mjs` and `frame-diff.mjs`). It turns "does the intro feel right" into labelled frames and a spike plot. This is the biggest gain.
2. **charles-hero-effects as a whole.** Single-photo 3D parallax from a depth map, god rays that relight real detail via `darken.py`, the effect ladder and its photo-driven decision tree plus Paper Shaders as a vetted shader set.
3. **Frost glass as a standard component** for booking, search and reservation cards over photo heroes, with WebGL looks reserved for showpieces.
4. **review-animations as an explicit Block or Approve gate**, read as files in a fresh agent, with the ten standards and remedy ladder.
5. **find-animation-opportunities and remove-animations as a paired sweep** with a required rejected list, which stops agents both under- and over-animating.
6. **charles-ux-animation:**
   - the brand-feel timing multiplier mapped to business categories;
   - the flow recipes (async button with 300ms spinner delay and 500ms hold, number roll, error shake, grid `0fr` expander, theme switch);
   - the Tailwind v4 `@theme` easing collision warning.
7. **gestures and Vaul** for mobile sheets and before/after sliders, with track and release phases and velocity dismissal.
8. **ask-sonner setup rules** for Next.js (one Toaster in layout, client-only calls, `resolvedTheme`, headless for brand styling).
9. **improve-animations plan template.** Self-contained plans for a cheaper executor, with exact values, boundaries and a feel check. Reusable for our own agent handoffs.
10. **GSAP plugins now free:** SplitText `autoSplit`/`onSplit` with `mask`, Flip, Observer, DrawSVG, MorphSVG, ScrambleText, Inertia. Plus `gsap.quickTo` for magnetic and cursor effects plus matchMedia conditions for reduced motion.
11. **motionsites deeper techniques:**
    - canvas frame-cache scroll scrub with GOP encode advice;
    - seek-queued cursor scrub;
    - frame-unit locked heroes (`--u`, `--h`);
    - the `segment()` scroll-window helper;
    - the fail-safe `.is-in` entrance;
    - media edge-colour matching;
    - many-stop late scrim;
    - the setViewOffset GLB framing rig;
    - the MEDIA.md shelf for real estate and hospitality stand-ins.
12. **shadcn design-system showcase** (pinned state matrix, live-contrast colour pairs, coverage script) as the client hand-off page.
13. **choreograph timeline table** as the mandatory brief format for every signature moment.
14. **Thesis line with "Allowed patterns:"** and the checked vs UNVERIFIED audit split (from cast), even without cast itself.

---

## 15. Setup and licence actions

- **genjutsu:** install the modules (`npx skills add https://genjutsu.athevon.dev -g`) or keep cast, bunshin and paint out of the pipeline. As installed they halt at LOAD.
- **One-time installs:**
  - `npm install --prefix ~/.claude/skills/charles-polish/scripts`
  - `npm install --prefix ~/.claude/skills/charles-liquid-glass/scripts`
  - `pip install playwright && python -m playwright install chromium` for shoot.py
  - ffmpeg for sheets and encodes
  - uv and rembg only when a hero needs a cut-out or depth map
- **Windows:** `cutout.swift` and `sim.sh` are macOS only; use rembg. shoot.py has no Windows Chrome fallback, so Playwright is required.
- **Never commit to the public repo:**
  - MotionSites examples and media (© MotionSites);
  - Canvas UI code (Commons Clause);
  - Depth Anything Base or Large outputs (non-commercial; use Small);
  - any MotionSites credit line in client code.
- **Keep with vendored code:** Paper Shaders LICENSE and NOTICE (Apache-2.0).
- **Playbook docs to update** (follow-up, not done here):
  - motion.md and craft.md easing tokens and names (section 10, rulings 1 and 2);
  - the Lenis bridge snippet;
  - the scroll-reveal ruling;
  - the hero ladder play-once rule;
  - the corrected horizontal-scroll recipe;
  - the review order in section 12.
