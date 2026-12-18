# Craft: taste rules with numbers

Vague taste ("make it modern") gives average output. These are the concrete values that gallery-grade sites keep landing on. They are defaults: break one only on purpose and write why in `DESIGN.md`.

Adapted from the MIT-licensed references in the MotionSites Web Builder skill (Copyright (c) 2026 MotionSites), rewritten for this playbook.

## Composition

- **One idea per first screen.** Logo, nav, one headline, one sub line, one or two buttons, one media plane, plus at most one quiet strip (logos, stats or socials). No cards, stat grids or icon rows in the first viewport unless they are the concept.
- **The media carries the design, the UI stays quiet.** 3 to 5 nav links at 14 to 16px, pill buttons, sparse text.
- **Anchor the hero on purpose.** Pick one: centred stack, bottom-anchored (headline bottom left, secondary element bottom right), left column, or editorial four corners. Centred is the safe default, not the best one.
- **Text and subject never collide.** Move the media (`object-position`, oversize 110 to 120%) before shrinking the text.
- **Negative space:** sub line max 28 to 42rem; gutters 20 to 24px on mobile, 48 to 64px on desktop; section padding 128 to 176px vertical on desktop.
- **Depth from layering, not decoration:** a giant ghost word behind a cut-out subject, a cut-out in front of the headline, a frame over video, a spotlight mask revealing a second image.
- **Inset-frame hero:** 16 to 24px padding around a 24 to 40px radius media container. Calm and expensive.
- **Sheet transitions:** the next section overlaps by 40 to 56px with a 40 to 60px top radius, alternating near-black and white.

## Typography

