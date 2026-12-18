# Prompt: scroll-driven video ribbon that lands in a grid

Technique summary in our own words. The original recreation prompt is kept privately in `references/private/prompts/`. Never ship its brand, copy, video URLs or exact layout.

**What the visitor sees:** a pinned, scroll-scrubbed scene. A two-part headline slides across the screen in opposite directions while a continuous ribbon of live video cards travels a fixed 3D rail around the viewer: small and far along the bottom, a close shallow arc past the camera, round one edge and away along the top. As each card leaves the rail it flies to its slot in a calm grid, so the screen is never empty.

**Best for:** showing several pieces of real work or moments in one scene: portfolios, studios, programmes, treatments, rooms, menus, events. Works as the section right after a hero, or as the hero itself.

```text
Build a pinned scroll section for {business}: a {800 to 900}vh track holding a sticky 100svh stage. One number drives everything: scroll progress p from 0 to 1, smoothed each frame with p += (target - p) * 0.09, so scrolling back reverses it exactly.

Headline: {line one} and {line two} in {display font}, sliding across in opposite directions (roughly -50vw to +76vw over p 0 to 0.58, crossing near 0.24), after rising into place over p 0 to 0.12. A small caption {caption} sits between them and fades out near p 0.55.

Ribbon (three.js, one WebGL canvas): {6 to 8} landscape cards of {real clips of the business}, each a PlaneGeometry with about 28 x 3 segments whose vertices are rewritten every frame by walking a fixed rail, so the cards bend with the path and read as one strip with a tiny gap. The rail never moves; the ribbon slides along it between p 0.14 and 0.63. Build the rail from about 160 sampled points as a centripetal CatmullRomCurve3 and read it back by arc length into a table of points and tangents. Shape: a shallow arc close to the camera (about 5.4 to 7.6 units away, so the near card stays wide and flat) and long runs far behind (up to about 24 units, so cards look tiny there). Local up is world Y made perpendicular to the tangent.

Card shader: an analytic rounded rectangle, cover-fit from the video's aspect, a dark fill until the video loads plus a faint light edge. Flip uv.x when !gl_FrontFacing so a card seen from behind never shows mirrored video. Keep the video colours true (texture NoColorSpace, linear output passthrough).

Grid: as each card reaches the end of the rail it flies to its slot in a {3 x 2} grid over about 0.13 of scroll, eased 1 - (1 - t)^3, each from its own side with a small tilt. Below an aspect of 0.9 the grid is {2 x 3}. A hairline draws between the rows near the end. After the grid settles, hovering a card shows a small label pill that follows the cursor, and each card links to {its page}.

Camera: field of view 35 degrees; below 16:9 recompute it so the horizontal view stays fixed and the ribbon is never squashed.

Videos play only while their card is visible. Reduced motion: no pinning, show the grid directly. Phones: a shorter track, fewer cards, posters until the grid; check pin fit at 390x844 and 1366x657.
```

**Make it ours:** the brand's own colours and type, the business's own footage, our own headline and labels, and a rail shape and grid that suit the content. Respect [CLAUDE.md](../../CLAUDE.md) rule 20 and [viewport-fit.md](../viewport-fit.md) for pinned sections.
