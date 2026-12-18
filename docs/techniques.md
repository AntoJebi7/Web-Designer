# Signature techniques

Proven hero and section ideas with working code. Each one is a starting point: restyle it to the direction and tie it to something real about the business, so it never looks lifted from a library.

More recipes: the `references/techniques/` folder of the MotionSites Web Builder skill (58 recipes) and [craft.md](craft.md) for the values.

## Living hero patterns

A hero that reacts to the visitor is remembered. The subject is always this business's own product, mascot, tool or place, never an abstract blob. Pick one, build it to the motion values in [craft.md](craft.md) and give it a calm phone version ([responsive.md](responsive.md)).

- **It watches you.** The product or mascot turns its head, eyes or label toward the cursor with a soft lag; on phones it follows device tilt or a slow idle loop.
- **It tilts with scroll.** The object leans and turns a few degrees as the page moves, then settles when scrolling stops.
- **Pick it up.** The visitor can drag the object and throw it; it springs back to its place with a light bounce. Keyboard users get a button that does the same.
- **It lands on the headline.** On load the object drops or flies in and comes to rest on a word of the headline, which dips a little under its weight.
- **The camera walks round it.** As you scroll, the camera orbits the product (a real 3D model or a turntable photo sequence), stopping on the side that matters for each section.
- **A parade.** The business's items (loaves, shoes, bottles, tools) cross the hero in a slow line and slow down under the cursor so one can be picked.
- **A liquid reveal.** The product starts as a grey or outline version; a liquid edge follows the cursor or the scroll and reveals the full-colour product underneath.

Build with `charles-hero-effects`, `charles-liquid-glass`, the GSAP skills or the `threejs-*` skills ([skills-map.md](skills-map.md)). Keep it within the performance budget, pause it off screen and show the finished still under reduced motion.

## Product wheel

**What:** products sit on the rim of one giant invisible circle whose centre is below the hero. Turning the wheel by one step swings the next product in on a curve while the last one swings out. Feels 3D, costs almost nothing: plain CSS transforms, no WebGL.

**Use for:** any business with 3 to 8 hero products or flavours: food and drink, cosmetics, perfume, shoes, bottles, gadgets. Pair it with a background colour change per product and a giant product name behind the wheel.

**Needs:** clean PNG or WebP cutouts with transparent backgrounds, same angle and lighting for every product.

```tsx
// Each product is placed on the wheel by its index; the wheel turns by `active`.
const STEP = 20; // degrees between products

export function ProductWheel({ products }: { products: { name: string; src: string }[] }) {
  const [active, setActive] = useState(0);
  return (
    <section className="relative h-[100svh] overflow-clip">
      <div
        className="wheel"
        style={{ "--turn": `${-active * STEP}deg` } as React.CSSProperties}
      >
        {products.map((p, i) => (
          <img
            key={p.name}
            src={p.src}
            alt={p.name}
            className="wheel-item"
            style={{ "--i": i } as React.CSSProperties}
            aria-hidden={i !== active}
          />
        ))}
      </div>
      {/* prev / next buttons, dots and the product name go here, each calling setActive and track() */}
    </section>
  );
}
```

```css
.wheel {
  --radius: 100vw;                 /* distance from wheel centre to products */
  position: absolute;
  left: 50%;
  top: calc(55% + var(--radius));  /* centre sits one radius below the focal point */
  width: 0;
  height: 0;
  transform: rotate(var(--turn));
  transition: transform 1.1s cubic-bezier(0.65, 0, 0.35, 1);
}
.wheel-item {
  --size: clamp(160px, 26vw, 420px);
  position: absolute;
  width: var(--size);
  left: calc(var(--size) / -2);
  top: calc(var(--size) / -2);
  transform: rotate(calc(var(--i) * 20deg)) translateY(calc(var(--radius) * -1));
  filter: drop-shadow(0 30px 40px rgb(0 0 0 / 0.25)); /* follows the cutout's shape, unlike box-shadow */
}
@media (max-width: 767px) {
  .wheel { --radius: 140vw; }      /* flatter curve on phones so neighbours stay off screen */
  .wheel-item { --size: 62vw; }
}
@media (prefers-reduced-motion: reduce) {
  .wheel { transition: none; }     /* swap instantly; optionally crossfade instead */
}
```

**Make it stunning:**
- Animate the page background colour to each product's colour over the same 1.1s.
- A giant product name (14 to 20vw, behind the wheel) swaps with a masked line rise.
- Slight counter-rotation on the active product (`rotate(-4deg)` to `0`) so it settles.
- Swipe on touch (pointer events, 40px threshold), arrow keys on desktop, autoplay off by default.

