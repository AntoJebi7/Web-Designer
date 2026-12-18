# Section and viewport fit: rules, thresholds and automated checks

Research notes, December 2026. Scope: how each section of an animated marketing site should sit inside the viewport on every device, what counts as good, acceptable or a defect, and how an automated Playwright reviewer plus a vision model can check it at 11 viewports.

Source tags:
- (primary) = read directly from the source named, this session.
- (primary, known) = official documentation or specification that is stable and widely cited; not re-fetched this session, verify the exact wording before quoting.
- (secondary) = blog, vendor or community claim; treat as guidance.
- (playbook default) = a threshold chosen for this playbook so a machine can check it. Not a research finding. Tune after real use.

Target viewports: 320x640, 360x780, 375x812, 390x844, 414x896, 844x390 (landscape phone), 768x1024, 1024x768, 1280x800, 1440x900, 1920x1080.

---

## 0. Evidence base

### 0.1 Fold and scrolling

NN/g "Scrolling and Attention" (2018 eyetracking, 120 participants, 130,000+ fixations on 1920x1080) (primary):
- 57% of page viewing time was above the fold. 74% was in the first two screenfuls. The second screenful got about 17%. The remaining 26% was a long tail.
- 2010 figure was 80% above the fold. The "sharp decrease in attention following the fold" pattern is unchanged.
- 81% of viewing time falls in the first three screenfuls. People "rarely go beyond the third screenful".
- Within the first screen, more than 65% of viewing time is in the top half of the viewport.
- Recommendations quoted: "Keep major CTAs above the fold." "Beware of false floors, which are increasingly common with modern minimalist designs ... Include signifiers (such as cut-off text) to tell people that there is content below the fold."
- Their note on density: "page designs definitely tend to be too sparse now". Larger screens did not reduce scrolling because designers spread content further apart.

NN/g "The Illusion of Completeness" (2016, updated 2019) (primary):
- Definition: visible content appears complete when more exists off screen. Treated as "a serious usability failure".
- Full-screen hero case: 6 of 8 users did not realise they could scroll a page with a full-screen autoplaying hero video and one call to action; all clicked the visible button.
- Causes listed: large hero images or video with no cue; distinct full-width horizontal lines; expansive white space between sections; ads or interruptions at natural end points.
- Fixes listed: "Avoid full-screen hero content" or make sure additional content "peeks above the fold"; be careful with contrasting lines or vast white space; for carousels show content bleeding off screen, slide counts and obvious arrows; "Crucial information does not belong in a carousel"; test on many devices.
- Horizontal scrolling on desktop is not expected and needs strong cues.

Baymard (secondary for this session, could not retrieve a primary page): their homepage and mobile research repeatedly reports "false floor" or "illusion of completeness" problems on mobile homepages where a full-width banner or a section boundary lands exactly on the fold, and recommends that some content visibly continues past the bottom edge. Treat as consistent with NN/g; cite NN/g as the primary source.

Takeaway for the playbook: the first screen must carry the offer and the main action, and the bottom edge of every resting screen must show that more follows.

### 0.2 Viewport units and browser chrome

- CSS Values 4 viewport units (primary, known): `svh` = small viewport (browser toolbars expanded), `lvh` = large viewport (toolbars retracted), `dvh` = dynamic (changes as toolbars move). Supported in all major engines since 2022 to 2023 (Safari 15.4, Chrome 108, Firefox 101).
- Rule: size the hero with `svh` so the call to action is never hidden behind an expanded toolbar. Avoid `dvh` for large blocks because it changes while the person scrolls and causes layout jumps and re-layout of pinned triggers. Plain `vh` on mobile equals `lvh`, so a `100vh` hero is taller than the visible area on first load: the bottom strip (often where the CTA or scroll cue sits) is hidden behind the toolbar. This is the single most common phone hero defect.

### 0.3 On-screen keyboard (primary: Chrome for Developers "viewport resize behavior")

- Since Chrome 108, Chrome on Android resizes only the visual viewport when the keyboard opens, matching Safari on iOS. Viewport units stay stable; `position: fixed` elements stay put and can be covered by the keyboard.
- Opt-in via the viewport meta `interactive-widget` key: `resizes-visual` (default), `resizes-content` (layout viewport shrinks, so `dvh` and fixed elements follow the keyboard), `overlays-content` (nothing resizes; use with the VirtualKeyboard API and `env(keyboard-inset-height)`).
- Firefox on Android and Firefox on iOS historically resized both viewports (same source). Test at least one form in Firefox Android.

