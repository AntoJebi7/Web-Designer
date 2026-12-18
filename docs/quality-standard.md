# Quality standard

A site ships only when every line here passes. This is the "consistent quality" bar.

## 1. First impression (wow factor)

- The hero says what the business does and for whom in one line, with a clear primary action.
- The hero has one signature moment: a scroll-driven reveal, a 3D or WebGL scene, an interactive gradient, a kinetic headline or a strong image treatment. One, done well, not five.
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

- A primary action is visible within the first screen on mobile.
- Forms are interactive and short ([interactive-forms.md](interactive-forms.md)).
- Contact details, location and trust signals (real reviews, credentials, case studies) are easy to find.

## 6. Findability

Everything in [seo-geo.md](seo-geo.md) under "Ship with every site".

## 7. Measurement

Clarity installed and the events in [analytics.md](analytics.md) firing.

## 8. Handover

- `DESIGN.md` in the project: direction, colours, fonts, spacing, motion notes.
- A list of every `TODO(client):` item.
- Environment variables documented in `.env.example` with no real values.

## Not this: dated patterns

Any of these fails the site. Replace with the current version on the right.

| Dated | Current |
|---|---|
| Full-width image slider or carousel as the hero | One strong hero moment: kinetic type, a 3D or WebGL scene, video or a scroll-driven reveal |
| Stock photos of handshakes, headsets and people pointing at laptops | Real photography, custom 3D, product UI or art-directed imagery |
| Three equal feature cards with round icons | Bento grid, sticky scroll story or a pinned sequence with varied sizes |
| Generic sans at small sizes, everything centred | Expressive display type at large sizes, editorial layouts, deliberate asymmetry |
| Flat drop shadows, bevels, heavy borders, rounded-everything buttons | Soft depth, glass or grain used sparingly, crisp borders, considered radius |
| Fade-in-up on every element | Choreographed motion: one signature moment plus small purposeful reveals |
| Long contact form on one page | Multi-step interactive form with progress and instant feedback |
| Footer packed with every link, social icon strip at the top | Clean footer with one closing call to action |
| Parallax that jitters, autoplay music, popups on load | Smooth scroll (Lenis), sound off by default, no interruptions |
| Hamburger menu on desktop | Visible navigation on desktop, a well-animated menu on mobile |
