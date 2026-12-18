# Free UI component, motion and effect resources missing from the playbook (December 2026)

Scope: what is NOT already in the stack (Next.js + Tailwind + shadcn/ui, Lenis, GSAP, Motion, R3F + drei + postprocessing + rapier, Theatre.js, Spline, Aceternity UI, Magic UI, GetLayers, MotionSites). Licences and browser support were checked against primary sources (GitHub repo metadata and LICENSE files, vendor pricing and licence pages, caniuse.com data and the official Next.js docs) on 2026-12-18.

### Ranked shortlist (what to add, in order)

| # | Resource | Serves | Licence (verified) | Fit with Next/Tailwind/shadcn | Perf cost |
|---|---|---|---|---|---|
| 1 | Native View Transitions via React `<ViewTransition>` in the Next.js App Router | page transitions, shared-element morphs | browser platform + React (MIT) | Built in, no configuration needed | Very low (runs in the browser compositor) |
| 2 | CSS scroll-driven animations + `@starting-style` + `text-wrap: balance` + container queries + oklch | section reveals, entry animations, type polish | platform | Tailwind arbitrary values or plain CSS | Lowest (no JS) |
| 3 | Paper Shaders (`@paper-design/shaders-react`) | hero backgrounds, logo effects, image filters | Apache-2.0 | React components, no other packages needed | Low to medium (one WebGL canvas) |
| 4 | React Bits | text effects, backgrounds, cursor and hover effects | MIT + Commons Clause | JS/TS and CSS/Tailwind variants, copy-paste | Varies by component |
| 5 | Cult UI | shadcn-style animated components | MIT | Native shadcn registry, Tailwind + Motion | Low |
| 6 | Motion Primitives | micro-interactions, text effects, morphing dialogs | MIT | Tailwind + Motion (already in the stack) | Low |
| 7 | Codrops demos and tutorials | hero signatures, WebGL image effects | MIT (downloadable demos) | Mostly vanilla JS or three.js, so they need porting | Varies |
| 8 | ShaderGradient | animated 3D gradient hero | MIT (README) | React package, built on three.js | Medium |
| 9 | Animata | micro-interactions, text, cards | MIT | Tailwind, Next.js | Low |
| 10 | OGL | lightweight WebGL when R3F is overkill | Unlicense | Vanilla, needs a wrapper | Low (small) |
| 11 | dotLottie web player / lottie-web | icon and illustration motion | MIT (runtimes) | React wrapper available | Low to medium |
| 12 | Uiverse (galaxy) | buttons, loaders, toggles | MIT | CSS or Tailwind snippets | Very low |
| 13 | AutoAnimate | list and layout micro-transitions | MIT | One hook | Very low |
| 14 | Eldora UI, coss.com/ui (ex-Origin UI), Kokonut UI | fillers and app UI | MIT | shadcn compatible | Low |
| — | Unicorn Studio, Rive, Skiper UI Pro, Hover.dev | — | Free tier is NOT enough for clean client work (see below) | — | — |

## Copy-paste animated component libraries beyond Aceternity/Magic UI: which are best and what licence?

