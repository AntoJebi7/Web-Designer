# Video hero where the subject passes in front of a giant word (studied December 2026)

Source: a public prompt page on a prompt library site (thinkingods.com, "peacock" hero, a follow-up to a "kingfisher" hero). The clip was generated with an image-to-video tool. Studied for technique only. Our own summary; never copy their prompt, video or copy.

## The trick: blend, not masking

- A giant display word sits behind the subject in a colour clearly darker than the backdrop but lighter than the subject (their example: word one step darker than a pale misty backdrop).
- `mix-blend-mode: darken` on the word: at each pixel the browser keeps the darker of word and video. The subject is darker than the word, so it appears IN FRONT of the type. No cut-out, no alpha video, no per-frame mask.
- Only works on a light, even backdrop with a darker subject. For a dark backdrop with a lighter subject, the mirror is `lighten`. Test on a real screen: a word too close to the backdrop vanishes.
- Soften only the bottom of the word with a `mask-image` gradient (solid to about 78%, fading to about 35%).
- Entrance: the word fades in over about 1.6s while letter-spacing tightens over about 2.4s, starting only once the video is playing.
- Finale: when the subject covers the word (a set time, for example 7s), fade the word out so no stray letters show at the edges.

## Match the page to the footage at runtime

On `loadeddata`, draw a small patch from a clean corner of the video into a 1x1 canvas, read the pixel and set it as the page background token. Derive the ghost word colour from it (about 0.8 of its lightness). Wrap in try/catch (pixel readback fails on `file://` and cross-origin without CORS) and fall back to the CSS values. The page and the footage never show a seam.

## Choreography tied to the video

- Video: muted, autoplay, playsinline, no loop, so the final frame holds. Set `video.muted = true` in JS before `play()`.
- A reveal time constant (for example 6s, when the subject settles): on `timeupdate` past it, add a class that reveals the UI. Every UI element fades, rises about 18px and unblurs over about 0.9s, staggered about 90ms in reading order. Nothing typographic moves until the subject has landed.
- Never a blank hero: also reveal on `ended`, on `error` and after a hard 12s timeout. If `play()` is rejected, show a small "Play intro" pill. If `readyState >= 2` when the script runs, start at once. Reduced motion: seek to the last frame and reveal without transitions.
- Legibility overlays use `color-mix()` with the sampled background, so they follow the footage: strong on the copy side, a top band behind the nav, a soft bottom fade.
- Thumbnails cropped from the video's own final frame: `drawImage` the video into small canvases with fractional crops (`data-crop="x,y,size"`), so the cards reuse the hero footage with zero extra assets. `drawImage` works on `file://`; only readback is blocked.
- A replay pill resets the reveal and restarts the video.

## How we use it

For businesses with a hero subject that can move against a calm background: a product landing on a surface, a dish being plated, a perfume bottle, a car arriving, a dancer, a pet, a bird for a nature lodge, a property seen at dawn. Make the clip from the business's own photo with image-to-video when available (see `docs/media.md`), pick our own type (their example uses fonts on our overused list) and design the UI from the brand. Phones: crop the video for portrait with its own focal point, keep the word smaller and test the blend on the real backdrop colour.
