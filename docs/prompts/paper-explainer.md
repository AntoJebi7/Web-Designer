# Prompt: paper explainer, scroll as a video edit

Written in our own words from a free public prompt (December 2026); the original is kept privately. Never copy its look one to one: pick our own paper, ink colours, chapters and words.

**What the visitor sees:** the page plays like an explainer video made of paper. Each chapter opens on a coloured card that tears away, then a document sits on paper while a highlighter swipes across key lines, a marker circle draws itself around a number and the camera pushes in on each point. Ink edges wobble slightly, like hand-drawn animation. Scrolling is the play button: slow scroll, slow film.

**Best for:** stories that need explaining: how a treatment works, a company history, a process, a case study, a report, an annual review, a "why we charge this" page. Use it for one long-form page or one section, not a whole site.

**Type:** scroll scene and section system. No animation library and no canvas: one frame loop plus CSS variables.

```text
Build a scroll-driven explainer for {business} about {topic}, in React and plain CSS (no animation library, no canvas).
Assets: {paper texture (tileable)} plus black-on-transparent mask shapes for a highlighter stroke, a hand-drawn circle, an arrow and a torn edge; optional {tape, pins, a map, cut-out photos of the people}.

1. Structure: an opening card, one section per chapter ({chapters, 3 to 5}), an end card with {call to action}. Each chapter section is {N} screens tall (calc(var(--len) * 100svh)) and holds a sticky stage, 100svh, overflow hidden. The section height is the running time.
2. One clock: a single requestAnimationFrame loop writes each chapter's progress as --p (0 when the stage pins, 1 when it releases), eased toward the scroll target with a frame-rate-independent factor (1 - exp(-dt * 9)). Skip chapters more than a screen away; skip writes when nothing changed.
3. Time windows in CSS: any element gets --a and --b; one class turns them into its own --t (clamped 0 to 1). Every effect reads only --t. Default entrance: lands slightly oversized and turned, then settles (opacity fast in, scale and rotate easing out).
4. Highlighter: a ::before in {highlight colour} masked by the stroke shape, revealed left to right by clip-path driven by --t, multiply blend so text stays crisp; highlighted phrases never wrap.
5. Marker circle: {ink colour}, masked by the circle shape intersected with a conic gradient that grows with --t, so it draws itself around {the key number}.
6. Camera: a wrapper with keyframes [p, x%, y%, scale, rotate], interpolated with smoothstep by the same loop; push in on each highlighted line, pan sideways across a {three-step timeline}. Phones: zoom, drift and turn at about a third; pans unchanged. No will-change on a zooming camera (blurry text).
7. Chapter cards: full-bleed in the chapter colour with a big number and title; slides up and away early in the chapter, with a torn strip in the same colour hanging off its bottom edge.
8. Texture on twos: only texture updates at 12 fps. An SVG turbulence plus displacement filter wobbles static ink (circles, arrows, torn edges), reseeded every other texture frame, never on moving elements. Every stage has a jumping grain layer and a soft vignette.
9. Reduced motion: no loop, --p = 1, chapters at natural height, nothing sticky, timeline panels stacked.
Build order: the clock and --t system, then the first highlighted chapter, then the rest.
```

**Make it ours:** our paper (kraft, newsprint, blueprint, linen), our ink colours from the palette, the business's real documents and numbers, chapter titles in the brand voice. Keep text as real HTML so search and AI engines can read it.
