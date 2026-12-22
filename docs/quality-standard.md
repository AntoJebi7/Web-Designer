# Quality standard

A site ships only when every line here passes. This is the "consistent quality" bar.

## 1. First impression (wow factor)

- The hero says what the business does and for whom in one line, with a clear primary action.
- The hero has a lead signature moment: a scroll-driven reveal, a 3D or WebGL scene, an interactive gradient, a kinetic headline or a strong image treatment. More effects are welcome when they serve the idea and are choreographed; never several fighting for attention at once.
- Type is confident: a display size of at least 56px on desktop, tight tracking on headings, a deliberate font pairing.
- Real photography or custom visuals. Stock photos only if heavily art-directed.
- Something rewards scrolling at least every two sections (a pinned sequence, a counter, a reveal, a horizontal strip).

## 2. Craft

- Spacing follows one scale (4 or 8 based). No random margins.
- Two typefaces at most. One accent colour used with restraint.
- Every interactive element has hover, focus, active and disabled states.
- Images use `next/image`, correct sizes, modern formats and no layout shift.
- No orphaned single words on large headings (`text-wrap: balance`).

## 3. Performance

| Metric (mobile, Lighthouse) | Target |
|---|---|
| Performance | 90+ |
| Largest Contentful Paint | under 2.5 s |
| Cumulative Layout Shift | under 0.1 |
| Interaction to Next Paint | under 200 ms |
| JavaScript on first load | as small as possible: lazy-load 3D, heavy animation and below-the-fold sections |

Heavy scenes (Three.js, Spline, video) load after the first paint and pause when off screen.

## 4. Accessibility

- Lighthouse Accessibility 95+.
- Colour contrast AA or better, including text over images and gradients.
- Fully usable with the keyboard; visible focus rings.
- `prefers-reduced-motion` turns off smooth scroll, parallax and large movement.
- Alt text on every meaningful image; decorative images use empty alt.

## 5. Conversion

