# Prompt: scroll-choreographed 3D objects that dock into the page

Technique summary in our own words. The original recreation prompt is kept privately in `references/private/prompts/`. Never ship its brand, artwork, copy or asset URLs.

**What the visitor sees:** a few photoreal 3D objects from the business live on one transparent WebGL layer fixed over the page. Scroll alone choreographs them: they lie scattered in the hero, fly one by one into a container that closes and docks onto the main call to action. Small copies land in a row of labels. The container returns, turns and opens. Finally each object slides into a slot in a giant letter. Behind the dark sections, a field of scattered monospace text scatters away from the cursor and flashes the accent colour.

**Best for:** businesses with a real physical product or kit: perfume and cosmetics, coffee and tea, music and records, watches and jewellery, gadgets, wellness and recovery kits, packaged food. The objects must be the business's own products.

```text
Build the landing page for {business} with one transparent full-screen WebGL layer (three.js) above the page and Lenis smooth scroll. Model {3 to 5 objects: the business's own products, made with text-to-cad or photogrammetry} and {one container: box, case, bag, tray}. Place the camera so one world unit equals one CSS pixel at depth 0, so every object tracks DOM elements exactly. Measure targets from the live DOM on resize.

Choreography, all by scroll, smootherstep easing, cubic Bezier paths:
1. Hero: the objects lie scattered along the bottom, growing larger and closer to the right so the last one is cropped by the edge. The open container rises into view. Each object in turn lifts in an arc, turns to show its other face and drops into the container. The lid closes. The closed container shrinks and docks centred on the main call to action bar {cta}.
2. Labels row: small copies fly in and land one in each column of {a row of named items}, centre first.
3. Pinned feature section: the container rises, makes one slow full turn, settles and opens; the objects leave one after another along a curve off screen.
4. Pinned finale: a giant flat extruded letter {letter from the brand} with a slot; each object enters, swells, turns edge-on and slides into the slot.

Scattered text field behind dark sections: monospace text built from {the business's own copy} broken into ragged, damaged-printout lines from a fixed seed. On fine pointers each character is a particle: pushed away within about 150px of the cursor, springing back (spring 0.05, damping 0.84), its colour going from faint to {accent} as it moves; a click sends a short shock wave. The simulation sleeps at rest.

Materials: physically based, a generated studio environment for reflections, ACES tone mapping, pixel ratio capped at 1.5. Re-render only on scroll, resize or while smoothing.

Fallbacks: reduced motion or narrow screens: no pinning, objects static in the hero, HTML letter shown. No WebGL: the page works as plain HTML.
```

**Make it ours:** the business's real products as the objects, a container that belongs to it, the brand's letterform for the finale and its own palette. Keep pins within [viewport-fit.md](../viewport-fit.md) and never pin prices.
