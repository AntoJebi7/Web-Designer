# Motion

Motion is what makes a site feel current. Too much makes it feel cheap and slow. The rulings below settle where the installed motion skills disagree with each other (evidence: [skills_audit_motion.md](../research/notes/skills_audit_motion.md)).

## Principles

1. **Every animation has a job**: guide the eye, show a change of state or tell a story on scroll. If it does none, remove it.
2. **One lead signature** (usually the hero) that the page is remembered for, plus as many supporting moments as the story needs, choreographed so they never compete for attention in the same viewport.
3. **Same easing and timing everywhere,** from the tokens below.
4. **Animate only `transform` and `opacity`** (plus `clip-path` and CSS variables for shaders). Never width, height, top or left.
5. **Content is never hidden at rest.** The resting state of every element is visible. Hidden start states are set from JavaScript, never in static CSS (see [hidden states](#hidden-states-never-in-static-css)).
6. **Reduced motion**: when `prefers-reduced-motion: reduce` is set, Lenis does not start, parallax, pins and scrub smoothing are off, large movement goes and simple fades stay.

## Easing tokens

Name them by job. Never call a token `--ease-out` or `--ease-in-out` inside a Tailwind v4 `@theme` block: those names belong to Tailwind's own `ease-out` and `ease-in-out` utilities, so defining them retimes every one of those classes on the site.

| Token | Curve | Use for |
|---|---|---|
| `--ease-entrance` | `cubic-bezier(0.22, 1, 0.36, 1)` | Marketing entrances, reveals, headline lines |
| `--ease-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Optional, heavy panels and page morphs |
| `--ease-ui` | `cubic-bezier(0.23, 1, 0.32, 1)` | UI micro-interactions: press, popover, menu, tooltip |
| `--ease-sheet` | `cubic-bezier(0.32, 0.72, 0, 1)` | Sheets, drawers, bottom bars, bag drawers |
| `--ease-move` | `cubic-bezier(0.77, 0, 0.175, 1)` | Things moving across the screen while visible |
| `ease` (keyword) | | Hover colour and opacity |
| `linear` (keyword) | | Marquees, progress tied to scroll or time |

The old state-change curve `cubic-bezier(0.4, 0, 0.2, 1)` is retired: every motion skill flags it as a weak default. Use `--ease-ui` or `--ease-move` instead. Overshoot (`cubic-bezier(0.34, 1.56, 0.64, 1)` or a spring with bounce) is for press feedback and drag release only, never for entrances or money.

```css
/* app/globals.css: outside @theme, so Tailwind's own ease-* utilities stay untouched */
:root {
  --ease-entrance: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-ui: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-sheet: cubic-bezier(0.32, 0.72, 0, 1);
  --ease-move: cubic-bezier(0.77, 0, 0.175, 1);
}
@theme {
  /* optional utilities with names that cannot clash: ease-entrance, ease-ui, ease-sheet, ease-move */
  --ease-entrance: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-ui: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-sheet: cubic-bezier(0.32, 0.72, 0, 1);
  --ease-move: cubic-bezier(0.77, 0, 0.175, 1);
}
```

In GSAP, register the same curves once with CustomEase so a `power2.out` guess never drifts from the CSS:

```ts
// lib/gsap.ts
"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText, useGSAP);
CustomEase.create("entrance", "0.22, 1, 0.36, 1");
CustomEase.create("ui", "0.23, 1, 0.32, 1");
CustomEase.create("sheet", "0.32, 0.72, 0, 1");
CustomEase.create("move", "0.77, 0, 0.175, 1");
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText, useGSAP };
```

## Durations, staggers and brand feel

| Thing | Value |
|---|---|
| Press feedback | 100 to 160ms, `scale(0.97)` |
| Hover colour | 150ms `ease` (100 to 200ms) |
| Tooltip, popover, menu | 125 to 250ms on `--ease-ui` |
| Modal, drawer, sheet | 200 to 500ms on `--ease-sheet` |
| Exits | 20 to 30% shorter than their entrance |
| Marketing reveal | 0.6 to 0.9s on `--ease-entrance` |
| Hero entrance | all text done by about 1.5s |
| Cards and list items | 60 to 80ms stagger, capped after the sixth item |
| Hero beats | 100 to 150ms apart, non-uniform and shrinking |

**Brand feel multiplier** (from `charles-ux-animation`): calm, trust and luxury brands (hotels, real estate, law, clinics, physiotherapy) run up to 1.5 times the marketing values on `ease` or `--ease-entrance`. Speed brands (developer tools) take the low end of every range. Young and loud brands may use `--ease-move` on entrances. UI controls follow the table on every site.

## Which tool animates what

- **CSS transitions** for state changes: hover, press, focus, colour. A change a CSS transition can do never pulls in a library.
- **Motion** only for React presence and layout: `AnimatePresence` exits, `layoutId` morphs, drag and gesture springs, sheets.
- **GSAP** for scroll, timelines, SplitText, SVG and anything synced to Lenis.
- Never animate one element with two tools. The craft values above are the spec in either tool.

## One smoother, one loop, one engine

- **One smoother:** Lenis, bridged to GSAP below. Never ScrollSmoother alongside it. Pages that take over scroll (a single-screen slider, a laptop dive) stop Lenis while they run.
- **One render loop:** `gsap.ticker` drives Lenis and every custom animation. R3F uses `frameloop="demand"` with `invalidate()` from the ticker, or `useFrame` reading a shared progress value. A hero-effects kit loop or a canvas card scene hooks into the same ticker. Everything pauses off screen (IntersectionObserver).
- **One WebGL engine per hero:** `charles-hero-effects` layers, or one R3F canvas, or `charles-liquid-glass` over a DOM or photo hero. Never two stacked: each opens its own context, the glass cannot see an R3F canvas and phones hit the context cap.

### The Lenis bridge (App Router)

```tsx
// components/smooth-scroll.tsx
"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, syncTouch: false, autoRaf: false });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000); // gsap time is in seconds
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return null;
}
```

Mount it once in the root layout. No `scrollerProxy` is needed. Call `ScrollTrigger.refresh()` after fonts, after images in pinned areas decode, after an R3F canvas mounts and after a route change. Modals, menus, maps and code blocks get `data-lenis-prevent`. Phone and browser rules for Lenis are in [browsers.md](browsers.md#scaffold-defaults-every-site-from-the-first-commit).

## Held screens and rewinding

- **Prefer a tall wrapper with a sticky child over `pin: true`** for held screens: the wrapper is 2 to 4 screens tall, the child is `position: sticky; top: 0; height: 100vh`; one scrubbed trigger runs from `top top` to `bottom bottom`. Sticky never toggles fixed positioning, so it does not jitter against Lenis.
- **Every entrance has a mirrored exit.** Scrolling back up should rewind, not re-trigger. Exits run faster than entrances.
- **Scrub backgrounds, scale and clips; never scrub text.** Text fires on enter and reverses on leave back.
- **One trigger per group.** A heading and its paragraph reveal from one trigger so they stagger together; in long lists only the first item animates.
- **Sideways scroll:** set the wrapper height from the track width so the distance matches 1:1, ease the track, keep a small buffer at both ends; give anything inside the track `containerAnimation`.

## Hidden states: never in static CSS

A reveal that never fires must not leave text invisible. Also, `opacity: 0` in a stylesheet trips the reviewers' `hidden-at-rest` and `content-hidden-at-rest` detectors.

```tsx
"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function Reveal({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-reveal]", {
        autoAlpha: 0, y: 24, duration: 0.8, ease: "entrance", stagger: 0.07,
        scrollTrigger: { trigger: scope.current, start: "top 80%", once: true },
      });
    });
  }, { scope });
  return <div ref={scope}>{children}</div>;
}
```

`gsap.from` inside `useGSAP` sets the hidden state only once JavaScript runs, so without JavaScript or under reduced motion the content simply shows. When plain CSS has to hide something, scope it under a class that JavaScript adds: `.js [data-reveal] { opacity: 0 }`.

## Where scroll reveals go

Reveal only where the motion carries meaning: a group entering together, an image unmasking, a stat band, a step sequence. Fire once. Plain text sections simply appear. Never every section fading up: repeated reveals on every section fail the motion review. Fast scrollers never wait for content. Readable text is never held behind a reveal that might not fire. One entrance per container: animate the group or its children, never both.

## Hero entrance

The hero text entrance is done by about 1.5s. Default order: nav, H1, sub line, button, secondary strip (no eyebrow: a label above the H1 appears only when it carries information, with the reason in `DESIGN.md`). An effect ladder from `charles-hero-effects` may keep going behind readable text, plays on every page load and jumps to its final state under reduced motion. A loader that becomes the hero follows [techniques.md](techniques.md#loader-becomes-the-hero) and always has a skip.

## Patterns that work

| Pattern | How |
|---|---|
| Headline reveal | SplitText with `autoSplit` and `mask: "lines"`, lines rise from the mask (recipe below) |
| Group reveal | 24 to 40px rise, children staggered 60 to 80ms, once, at 80% viewport, only where it means something |
| Pinned walkthrough | ScrollTrigger `pin: true` with a scrubbed timeline switching panels |
| Horizontal gallery | Corrected recipe below |
| Image unmask | `clip-path: inset()` animating to 0 on scroll |
| Magnetic button | `gsap.quickTo` on x and y, a few pixels, one or two buttons at most, pointer fine only |
| Number counter | Real, sourced numbers only, once, `tabular-nums` |
| Marquee | CSS transform loop, `linear`, pauses on hover and on focus within, with a detector ignore line and its reason in `DESIGN.md` |
| Page transition | View Transitions or Motion `AnimatePresence`, under 0.5s |

Exact entrance values are in [craft.md](craft.md#motion-values).

## Corrected GSAP recipes

The official GSAP skills are right on API but carry a few broken examples. Use these instead.

**Horizontal scroll** (the skill's example uses `Max.max`, feeds pixels to `xPercent` and drops `scrub`):

```ts
useGSAP(() => {
  const track = trackRef.current!;
  const mm = gsap.matchMedia();
  mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
    gsap.to(track, {
      x: () => -(track.scrollWidth - window.innerWidth),
      ease: "none",
      scrollTrigger: {
        trigger: wrapRef.current,
        pin: true,
        scrub: true,
        end: () => "+=" + (track.scrollWidth - window.innerWidth),
        invalidateOnRefresh: true,
      },
    });
  });
}, { scope: wrapRef });
```

Reveals inside the track use `containerAnimation` with `ease: "none"` on the track tween and no pin or snap on the inner triggers. Under 900px or reduced motion the track is a vertical stack or a native swipe rail.

**Headline lines** (fonts loaded first, re-split on resize):

```ts
useGSAP(() => {
  document.fonts.ready.then(() => {
    SplitText.create(h1Ref.current, {
      type: "lines", mask: "lines", aria: "auto", autoSplit: true,
      onSplit: (self) => gsap.from(self.lines, { yPercent: 110, duration: 1, ease: "entrance", stagger: 0.1 }),
    });
  });
}, { scope: h1Ref });
```

Set `font-kerning: none` on split text and do not use `text-wrap: balance` on it. `onSplit` returning the tween lets SplitText revert and replay cleanly.

**Motion path helper:** import `MotionPathHelper` from `gsap/MotionPathHelper` and register `MotionPathHelper`, not `MotionPathHelperPlugin`. It is a dev tool: never ship it.

**Reduced motion inside React:** `gsap.matchMedia()` inside `useGSAP`, as above. Never nest `gsap.context()` inside `matchMedia`.

## Review motion with evidence

Feel is checked on frames, not by eye at full speed:

- `node ~/.claude/skills/charles-polish/scripts/web-frames.mjs http://localhost:3000 --motion 1200 --trigger load --widths 390,1440` writes 60fps frames on a virtual clock and a contact sheet labelled in milliseconds. Add `--reduced-motion` for the reduced pass. Its `console.txt` must be empty. Scroll scrubs need `--trigger scroll:<y>` or `js:` triggers.
- `node ~/.claude/skills/charles-polish/scripts/frame-diff.mjs <frames dir>` plots spikes (pops) and dead stretches.
- A fresh reviewer reads `review-animations/SKILL.md` and `STANDARDS.md` as files and returns Block or Approve.

The full order of the motion skills is in [skills-map.md](skills-map.md#order-of-use-in-a-build).

## Setup notes

- Register GSAP plugins once in the client-only module above.
- In React, wrap GSAP work in `useGSAP` so it cleans up on unmount.
- Test on a mid-range phone. If it stutters, cut the effect rather than ship jank.
