# Stack

Use the latest stable version of each package. Check the official docs before using an API you are not sure of, because these libraries change.

## Base

| Package | Why |
|---|---|
| Next.js (App Router, TypeScript) | Server rendering for SEO, image optimisation, metadata API, easy deploys |
| Tailwind CSS | Fast, consistent styling from one token set |
| shadcn/ui | Accessible base components you own and restyle |

## Motion and visuals

| Effect you want | Use |
|---|---|
| Smooth, weighted scrolling | `lenis` |
| Scroll-linked reveals, pinned sections, horizontal scroll, scrubbed timelines | `gsap` + ScrollTrigger, with `@gsap/react` (`useGSAP`) in React |
| Split text and per-letter animation | GSAP SplitText (all GSAP plugins are free) |
| Hover, layout and presence animations in React | `motion` (import from `motion/react`) |
| Page transitions and shared-element morphs | React `<ViewTransition>` (built into Next.js App Router with React 19.3, no package needed) |
| Simple scroll-linked effects (progress bars, fades, parallax) | Native CSS scroll-driven animations (Baseline since October 2026). Keep GSAP for pinning, scrubbed timelines and SplitText |
| Living hero backgrounds (mesh and grain gradients, liquid metal, god rays, dithering, fluted glass) | Paper Shaders (`@paper-design/shaders-react`, Apache-2.0) |
| Light WebGL without three.js | OGL (Unlicense) |
| 3D objects, particles, shader backgrounds | `three` with `@react-three/fiber` and `@react-three/drei` |
| 3D without writing shader code | Spline (embed), or a scene prompt from GetLayers |
| Animated icons and small illustrations | dotLottie (MIT runtime). Rive only on a paid plan (free exports carry a splash screen) |
| Ready-made striking components | Aceternity UI, Magic UI, Cult UI, Motion Primitives, Animata (MIT; copy in, then restyle to the direction). React Bits is fine in client projects but its Commons Clause forbids redistributing it, so never copy it into this public repo |
| Cinematic camera and keyframe editing | Theatre.js only if needed: no releases since August 2024 |

Rules:

- Lenis and GSAP ScrollTrigger must be synced: drive Lenis from `gsap.ticker` with `gsap.ticker.lagSmoothing(0)` and call `ScrollTrigger.update` on Lenis scroll, so there is one animation loop.
- GSAP is 100% free including every plugin (SplitText, ScrollSmoother, MorphSVG, ScrambleText) under its Standard No Charge licence; commercial client work is allowed.
- Use GSAP for scroll storytelling and Motion for component state. Do not animate the same element with both.
- Lazy-load anything 3D with `next/dynamic` and `ssr: false`, plus a static fallback image.

## Forms and data

| Package | Why |
|---|---|
| `react-hook-form` + `zod` | Validation shared by client and server |
| Server Actions or a route handler | Submit without exposing keys |
| Resend (or the client's mail provider) | Lead notification email (free: 3,000 a month, 100 a day) |
| Cloudflare Turnstile | Spam protection without puzzles (free, unlimited) |

**Forms are short and tapped, never long.** Never put a wall of empty fields in front of a visitor. Full pattern: [interactive-forms.md](interactive-forms.md).
- Build every lead or question form as a step form: one question per screen, 3 to 5 steps, a progress bar and a step count.
- Answers are selectable chips or cards wherever the options are known (what it's about, where, budget, timing, how to reply). A tap moves on by itself; Back and the answered chips go back to any step.
- Ask only for what the business needs to reply. Ask for one way to reply: the visitor picks call, text or email. Only that one field appears. The name comes last.
- Free text is optional ("Add a line") and short. Focus moves to the step's input; Enter continues; errors show on the step, in plain words.
- Keep it accessible: radio semantics on the chips, a label per input, focus that moves to each new step.

## Measurement

Microsoft Clarity (heatmaps, recordings, custom events) plus Search Console and Bing Webmaster Tools on every site. Google Analytics 4 next to Clarity for most businesses (channels, conversions, Google Ads); skip it only for tiny sites with no ads. Sites aimed at under 18s get no Clarity, only a cookieless counter such as Umami. A consent banner (vanilla-cookieconsent v3) with Google Consent Mode v2 and Clarity `consentv2` wherever EEA, UK or Swiss visitors can arrive; Indian sites need it from 13 May 2027 under the DPDP Rules. Details in [strategy.md](strategy.md). `web-vitals/attribution` reports which element made real visitors' INP, LCP or CLS slow. See [analytics.md](analytics.md).

## Deploy

Vercel's free Hobby plan is for personal, non-commercial use only. For client sites:

- **Cloudflare Pages (free):** commercial use allowed, 500 builds a month. The default for client sites.
- **Netlify (free):** commercial use allowed, capped at 300 credits a month.
- **Vercel Pro:** when the client pays for it.

Preview deploys for every change; production only after the quality gate. After launch, ping IndexNow so Bing and others index the pages fast.

## Latest and tailored

**Top stack, researched every time:** the stack is always the current best, not just what worked last time. At the start of each project, research what leading studios and the npm ecosystem use now (weekly downloads, release activity, GitHub stars, docs quality) for each layer: framework, component system (shadcn/ui or its strongest current alternative), motion, smooth scroll, 3D, forms, icons, analytics. Keep a component-based architecture with a shared design-token layer. Record what was chosen and why in `DESIGN.md`. Swap a layer only when the replacement is clearly better and maintained.

**Latest:**
- Install with `@latest` (`npm i next@latest gsap@latest ...`) at project start. Never copy version numbers from old code or memory.
- Before using an API, read the current docs (Context7 MCP, the official site or the package README). Libraries change: Motion was Framer Motion, GSAP plugins are now free, Next.js has native view transitions.
- Before handover: `npx npm-check-updates` shows anything behind; `npm audit` shows known vulnerabilities. Fix both.
- Never use a package with no release in two years unless nothing else does the job (note it in `DESIGN.md`).

**Tailored, never default:**
- **Icons:** pick one family per site to match the direction and type, from Iconify (one API, 289 sets, licence per set). Examples: Phosphor duotone or fill for warm brands, Tabler or Hugeicons for crisp tech, Remix for bold. Set stroke width to match the body text weight, size icons to the type scale and colour them with the palette. Draw custom SVG icons for anything specific to the business (its products, services or process). No default icon set dropped in as is, no emoji.
- **Colours and fonts:** never the library or template default. Built from the business by [brand.md](brand.md) and checked by `scripts/check-palette.mjs` and `scripts/check-layout.mjs`.
- **Components:** shadcn/ui and library components are a starting skeleton. Restyle radius, spacing, colour, type, motion and states to the design tokens. Nobody should recognise the library.
- **Library effects:** change the timing, colours, shapes and trigger so they belong to this site. An effect used unchanged caps the visual review's Signature score at 5.

**StringTune** (`@fiddle-digital/string-tune`, MIT): attribute-driven parallax, magnetic, split text and cursor effects. Optional for small effects; never alongside Lenis smooth scroll. See [techniques.md](techniques.md#studied-an-open-source-editorial-portfolio-december-2026).