### Takeaway
React Bits (the largest, at about 54k stars), Cult UI, Motion Primitives and Animata are the strongest additions. All can be used in commercial client sites. React Bits is the one exception to plain MIT: its Commons Clause bans redistributing the components themselves. A public playbook can therefore point to React Bits but must not vendor (copy) React Bits source into its repo. Origin UI now redirects to coss.com/ui (Cal.com's design system, MIT). Kokonut UI has moved its focus to AI chat components. Skiper UI and Hover.dev mix free and paid components, and I could not verify the licence of their free components.

### Cited Findings
- **React Bits** (github.com/DavidHDev/react-bits, reactbits.dev): "The largest open-source library of animated, interactive, and customizable React & Next.js components… Built for humans and AI agents". About 54,462 stars, last push 2026-12-17. GitHub reports the licence as "Other / NOASSERTION". — [GitHub repo metadata via API](https://github.com/DavidHDev/react-bits)
- React Bits LICENSE.md is "MIT + Commons Clause License Condition v1.0". It allows use "as part of an application, website, or product", "including for any commercial purpose, so long as you do not sell, sublicense, or redistribute the components themselves-whether alone, in a bundle, or as a ported version". The same restriction covers its tools (Background Studio, Texture Lab, Shape Magic, Center Stage, Sound Lab). Exports from those tools can be used in commercial sites but cannot be sold on their own "such as a sound, texture, background, or template pack". — [React Bits LICENSE.md](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md)
- React Bits ships JS/TS and CSS/Tailwind variants and uses animation tools such as GSAP (secondary source). — [orendra.com](https://orendra.com/blog/react-bits-animated-interactive-ui-components-for-modern-react-apps/)
- **Cult UI** (nolly-studio/cult-ui): "Animated components for design engineers. 150+ free shadcn/ui components, built with Tailwind CSS and Motion. MIT licensed." About 8,071 stars, last push 2026-10-29. Licence: MIT. — [GitHub](https://github.com/nolly-studio/cult-ui)
- **Motion Primitives** (ibelick/motion-primitives, motion-primitives.com): "UI kit to make beautiful, animated interfaces, faster". Topics include tailwindcss and framer-motion. MIT, about 7,230 stars, last push 2026-09-28. — [GitHub](https://github.com/ibelick/motion-primitives)
- **Animata** (codse/animata, animata.design): "Copy. Paste. Animate." Built with Next.js, React and Tailwind. MIT, about 3,071 stars, last push 2026-12-15. — [GitHub](https://github.com/codse/animata)
- **Origin UI**: the repo origin-space/originui now resolves to cosscom/ui, "coss.com/ui is the official design system of Cal.com". Built on base-ui, radix-ui and shadcn. MIT, about 11,355 stars, last push 2026-12-04. — [GitHub](https://github.com/cosscom/ui)
- **Kokonut UI** (kokonut-labs/kokonutui): "100+ open-source React components for AI chat and agents. Tailwind CSS, Motion, shadcn/ui. Install with the shadcn CLI or MCP." MIT, about 2,493 stars. — [GitHub](https://github.com/kokonut-labs/kokonutui)
- **Eldora UI** (karthikmudunuri/eldoraui): copy-paste components, blocks and templates. MIT, about 1,975 stars, last push 2026-09-26. — [GitHub](https://github.com/karthikmudunuri/eldoraui)
- **Uiverse** (uiverse-io/galaxy): "The largest Open-Source UI Library! Community-made and free to use. Made with either CSS or Tailwind." MIT, about 15,674 stars. The repo's last push was 2024-09-02, so the GitHub mirror may lag behind the website. — [GitHub](https://github.com/uiverse-io/galaxy)
- **Skiper UI** (skiper-ui.com): "Un-common Components for shadcn/ui", installed with `npx shadcn add @skiper-ui/skiperNN`, one file per component, "106+ components". Its meta description says "24+ free and 54+ premium paid components". It charges a one-time $129 (Premium) or $549 (Exclusive, which adds Figma and templates). Standout components: image reveal, image cursor trail, Dynamic Island, Vercel-style tooltip. — [skiper-ui.com](https://skiper-ui.com/)
- **Hover.dev**: animated React + Tailwind + Motion components and templates. Some items are labelled "Free" (for example the "Encrypt Button", a text-scramble effect), which implies the rest are paid. Categories include 3D sections, hero sections, text, carousels and navbars. — [hover.dev](https://www.hover.dev/)

### Inferences
- For an automated builder, the best fit is libraries that publish a **shadcn registry** (Cult UI, Kokonut, Skiper, Motion Primitives and Magic UI-style libraries). Claude Code can then run `npx shadcn add <registry>/<item>` instead of pasting code by hand.
- React Bits is safe for each client site, but the public playbook repo should not bundle React Bits source files. Bundling them could count as "redistributing the components themselves". The playbook should link to the components or install them at build time instead.
- Motion Primitives and Cult UI use Motion, which is already in the stack, so they add no new runtime dependency. React Bits components bring their own dependencies (for example GSAP or OGL) per component.

### Gaps
- I did not verify the licence terms of Skiper UI's free components or of Hover.dev's free components. Neither publishes an open-source repo licence that I could find.
- I did not open registry.directory (a directory of shadcn registries), so its contents and maintenance status are unverified.
- I did not see React Bits' current component count on a primary source. Secondary sources say "90+", which is likely out of date.

## Shader and WebGL resources: Paper Shaders, ShaderGradient, OGL, Unicorn Studio, Codrops

### Takeaway
Paper Shaders (Apache-2.0) is the best free shader addition. It has zero dependencies, ships ready React components (mesh gradient, grain gradient, liquid metal, god rays, dithering, halftone, fluted glass, water) and is actively maintained. ShaderGradient (MIT) and OGL (Unlicense) are good secondary options. Codrops downloadable demos are MIT, so they can be reused in client work. Unicorn Studio's free tier is **not** usable for clean client work: it adds a badge, allows only 8 published scenes, and the commercial licence is Legend-only.

### Cited Findings
- **Paper Shaders** (paper-design/shaders, shaders.paper.design): "Zero-dependency canvas shaders that can be installed from npm or designed in Paper". Apache-2.0, about 4,215 stars, last push 2026-12-02, topics react, shaders and webgl. — [GitHub](https://github.com/paper-design/shaders)
- Paper Shaders catalogue, by group:
  - Image filters: paper texture, fluted glass, water, image dithering, halftone dots, halftone CMYK, lens distortion.
  - Logo animations: heatmap, liquid metal, gem smoke.
  - Effects: mesh gradient, static mesh/radial gradient, dithering, grain gradient, dot orbit, dot grid, warp, spiral, swirl, waves, neuro noise, perlin, simplex, voronoi, pulsing border, metaballs, color panels, smoke ring, god rays.
  - Delivered "as React components or GLSL".
  - [shaders.paper.design](https://shaders.paper.design/)
- **ShaderGradient** (ruucm/shadergradient, shadergradient.co): "Create beautiful moving gradients on Framer, Figma and React". Built on three.js. The README states "MIT © ruucm, stone-skipper", although the GitHub API reports no detected licence. About 3,415 stars, last push 2026-09-23. — [GitHub](https://github.com/ruucm/shadergradient)
- **OGL** (oframe/ogl): "Minimal WebGL Library". package.json says `"license": "Unlicense"` (public-domain dedication) and `"sideEffects": false`. Version 1.0.11, last push 2025-04-13. — [OGL package.json](https://github.com/oframe/ogl/blob/HEAD/package.json)
- **Codrops**: "Our downloadable demos are licensed under the MIT license, if not specifically mentioned otherwise". Design freebies "can be used in personal or commercial projects with the exception of redistribution, republishing or sale of the item itself". Articles must not be republished whole. — [Codrops License](https://tympanus.net/codrops/licensing/)
- **Unicorn Studio**:
  - Free plan: "8 published scenes, with Unicorn badge", all 90+ effects, 250 MCP agent edits a month, 3D uploads up to 10 MB.
  - Legend ($14/month billed yearly, or $20 monthly) adds "Commercial license", unlimited scenes with no badge, and a self-hostable JSON export.
  - FAQ: "Can I use what I make commercially? Yes, with Legend's commercial license."
  - Runtime is about 57 KB gzipped (WebGL2), per the page's metadata.
  - [Unicorn Studio pricing](https://www.unicorn.studio/pricing)

### Inferences
- Paper Shaders is the best default for a hero signature background. It is a single small canvas with no three.js, so it costs much less than mounting R3F just for a gradient. Keep R3F for true 3D.
- Unicorn Studio should be listed as "paid for client work" in the playbook. It suits prototyping (and it has an MCP), but its free tier fails the "free for commercial client use" requirement.
- Codrops demos are the richest free source of award-style hero and image effects. Most are vanilla JS or three.js, so Claude needs to port them into client components. Keep the MIT copyright notice.

### Gaps
- I did not measure the bundle sizes of Paper Shaders or ShaderGradient.
- I did not verify the licence terms of the three.js examples or of the Shadertoy shaders that many Codrops demos derive from. Shadertoy code is often CC BY-NC-SA by default, which would bar commercial use, so check each demo's source attribution.

## Native platform features in 2026: support and when to prefer them over JS

### Takeaway
By December 2026 every core "wow" platform feature is Baseline (at least "newly available"):
- same-document View Transitions (Oct 2025)
- cross-document View Transitions (8 Dec 2026)
- scroll-driven animations (27 Oct 2026)
- anchor positioning (8 Dec 2026)
- `@starting-style` (Aug 2024)
- `text-wrap: balance` (Oct 2024)
- container queries and lab/lch colour (both "widely available")

The newer scroll-*triggered* animations are still Chrome-only. In the Next.js App Router, React 19.3's `<ViewTransition>` works "with no configuration" and replaces the need for the `next-view-transitions` package.

### Cited Findings
- View Transitions API (same-document): Baseline low since 2025-10-14. Chrome/Edge 111+, Firefox 144+, Safari/iOS 18.0+. — [caniuse: view-transitions](https://caniuse.com/view-transitions)
- Cross-document View Transitions (for MPA / static pages): Baseline low since **2026-12-08**. Chrome/Edge 126+, Firefox 162+, Safari/iOS 18.2+. — [caniuse: cross-document-view-transitions](https://caniuse.com/cross-document-view-transitions)
- Scroll-driven animations (`animation-timeline: scroll()/view()`): Baseline low since **2026-10-27**. Chrome/Edge 115+, Firefox 159+, Safari/iOS 26+. — [caniuse: wf-scroll-driven-animations](https://caniuse.com/wf-scroll-driven-animations)
- Scroll-triggered animations: status "limited". Chrome/Edge 146+ only; no Firefox or Safari. — [caniuse: wf-scroll-triggered-animations](https://caniuse.com/wf-scroll-triggered-animations)
- CSS anchor positioning: Baseline low since **2026-12-08**. Chrome/Edge 157 (as reported by caniuse data), Firefox 162 (with a support note), Safari/iOS 27. — [caniuse: css-anchor-positioning](https://caniuse.com/css-anchor-positioning)
- `@starting-style`: Baseline low since 2024-08-06. Chrome 117, Firefox 129, Safari 17.5. — [caniuse: wf-starting-style](https://caniuse.com/wf-starting-style)
- Container size queries: Baseline high (widely available) since 2025-08-14. Chrome 106, Firefox 110, Safari 16. About 96% usage. — [caniuse: css-container-queries](https://caniuse.com/css-container-queries)
- `text-wrap: balance`: Baseline low since 2024-10-17. Chrome 130 full support, Firefox 121, Safari 17.5. About 91.7% usage. — [caniuse: css-text-wrap-balance](https://caniuse.com/css-text-wrap-balance)
- lab()/lch() colour: Baseline high since 2025-11-09. Chrome 111, Firefox 113, Safari 15. About 95.3% usage. — [caniuse: css-lch-lab](https://caniuse.com/css-lch-lab)
- Next.js docs (last updated 2026-11-16):
  - "View transitions work in the App Router with no configuration. React 19.3 includes the `<ViewTransition>` component and `addTransitionType` API." Import it with `import { ViewTransition } from 'react'`.
  - `<Link>`, `router.push()` and `router.replace()` trigger it. Browser back/forward (popstate) does not animate.
  - Patterns covered: shared-element morph through a matching `name`, Suspense reveals, directional slides using `<Link transitionTypes={['nav-forward']}>`, and same-route crossfades.
  - Uses "transition types and view-transition-class", which are "available in Chromium 125+ and recent Safari and Firefox versions"; unsupported browsers simply do not animate.
  - Reduced motion is handled through `@media (prefers-reduced-motion)`.
  - An official agent skill exists: `npx skills add vercel-labs/agent-skills --skill vercel-react-view-transitions`.
  - [Next.js: Designing view transitions](https://nextjs.org/docs/app/guides/view-transitions)
- The older Next.js 15 docs marked `viewTransition` as an experimental flag using `unstable_ViewTransition`. — [Next.js 15 docs](https://nextjs.org/docs/15/app/api-reference/config/next-config-js/viewTransition)
- `next-view-transitions` (shuding): MIT, about 2,381 stars, last push 2026-03-06. — [GitHub](https://github.com/shuding/next-view-transitions)

### Inferences
- **Prefer native CSS when** the effect is a simple scroll-linked reveal or progress (scroll-driven animations), an entry or exit of popovers, dialogs or menus (`@starting-style` with `transition-behavior: allow-discrete`), tooltips or menus attached to triggers (anchor positioning), or headline typography (`text-wrap: balance`, `pretty`). These run on the compositor with no JS and no hydration cost.
- **Keep GSAP ScrollTrigger when** you need pinning, scrubbed multi-step timelines, SplitText choreography, or exact cross-browser parity. Scroll-driven animations only reached Baseline in late October 2026, so older Safari (below 26) and Firefox (below 159) still lack them. Use `@supports (animation-timeline: view())` with a static fallback.
- **Page transitions:** use React `<ViewTransition>` (native, no configuration) as the default in Next.js. `next-view-transitions` is now mostly redundant. Reserve Motion `AnimatePresence` or GSAP overlays for bespoke curtain or wipe transitions that the browser API cannot express.
- Cross-document view transitions (`@view-transition { navigation: auto; }`) are useful only if a site is built as an MPA or static export without client routing.

### Gaps
- I identified `text-wrap: pretty` (caniuse id wf-text-wrap-pretty) but did not fetch its support data.
- I did not fetch oklch() separately. caniuse groups oklch support with the CSS colour 4 functions, and lab/lch support is assumed to be similar. Treat that as unverified.

## Other motion tools: Rive, Lottie/dotLottie, AutoAnimate, page transitions; GSAP licence

### Takeaway
GSAP is confirmed 100% free for commercial and client use, including every former Club plugin (SplitText, MorphSVG and ScrambleText among them). It is under Webflow's proprietary "Standard No Charge" licence, which is not MIT. That licence bans only building visual no-code animation tools that compete with Webflow, and it explicitly allows AI-generated GSAP code. Lottie and dotLottie runtimes are MIT. Rive runtimes are MIT, but the free editor plan exports with a Rive splash screen (removing it needs Cadet at $9/seat/month). AutoAnimate is MIT and is ideal for zero-config layout transitions.

### Cited Findings
- GSAP README: "Thanks to Webflow, GSAP is now 100% FREE including ALL of the bonus plugins like SplitText, MorphSVG, and all the others that were exclusively available to Club GSAP members". Licence: "GreenSock's standard 'no charge' license". GitHub detects no OSI licence. About 32,466 stars, last push 2026-11-04. — [GSAP GitHub](https://github.com/greensock/GSAP)
- GSAP Standard "No Charge" Licence:
  - "Permitted Uses" means implementation on "any website, web application, or digital interface by any person or entity".
  - "Prohibited Uses" means use "in tools that allow users to build visual animations without code" that compete with Webflow's visual animation building.
  - You may not remove proprietary notices.
  - Webflow may amend the terms, but you "may continue using previous versions … under the applicable terms licensed to you prior".
  - FAQ: AI tools generating GSAP code "Absolutely!" is not a Prohibited Use. "Commercial usage is covered … All of GSAP including the plugins that were formerly 'members-only' … can be used in commercial projects at no charge."
  - Effective 2025-04-30, last modified 2025-05-30.
  - [GSAP Standard License](https://gsap.com/standard-license)
- **Rive pricing:**
  - Free ($0): Rive Editor, unlimited local CLI builds, 50 publishes a month, "Export .riv files with a splash screen", 3 collaborative files.
  - Cadet ($9/seat/month): "Export .riv files without the splash screen".
  - Rive states "No revenue share, no runtime fees, no royalties, and MIT open-source runtimes".
  - [Rive pricing](https://rive.app/pricing)
- rive-react runtime: MIT, last push 2026-12-18. — [GitHub](https://github.com/rive-app/rive-react)
- **dotLottie web**: "High-performance Lottie & dotLottie web player powered by Rust + WASM, with React, Vue, Svelte, Solid & Web Components". MIT, last push 2026-12-17. — [GitHub](https://github.com/LottieFiles/dotlottie-web)
- **lottie-web** (airbnb): MIT, about 33,131 stars, last push 2025-09-01. — [GitHub](https://github.com/airbnb/lottie-web)
- **AutoAnimate** (formkit): "A zero-config, drop-in animation utility that adds smooth transitions to your web app". MIT, about 14,018 stars, last push 2026-11-24. — [GitHub](https://github.com/formkit/auto-animate)
- **Theatre.js** (already in the stack): Apache-2.0, but its last push was 2024-08-14 with 141 open issues and PRs. — [GitHub](https://github.com/theatre-js/theatre)

### Inferences
- GSAP is safe for every client site the playbook builds. The one risk is if the "automatic website builder" became a hosted **visual no-code animation editor** sold to end users. That could fall under the "Prohibited Uses" clause, and Webflow should be contacted before then. Code generated by Claude is explicitly fine.
- Rive's runtime is free, but a clean client deliverable (no splash screen) effectively needs a paid seat, so it is not fully free. Lottie (.lottie or JSON played with dotLottie web) is the fully free route for illustrative and icon motion.
- Flag Theatre.js in the playbook as possibly unmaintained (no push for about 2.3 years). GSAP timelines or Motion can cover most cinematic-sequencing needs.

### Gaps
- I did not verify the licence terms of free animations on the LottieFiles marketplace (the asset licence, as distinct from the MIT runtime). Each asset's licence must be checked.
- I did not measure bundle-size or performance numbers for dotLottie or Rive.

## Cursor effects, magnetic buttons, marquee and text scramble

### Takeaway
No standalone library stood out as essential. The free options are GSAP's now-free ScrambleText plugin plus `gsap.quickTo` for magnetic and cursor effects, react-fast-marquee (MIT, though dormant since 2024), and the cursor, text and marquee components in React Bits, Skiper UI (image cursor trail) and Hover.dev ("Encrypt Button" scramble). A CSS-only marquee or Motion-based effect avoids adding a dependency.

### Cited Findings
- The GSAP README says all former bonus plugins are free. ScrambleText was one of them, per the gsap-plugins documentation, which lists ScrambleText among GSAP plugins. — [GSAP GitHub](https://github.com/greensock/GSAP)
- react-fast-marquee: "A lightweight React component that harnesses the power of CSS animations to create silky smooth marquees". MIT, about 1,513 stars, last push 2024-07-01 (dormant), 65 open issues and PRs. — [GitHub](https://github.com/justin-chu/react-fast-marquee)
- Skiper UI includes an "Image cursor trail" component and a "Things drag and scroll" component. — [skiper-ui.com](https://skiper-ui.com/)
- Hover.dev offers a free "Encrypt Button" (scramble-style text) plus a "Text" category. — [hover.dev](https://www.hover.dev/)

### Inferences
- Recommended defaults:
  - **Text scramble:** GSAP ScrambleTextPlugin (free, already in the stack).
  - **Magnetic buttons and custom cursor:** `gsap.quickTo` or Motion `useSpring`, gated by `(hover: hover) and (pointer: fine)` and `prefers-reduced-motion`.
  - **Marquee:** a CSS keyframe marquee, or Magic UI's marquee (already listed), rather than adding react-fast-marquee.
- Cursor effects should be disabled on touch devices, and they are an accessibility risk if they hide the native cursor.

### Gaps
- I could not confirm the repo or licence of a dedicated text-scramble hook (`use-scramble`); the repo path I tried did not exist.
- I found no primary source for a maintained standalone magnetic-button or custom-cursor library in 2026.
