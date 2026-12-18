# Section fit: how each section sits on the screen

A section can be beautiful in a full-page screenshot and still fail on a real screen: the button sits under the fold, a heading hangs alone at the bottom with its content one swipe away, a pinned panel is taller than the phone, a face is cropped off. These rules decide how every section sits inside the viewport at every size. `scripts/check-layout.mjs` measures the hard ones; the visual reviewer judges the rest with the rubric at the end.

Research and sources: [section_viewport_fit.md](../research/notes/section_viewport_fit.md). Eye-tracking (NN/g) found 57% of viewing time above the fold and 74% in the first two screens; a full-screen hero with no hint of more made 6 of 8 people miss the rest of the page. All numbers below marked "default" are our own thresholds for a machine check: tune them, but do not drop them.

## Sizes we test

Chromium at 13 sizes: 320x640, 344x882 (foldable cover screen), 360x780, 375x812, 390x844, 414x896, 844x390 (phone landscape), 768x1024, 1024x768, 1280x800, 1366x657 (short laptop: 1366x768 minus browser bars), 1440x900 and 1920x1080. The short laptop is where most "button below the fold" bugs appear; the foldable catches what 360 hides.

## First screen

At every size, after fonts load and the entrance finishes (or with reduced motion on), the first screen shows:

| Item | Phone portrait | Landscape phone | Tablet and desktop |
|---|---|---|---|
| Logo or brand | Required | Required | Required |
| Headline, every line | Required | Required | Required |
| One line on what it is and for whom | Required | May be cut | Required |
| Main action, fully visible with its padding and not covered | Required | Required | Required |
| A hint that more follows (the next section peeking, cut-off content or a labelled scroll cue) | Required | Nice to have | Required |
| Hero media | Optional, may crop | Optional, may hide | Expected |

Mark the main action `data-primary-cta`. The checker fails the page if it is not fully inside the first screen or if something (a cookie bar, a chat bubble) covers it.

## Hero height

- `min-height: 100svh` only when the content is sure to fit; otherwise content height with generous padding.
- Phones in portrait: `min-height: min(100svh, 56rem)` with the content anchored so the main action sits in the top 85%.
- Desktop: `min-height: clamp(36rem, 85svh, 60rem)`, which leaves 8 to 15% of the screen for the next section to peek in. A true full-screen hero is allowed only with a visible cue at the bottom of the first screen.
- Under 500px tall (`@media (max-height: 500px)`, landscape phones): drop the full-height rule, shrink the headline step, hide decorative media or put it beside the text.
- Never `height: 100vh` with `overflow: hidden` on a hero: content that does not fit is cut off with no way to reach it.
- Past about 1000px of hero height, content floats in empty space: anchor the group top or bottom, never centred in a huge box.
- Headline lines: phones 2 to 3 (4 is the limit), landscape phones 1 to 2 (3 is the limit), desktop 1 to 2 (3 is the limit). `text-wrap: balance`; no single word alone on the last line at display sizes.

## Headings and the fold

- A heading never rests alone at the bottom of the screen. At any resting position (the first screen, a section top, the end of a pin, an anchor target), a heading whose top sits in the bottom 15% of the screen while its content starts below the fold is flagged. Fix: move the heading into the content block that follows, cut the gap above the content, or change the section padding so the heading lands higher.
- Heading block (eyebrow, heading, intro) at most 45% of the screen height on phones and 35% on desktop. Heading bottom plus 120px of its first content fits in one screen under the sticky header.
- Keep heading and content in one element so they reveal together.

## Pinned and scroll-driven sections

- Pinned content fits the screen at every size: at most 85% of the usable height is better, 100% is the limit. Taller fails: part of it can never be seen while it is stuck.
- Pin length 1 to 2.5 screens of scroll; never more than 4. Pins at most a third of the page's total scroll.
- Under 500px tall and in landscape phones the pin switches off and the steps stack (`gsap.matchMedia()` with a height condition). Under reduced motion every step shows in order.
- Sideways galleries driven by vertical scroll become a native swipe row or a stack on phones ([responsive.md](responsive.md)).
- Never pin conversion content (forms, prices, the main action).

## Sticky and fixed UI

- Everything stuck to the screen (header, bottom bar, cookie bar, banners) covers at most about a fifth of the screen height together. The checker fails above 22%.
- Header: at most 8% of the screen height on phones (56 to 64px); in landscape it hides on scroll down or stays under 48px.
- `scroll-padding-top` equals the header height so anchor targets and focused fields are never hidden under it (WCAG 2.4.11).
- Hide sticky bottom bars and chat bubbles while a form field has focus.

