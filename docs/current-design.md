# Current design, never dated

Two passes on every site: before the plan is written and before anything is shown. The question is always the same: would a good studio ship this today, or did it look new some years ago?

## Dated or machine-made: what to do instead

One of these on the page is a defect. A brief can ask for a retro look on purpose. Then it is a decision written in `DESIGN.md`.

| Do not | Why it fails | Do this |
|---|---|---|
| A coloured stripe on the left edge of a card, quote, alert or list item | Old admin template habit and now a well-known AI look | Space and type size. For a state, tint the whole surface or put a word or icon in the text |
| Coloured line across the top of a card | Same habit | No line. Let the picture or the heading lead |
| Icon in a tinted rounded square above every heading | Every template does it | A real picture, a number that matters or nothing |
| Three or six equal cards in a row for features | Says that nothing is more important | One large item and a short list, a table or a scene |
| Small capital label with wide spacing above every heading | Used as filler | Remove it. Use one only when it tells the reader something new |
| Grey text on a grey card inside another card | Hard to read, no order | One surface, dark text, more space |
| Big soft shadow on everything | Everything floats so nothing does | Shadow only on things that move or open |
| Pill badge with a glowing dot above the headline | Copied from launch templates | Start with the headline |
| Gradient text, glow blobs, purple to blue backgrounds | First sign of a generated page | Colour from the business |
| Cream page, serif headline and terracotta accent | The newer default of generated pages | A palette with a source in [brand.md](brand.md) |
| Everything fades up while scrolling | Slows reading, means nothing | Content is there. Move only what explains something |
| Carousel that turns by itself | People miss it and cannot stop it | A row the visitor moves, or show the best one |
| Page in boxes with thick borders and heavy frames | Looks like an old dashboard | Alignment and space |
| Fake browser window with three coloured dots | Decoration around a small picture | Show the product large and cropped with intent |
| Skewed or wavy section dividers | Belongs to old landing page builders | A change of colour, scale or content |
| Hamburger menu on a wide screen | Hides the way around | Show the links |
| Emoji or sparkle icons as interface icons | Looks unfinished | One drawn icon family, or words |

## Neat, every time

- One left edge. Every heading, paragraph and button lines up with it or has a reason not to.
- One spacing scale and no more than three corner radii. A box inside a box has a smaller radius than the outer one.
- Edges end cleanly. Nothing is cut by accident, nothing touches the screen edge by accident and no 3D scene stops in a hard line.
- Text never crosses a line, a picture detail or another text at any screen size.
- Lines of text break well: no single word alone on the last line, no heading broken in the middle of a phrase.
- States are designed: hover, focus, pressed, loading, empty, error, done.

## Where to look, in this order

Look at work from the last twelve months and note the date and link in `DESIGN.md`. Look at three or more from different places. Take the thinking, never the design.

| Need | Source |
|---|---|
| Newest sites of every kind | [Recent](https://recent.design), [Curated](https://curated.design), [Land-book](https://land-book.com) |
| Professional and corporate | [Awwwards corporate](https://www.awwwards.com/websites/corporate/), [Siteinspire](https://www.siteinspire.com), [Minimal Gallery](https://minimal.gallery) |
| Software companies, by page type | [Saaspo](https://saaspo.com) |
| How real products lay out a task | [Mobbin](https://mobbin.com) |
| New techniques with code | [Codrops](https://tympanus.net/codrops/) |
| Names and variants of components | [Component Gallery](https://component.gallery) |
| What browsers support now | [Web Platform Status](https://webstatus.dev) |

Then look outside the web: the client's industry, packaging, signs, print and tools. That is where a new idea usually comes from.

**Check the date of the advice too.** Library versions, browser support and search rules change. Before using a technique from memory, open its current docs. If a source in this repo is more than six months old, check it again and update the date.

## Use what browsers can do now

These replace older scripts and look better. Check support on [webstatus.dev](https://webstatus.dev) and give each a plain fallback.

View transitions between pages, scroll-driven animations in CSS, `@starting-style` for things that enter, the popover API and anchor positioning for menus, container queries, `text-wrap: balance` and `pretty`, `color-mix()` and OKLCH, `:has()`, `linear()` easing for real springs, variable fonts and subgrid.