Choose faces by the method in [brand.md](brand.md#2-type) (type brief, an object from the business's world, a written reason for every family). Then pick one pairing archetype:

1. **Editorial serif + neutral grotesk.** Italic serif for the headline or for 1 to 3 accent words inside a sans headline (accent words in a muted colour).
2. **Single grotesk.** Headline at weight 400 to 500, never bold, tight tracking. Size and space do the work.
3. **Heavy condensed display** for mega words: uppercase, 14 to 28vw, calm body face.
4. **Mono micro-labels** only for tech, data or code businesses: 12 to 13px, uppercase, +0.04 to +0.08em tracking, a muted text token that passes its contrast pair (`01 / 05`, metadata). Never as a "tech mood" on other businesses.

| | Display / H1 | Mega type | Body | Labels |
|---|---|---|---|---|
| Size | 72 to 96px desktop, 36 to 48px mobile (`clamp()` with a rem term) | 14 to 28vw | 16 to 20px | 12 to 14px |
| Line height | 0.9 to 1.05 (0.95 sweet spot) | 0.75 to 0.88 | 1.5 to 1.6 | 1 to 1.3 |
| Tracking | -0.02 to -0.05em | -0.04 to -0.08em | 0 | capitals +0.04 to +0.08em |
| Weight | 400 to 500 (300 for big numerals) | 800 to 900 | 400 or more under 18px | 500 to 600 |

- The H1 is 5 to 6 times the body size.
- Break headlines by hand into 2 or 3 lines on desktop; let them flow on mobile.
- Two families at most, plus an optional mono for code or data. Load only the weights used.
- No stock pairings. Inter, Geist, Manrope, Instrument Serif and the other overused faces in [brand.md](brand.md#overused-defaults-need-a-written-reason) need a written reason in `DESIGN.md`. Script and handwritten faces stay within [their limits](brand.md#script-and-handwritten-fonts).
- Body text: line length 45 to 75 characters, line height 1.5 to 1.65, left aligned. Full rules in [brand.md](brand.md#body-text-rules) and [density.md](density.md).
- `font-variant-numeric: tabular-nums` on changing numbers; `-webkit-font-smoothing: antialiased`.

## Colour

- **Palette:** built by [brand.md](brand.md#1-colour) from this business, checked by `scripts/check-palette.mjs`. One background, one foreground, one or two tinted greys, at most one accent. The accent appears on no more than three element types (button fill, a dot, a glyph). Monochrome plus strong media wins most often.
- **Hierarchy from a few measured steps, not new colours:** `text` and `text-muted` from the neutral ramp, each passing its contrast pair (body Lc 75, other text Lc 60). Opacity only for decoration; dividers at 10 to 20% of the foreground, input borders at 3:1.
- **The page background matches the media's edge colour,** so heroes need no overlay and never flash.
- **Near-blacks and off-whites tinted toward the brand hue:** dark surfaces at OKLCH lightness 0.14 to 0.20, papers at 0.97 to 0.99, chroma 0.004 to 0.02. Not pure black for large areas.
- Define tokens in `oklch()` (`--fg: oklch(0.98 0.008 80)`). Transparency with `color-mix(in oklch, var(--fg) 60%, transparent)` or Tailwind v4 opacity modifiers. Gradients always `in oklch shorter hue` (switch to `in oklab` only when the oklch path passes through an unwanted hue). Theme the text selection colour.
- **Banned by default:** purple to indigo gradients, glow orbs, blobs, a radial gradient as "the visual", heavy drop shadows.

## Surfaces and components

- **One material reused everywhere** (frosted, paper, ink, metal: whatever suits the business): nav, chips, cards, secondary buttons. Glass is one deliberate surface at most (a booking or search card over a photo hero), never a default on every element.
- **Buttons are pills.** Primary solid and inverse (white on dark, black on light), 14px, weight 500, padding 10 to 12px by 20 to 32px. An arrow in a small contrasting circle that nudges 2px or turns -45deg on hover. Tech brands may use a crisp 6 to 7px radius instead.
- **Consistent radii:** pills for actions, 20 to 40px for cards.
- **Credibility micro-components:** 2 to 4 real, sourced stats, a logo strip at 40 to 50% opacity with edge fade (real clients only), three overlapping avatars with one line (only with real customers who agreed). An announcement badge only when there is real news, never as a default kicker above the H1.
- **Grain:** an SVG noise layer at 0.04 to 0.15 opacity on top, `pointer-events: none`. It ties video and UI together and kills banding.

## Motion values

- **Entrance order:** nav, H1, sub line, button, secondary strip. No eyebrow by default: every reviewer skill flags a label above the heading as a generated-site tell. Add one only when it carries real information (a date, a place, a status) and write the reason in `DESIGN.md`. Steps 0.1 to 0.2s apart, all done by about 1.5s. Base move: opacity 0 to 1 and 20 to 30px rise, optional blur 10px to 0. Duration 0.6 to 1.1s.
- **Easing:** the named tokens in [motion.md](motion.md#easing-tokens): `--ease-entrance` for entrances, `--ease-ui` for micro-interactions, `--ease-sheet` for sheets and drawers, `--ease-move` for on-screen moves, `ease` for hover colour, linear only for marquees. The old state-change curve `cubic-bezier(0.4,0,0.2,1)` is retired. The spring pop `cubic-bezier(.34,1.56,.64,1)` is for press feedback only, never entrances.
- **One headline treatment per page:** per-word blur-in (100ms stagger), masked line rise, per-character slide (30ms), typewriter or scramble.
- **Scroll reveals only where motion means something:** a group entering, an image unmasking, a stat band. Once, at 10 to 25% in view, 20 to 40px rise, 0.6 to 0.9s, 60 to 80ms stagger capped after six items. Plain text sections simply appear.
- **Hovers stay small:** scale up to 1.05, 150 to 300ms, `:active` scale 0.97.
- **Not animated:** backgrounds, decorative layers, pulsing blobs, shimmer on headlines. The media is the ambient motion.
- **Fail safe:** the rest state is visible. Hidden start states are set from JavaScript (`gsap.from` or `autoAlpha` inside `useGSAP`, or CSS scoped under a `.js` class), never `opacity: 0` in static CSS. If JavaScript fails, nothing stays invisible.

## Copy shape

- **Headline:** 3 to 9 words over 2 or 3 lines. A two-beat statement, a contrast pair or a three-word staccato. Emphasis with italic serif or muted colour, never bold.
- **Sub line:** 1 or 2 sentences, 15 to 30 words, a concrete benefit.
- **Nav:** 3 to 5 links of one or two words. Warm labels beat defaults (Work, Studio, Menu, Visit).
- **Buttons:** 2 or 3 words, verb first. Repeat the primary label in the nav.
- **Brand texture in microcopy:** live local time, coordinates, "Open now" with a dot, index numbers.

## Failure modes

| Failure | Guard |
|---|---|
| White flash on load | `html, body { background }` is the first CSS rule; media fades in on `loadeddata` |
| Visible video loop seam | Boomerang, crossfade or loopable footage |
| Text unreadable over video | Footage with an empty zone, bottom fade to background, soft text shadow (never a flat 50% black wash) |
| Mobile `100vh` clipping | `height: 100dvh`; safe-area insets |
| Layout shift | Reserved media aspect ratios; fixed height for rotating text |
| Desktop-only effects on touch | Turn off hover and cursor effects under 1024px or on `(hover: none)` |
| Horizontal scroll | `overflow-x: clip` on the root |
| Menu leaves page scrollable | Lock body scroll; close on link, Esc and resize |

Working code for 58 of these effects: the `references/techniques/` folder of the MotionSites Web Builder skill (see [resources.md](resources.md)).

## Rules adopted from other skills

Checked against our rules and kept because they hold for every site:

- **Nested radius:** when a shape sits inside another with a gap under 32px, inner radius = outer radius minus gap (skip if the result is 2px or less).
- **No orphans:** `text-wrap: balance` on headings, `text-wrap: pretty` on body text (an extra: Firefox ignores it). Break hero lines where the thought breaks, never mid-phrase.
- **Hero measure:** headline and subheading capped near 680px wide (or about 20 to 28 characters a line for display sizes).
- **Snap to the scale:** every size, space and radius comes from the token scale. No one-off values such as `text-[19px]`.
- **Borders all the way round or not at all** on cards.
- **Every state designed:** hover, focus, active, disabled, loading, empty, error and success.
- **Real content:** real names, prices, times and photos of this business, never lorem or generic stock UI.

## Final polish pass

Run on every page before each review round, after `charles-unslop` and with `charles-polish`. The visual reviewer checks each line.

- **One grey temperature.** Every grey, border, shadow and muted text tint leans the same way (all warm or all cool, toward the brand hue). A neutral grey next to a tinted one reads as a mistake.
- **Button text never wraps.** `white-space: nowrap` on button labels; check at 320px. If a label does not fit, shorten it or let the button go full width.
- **Overlapping items fade as one group.** When stacked elements fade (a card and its badge, an image and its caption), fade their shared parent, not each child, or the overlap shows through as a darker patch.
- **No thin weights on small text.** Nothing under weight 400 on text under 18px.
- **Urgency in words, not colour alone.** "Only 3 tables left tonight", not just a red number. Colour supports the words for people who cannot see it.
- **Tinted shadows on colour.** On a coloured background, shadows use a darker shade of that surface colour (`color-mix(in oklch, var(--surface) 70%, black)`), never neutral grey or black.
- **Image swaps never flash.** Call `await img.decode()` (or wait for `load`) on the new image before swapping. Keep the old one on screen until the new one is ready. The background never shows between them.
- **Slashed zero in codes.** `font-variant-numeric: slashed-zero` on booking codes, order numbers, reference codes and anything a person types back.
- **Share and search basics.** Every page has a `<title>`, a meta description and a share preview: `og:image` at 1200x630 plus `og:title`, `og:description` and `twitter:card` set to `summary_large_image`. The QA auditor reads them on every page.

