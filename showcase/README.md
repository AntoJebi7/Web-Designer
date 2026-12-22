# Showcase

Demos that show what the playbook builds, plus the full [catalogue](CATALOGUE.md) of every effect, section, direction and prompt it knows.

The demos use made-up names, sample numbers and our own drawings and 3D shapes only: no client work, no photos and no brand. Free fonts from Google Fonts, GSAP and three.js from a CDN, the easing curves from [docs/motion.md](../docs/motion.md#easing-tokens). Each one respects reduced motion.

| Demo | File | Shows |
|---|---|---|
| Loader becomes the hero | [opening.html](opening.html) | The mark draws, a load counter runs, cards are dealt into a rail and the loader lifts into the hero with no cut |
| Pinned slat wipe | [pinned-slats.html](pinned-slats.html) | A pinned scene where three words replace each other through vertical then horizontal blinds, tied to scroll |
| Split-flap and dial counters | [counter.html](counter.html) | A flip board that spins through letters to each word, plus digit dials that roll to their value |
| Short step form | [step-form.html](step-form.html) | One question per step, chips instead of dropdowns, progress, Back, contact last and a clear thank-you |
| Micro-interactions | [micro.html](micro.html) | Roll button, magnetic button, underline draw, card lift with arrow swap |
| Phone and desktop | [phone-desktop.html](phone-desktop.html) | The same section at 1280 (pinned sideways gallery) and at 390 (lighter: stacked cards, nothing pinned) |

## Animated effects

| Effect | File | Shows |
|---|---|---|
| Stand inside the ring | [effects/ring-carousel.html](effects/ring-carousel.html) | Cards are dealt into a ring, then the camera steps in. |
| Object that travels | [effects/travelling-object.html](effects/travelling-object.html) | One pot flies through three sections and pours in the middle. |
| Beads that rebuild | [effects/bead-morph.html](effects/bead-morph.html) | 5,200 beads turn a bottle into a chair. |
| Through a giant word | [effects/giant-word.html](effects/giant-word.html) | An orange passes in front of the letters and behind them. |
| Living cloth | [effects/cloth.html](effects/cloth.html) | Fabric moves under the pointer and changes pattern. |
| Map that unfolds | [effects/map-unfold.html](effects/map-unfold.html) | Paper panels open and a boat draws the route. |
| Liquid picture change | [effects/liquid-change.html](effects/liquid-change.html) | The new view spreads like water from where you press. |
| One product, every screen | [effects/every-screen.html](effects/every-screen.html) | iPhone, Android, tablet, Windows, Mac and website. The layout follows the frame. |
| Letters that lean in | [effects/type-wave.html](effects/type-wave.html) | Weight and width follow the pointer. |
| Picture becomes the page | [effects/open-card.html](effects/open-card.html) | A card grows into its own page and back. |

## Professional websites

Ten openings where the work of the business is the show. Every one has its own look, works on a phone and answers the visitor when used. They share only a small [kit](kit/).

| Business | File | Shows |
|---|---|---|
| Law | [professional/law.html](professional/law.html) | A clause is highlighted, struck out and rewritten while notes slide in |
| Accounting | [professional/accounting.html](professional/accounting.html) | Loose rows turn, sort into a table and add up to a total |
| Clinic | [professional/clinic.html](professional/clinic.html) | The headline changes to the time the visitor picks and the card fills with the confirmation |
| Advisory | [professional/advisory.html](professional/advisory.html) | One line starts as a tangle and is pulled into a straight rule |
| Manufacturing | [professional/manufacturing.html](professional/manufacturing.html) | A valve opens into its parts with labels that follow them in 3D |
| Architecture | [professional/architecture.html](professional/architecture.html) | A floor plan is drawn, the camera drops and walls and roof rise from the same lines |
| Logistics | [professional/logistics.html](professional/logistics.html) | Searching a number makes the crane lift that container onto a truck |
| Residences | [professional/residences.html](professional/residences.html) | Lit windows are homes for sale. Tap one for its plan, price and sun |
| Insurance | [professional/insurance.html](professional/insurance.html) | Each switch colours a part of the house and changes the price |
| Software | [professional/software.html](professional/software.html) | A gap in the rota is found and filled with one drag |

## Open a demo

Serve the folder and open a file, for example:

```bash
npx serve showcase        # then open http://localhost:3000/opening.html
```

Add `?auto` to the form, micro-interaction, slat and phone demos to watch a guided tour (a fake cursor or an automatic scroll). Without it, use them yourself. The phone and desktop demo needs a local server, since it loads itself in two frames.

## Record them again

`record.mjs` serves this folder, opens each demo with `?rec`, fakes the page clock and saves one screenshot per frame, then `ffmpeg` builds a GIF for the first six and a smaller WebP loop for the rest. Add `--still 3` for a picture at 3 seconds or `--size 390x844` for a phone.

```bash
npm i -D playwright && npx playwright install chromium   # once; ffmpeg must be on PATH
node showcase/record.mjs              # all of them into showcase/media/
node showcase/record.mjs counter      # one demo
```

If Playwright lives in another project, point to it: `PLAYWRIGHT_MODULE=/path/to/node_modules/playwright/index.mjs node showcase/record.mjs`.

To add a demo: make one HTML file that exposes `window.startDemo()` when opened with `?rec`, add it to the `demos` list in `record.mjs` and keep the GIF under 2.5 MB.