## Focal points: `data-focal` and `data-safe`

Every cropped image or video declares what must stay visible:

- `data-focal="x% y%"`: the point to keep in view. Set `object-position` from it, per breakpoint if the crop changes.
- `data-safe="x y w h"`: a rectangle in percent of the source (a face, the product, a logo) that must be fully visible at every size. The checker computes what `object-fit` and `object-position` show, including any clipping parent. It fails the page if any part of the rectangle is cropped.
- Text over media never covers the safe rectangle. It reaches 4.5:1 (3:1 for large display text) against the darkest or lightest 10% of pixels behind it.
- When one crop cannot serve both shapes, use `<picture>` with a portrait source for phones (4:5) and a wide one for desktop (16:9 or 21:9).

## Density per screen

- Every resting screen after the hero shows real content (a heading with text, an image or data) and at most about three distinct ideas.
- A screen of only empty space or only a divider line is a defect: it reads as the end of the page.
- Section padding `clamp(48px, 8svh, 160px)`. Empty gap between sections at most 40% of the screen on phones and 35% on desktop.
- Statement, quote and call-to-action bands fit in one screen; feature rows show their heading and first row together; deep dives may run tall with a landmark (subheading, image, number) at least every screen.
- Cards per row: one on phones (or two small tiles at least 150px wide), two on tablets, three on laptops, three or four inside the container on large screens. Show 10 to 20% of the next card in a phone rail.
- Full height is a choice per section, never a global default.

## Three levels

| Check | Better | Acceptable | Defect |
|---|---|---|---|
| Main action on the first screen | Bottom edge in the top 75% | Fully visible above the fold and any bar | Any part below the fold or covered |
| Hint of more on the first screen | Next section peeks 5 to 15% | Labelled or moving scroll cue | Hero edge on the fold with no cue |
| Hero at 844x390 and 1366x657 | Everything fits | Scroll needed only for media | Headline or main action cut off |
| Headline visible on first paint | At once or within 600ms | Animated in under 1.2s | Hidden until scroll or with reduced motion |
| Heading at a resting position | Top half of the screen | Bottom 20% with 120px of content visible | Bottom 15% with its content below the fold |
| Heading block height | Up to 35% desktop, 45% phone | Up to 55% | Over 55% |
| Pinned content height | Up to 85% of the usable height | Up to 100% | Taller than the screen |
| Pin length | 1 to 2.5 screens | Up to 4 | Over 4, or swipes that change nothing |
| Pins on short screens | Off, steps stacked | Reduced and fits | On and cut off |
| Sticky and fixed UI together | Up to 15% | Up to 22% | Over 22% |
| Focal rectangle | Whole, with margin | Whole | Any part cropped |
| Text over media | 7:1 or more | 4.5:1 (3:1 large) | Lower |
| Gap between sections | Up to 25% of the screen | Up to 40% phone, 35% desktop | Larger, or an empty resting screen |
| Section forced to full height | Content height | Full height that fits | Full height with clipped content |

## What the checker measures

`node scripts/check-layout.mjs <url> <paths>` at all 13 sizes:

- main action not fully inside the first screen or covered (fail);
- heading in the bottom 15% of the screen with its content below the fold, at the first screen and at each section top (warning);
- pinned or sticky content taller than the screen (fail);
- sticky and fixed bars covering more than 22% of the screen height (fail);
- a `data-safe` rectangle cropped by its frame (fail);
- one screenshot per section at 390x844, 1440x900 and 1366x657 in `review/layout/sections/`, taken with the section top under the header.

Mark sections with `data-section="name"`; without it the checker uses the direct children of `main`.

## Vision rubric per section

The visual reviewer opens every file in `review/layout/sections/` and scores each section PASS, WEAK or FAIL on:

1. **Purpose:** what the section says is clear in five seconds (name it in under ten words).
2. **Fit:** no text, button, face or product cut by the screen edge, the header or another element.
3. **Heading and content:** the heading shows with the start of its content.
4. **Continuation:** the bottom of the screen shows that more follows.
5. **Hierarchy:** one clear focal point; the main action is obvious where one is expected.
6. **Legibility:** all text reads against its background, over images and video too.
7. **Density:** not an empty screen, not more than three competing ideas.
8. **Media crop:** faces, products and logos whole and not under text.
9. **Device fit:** designed for this screen, not a desktop squeezed or a phone stretched.
10. **Craft:** nothing broken, misaligned, overlapping or unfinished.

A FAIL on 2, 3, 6 or 8 makes the section a defect. Give at most three fixes per section, each as a concrete CSS or content change. The measured checks decide fit and contrast; the reviewer decides hierarchy and density.