### 0.4 Safe areas and edge-to-edge (primary, search excerpt of Chrome for Developers "edge-to-edge migration guide")

- Chrome on Android now draws edge to edge when the page opts in with `viewport-fit=cover`. Content behind the gesture bar must be padded with `env(safe-area-inset-bottom)`.
- For fixed bottom bars the guide recommends combining `safe-area-max-inset-bottom` (the largest value the inset will reach) with `safe-area-inset-bottom` (which animates as the browser chin moves), because padding with the dynamic value alone performs worse.
- iOS: notch and Dynamic Island insets in landscape put `safe-area-inset-left/right` around 44 to 59 px (secondary). Landscape phones are where most safe-area defects appear.

### 0.5 Accessibility constraints that bind layout (primary, known: WCAG 2.2)

- 1.4.10 Reflow: no two-dimensional scrolling at 320 CSS px wide; for horizontal-scrolling content, at 256 CSS px tall. 256 px tall is shorter than any phone in landscape, so pinned sections must survive very short viewports (zoomed desktop counts).
- 2.4.11 Focus Not Obscured (Minimum, AA): a focused element must not be entirely hidden by author content such as sticky headers, cookie bars or chat widgets. Fix with `scroll-padding-top` equal to the header height.
- 2.5.8 Target Size (Minimum, AA): 24x24 CSS px. Platform guidance is 44 pt (Apple) and 48 dp (Android) (primary, known).
- 2.2.2 Pause, Stop, Hide: auto-moving carousels or marquees over 5 s need a pause control.
- 1.4.3 and 1.4.11: text contrast 4.5:1 (3:1 for large text), applies to text over images and video too.
- 2.3.3 and `prefers-reduced-motion`: pinned and scrubbed sections need a static fallback that still fits the viewport.

### 0.6 Real-world screen heights (secondary, verify against current StatCounter data)

- Common laptop CSS viewports are 1366x768, 1536x864 (1920x1080 at 125% Windows scaling) and 1280x720 or 1280x800. After browser chrome (tabs, address bar, bookmarks bar, Windows taskbar) the usable height is roughly 600 to 700 px. 1366x768 gives about 1366x630 to 660. 1280x720 gives about 1280x580 to 600.
- The list of 11 target viewports does not include a short laptop. Recommendation for the playbook owner (not changed here): add 1366x657 or 1280x600 as a 12th "short laptop" viewport. Many hero and pin defects only appear there.
- Foldables (secondary): Galaxy Z Fold cover screens report about 344 to 412 CSS px wide and very tall (around 882 px); open inner screens are near square (around 884x1104 at default zoom on older models). A 344 px wide test would catch problems that 360 hides. The Viewport Segments media features (`horizontal-viewport-segments`, `vertical-viewport-segments`) exist in Chromium for dual-screen and fold-aware layouts (secondary, verify status).

---

## 1. First screen (hero)

### 1.1 What must be visible without scrolling

At every target viewport, with the page loaded, fonts settled and entrance animation finished (or reduced motion on):

| Element | Phone portrait | Landscape phone 844x390 | Tablet and desktop |
|---|---|---|---|
| Brand or logo | Required | Required | Required |
| Headline (all lines) | Required | Required | Required |
| Value line (one sentence saying what it is and for whom) | Required | Acceptable if cut, headline plus CTA must show | Required |
| Primary call to action, fully visible including its padding | Required | Required | Required |
| Hint that more follows (peek of next section, cut-off content, scroll cue) | Required | Nice to have | Required |
| Hero media | Optional, may be cropped | Optional, may be hidden | Expected |
| Secondary CTA | Nice to have | Optional | Expected |

NN/g supports headline, top-priority content and CTA above the fold and a visible continuation signal. The rest of the table is a playbook default.

### 1.2 Hero height rules (playbook default, built on 0.2)

- Use `min-height: 100svh` only when the hero content is guaranteed to fit. Otherwise use content height with generous padding.
- Recommended pattern:
  - `min-height: min(100svh, 56rem)` on phones in portrait, with the content block anchored so the CTA sits in the upper 85%.
  - Desktop: `min-height: clamp(36rem, 85svh, 60rem)`, leaving 8% to 15% of the viewport for a peek of the next section. A true 100% hero is acceptable only when a visible scroll cue or cut-off content sits inside the first screen.
  - Landscape phones and any viewport under 500 px tall (`@media (max-height: 500px)`): drop the full-height rule, use content height, shrink the headline scale, hide decorative media or place it beside the text.
  - Never use `height: 100vh` with `overflow: hidden` on a hero. Content that does not fit is clipped with no scroll.
