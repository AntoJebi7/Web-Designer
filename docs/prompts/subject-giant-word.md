# Prompt: subject in front of a giant word

Technique notes: [video_blend_hero.md](../../research/notes/video_blend_hero.md).

```text
Build the homepage hero for {business}: a video of {subject} {action: arrives, lands, turns} against a calm {light or dark} backdrop, passing in front of the giant word {WORD}. Then the page reveals itself around it.

Trick: the word sits behind the subject through blend mode, not masking. On a light backdrop with a darker subject use mix-blend-mode: darken and a word colour clearly darker than the backdrop but lighter than the subject; on a dark backdrop with a lighter subject use lighten. Soften only the foot of the word with a mask gradient. The word fades in once the video plays while its tracking tightens; when the subject covers it at {COVER_AT}s, fade the word out.

Match the page to the footage: on loadeddata draw a patch of a clean corner into a 1x1 canvas, read it and set the page background token; derive the word colour from it. Fall back to the CSS values if readback fails.

Choreography: video muted, playsinline, no loop, with a poster. At {REVEAL_AT}s the UI reveals in reading order: each element fades, rises about 18px and unblurs over about 0.9s, staggered about 90ms. Nothing typographic moves before the subject settles. Never a blank hero: also reveal on ended, on error and after a 12s timeout; a small play button if autoplay is blocked; reduced motion seeks to the last frame and reveals without transitions.

Legibility overlays use color-mix() with the sampled background. Card thumbnails can be crops of the video's own last frame drawn into small canvases.

Hero content: {headline}, {sub line}, {cta} with data-primary-cta, {one hard fact}; inside the first screen at 390x844, 1366x657 and 1440x900. Phones: a portrait crop with its own focal point and a smaller word; test the blend on the real backdrop.
```
