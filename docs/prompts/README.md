# Hero prompt library

Reusable briefs for signature heroes, written in our own words from studied techniques. Each one is a template: fill the slots in `{braces}` from the project's `DESIGN.md`, then give it to the hero builder with the skills from [skills-map.md](../skills-map.md#motion-and-heroes).

| Prompt | What the visitor sees | Best for |
|---|---|---|
| [ring-loader-carousel.md](ring-loader-carousel.md) | Cards dealt into a small tilted ring while a real counter loads, then the ring grows and the camera moves inside it: a full-screen carousel | Many visual items: portfolios, rooms, properties, dishes, products, classes, past events |
| [deck-wheel.md](deck-wheel.md) | A deck flies up face down, flips into a fan, then lifts into a slowly turning wheel rising out of a front band | Collections with a playful or premium feel: menus, collections, programmes, venues |
| [subject-giant-word.md](subject-giant-word.md) | A video subject passes in front of a giant word by blend mode, then the page reveals itself around it | One hero subject on a calm backdrop: a product, a dish, a vehicle, an athlete, a place at dawn |
| [video-ribbon-grid.md](video-ribbon-grid.md) | A scroll-scrubbed ribbon of live video cards sweeps around the viewer on a 3D rail, then each card lands in a calm grid | Showing several pieces of work or moments in one pinned scene: portfolios, treatments, programmes, rooms, menus |
| [scroll-objects-docking.md](scroll-objects-docking.md) | Real 3D products fly by scroll into a container that docks on the call to action, then load into a giant brand letter; a cursor-scattered text field behind | Physical products or kits: perfume, coffee, records, watches, gadgets, recovery kits, packaged food |
| [studio-editorial-motion-kit.md](studio-editorial-motion-kit.md) | A photo stack collapses into a framed card while a giant wordmark rises; scroll word fades, difference-blend titles, sticky image swap, roll buttons | Photo-led businesses: studios, agencies, salons, fashion, gyms, architects |
| [photo-deck-marquee.md](photo-deck-marquee.md) | A tilted stack of photo cards shuffles in front of a giant word that slides sideways and reacts to scroll speed | Photo-led businesses, as a hero or a bold mid-page section |
| [paper-explainer.md](paper-explainer.md) | The page plays like a paper explainer video: chapter cards tear away, a highlighter swipes key lines, a marker circle draws around numbers and a camera pushes in, all driven by scroll | Explaining something: a treatment, a process, a history, a case study, pricing logic |
| [film-reel-sections.md](film-reel-sections.md) | A curtain opens through a shaped window and dives away as the hero grows; then six sections with six different scroll behaviours, each rewinding on the way up, then a closing page that shrinks into a card | One place or product with strong photography: a development, hotel, venue, destination, flagship store |

## Rules for every prompt here

- **Adapt, never copy.** Change the counts, timings, world, card faces and copy to the business. The result must pass the "Seen it before" gate in [quality-standard.md](../quality-standard.md#seen-it-before-gate).
- **Opening rules from [CLAUDE.md](../../CLAUDE.md) rule 20:** about 3 to 4.5 seconds, on every page load, Escape, Tab and a skip button end it, reduced motion shows the final state.
- **Real progress only.** Any counter reads assets that really loaded.
- **Phones:** fewer cards, smaller radius, posters until the visitor interacts, a static fallback on low-power devices.
- **Media:** the business's own photos and clips first; drafts are `DRAFT-REPLACE` in `media/CREDITS.md`.
- **Check it:** frame-by-frame with `web-frames.mjs` and `frame-diff.mjs`, then the layout check at all 13 sizes.

## Adding a prompt

When a strong free prompt turns up, save the original in `references/private/prompts/` (git-ignored, never published). Write the template here in our own words with `{slots}`, add a row to the table above and a technique note in `research/notes/`.