- Cap on very tall phones and large monitors: past about 1000 px of hero height the content floats in empty space. Use `max-height` on the content group or anchor it top or bottom, not vertically centred in a 1200 px box.

### 1.3 Headline line count (playbook default)

| Viewport class | Better | Acceptable | Defect |
|---|---|---|---|
| Phone portrait (320 to 430 wide) | 2 to 3 lines | 4 lines | 5+ lines, or any single word broken mid-word, or one word alone on the last line at display sizes |
| Landscape phone | 1 to 2 lines | 3 lines | 4+ lines or headline pushes CTA below fold |
| Tablet | 2 to 3 lines | 4 lines | 5+ lines |
| Laptop and desktop | 1 to 2 lines | 3 lines | 4+ lines |

Measure lines as `Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight))`. Use `text-wrap: balance` on headlines (supported in current Chromium, Safari and Firefox, primary known) to avoid single-word last lines.

### 1.4 Hero checks table

| Check | Better | Acceptable | Defect |
|---|---|---|---|
| Primary CTA bottom edge | ≤ 75% of viewport height | ≤ viewport height minus 16 px minus bottom safe area | Any part below the fold, or behind a cookie bar, chat bubble or sticky bottom bar |
| Next-content peek | 5% to 15% of viewport height shows next section or cut-off content | Visible scroll cue (arrow, "scroll", progress line) with motion or label | Hero bottom edge aligns with the fold within ±8 px and no cue: false floor |
| Hero height at 844x390 | Content height, everything fits | Scroll needed only for media | Headline or CTA clipped, or hero uses 100vh with content overflowing |
| Headline legible on first paint | Visible at once or within 600 ms | Animated in under 1.2 s | Hidden until scroll, or invisible on reduced motion |
| Hero at 1280x600 (short laptop) | All required items visible | Value line touches fold | CTA below fold |

---

## 2. Later sections

### 2.1 Should a section fit in one viewport?

No single rule. Use the section's job:

| Section type | Target height (in viewport heights, vh) | Notes |
|---|---|---|
| Statement, quote, single stat, CTA band | 0.4 to 1.0 | Should fit in one screen on every device; if it does not, it is too wordy |
| Feature trio, logo wall, testimonial | 0.6 to 1.2 | Heading plus first row must fit together |
| Product or feature deep dive | 1.0 to 2.5 | Allowed to be tall if it has internal landmarks every ≤ 1 vh (subheading, image, stat) |
| Pinned or scroll-driven story | pin length 1.5 to 4 vh of scroll | Content inside must fit one viewport at every size (see 2.3) |
| Pricing, comparison, FAQ, long form | Any | Natural content height; never force into one screen |
| Footer | Any | Must not create a false end above it |

Defect: a section that is forced to `100vh` or `100svh` while its content is taller, so content is clipped or overlaps the next section. Defect: a "fits in one screen" section (statement, CTA band) that runs past 1.3 vh on phone because of padding alone.

### 2.2 Heading separated from its content by the fold

Two situations matter:
1. Resting positions. Places the page actually stops: the first screen, scroll-snap points, the end of a pinned sequence, anchor-link targets (with `scroll-padding-top`) and the position after a "next" button. At these positions, a heading in the bottom band of the viewport with all its content below the fold is a defect. It reads as a false floor or a dangling heading.
2. Section-top position. When a section's top meets the viewport top (just under the sticky header), the heading, intro line and at least the top of the first content block must be visible together.

Rules (playbook default):
- Heading block (eyebrow, heading, intro) height ≤ 45% of viewport height on phones, ≤ 35% on desktop.
- Heading block bottom plus gap plus 120 px of first content must fit inside one viewport minus sticky header.
- At resting positions: no heading whose top is within the bottom 20% of the viewport (or 160 px, whichever is smaller) while its first content element starts below the fold.
- `break-after: avoid` style intent: keep heading and content in one DOM group so animations reveal them together.

### 2.3 Pinned and scroll-driven sections

