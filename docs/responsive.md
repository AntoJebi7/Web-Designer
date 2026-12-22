# Responsive: one site, two performances

Most visitors arrive on a phone. A site is only stunning if it is stunning there. Mobile is not the desktop squeezed: each signature effect gets its own phone version, designed on purpose.

Two companion docs: [browsers.md](browsers.md) for the phone and browser fixes every site gets from the first commit (address bar heights, fixed and sticky traps, hover on touch, video, WebGL) and [viewport-fit.md](viewport-fit.md) for how each section sits on the screen (first screen, headings at the fold, pins, sticky bars, focal points).

## Desktop effect, mobile version

| Desktop | Mobile version |
|---|---|
| Pinned scroll sequence (ScrollTrigger `pin`) | Shorter pin (half the scroll distance) or unpinned stacked panels with their own reveal. Never a pin taller than three screens on a phone |
| Horizontal scroll gallery driven by vertical scroll | Native swipe rail: `overflow-x: auto`, `scroll-snap-type: x mandatory`, 85% wide cards with the next card peeking, plus a progress indicator |
| Parallax layers | Half the distance or none. Never parallax on text |
| Cursor effects (custom cursor, magnetic button, spotlight, image trail) | Off on `(hover: none)`. Replace with a tap state, an autonomous loop or a scroll-driven version |
| Hover reveals (image on hover, card flip) | Content shown by default, or revealed on scroll into view, or on tap with a visible cue |
| Scroll-scrubbed video | A short looping video or a poster image, plus the same headline motion |
| Real-time 3D (R3F) scene | A lighter scene (lower DPR, fewer objects, no postprocessing), or a pre-rendered video of it, chosen by `gsap.matchMedia` or a device check |
| Mega type (14 to 28vw) | Keep it big but `clamp()` it; break the word by hand or let it run as a marquee. Never shrink the signature to body size |
| Split-screen hero (text left, media right) | Media first, full width, at a calm crop (`object-position`), text over the empty area or below |
| Multi-column bento or grid | One column with a size rhythm (big, small, small, big), or a swipe rail |
| Desktop nav row | Animated full-screen or bottom-sheet menu, body scroll locked, closes on link, Esc and resize |
| Long stat rows | 2 by 2 grid |

Build it with `gsap.matchMedia()` so each breakpoint has its own timeline and everything is cleaned up when the screen changes:

```ts
const mm = gsap.matchMedia();
mm.add(
  {
    desktop: "(min-width: 1024px) and (hover: hover)",
    mobile: "(max-width: 1023px)",
    reduce: "(prefers-reduced-motion: reduce)",
  },
  ({ conditions }) => {
    const { desktop, mobile, reduce } = conditions!;
    if (reduce) return; // final state is already visible
    if (desktop) { /* pinned horizontal gallery, parallax, cursor */ }
    if (mobile) { /* swipe rail reveals, shorter scrubs */ }
  }
);
```

## No overflow, cut-off or edge problems

The rules that prevent them:

1. **Root:** `html, body { overflow-x: clip; }` as a safety net, not as the fix. Find and fix the element that overflows.
2. **Flex and grid children:** `min-width: 0` on any child that holds text or media, or long words push the layout wider than the screen.
3. **Long words and URLs:** `overflow-wrap: anywhere` on body text; `hyphens: auto` with `lang` set for long-word languages.
4. **Fluid type:** every display size uses `clamp(min, vw-based, max)`. Check the minimum at 320px: the longest word of the headline must fit with the gutter.
5. **Gutters:** at least 20px each side on phones, from one container class. Nothing with text touches the screen edge.
6. **Viewport height:** `min-height: 100svh` for heroes (`100dvh` only when the content must track the address bar). Never plain `100vh` on mobile.
7. **Safe areas:** `viewport-fit=cover` and `padding: env(safe-area-inset-*)` for anything fixed to the screen edges (nav, bottom bars, sticky buttons). A turned phone has its notch at the side, so page text needs the left and right values too. Test with `node scripts/check-safe-area.mjs`.
8. **Media:** `max-width: 100%` and a reserved `aspect-ratio` on every image, video and canvas. Full-bleed media uses `width: 100%`, never `100vw` (which includes the scrollbar).
9. **Absolutely positioned decoration:** inside a parent with `overflow: clip` and `position: relative`.
10. **Off-screen start states:** animations that start off screen (`x: 100%`) need a clipping parent, or the page scrolls sideways before they run.
11. **Marquees and rails:** inside `overflow: clip` with the edge fade on the parent.
12. **Fixed widths:** none on text containers; use `max-width` with `ch` or `rem`.
13. **Tap targets:** 44 by 44px minimum, 8px apart.
14. **Text size:** body 16px minimum on phones (also stops iOS zooming into form fields); labels 12px minimum.
15. **Landscape phones:** heroes and menus must still fit at 844 by 390.

## How to verify

Run after every build and every fix round:

```bash
npm run build && npm start &
node scripts/check-layout.mjs http://localhost:3000 / /services /contact
```

It checks 13 sizes (320 to 1920 wide, a 344px foldable, phone landscape and a 1366x657 short laptop), scrolls each page so scroll animations run, then reports: sideways scrolling, anything sticking out of the screen, text cut off in its box, text touching the edge, text under 12px and tap targets under 44px, plus the section fit checks from [viewport-fit.md](viewport-fit.md) and the phone checks from [browsers.md](browsers.md). It also runs a reduced-motion pass and a no-JavaScript pass. It saves a full-page screenshot per size in `review/layout/` and one screenshot per section at 390, 1440 and the short laptop in `review/layout/sections/`.

Zero problems is the pass mark. Then the visual reviewer looks at the 390px and 1440px screenshots and every section screenshot: the script finds bugs, a person (or reviewer agent) judges whether the phone version is still stunning.