**Tracking:** `product_wheel_next`, `product_wheel_prev`, `product_wheel_select`, `product_cta_click`.

**Checks:** neighbours must not create sideways scroll (the section clips), the active product never covers the headline at 320px, buttons are 44px and labelled.

## Studied: an open-source editorial portfolio (December 2026)

A public portfolio repo shown in a reel. Static HTML, Tailwind, vanilla ES modules, OGL and StringTune. Four ideas worth keeping, rewritten here in our own words. Its README says MIT but the repo has no LICENSE file, so learn the technique and never copy its code or images.

### 1. Ring that becomes a drum (works index)

Cards start arranged in a flat ring (like a clock face), then on first scroll fold into a vertical 3D drum you spin through.

- One progress value `t`. `m = clamp(t, 0, 1)` morphs ring to drum; `pos = max(0, t - 1)` spins the drum.
- Each card's transform blends both layouts with `m`: `translateX(bow) rotateZ((1-m) * ringAngle) translateY(-(1-m) * ringRadius) rotateX(m * drumAngle) translateZ(m * drumRadius)`. The parent gets `translateZ(-m * drumRadius)` so the front card stays at its natural size.
- `bow = -k * (1 - cos(drumAngle))` pushes cards sideways as they leave the front, so the drum curves like a reel instead of a flat column.
- All sizes are fractions of the stage height (card 38%, drum radius 2.2 card heights, perspective 2.7), recalculated in a ResizeObserver. That makes it work on any screen without breakpoints.
- Input: wheel (`deltaY / 900`), pointer drag with pointer capture, keys and a numbered index. After 140ms of no input it snaps to the nearest whole card. Easing is `turn += (target - turn) * 0.12` in one rAF loop.
- Edge handling: the wheel listener only calls `preventDefault()` while inside the drum's range, so the page scrolls on at the first and last card. Cards more than 1.6 steps away get opacity 0 (culling).
- Accessibility: `aria-activedescendant` on the stage, reduced motion sets the easing to 1 (instant).

**Use it for:** a menu, product range, room types, treatments, portfolio. Use the business's own items, never screenshots of generic UI.

### 2. Scroll-expanding media (hero to full screen)

A small framed image or video grows to fill the screen as you scroll a tall sticky section.

- Progress = scrolled distance / track length, read in a passive scroll listener and applied once per rAF.
- Interpolate width and height from a card size to the viewport. Title fades out at 1.6x speed, subtitle at 2.8x, so text leaves before the media covers it.
- Cheap "unblur": stack a pre-blurred copy on top and fade its opacity out over the first 45% of progress. Never animate `filter: blur()` itself.
- Following content fades in only from 85% progress.
- Ours: drive it with ScrollTrigger scrub or native `animation-timeline: view()`; animate `clip-path: inset()` or `scale` instead of width and height (those cause layout).

### 3. Horizontal timeline from vertical scroll

A sticky section that turns vertical scroll into sideways travel, with parallax layers (dates and two ticker lines) moving at different speeds and jump buttons with a target progress. Reduced motion shows a plain vertical list. Our version: GSAP `containerAnimation` or `position: sticky` plus `animation-timeline`; on phones switch to a vertical stack or swipe (see [responsive.md](responsive.md)).

### 4. Liquid lens carousel (WebGL)

Cards render to a texture with OGL, then a full-screen pass bends it through a rounded "superellipse" lens: distance field `(|x|^n + |y|^n)^(1/n)`, a smooth ramp near the edge, a sideways swirl and a few colour taps for dispersion (chromatic split). `textureGrad` keeps it sharp. Presets change lens size and strength. Load it only on desktop with WebGL2; phones get the plain carousel.

### Also in the repo

- **StringTune** (`@fiddle-digital/string-tune`, MIT, actively released): attribute-driven parallax, magnetic, split text, spotlight, cursor and progress (`string="parallax" string-factor="0.5"`). A light alternative to hand-written GSAP for small effects. It ships its own agent skill. Do not mix its smooth scroll with Lenis on the same page.
- **Orbital preloader:** dots on a wavy orbit in rAF, dissolved on first load only.
- Design started from a Google Stitch export.

### What not to copy

Tailwind from the CDN script (development only), 69 MB of uncompressed screenshots, one 1,756-line HTML file, `cdn.tailwindcss.com` and esm.sh imports in production. Our stack bundles, compresses media to AVIF and splits each section into its own component.