Mechanics (primary, known: GSAP ScrollTrigger documentation):
- `pin: true` wraps the element in a pin-spacer whose height equals the pinned element plus the scroll distance (`end - start`) when `pinSpacing` is on.
- Define pin length relative to the viewport, for example `end: () => "+=" + window.innerHeight * 2`, with `invalidateOnRefresh: true` so it recalculates on resize.
- `ScrollTrigger.config({ ignoreMobileResize: true })` stops refreshes when the mobile toolbar shows or hides. `ScrollTrigger.normalizeScroll(true)` can stop address-bar jumps on iOS but changes scroll feel; use only if needed.
- `gsap.matchMedia()` lets the build switch off or simplify pins by width, height and `prefers-reduced-motion`.
- CSS scroll-driven animations (`animation-timeline: scroll()` / `view()`) shipped in Chromium 115 and Safari 26; Firefox support was behind a flag at last check (secondary, verify). Use as progressive enhancement with a static layout fallback.

Rules (playbook default):

| Check | Better | Acceptable | Defect |
|---|---|---|---|
| Pinned content height vs available height (viewport minus sticky header minus 2 x 16 px) | ≤ 85% | ≤ 100% | > 100% at any target size: something is cut off while pinned and cannot be reached |
| Pin scroll length per pinned section | 1 to 2.5 vh | up to 4 vh | > 4 vh, or a "scroll trap" where 3 or more swipes change nothing visible |
| Total pinned length on page | ≤ 30% of total scroll | ≤ 50% | > 50%, the page feels scroll-jacked |
| Behaviour under 500 px tall or 844x390 | Pin off, stacked static layout | Pin on with reduced content that fits | Pin on and clipped |
| Reduced motion | Static, all steps visible in order | Crossfade steps | Pinned content frozen mid-step or empty |
| Horizontal-scroll pinned gallery on phones | Converted to vertical stack or native swipe row | Pinned horizontal with progress indicator | Pinned horizontal with no cue, items cut at both edges |

### 2.4 Sticky headers

| Check | Better | Acceptable | Defect |
|---|---|---|---|
| Header height, phone portrait | ≤ 8% of vh (about 56 to 64 px) | ≤ 12% | > 15% |
| Header height, landscape phone | Hides on scroll down, shows on scroll up | ≤ 48 px fixed | > 15% of vh fixed |
| Overlap with anchored section headings | `scroll-padding-top` set, heading clears header by ≥ 8 px | Heading touches header | Heading or focused element hidden under header (WCAG 2.4.11) |
| Header plus any sticky bottom bar plus cookie bar | Combined ≤ 20% of vh | ≤ 25% | > 25%; content window too small to read |

### 2.5 Carousels and horizontal rows on phones

- Show 10% to 20% of the next card at the right edge (NN/g: content "bleeding off screen"). Use `scroll-snap-type: x mandatory` with `scroll-padding-inline` equal to page gutter.
- No autoplay, or a visible pause control (WCAG 2.2.2).
- Never put content needed to decide (price, key claim) only in a carousel (NN/g).
- Defect: horizontal row causes page-level horizontal scroll (document `scrollWidth > clientWidth`). Defect: cards cut at both edges with no snap. Defect: arrows only on hover.

### 2.6 Images and media cropping

- `object-fit: cover` plus `object-position` from a declared focal point. Art direction with `<picture>` and `media` queries per orientation and width when the crop must change (portrait 4:5 for phones, landscape 16:9 or 21:9 for desktop).
- Focal-point convention for this playbook (playbook default):
  - `data-focal="x% y%"`: the point that must stay visible, used to set `object-position`.
  - `data-safe="x y w h"` in percent of the source image: a rectangle (face, product, logo) that must be fully visible at every size.
  - The checker computes the visible window of the source under `object-fit: cover` and asserts the safe rectangle sits inside it with a 4% margin.
- Text over media: overlay or scrim so text reaches 4.5:1 (3:1 for large display text) against the worst 10% of pixels behind the text box. Keep text away from the declared safe rectangle (no headline over faces).
- Video heroes: provide a poster; on `prefers-reduced-motion` or Save-Data show the poster.

### 2.7 Cards per row and density

| Viewport | Better | Acceptable | Defect |
|---|---|---|---|
| 320 to 430 wide | 1 per row (or 2 for small icon tiles ≥ 150 px wide) | 1.15 peek carousel | 2+ text cards with body text below 14 px or columns under 140 px |
| 768 portrait | 2 per row | 3 small tiles | 4+ text cards |
| 1024 to 1440 | 3 per row | 4 | 5+ text cards, or a lone orphan card on the last row with no intent |
| 1920 | 3 to 4 inside a max-width container | 5 small tiles | Cards stretched to fill 1920 px with line length > 90 characters |

