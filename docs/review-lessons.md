# Review lessons

Corrections an owner made while watching a full build live (December 2026). Each one is a rule now. Read this before building any section. Check every item before showing work.

## Originality

- **Never an exact copy.** When the owner shares a reference, a prompt or a screenshot, keep the craft and replace the idea, layout details, shapes and words. Reviewers said "looks like an exact copy" three times before a version felt distinct. Ask: would someone who saw the reference recognise it? If yes, change more.
- **Never the same site twice.** The owner asked that each site built with this playbook start and move differently from the last one. Roll and log directions per [uniqueness.md](uniqueness.md).
- **Shared prompts follow one workflow:** save the original privately, write our own template in [prompts/](prompts/README.md), then adapt it into the current site with a note in `DESIGN.md`.

## The opening

- **The opening plays on every page load**, not once per session. The owner wants to see it on every reload.
- **The loader must be unique to the business.** A ring or circle loader read as a copy. Tie it to what the business does (for a sports clinic: a motion study of stride frames filling a wordmark).
- **Not too modified either.** When adapting a reference opening, keep its rhythm and its control (scroll and pointer response). Change the look, not the feel.

## Every section

- **Every section has a wow moment**: one standout, memorable thing, not just a fade-in. Plain sections were rejected twice.
- **Every section has imagery.** No text-only sections. Use editorial grids with mixed sizes and shapes, not plain columns.
- **No giant stacked uppercase headings over a long text column.** That read as heavy and dated. Prefer a small label, one strong line and an image-led layout.
- **Scroll-driven, not auto-playing.** A photo stack that shuffled on a timer was rejected: the owner wanted motion they control by scrolling.
- **Pinned scenes follow strict rules:**
  - No dead scroll. The pin length matches the animation. The end hold is 5% or less. A long tail where nothing moves was the top complaint.
  - The first frame is never blank. The scene arrives already showing something.
  - When layers stack, only the active layer is visible. A later layer's closed covers once hid two whole phases.
  - Smoothing is tight, so the scene stops when the visitor stops.
- **Prices are structured, never one long string in the display face.** Each card has a number, a duration chip, a one-line description, a big price with a small qualifier ("$75" over "1 or 2 areas · $100 for 3+") and a clear button.
- **Credentials and long lists are not gimmicks.** A pinned deck of flipping ID cards was rejected. Use an editorial list that fills in as it scrolls past.

- **Full-screen video needs full-screen files.** Small card clips (432x768) stretched to a full-screen scene looked blurry. Any clip shown at full width gets its own cut at 1600x900 or larger, from the HD source, landscape framed (never a vertical clip cropped to landscape).
- **Slow down the hero moments.** A scroll scene that races past loses its effect. Give the middle of a long scene a slow-motion stretch (eased progress, slowed clip playback) and keep the ends brisk.
- **No meaningless gimmicks.** A film "FR 000" frame counter meant nothing to a patient and was removed. Every on-screen element must mean something to the visitor.
- **No black buttons or black cards.** Buttons and cards use the brand colours (accent fill or outline, light card grounds). Dark ink is for text only, never as a button fill or a card background.
- **No decorative dots on buttons.** Use the site's standard button (label plus arrow). One button style per site.
- **A scene's last frame is a designed frame.** Plain text on an empty screen after a big scene felt unfinished. Resolve it into a picture (for example the three clips as a triptych under the line and the button).
- **Frames that grow to full bleed lose their corners.** Animate the radius to 0 as the scale reaches 1, or the page colour shows at the corners.
- **Say each thing once.** Every fact (address, hours, prices, "one hour") has one home on the page. Adding a section means removing the older copy it replaces; a short pointer elsewhere is fine, the same sentences are not.
- **No dead stretches.** A pinned scene must never show a blank screen while waiting for its title. A sideways track must end with its last card fully in view.
- **Phones get no pinned clip scenes.** A pinned, scrubbed sequence felt broken on a phone. Phones get the cards stacked, each revealing once as it scrolls in.
- **The phone menu is a full screen, not a dropdown.** A small panel over the hero looked cramped. Use a full-screen brand-colour sheet with large links, the main button and the contact details. Stop the page behind it from scrolling.
- **Hand-offs must not repaint.** A giant shape redrawn every frame stuttered during the dive into the hero. Draw it once and scale the layer. Decode every image before it appears.
- **Scroll cameras stay calm.** Panning, tilting and zooming toward each highlight made a sheet look like it zigzagged and shook. Keep a scroll camera to a slight zoom. Never animate a flickering grain or a wobble filter on moving content. Bring the next card in with a straight slide and fade.
- **No orphans.** Paragraphs use `text-wrap: balance` (short) or `pretty`; keep compound words like "one-on-one" together.
## Forms