- A primary action is fully visible within the first screen at every size, including the short laptop and the landscape phone ([viewport-fit.md](viewport-fit.md#first-screen)).
- Forms are interactive and short ([interactive-forms.md](interactive-forms.md)).
- Contact details, location and trust signals (real reviews, credentials, case studies) are easy to find.

## 6. Findability

Everything in [seo-geo.md](seo-geo.md) under "Ship with every site".

## 7. Measurement

Clarity installed and the events in [analytics.md](analytics.md) firing.

## 8. Handover

- `DESIGN.md` in the project: direction, colours, fonts, spacing, motion notes.
- A list of every `TODO(client):` item and every open `NEEDS.md` row, marked "not done because not provided".
- Every `DRAFT-REPLACE` image listed with its source URL. None may remain when the site goes live.
- The 15-step real phone check from [browsers.md](browsers.md#handover-item-the-15-step-real-device-check).
- Environment variables documented in `.env.example` with no real values.

## Visual review

You cannot judge a page you have not seen. Screenshot desktop (1440px), mobile (390px) and an early frame of the load, then look at them.

**Blocking (fix first):** console errors or broken media; horizontal overflow on mobile; a white flash on a dark design; text you cannot read (busy background, contrast under 4.5:1, clipped); the display font not loaded; overlapping elements, a nav on two lines or a desktop hero that hides its button; placeholder copy.

**Score 1 to 10 on each:**

1. **First glance.** One focal point; you know what it is in three seconds; it looks like a studio made it.
2. **Signature.** One thing someone would screenshot and share.
3. **Typography.** Big, confident, tightly tracked display type; calm body; two families at most.
4. **Composition and space.** Generous space, aligned edges, the eye goes hero, message, button.
5. **Colour and light.** Small palette, one accent with intent, text protected over media.
6. **Media.** Cropped, positioned and layered on purpose, not a rectangle dropped in.
7. **Motion.** Choreographed entrance, physical interactions, nothing loops distractingly, reduced motion respected.
8. **Mobile.** Type rescaled, media re-cropped, tap targets 44px or more, signature still there.
9. **Copy.** Specific, short, believable, a headline with a point of view, buttons with verbs.
10. **Polish.** Hover and focus states, consistent radii, favicon and title, no layout shift.

Then every section on its own, from the screenshots in `review/layout/sections/`, by the ten-item rubric in [viewport-fit.md](viewport-fit.md#vision-rubric-per-section), plus the [final polish pass](craft.md#final-polish-pass).

**Pass: average 8 or more and no score under 7.** Fix the two weakest scores with concrete values, screenshot again, repeat.

Quick fixes: looks generic, make the type bigger, cut words, strengthen the signature. Looks busy, remove decoration, unify radii, add space. Looks flat, add a media layer, scrim, grain or glass. Text fights the video, move it to the calm area or add a scrim.

## Not this: dated patterns

Any of these fails the site. Replace with the current version on the right.

| Dated | Current |
|---|---|
| Full-width image slider or carousel as the hero | One strong hero moment: kinetic type, a 3D or WebGL scene, video or a scroll-driven reveal |
| Stock photos of handshakes, headsets and people pointing at laptops | Real photography, custom 3D, product UI or art-directed imagery |
| Three equal feature cards with round icons | A sticky scroll story, a pinned sequence or a layout built around this business's own content |
| Generic sans at small sizes, everything centred | Expressive display type at large sizes, editorial layouts, deliberate asymmetry |
| Flat drop shadows, bevels, heavy borders, rounded-everything buttons | Soft depth, glass or grain used sparingly, crisp borders, considered radius |
| Fade-in-up on every element | Choreographed motion: one signature moment plus small purposeful reveals |
| Long contact form on one page | Multi-step interactive form with progress and instant feedback |
| Footer packed with every link, social icon strip at the top | Clean footer with one closing call to action |
| Parallax that jitters, autoplay music, popups on load | Smooth scroll (Lenis), sound off by default, no interruptions |
| Hamburger menu on desktop | Visible navigation on desktop, a well-animated menu on mobile |

## Not this either: overused now

Not old, but everywhere. These are the AI-template look of 2024 to 2026. Using one as the main idea fails the originality test. One can appear as a minor supporting detail only if it is restyled to the direction.

| Overused | Why it fails |
|---|---|
| Bento grid as the features section | Every AI SaaS page has one |
| Aurora, mesh-gradient or beam background behind a centred headline | The default "modern" hero of every template |
| Glass cards everywhere | Glass is a material for one or two surfaces, not a theme |
| Gradient text on the headline | Reads as a template the moment it loads |
| "Trusted by" grey logo strip under the hero (with no real logos) | Filler that every generator adds |
| Spotlight, meteor, sparkles or beam components dropped in unchanged from a library | Visitors have seen the exact same effect on a hundred sites |
| Infinite marquee of testimonials with avatars | Overused and often fake |
| Three-tier pricing cards with the middle one glowing | Only when the business really sells three tiers; restyle it |
| Emoji or generic line icons as section decoration | Cheap and interchangeable |
| Dark mode with one neon accent for a business that is not tech | Wrong audience, copied look |

## Originality test

Before building, the design director answers in `DESIGN.md`:

1. **The one idea.** What is the single idea this site will be remembered for? It must come from this business (its product, place, process, story or customers), not from a component library.
2. **The swap test.** If the logo and copy were swapped for a competitor's, would the site still make sense? If yes, the idea is not specific enough.
3. **The gallery test.** Would this hero look at home on the first page of a template gallery? If yes, push further.
4. **The share test.** What exactly would a visitor screenshot and send to a friend?

The visual reviewer scores originality as part of "Signature". Copying a library effect unchanged caps that score at 5.

## Seen it before gate

Nobody who visits the site should have seen any part of it before. The bar is a site where every piece looks designed one by one for this business.

1. **Compare every section** with the galleries we study: MotionSites, GetLayers, Obsydian, CrazyUI, Aceternity, Magic UI, award sites (Awwwards, Recent, Codrops demos) and the Hallmark looks. A layout, effect or template a visitor could recognise fails the section. The section is redesigned, not tweaked.
2. **Trace every idea to the business:** its product, place, process, story or customers. An idea that would fit a competitor just as well fails.
3. **Change library effects until unrecognisable:** shape, timing, colour and trigger all change. If someone could still name the source component, it is not changed enough.
4. **Per-element detail pass:** buttons, cards, icons, image frames, inputs, nav, loaders, cursor, hover and focus states, empty and error states and the 404 page are each designed for this site. One element at a library default fails the pass.

The design director runs the gate on the plan, section builders on their section, the visual reviewer on the built site. A section that fails it fails the round.

## Zero defects

The finish line. Every item must hold at every size, in every browser, before `review/PASS` is written.

| Area | Pass mark | How it is checked |
|---|---|---|
| Console | Zero errors and zero React hydration warnings on every page | `scripts/check-layout.mjs` (collects console and page errors) |
| Network | Zero failed requests (4xx or 5xx) and no mixed content | `scripts/check-layout.mjs` |
| Layout | Zero overflow, cut-off text, edge-touching text, tiny text or small tap targets at 13 sizes | `scripts/check-layout.mjs` |
| Section fit | Main action on the first screen, no pinned or sticky content taller than the screen, sticky bars at most 22%, no cropped `data-safe` area, no heading stranded at the fold; every section PASS on the vision rubric | `scripts/check-layout.mjs`, visual reviewer ([viewport-fit.md](viewport-fit.md)) |
| Phones | Scaffold defaults present; no fixed element in a transformed parent, no sticky element in an overflow parent, form fields 16px or more, autoplay video `muted` and `playsinline`; the 15-step real phone check handed over | `scripts/check-layout.mjs`, QA auditor ([browsers.md](browsers.md)) |
| Share preview | Every page has a title, a meta description, `og:image` 1200x630 and a Twitter card | QA auditor |
| Launch | No `DRAFT-REPLACE` image in `media/CREDITS.md` | QA auditor launch gate |
| Layout shift | CLS under 0.05 while loading and scrolling (stricter than Google's 0.1) | `scripts/check-layout.mjs` |
| Smoothness | No frame over 100ms while scrolling the whole page; animations hold 60fps on desktop | `scripts/check-layout.mjs` (long animation frames) and a Chrome DevTools MCP performance trace |
| Slow phone | Lighthouse mobile 90+ with 4x CPU slowdown; INP under 200ms; LCP under 2.5s | Unlighthouse or Chrome DevTools MCP `lighthouse_audit` |
| Browsers | Same look and behaviour in Chromium, Firefox and WebKit (Safari) | `scripts/check-layout.mjs --all-browsers` |
| Navigation | No leaked animations or WebGL contexts after moving between pages; back and forward work | Manual check by the QA auditor with Chrome DevTools MCP memory snapshot |
| Fallbacks | Reduced motion, no JavaScript and failed media all leave a complete, readable page | `scripts/check-layout.mjs` (reduced-motion and no-JavaScript passes), QA auditor |
| Forms | Every path: valid, invalid, server error, success, double submit | QA auditor |

## The AI slop gate

A visitor who has seen a hundred AI-built sites must not recognise ours as one. Each tell below is a **blocking defect**: one visible tell fails the visual review, whatever the scores.

**Looks AI-made:**
- Purple to blue (or teal to pink) gradient backgrounds, glow blobs, aurora meshes behind a centred headline.
- Centred hero, two buttons, a grid of three or six identical cards with an icon on top.
- A coloured stripe on the left or top edge of cards, quotes and alerts, or any other pattern in [current-design.md](current-design.md).
- Glass cards everywhere, a gradient border on every box, the same soft shadow on everything.
- Default font with no decisions: Inter, Roboto, Poppins or system sans used at default sizes, weights and tracking, or any overused face in [brand.md](brand.md#overused-defaults-need-a-written-reason) with no written reason. Script fonts on body text, buttons or long lines.
- Stock colour: an untouched Tailwind or shadcn palette, a `ui-ux-pro-max` category palette, beige and terracotta "tasteful AI", muddy olive or khaki by accident. Every colour needs a source in this business ([brand.md](brand.md#1-colour)).
- One default icon set dropped in as is; emoji as decoration; sparkle icons for "AI".
- Stock or generated images that could belong to any company: handshakes, laptops, smiling teams, abstract 3D shapes, people with wrong hands or melted text.
- Every section the same height, same padding, same fade-up animation.
- Fake numbers and fake proof: "10,000+ happy customers", invented testimonials, logo walls of companies who are not clients.

**Sounds AI-written:** the slop words and sentence patterns caught by `scripts/check-copy.sh`, headlines that could sell anything ("Elevate your experience"), three-item lists in every paragraph, every heading a question.

**Looks vibe-coded:**
- Library components with their default look (shadcn defaults, untouched Aceternity or Magic UI effects).
- Uneven spacing and radii, misaligned edges, text touching edges, overflow on phones.
- Unstyled states: default focus rings, no hover, no loading or error state, a form that only shows a browser alert.
- Layout jumps while loading, fonts swapping late, janky or stuttering animation, console errors.
- Placeholder content left in: lorem ipsum, "Your Company", example.com, broken links, `#` buttons.
- Desktop design squeezed onto a phone instead of a phone design.
- Dark mode by default for no reason, neon on black.

**The test:** cover the logo and ask "could this page belong to any other business in this category?" and "would a design studio have shipped this?" If the first answer is yes or the second is no, it fails.

Reviewers load the `antislop`, `antislop-ui`, `antislop-copywriting` and `design-taste-frontend` skills if installed. They also run SlopScan on the deployed preview when available.

