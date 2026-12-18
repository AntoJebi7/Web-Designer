# Signature techniques

Proven hero and section ideas with working code. Each one is a starting point: restyle it to the direction and tie it to something real about the business, so it never looks lifted from a library.

More recipes: the `references/techniques/` folder of the MotionSites Web Builder skill (58 recipes) and [craft.md](craft.md) for the values.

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
