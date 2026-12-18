# Motion

Motion is what makes a site feel current. Too much makes it feel cheap and slow.

## Principles

1. **Every animation has a job**: guide the eye, show a change of state, or tell a story on scroll. If it does none, remove it.
2. **One lead signature** (usually the hero) that the page is remembered for, plus as many supporting moments as the story needs, choreographed so they never compete for attention in the same viewport.
3. **Same easing and timing everywhere.** Define tokens once:
   - `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`
   - durations: 0.2 s (hover), 0.6 s (reveal), 1.2 s (hero)
   - stagger: 0.06 to 0.1 s
4. **Animate only `transform` and `opacity`** (and CSS variables for shaders). Never width, height, top or left.
5. **Reduced motion**: when `prefers-reduced-motion: reduce` is set, turn off Lenis, parallax, pinning and large movement; keep simple fades.

## Patterns that work

| Pattern | How |
|---|---|
| Headline reveal | SplitText into lines, each slides up from a mask |
| Section reveal | Fade and 24 to 40 px rise, staggered children, triggered once at 80% viewport |
| Pinned walkthrough | ScrollTrigger `pin: true` with a scrubbed timeline switching feature panels |
| Horizontal gallery | Pin the section, translate the track on X as you scroll |
| Image unmask | `clip-path` inset animating to 0 on scroll |
| Magnetic button | Motion spring following the cursor a few pixels |
| Number counter | Count up when the band enters view |
| Marquee | CSS transform loop, pauses on hover |
| Page transition | Motion `AnimatePresence` on route change, short (under 0.5 s) |

Exact durations, easings, staggers and the entrance order are in [craft.md](craft.md#motion-values).

## Setup notes

- Register GSAP plugins once in a client-only module.
- In React, wrap GSAP work in `useGSAP` so it cleans up on unmount.
- Sync Lenis with ScrollTrigger: update ScrollTrigger on every Lenis scroll and drive both from one ticker.
- Refresh ScrollTrigger after fonts and images load.
- Test on a mid-range phone. If it stutters, cut the effect rather than ship jank.