Density per screen (playbook default, guided by NN/g "too sparse" remark): every resting screen after the hero should show at least one piece of real content (heading plus text, image, data) and no more than about 3 distinct ideas. A screen of only empty space or only a divider line is a defect (false floor risk).

### 2.8 Whitespace and rhythm

- Section vertical padding: `clamp(48px, 8svh, 160px)` top and bottom (playbook default).
- Gap between the last content of one section and the first content of the next should be ≤ 40% of vh on phones and ≤ 35% on desktop. Larger gaps act as false floors (NN/g).
- Rhythm: alternate density and visual weight (dense, airy, dense). Alternate media side on split sections at desktop; on phones keep a consistent order (media then text, or text then media) rather than alternating, because alternation is invisible in one column.
- Avoid full-width high-contrast horizontal rules between sections (NN/g false floor cause).

---

## 3. Device differences

| Device class | What changes | Rules |
|---|---|---|
| Small phone 320x640 | Least space; 100vh hero covers everything | Smaller type scale, content-height hero, no two-column anything, gutters 16 px |
| Standard phones 360 to 414 wide, 780 to 896 tall | Tall aspect (19.5:9); vertical centring leaves big gaps | Anchor hero content to the top third or bottom third, not dead centre |
| Landscape phone 844x390 | Only about 300 to 340 px usable height after chrome; notch insets left and right | Content-height hero, header ≤ 48 px or hiding, pins off, safe-area insets on left and right |
| Tablet portrait 768x1024 | Phone layout stretched looks empty; desktop layout cramped | 2-column grids, max text width 65ch, hero may be full height |
| Tablet landscape and small laptop 1024x768 | Short; header plus hero often too tall | Treat like a short laptop: CTA must be above 640 px |
| Short laptop 1280x600 to 1366x660 (add as test) | Most common "CTA below fold" failure | Hero min-height capped, no 100vh hero with large media above headline |
| Laptop 1280x800, 1440x900 | Baseline desktop | Standard rules |
| Large desktop 1920x1080 | Wide lines, sparse look | Content container 1200 to 1440 px; text measure 45 to 75 characters; media may go full bleed |
| Ultra-wide 2560+ | Layouts stretch | Max container width holds; full-bleed backgrounds allowed; never stretch text or grids edge to edge |
| Foldables | Very narrow cover screen, near-square inner screen | Test 344 px wide; inner screen behaves like a small tablet |

Keyboard opening on forms:
- Keep `interactive-widget` at default (`resizes-visual`) unless the form needs fixed elements above the keyboard; then use `resizes-content` and test.
- On focus, call `el.scrollIntoView({ block: "center" })` after the `visualViewport` resize event, so the field is not hidden.
- Hide fixed bottom CTAs and chat bubbles while an input has focus.
- Defect: focused input or its error message hidden by the keyboard or a sticky bar.

Browser UI chrome:
- iOS Safari bottom toolbar and Android Chrome top bar both change visible height while scrolling. Design with `svh` for anything that must be visible on first load.
- Safari 26 on iOS uses a smaller floating toolbar over page content (secondary, verify); bottom-anchored elements need `env(safe-area-inset-bottom)`.

---

## 4. Master check table (three levels)

All numbers are playbook defaults unless a source is named. vh = viewport height of the test viewport. "Usable height" = vh minus sticky header height minus fixed bottom bars.

