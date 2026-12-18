# Prompt: editorial studio motion kit (cover collapse, roll buttons, sticky image swap)

Technique summary in our own words from a free studio template studied in December 2026. The original is kept privately in `references/private/oversight/` (licensed per project). Never ship its brand, copy, logos or images.

**What the visitor sees:** a page that opens with a stack of full-bleed photos that wipe in, then each shrinks to a framed card in turn while a giant wordmark rises from below and small service and place rails lift in one by one. Lower down: section titles whose words fade in as you scroll, a project list whose titles invert over the photos with a difference blend, a sticky dark panel where service names swap the photo beside them, a wordmark that assembles from split halves plus buttons whose label rolls up to a copy of itself on hover.

**Best for:** studios, agencies, photographers, architects, salons, fashion, gyms and any business that sells with strong photography.

```text
Add these motion pieces to {business}, on GSAP with ScrollTrigger and SplitText:

1. Cover collapse intro: {6 to 11} full-bleed photos of {the business's own work} stacked. A width reveal (0 to 100% over about 1.2s), then a height wipe (100% to 0 over 0.5s) on the top layer, then each photo shrinks from full bleed to about 45% wide and 55% tall over 0.8s, staggered 0.6s from the last one, so the stack collapses into one framed card. Total under 4.5s, skippable, final state under reduced motion.
2. Wordmark rise: {wordmark} rises 120px into place over 0.5s; small rails of {services} and {places} rise 65px each, staggered 0.35s. The nav drops in from -100% and gains its background.
3. Scroll word fade: section titles split into words that go from 20% to 100% opacity, scrubbed with scroll.
4. Difference titles: list titles set in a large display face with mix-blend-mode: difference over full-width photos, a smaller second photo and a "Discover" label revealed on hover, a running counter (1 / 4).
5. Sticky image swap: a sticky panel lists {services}; as each name becomes active on scroll, the photo beside it crossfades to its own image.
6. Split wordmark: {wordmark} assembles from three clipped halves sliding together, above the reviews.
7. Roll buttons: each button holds its label twice; on hover the first rolls up and the copy rolls in (0.1s to 0.3s), with an arrow nudging.
```

**Make it ours:** the business's own photos and words, our type and palette. Use only the pieces that fit the content. Reviews only if real and permitted.
