# Showcase

Six small demos that show what the playbook builds, plus the full [catalogue](CATALOGUE.md) of every effect, section, direction and prompt it knows.

The demos use made-up words, sample numbers and CSS shapes only: no client work, no photos and no brand. One font (Bricolage Grotesque from Google Fonts), GSAP from a CDN, the easing curves from [docs/motion.md](../docs/motion.md#easing-tokens). Each one respects reduced motion.

| Demo | File | Shows |
|---|---|---|
| Loader becomes the hero | [opening.html](opening.html) | The mark draws, a load counter runs, cards are dealt into a rail and the loader lifts into the hero with no cut |
| Pinned slat wipe | [pinned-slats.html](pinned-slats.html) | A pinned scene where three words replace each other through vertical then horizontal blinds, tied to scroll |
| Split-flap and dial counters | [counter.html](counter.html) | A flip board that spins through letters to each word, plus digit dials that roll to their value |
| Short step form | [step-form.html](step-form.html) | One question per step, chips instead of dropdowns, progress, Back, contact last and a clear thank-you |
| Micro-interactions | [micro.html](micro.html) | Roll button, magnetic button, underline draw, card lift with arrow swap |
| Phone and desktop | [phone-desktop.html](phone-desktop.html) | The same section at 1280 (pinned sideways gallery) and at 390 (lighter: stacked cards, nothing pinned) |

## Open a demo

Serve the folder and open a file, for example:

```bash
npx serve showcase        # then open http://localhost:3000/opening.html
```

Add `?auto` to the form, micro-interaction, slat and phone demos to watch a guided tour (a fake cursor or an automatic scroll). Without it, use them yourself. The phone and desktop demo needs a local server, since it loads itself in two frames.

## Make the GIFs again

`record.mjs` serves this folder, opens each demo with `?rec`, fakes the page clock and saves one screenshot per frame, then `ffmpeg` builds a GIF with its own palette (800 wide, 14 to 18 frames a second).

```bash
npm i -D playwright && npx playwright install chromium   # once; ffmpeg must be on PATH
node showcase/record.mjs              # all six into showcase/media/
node showcase/record.mjs counter      # one demo
```

If Playwright lives in another project, point to it: `PLAYWRIGHT_MODULE=/path/to/node_modules/playwright/index.mjs node showcase/record.mjs`.

To add a demo: make one HTML file that exposes `window.startDemo()` when opened with `?rec`, add it to the `demos` list in `record.mjs` and keep the GIF under 2.5 MB.