| ID | Check | Better | Acceptable | Defect |
|---|---|---|---|---|
| H1 | Headline fully visible on first screen | Yes, top half of viewport | Yes | No |
| H2 | Primary CTA fully visible on first screen | Bottom ≤ 0.75 vh | Bottom ≤ vh - 16 px - safe area | Any part below fold or covered |
| H3 | Value line visible on first screen | Yes | Cut only at 844x390 | Missing at any portrait size |
| H4 | Continuation cue | Peek 5% to 15% vh | Explicit scroll cue | Hero edge on fold ±8 px, no cue (NN/g false floor) |
| H5 | Headline lines | See 1.3 | See 1.3 | See 1.3 |
| H6 | Hero uses `vh` (not `svh`) for full height on phones | No | Uses `dvh` | Uses `100vh` and CTA is in the bottom 12% |
| S1 | Section height (statement, CTA band) | ≤ 1.0 vh | ≤ 1.3 vh | > 1.3 vh, or clipped |
| S2 | Tall section internal landmarks | Every ≤ 0.8 vh | Every ≤ 1.0 vh | A stretch > 1.2 vh with no heading, image or data |
| S3 | Heading block height | ≤ 35% vh (desktop), ≤ 45% (phone) | ≤ 55% | > 55% or heading block alone exceeds usable height |
| S4 | Heading orphan at resting positions | None | Heading in bottom 20% with ≥ 120 px content visible | Heading in bottom 20% (or within 160 px) with no content visible below it |
| S5 | Fixed-height section overflow | None | Overflow hidden only on decorative layers | Text or controls clipped (`scrollHeight > clientHeight + 2` with overflow hidden) |
| P1 | Pinned content vs usable height | ≤ 85% | ≤ 100% | > 100% |
| P2 | Pin length | 1 to 2.5 vh | ≤ 4 vh | > 4 vh |
| P3 | Pins on short viewports (≤ 500 px tall) | Off | Reduced and fits | On and clipped |
| P4 | Reduced motion | Static, complete | Simplified | Broken or blank |
| T1 | Sticky header share of vh | ≤ 8% | ≤ 12% | > 15% |
| T2 | Elements hidden under sticky header at anchor targets | None | Touching | Overlap > 4 px |
| T3 | Combined fixed overlays | ≤ 20% vh | ≤ 25% | > 25% |
| M1 | Focal safe rectangle visible | 100% with margin | 100% | Any part cropped |
| M2 | Text over media contrast | ≥ 7:1 | 4.5:1 (3:1 large) | Below (WCAG 1.4.3) |
| M3 | Text over safe rectangle (faces, product) | None | Touches edge | Overlaps |
| C1 | Page horizontal overflow | None | None | `scrollWidth > clientWidth` (WCAG 1.4.10 at 320) |
| C2 | Carousel peek on phones | 10% to 20% | Arrows plus counter | No cue |
| C3 | Cards per row | See 2.7 | See 2.7 | See 2.7 |
| C4 | Text line length | 45 to 75 characters | ≤ 85 | > 90 |
| W1 | Empty gap between sections | ≤ 25% vh | ≤ 40% vh (phone), 35% (desktop) | Larger, or a resting screen with no content |
| W2 | Tap targets | ≥ 44 px | ≥ 24 px (WCAG 2.5.8) | < 24 px |
| K1 | Focused input visible with keyboard open | Centred | Visible | Hidden |
| A1 | Safe areas at 844x390 | Content clear of notch and home bar | Decoration under notch only | Text or controls under notch or home indicator |

---

## 5. Automation (Playwright)

### 5.1 Setup

- Run each of the 11 viewports (plus 1280x600 recommended) with `isMobile` and `hasTouch` for phones and tablets and a matching `deviceScaleFactor` (2 or 3 for phones).
- Disable or drive smooth-scroll libraries. With Lenis use `lenis.scrollTo(y, { immediate: true })`; otherwise `window.scrollTo(0, y)` then wait two animation frames.
- After load: `await document.fonts.ready`, wait for `ScrollTrigger.refresh()` if GSAP is present, then wait for network idle and 1 s for entrance animations.
- Run twice: normal motion and `reducedMotion: "reduce"`.
- Playwright cannot emulate mobile browser toolbars. Emulate them by testing at `svh`-equivalent heights: a phone test at 390x844 should also run at 390x(844 - 100) to approximate the expanded toolbar state (playbook default). Real-device runs (BrowserStack, LambdaTest or a physical iPhone and Android) remain needed for toolbar, keyboard and safe-area checks.

### 5.2 Section discovery

Convention: every top-level section carries `data-section="name"` and optional `data-kind="hero|statement|features|pinned|pricing|faq|cta|footer"`. Fallback: direct children of `main`. For GSAP pins, measure the `.pin-spacer` parent.

### 5.3 Measurement script (run in `page.evaluate`)