- **Never a wall of fields.** Follow [interactive-forms.md](interactive-forms.md) every time: steps, tap answers, one contact field and the name last. A long form was built even though that guide existed. Check it before building any form.

## Smooth and in control

- **Measure, don't guess.** Scroll the whole page at desktop and phone sizes and record frame times per section. No frame over 50 ms in any section. Fix the worst section first.
- **One video plays at a time.** Everything pauses off screen. Cap the WebGL pixel ratio near 1.25 on desktop.
- **No stale triggers.** Pins and lazy images change the page height after load. Re-measure ScrollTrigger when the body height changes. Use an IntersectionObserver for one-time reveals, so a headline never stays hidden on a blank band.
- **No sideways scroll:** `overflow-x: clip` on `html` and `body` (clip, not hidden, so sticky still works). Then find the element that sticks out.
- **Layer order:** when a canvas draws images into HTML card slots, the canvas sits above the card backgrounds with `pointer-events: none`, or the cards cover their own photos.
- **Hydration:** wrap the page content in one element inside `<body>`, so a browser extension that adds a node to the body cannot break hydration.

## Phones

- **Phones get their own motion plan** ([ui-ux.md](ui-ux.md#responsive)): fewer pinned scenes, taps instead of drag and hover, shorter pins, one video. Not every desktop animation belongs on a phone.
- **Test at 320, not only 360 and 390.** Big display lines that fit at 390 ran off the screen at 320. Scan every section at 320 and 360 for any text box whose edge leaves the screen (`scripts/check-layout.mjs` style check), not only for sideways scroll: `overflow-x: clip` hides the scrollbar but not the cut text.
- **Heavy desktop scenes get a plain phone version.** A pinned WebGL price scene on a phone felt like hard scrolling and cropped the photos into slivers. Phones got plain cards: photo on top, full text below.
- **Moving display lines must fit on phones.** A title that slides across the screen on desktop wraps inside the screen on phones and only drifts a little.
- **Switching sizes must never break the page.** Scroll scenes are measured for the width they start at. If the width changes while the entrance plays, end the entrance. If the width crosses between phone, tablet and desktop, rebuild the page at the same section without the entrance. Test it: load at 1440, scroll to the middle, shrink to 320; the page must look right.
- **Ask for a hard reload before judging.** The dev server swaps code without restarting the page, so a tab can keep old, broken state. Check in a fresh load before calling a fix done or a bug real.

## Pages beyond the home page

- **Inner pages use minimal motion.** The home page carries the show. Inner pages (services, about, FAQ, contact, policies) present their information neatly: clear hierarchy, quiet reveals, fast to read.

## Current, not dated

- **No coloured left border on cards.** The owner calls it a very old style. It is also a known sign of a generated page. Use space, type size or a full tint. The full list is in [current-design.md](current-design.md).
- **Research before each design.** Look at new work from the last twelve months every time. Do not repeat a look because it is easy to make.
- **Nothing sloppy.** No label crossing a line, no 3D scene that stops in a hard edge, no menu on top of a moving object. Look at desktop and phone pictures before showing anything.

## Phones and frames

- **A rule without a test gets missed.** Safe areas were written down from the start, yet several demos had text under the notch when the phone was turned. Run `check-safe-area.mjs` on every page.
- **Every kind of screen.** Show apps on Android as well as iPhone, software in its own window and websites in a browser. The frame, bars and arrows must match the system.

## Working with agents

- **One owner per file.** Two agents editing the same file broke it twice. Before handing out work, say who owns each file.
- **Never delete CSS by filtering lines.** Removing a rule's first line left its body behind and broke the whole stylesheet. Remove whole rules, then confirm the CSS parses.
- **Relay every owner message to the agent building that part, straight away,** and check the result yourself in screenshots before reporting.
