# Prompt: deck dealt into a fan that lifts into a wheel

Technique notes: [loader_hero_card_scenes.md](../../research/notes/loader_hero_card_scenes.md), scene B.

```text
Build the homepage hero for {business}: a deck of vertical cards is dealt into a fan while the page loads, then lifts into a slowly turning wheel. React with Motion and plain CSS 3D transforms; no WebGL.

Wheel: {34} cards (9:16) stand on a full circle around a pivot about {500}px below the hero centre, bottoms toward the pivot. Card i sits at i * 360 / {34}, zero straight up. Only cards within about 100 degrees of the top are visible; hide the rest with visibility: hidden so no seam shows.

One transform per card, in order: translate3d(0, pivotY, depth) rotateZ(angle) translate3d(0, -radius, 0) rotateY(flip) scale(s). Give each card a small negative z by its distance from the top so the top card overlaps evenly.

Two values drive everything:
- deal, 0 to 1, about 2.6s linear, while a real counter loads covers and previews. Order cards by distance from the top. Each card: p = easeOutCubic((deal - order * 0.6) / 0.4); its angle sweeps from home + 70 to home, its distance from 0 to the radius starting 140px low, rotateY 180 to 0 (it flips face up mid-flight), scale 0.7 to 1. Every card has a designed back: {back face: brand colour panel with the monogram}.
- lift, 0 to 1, about 1.9s on cubic-bezier(.5, 0, .15, 1), starting when the deal is done and assets are ready: cards grow 35%, radius {580} to {1010}, pivot {500} to {814}, the scene tips back 12 degrees and scales up 14%, every card turns 28 degrees left, the same way the wheel then drifts (7 degrees a second, ramped by lift). Never let the opening turn and the drift oppose.

World: as the lift starts, {backdrop from the business's own setting} fades in behind. An opaque {front band} rises over the lower half, so the wheel rises out of it. Header and headline start about one second into the lift.

Hero content: {headline}, {sub line}, {cta} with data-primary-cta, {one hard fact}; inside the first screen at 390x844, 1366x657 and 1440x900.

Video: cover plus muted, looping, inline video with preload none; after lift 0.6 only cards within 40 degrees of the top play; each video fades in on its playing event. Interaction: drag, wheel and swipe move a target angle followed by 1 - exp(-dt * 9); a flick keeps its velocity, decaying by exp(-dt * 3.2), ignored after an 80ms pause; the cursor never tilts cards; a drag never opens a link.

Performance: one rAF loop, cached style writes, img.decode() on every cover before the deal, scene sized to the hero frame. Escapes: Escape, Tab and a skip button end the entrance; reduced motion jumps both values to 1; every card is a real link with a text label; plays on every page load. Phones: fewer cards, smaller radius, posters until a tap.
```