```js
(() => {
  const vh = window.innerHeight, vw = window.innerWidth;
  const header = document.querySelector('[data-sticky-header], header');
  const hs = header ? getComputedStyle(header) : null;
  const headerH = header && (hs.position === 'fixed' || hs.position === 'sticky')
    ? header.getBoundingClientRect().height : 0;
  const usable = vh - headerH;
  const out = { vw, vh, headerH, headerShare: headerH / vh,
    hOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    sections: [] };
  document.querySelectorAll('[data-section]').forEach(sec => {
    const box = (sec.closest('.pin-spacer') || sec).getBoundingClientRect();
    const inner = sec.getBoundingClientRect();
    const heading = sec.querySelector('h1,h2,h3');
    const lh = heading ? parseFloat(getComputedStyle(heading).lineHeight) : 0;
    const cs = getComputedStyle(sec);
    out.sections.push({
      name: sec.dataset.section, kind: sec.dataset.kind || null,
      top: box.top + scrollY, heightVh: box.height / vh,
      pinned: !!sec.closest('.pin-spacer'),
      pinnedFits: inner.height <= usable - 32,
      clipped: /(hidden|clip)/.test(cs.overflowY) && sec.scrollHeight > sec.clientHeight + 2,
      headingLines: heading && lh ? Math.round(heading.getBoundingClientRect().height / lh) : null,
    });
  });
  return out;
})();
```

### 5.4 Specific detectors

- Main action outside first screen: at scrollY 0 find `[data-cta="primary"]`; defect if `rect.bottom > vh - 16` or `rect.top < headerH`, or if `document.elementFromPoint` at its centre returns a different element (covered by cookie bar or chat bubble).
- False floor at first screen: find the first element after the hero with real content; pass if its top is between `0.85 vh` and `vh - 8`, or if a `[data-scroll-cue]` is visible. Also flag if the hero's bottom is within ±8 px of `vh` and no cue exists.
- Heading orphan: for each resting position (0, each snap point from elements with `scroll-snap-align`, each `[data-section]` top minus header, each pin end), scroll there and for every `h2,h3` in view check: `h.top > vh * 0.8 || vh - h.bottom < 160`, and next content sibling `top >= vh`. Report as S4 defect.
- Section top check: scroll each section so its top sits at `headerH`; screenshot; assert heading block bottom plus 120 px ≤ vh.
- Natural reading position: scroll so the section's heading sits at 25% of vh (where eyes rest per NN/g top-half finding); screenshot. This is the image the vision reviewer judges.
- Pinned content too tall: for each pinned section, scroll to `start + 1` px and to the middle and end of its pin range; assert the pinned element's `getBoundingClientRect()` lies within `[headerH, vh]` and that no descendant with text has `rect.bottom > vh` or `rect.top < headerH`.
- Sticky header overlap: for each `[id]` target, run `location.hash = id`, wait, assert target `rect.top >= headerH + 4`. Tab through focusable elements and assert each focused element is not fully covered (WCAG 2.4.11).
- Media focal crop: for each `img[data-safe], video[data-safe]` with `object-fit: cover`, compute scale `s = max(boxW / natW, boxH / natH)`, visible source window from `object-position`, and test the safe rectangle against it. Report the percentage cropped.
- Text over media contrast: screenshot the text box with the text hidden (`color: transparent`), take the 10th percentile luminance pixels, compute contrast against the text colour.
- Horizontal overflow: also list offending elements: any element whose `rect.right > vw + 1`.

### 5.5 Fold map image

Per viewport, produce one tall PNG:
1. Full-page screenshot with animations disabled (or with GSAP progress forced to 1) and pin spacers kept.
2. Overlay with a canvas: a horizontal line at every multiple of vh labelled "fold 1, fold 2 ...", a red band for the sticky header at each fold, section outlines with name and height in vh, red markers on every defect (orphan heading, clipped section, cropped focal rectangle, CTA below fold).
3. Generate thumbnails side by side for all viewports to compare rhythm.

Note: full-page screenshots do not show pinned states correctly. Pinned sections need their own frame sequence (start, 25%, 50%, 75%, end).

### 5.6 Vision-model reviewer rubric (prompt)

Feed each section screenshot (section-top position and natural reading position) plus the metrics JSON for that section.

