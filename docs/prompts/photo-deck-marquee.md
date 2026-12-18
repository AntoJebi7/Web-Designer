# Prompt: photo deck over a giant moving word

Written from a public preview of a free-to-view studio template (December 2026); no prompt text was used. Never ship the original's brand, words or photos.

**What the visitor sees:** one huge word line runs sideways across the full width, so big that only parts of letters show at the edges. In front of it, at the centre, sits a stack of three or four photo cards, each tilted a few degrees differently, like prints dropped on a table. The cards shuffle: the top one slides off and tucks to the back, the next one settles. A short line and one small dark button sit under the stack.

**Best for:** studios, photographers, gyms, coaches, clinics, venues, any business with good real photos.

```text
Build a section for {business} on GSAP:

1. A single line of {2 to 4 words that say what the business does}, set huge (about 22vw), heavy weight, tight tracking, running as a seamless horizontal marquee behind everything (duplicate the line; loop xPercent -50; about 30s per loop). Scroll velocity speeds it up and flips its direction briefly (ScrollTrigger getVelocity, eased back).
2. A centred stack of {3 to 4} photo cards ({the business's own photos}), each about 34vw wide on desktop, 78vw on phones, aspect 4:3, radius 12px, each with its own fixed rotation (-6, 3, -2, 5 degrees) and offset (10 to 24px), soft layered shadow.
3. Shuffle: every 2.8s (pause on hover and when off screen) the top card slides 110% to one side with a small turn, drops to the back of the stack and returns, while the others step forward one place. A pointer drag throws the top card the same way.
4. On entry the cards fall in from above one by one (0.12s stagger, slight overshoot) and the word fades from 0 to full.
5. Under the stack: one line of copy and one small dark button with a coloured dot that pulses once on hover.
6. Reduced motion: static word, cards still, no auto shuffle. Phones: no drag needed, swipe or tap to shuffle.
```

**Make it ours:** our own words in the marquee, our type and colours, real photos only. Use it once per page.
