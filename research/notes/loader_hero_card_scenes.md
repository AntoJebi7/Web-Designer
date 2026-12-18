# Loader that becomes the hero: two CSS 3D card scenes (studied December 2026)

Source: two public "prompt behind my hero" posts on a designer's blog (avivashishta.com/blog, October 2026). Studied for technique only. Our own summary; never copy their prompt text, code or media.

## The shared idea

The loader and the hero are the same scene. Two numbers from 0 to 1 drive everything:
- **formation (or deal):** runs about 2.6s, linear, while a real progress counter loads covers and video previews.
- **expansion (or lift):** runs about 1.9s with `cubic-bezier(.5, 0, .15, 1)`. It starts only when formation is done AND the assets are ready, whichever is later.

Nothing resets between loader and hero, so there is no handoff cut. Header, frame and headline start while the cards are still settling: steps overlap, never queue.

Plain CSS 3D transforms with Motion (framer-motion) values. No WebGL.

## Scene A: ring loader that opens into a carousel

- 16 vertical cards (9:16) on the inside of a cylinder. Each card is only an angle: `slot * 360 / 16`. 0 is the far centre, plus or minus 180 is nearest the camera.
- One pure pose function `pose(angle, formation, scene)` returns x, z, yaw, scale and appear: `x = -sin(a) * r`, `z = -cos(a) * r`, `yaw = a`. Unit-test it; it carries the whole animation.
- Deal: undealt cards stack at the front (-180) and swing out to their angle with an ease-out cubic, staggered by angle so the deal travels around the ring. Each card spends 30% of formation moving. Cards fade in as dealt so the waiting stack never shows.
- Expansion interpolates: radius 460 to 1800, camera tilt -22 to 0, dutch roll -20 to 0, perspective 1000px to 450px, card scale 0.52 to 2.3. Small tilted ring from outside becomes a big level ring seen from inside.
- Ring drifts slowly; drag, swipe and wheel move a target angle that the visible angle follows through a spring.
- Loader UI: a large mono counter of real progress with each digit rolling in its own column, a scrambled caption plus the brand word flying into the header wordmark's exact position.

## Scene B: deck dealt into a fan that lifts into a wheel

- 34 cards on a full circle around a pivot about 500px below the hero centre, so only the top third is ever visible. Cards beyond about 100 degrees from the top get `visibility: hidden`, so there is never a wrap seam.
- One transform per card, in this order: `translate3d(0, pivotY, depth) rotateZ(angle) translate3d(0, -radius, 0) rotateY(flip) scale(s)`. A small negative z by distance from the top keeps overlaps symmetric.
- Deal: top card first, spreading to both sides. Per card `p = easeOutCubic((deal - order * 0.6) / 0.4)`. The angle sweeps from 70 degrees right of home to home, the distance from 0 to the radius (starting 140px low), `rotateY` 180 to 0 (flips face up mid-flight, so every card needs a designed back face) and scale 0.7 to 1.
- Lift: cards grow 35%, radius 580 to 1010, pivot 500 to 814, the scene tips back 12 degrees and scales up 14%. Every card turns 28 degrees left, the same direction as the following drift (7 degrees a second, ramped in by lift). Opening turn and drift must never go opposite ways.
- World: a painted sky fades in behind. An opaque cloud bank rises in front of the lower half, so the wheel rises out of the clouds.
- Video: covers first; after lift 0.6 only cards within 40 degrees of the top play muted inline video (`preload="none"`). The video fades in only on its `playing` event, so there is no black frame.
- Interaction: exponential follow `1 - exp(-dt * 9)`; flick inertia `v *= exp(-dt * 3.2)`, ignored if the pointer paused over 80ms before release. A drag never fires a card's link.

## Performance and accessibility (both)

- One rAF loop for all cards. Cache the last written value per style and skip unchanged writes. Shared ring values go in CSS variables on the ring, not per card.
- Recycle DOM cards at the hidden back to show any number of items. Only front-facing cards play video. Hover hit-testing every third frame.
- `img.decode()` every cover before the deal starts. Size the scene to the hero frame, not the window.
- Escape, Tab and a visible skip button end the entrance at once. With reduced motion both values jump to 1. Every card is a real link with a text label. Scroll is locked only while the entrance plays.

## How we use it

For any business with many visual items: a portfolio, menu dishes, rooms, properties, products, past events or treatments. Use the business's own photos or clips on the cards, redesign the back face and loader for the brand. Change the formation, counts and world (sky and clouds become the business's own setting) so the result is never recognisable as this source. On phones: fewer cards, smaller radius, no video until the visitor taps plus a static fallback on low-power devices.