```
You are reviewing one section of a marketing website at viewport {W}x{H} ({device class}).
You get two screenshots (section top aligned under the header, and reading position)
and measured data: {json}. Judge only what you can see. Do not guess hidden content.

Score each item: PASS, WEAK or FAIL, with a one-line reason that names the element.
1. Purpose: can you tell what this section says in 5 seconds? Name it in under 10 words.
2. Fit: is any text, button, face or product cut by the viewport edge, the header or another element?
3. Heading and content: does the heading appear together with the start of its content?
4. Continuation: does the bottom of the screen show that more follows, or does it look like the page ended?
5. Hierarchy: is there one clear focal point? Is the main action obvious where one is expected?
6. Legibility: is all text readable against its background, including over images or video?
7. Density: is the screen too empty (mostly blank space with no content) or too crowded (more than 3 competing ideas)?
8. Media crop: are faces, products and logos whole and not covered by text?
9. Device fit: does this look designed for this device, or like a desktop layout squeezed or a phone layout stretched?
10. Craft: list anything that looks broken, misaligned, overlapping or unfinished.

Then give an overall verdict: DEFECT (any FAIL on 2, 3, 6 or 8), ACCEPTABLE, or BETTER.
List at most 3 fixes, most important first, each as a concrete CSS or content change.
Return JSON: {"items": [...], "verdict": "...", "fixes": [...]}.
```

Guidance: the measured checks decide pass or fail on numbers; the vision model judges taste and catches what metrics miss. When they disagree, the metric wins for fit and contrast and the model wins for hierarchy and density.

---

## 6. Critiques and judgement calls

- Full-height sections everywhere: widely seen as dated outside editorial and portfolio work (opinion, secondary). Forced `100vh` on every section causes false floors (NN/g white-space finding), clipping on short laptops and landscape phones and empty space on tall phones. Right when: the section is one image or one statement, a pinned story step, or a deliberate slide-like narrative with clear progress cues and short total length. Rule: full height is a choice per section, never a global default.
- Full-screen hero with no peek: NN/g data says it hides the rest of the page (6 of 8 users missed it). Award sites still do it often (secondary), usually with a scroll cue, animated content or a cut-off element at the bottom. Playbook position: allowed only with a measurable continuation cue (H4).
- Scroll-jacking and long pins: award juries reward them (secondary); ordinary visitors on phones often find them tiring. Keep pins short, switch them off at short heights and under reduced motion, and never pin conversion content.
- Horizontal scrolling galleries driven by vertical scroll: striking on desktop, poor on phones and for keyboard users. Convert to native swipe rows or stacks on phones.
- Density: NN/g notes pages have become too sparse. Award-level sites solve this with big type and strong media rather than empty space. Generous space is fine; empty resting screens are not.
- Seen as overused in 2026 (opinion, secondary, from the general feel of award galleries and template marketplaces): centred hero with gradient glow and floating UI cards; bento grids for every feature list; sticky stacking cards; word-by-word text reveal on every heading; mouse-shaped "scroll" icon; infinite logo marquees; dark mode with neon accent as default; huge outlined display type with no content under it. None is a defect alone; three or more on one page reads as template work.
- What award-level sites tend to do well (secondary): one strong idea per screen, type sized to the viewport with `clamp()`, art-directed crops per breakpoint, motion that reveals structure rather than delaying content, and fast first paint of the headline.

---

## 7. Open items to verify

- Firefox status of CSS scroll-driven animations at time of build.
- Exact Safari 26 toolbar behaviour on iOS and its effect on `svh` and safe-area insets.
- Current share of 1366x768 and 1536x864 laptop screens (StatCounter) to confirm the short-laptop viewport.
- Baymard primary article on false floors on mobile homepages (not retrieved this session).

## Sources

- NN/g, Scrolling and Attention (2018): https://www.nngroup.com/articles/scrolling-and-attention/ (primary)
- NN/g, The Illusion of Completeness (2016, updated 2019): https://www.nngroup.com/articles/illusion-of-completeness/ (primary)
- Chrome for Developers, Viewport resize behaviour changes in Chrome on Android: https://developer.chrome.com/blog/viewport-resize-behavior (primary)
- Chrome for Developers, Chrome on Android edge-to-edge migration guide: https://developer.chrome.com/docs/css-ui/edge-to-edge (primary, excerpt)
- CSS Values and Units Level 4, viewport-percentage lengths (primary, known)
- CSS Viewport spec, `interactive-widget`: https://drafts.csswg.org/css-viewport/#interactive-widget-section (primary, known)
- WCAG 2.2: SC 1.4.3, 1.4.10, 1.4.11, 2.2.2, 2.4.11, 2.5.8 (primary, known)
- GSAP ScrollTrigger documentation: pin, pinSpacing, invalidateOnRefresh, ignoreMobileResize, normalizeScroll, matchMedia (primary, known)
- MDN `env()` safe-area insets: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env (primary, known)
