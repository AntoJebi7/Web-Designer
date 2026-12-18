# Prompt: film reel, every section its own scroll behaviour

Written in our own words from a free prompt shared with us (December 2026); the original is kept privately. Never ship its palette, fonts, arch shape or wording one to one.

**What the visitor sees:** the site plays like a film reel. A curtain colour holds the page while it loads, then a shaped window opens in it and dives off the top as the hero grows into place in the same move. Every section after that behaves differently: the camera flies into the hero, a short line pulls its words apart, a gallery runs sideways, a grid zooms through to the next section, two curtains open like a lens. At the end the whole page shrinks into a card while the footer rises behind it. Scrolling back up rewinds every entrance.

**Best for:** one place or one product with strong photography: a residential development, a hotel, a venue, a destination, a flagship store, a single premium product.

**Type:** full-page brief (opening, six scroll scenes, reveal system, parallax, scroll feedback). No WebGL or canvas: transform, opacity, clip-path, mask and CSS variables only.

```text
Build a marketing site for {one place or product} that feels like a film reel. Stack: {framework or plain HTML/JS}, GSAP 3.15+ (ScrollTrigger, SplitText, CustomEase) and Lenis. No WebGL, no canvas. Clean console, no layout shift.

Ground rules
1. Heavy choreography only above {desktop breakpoint} via gsap.matchMedia(); below it, sections still reveal but no sideways scroll, snapping or magnetic hover. Reduced motion: no smooth scroll, no scrub, everything in its final state.
2. Content is visible without JS; reveals hide things only once JS runs. One h1, real buttons and links, real alt text.

Look
3. Palette: {curtain colour}, {calm large-type colour}, {one accent used only for small marks}, {paper}, {ink}. Two text colours only (ink on light, paper on dark); muted text and hairlines are opacity steps of those, never new greys.
4. Type: {display face} always huge and alone in its frame; {an accent face} once or twice per page; {UI face} for body and small uppercase labels with slight tracking.
5. Each section declares its ground (light, dark, colour); fixed UI (corner mark, counter) swaps theme per section so it stays legible.

Engine
6. Lenis with an exponential ease, driven from gsap.ticker, ScrollTrigger updated from Lenis, lagSmoothing(0). Native touch scrolling. Scroll lock pads the body by the scrollbar width.
7. One timing language: three durations ({short, medium, long}) and a handful of named CustomEases. No raw numbers elsewhere.
8. Held screens are a tall wrapper (2 to 4 screens) with a sticky 100vh child and one scrubbed ScrollTrigger from top top to bottom bottom. Never pin: true. Scaled or parallax layers get their own compositor layer.

Sections (six behaviours, never one reused component)
9. Hero dive: content lifts faster than the photo, then the photo scales up from a low origin like a camera flying in. Build only after the hero image has decoded.
10. Word spread: a 2 to 4 word line whose word spacing widens with scroll; nothing else moves in that section.
11. Sideways gallery (desktop): wrapper height set from the track width so distance matches 1:1; eased, with a small buffer at both ends; items inside use containerAnimation for their reveals.
12. Zoom-through: the grid scales up while the layer above fades, revealing the next section through it.
13. Curtain lens: two halves open with polygon clip-paths, the frame scales, side motifs push out and the next section rises to meet it. Nothing else animates here.
14. Closing card: the page clips inward into a card while the footer scales up behind it. Backgrounds, scale and clips scrub; text never scrubs, it fires on enter and reverses on leave back.

Reveal system
15. Six reveal types chosen by a data attribute (characters turning in, words rising, lines behind a mask, blocks, rules drawing, image wipes), each with a mirrored exit in the opposite direction, exits faster than entrances. One trigger per wrapper group so a title and its text stagger together; in long lists only the first item animates. SplitText with autoSplit so lines re-split on resize.

Feedback and opening
16. A round, symmetric corner mark that always spins slowly and speeds up or reverses with scroll velocity, then eases back to idle; a two-digit progress counter and a draggable progress rail that glides slowly to where you drop it.
17. Opening: a full curtain in {curtain colour}; assemble the mark, run a loading bar on an irregular ease, then open a {shaped window: arch, circle, doorway, frame} in the curtain built from layered CSS masks driven by two custom properties, widen it and dive it off the top while the hero scales from 0.75 to 1 on the same frames. Repeat visits in the session play only the dive.
18. Parallax helpers by data attribute (image drift in, out, through; content up and down), rebuilt on breakpoint change, with per-element opt-out.

Media and checks
19. Responsive AVIF/WebP sets with explicit sizes; hero eager and high priority, the rest lazy. Images reveal by geometry (wipes, polygons, scale), never only by fading. Video is short silent texture loops (water, leaves, light), played only while on screen, with posters.
20. Before finishing: fast scroll top to bottom with no jitter; scroll back up and every section rewinds; no two sections share a behaviour; resize across the breakpoint; Safari; reduced motion; keyboard only; LCP under 2.5 s and CLS 0.
```

**Make it ours:** our own palette from the brand, our shaped window drawn from the business (a doorway for a hotel, a lens for an optician, a court line for a gym), our own photography. Roll the section behaviours against [uniqueness.md](../uniqueness.md) so the next site does not repeat them.
