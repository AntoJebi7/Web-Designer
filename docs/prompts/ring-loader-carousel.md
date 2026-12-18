# Prompt: ring loader that becomes the carousel hero

Technique notes: [loader_hero_card_scenes.md](../../research/notes/loader_hero_card_scenes.md), scene A.

```text
Build the homepage hero for {business}, where the loader and the hero are one 3D scene. React with Motion and plain CSS 3D transforms; no WebGL.

Scene: {16} vertical 9:16 cards of {card content: the business's own photos and short clips} sit inside a cylinder, each at slot * 360 / {16} degrees. Zero is the far centre; plus or minus 180 faces the camera. The ring drifts slowly. Drag, swipe and wheel move a target angle that the shown angle follows through a spring.

Two values drive everything, nothing else is animated by hand:
- formation, 0 to 1, about 2.6s linear: cards start stacked at the front as one card and are dealt around the ring in angle order, each swinging out with an ease-out cubic and fading in as it leaves, so the waiting stack never shows.
- expansion, 0 to 1, about 1.9s on cubic-bezier(.5, 0, .15, 1), starting only when formation is done and the assets are ready: radius {460} to {1800}, camera tilt -22 to 0 degrees, roll -20 to 0, perspective 1000px to 450px, card scale 0.52 to 2.3. A small tilted ring seen from outside becomes a large level ring seen from inside.

Write the pose as a pure function pose(angle, formation, scene) returning x = -sin(a) * r, z = -cos(a) * r, yaw = a, scale, appear and behindCamera, with unit tests first.

Loader: a large tabular counter of real progress (covers and previews actually loaded), each digit rolling in its own column plus a short scrambled caption {caption in the brand voice}. The wordmark flies into the header logo's exact place and size when the loader clears. The {brand background} backdrop fades while the cards keep moving; header, frame and headline start while the cards settle. Overlap the steps.

Hero content over the carousel: {headline}, {sub line}, the main action {cta} with data-primary-cta, {one hard fact}. Readable over moving cards with a scrim; inside the first screen at 390x844, 1366x657 and 1440x900.

Performance: recycle DOM cards at the hidden back; only cards facing the camera play video; write a style only when it changed; shared ring values as CSS variables on the ring; hover hit-test every third frame.

Escapes: Escape, Tab and a visible skip button end the entrance; reduced motion shows the finished carousel with no loader; every card is a real link with a text label; scroll is locked only during the entrance; plays on every page load. Phones: fewer cards, smaller radius, posters until a tap.
```
