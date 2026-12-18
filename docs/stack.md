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
| Hover, layout and presence animations, page transitions in React | `motion` (import from `motion/react`) |
| 3D objects, particles, shader backgrounds | `three` with `@react-three/fiber` and `@react-three/drei` |
| 3D without writing shader code | Spline (embed), or a scene prompt from GetLayers |
| Animated icons and small illustrations | Lottie or Rive |
| Ready-made striking components | Aceternity UI, Magic UI (copy the code in, then restyle to the direction) |

Rules:

- Lenis and GSAP ScrollTrigger must be synced (drive ScrollTrigger from the Lenis scroll event and one shared `requestAnimationFrame`).
- Use GSAP for scroll storytelling and Motion for component state. Do not animate the same element with both.
- Lazy-load anything 3D with `next/dynamic` and `ssr: false`, plus a static fallback image.

## Forms and data

| Package | Why |
|---|---|
| `react-hook-form` + `zod` | Validation shared by client and server |
| Server Actions or a route handler | Submit without exposing keys |
| Resend (or the client's mail provider) | Lead notification email |

## Measurement

Microsoft Clarity (heatmaps, recordings, custom events). Add Google Analytics 4 or Vercel Analytics only if the client wants them. See [analytics.md](analytics.md).

## Deploy

Vercel by default. Preview deploys for every change; production only after the quality gate.
