# Cross-browser and real-device behaviour for heavily animated Next.js marketing sites, as of December 2026

Stack in scope: Next.js App Router, Tailwind v4, GSAP ScrollTrigger, Lenis, Motion, R3F/three.js, OGL shaders, CSS scroll-driven animations, View Transitions.

Source key: (MDN) developer.mozilla.org, (caniuse) caniuse.com data pulled 18 Dec 2026, (WebKit) webkit.org, (GSAP) gsap.com docs, (Lenis) Lenis README on GitHub, (PW) playwright.dev, (Next) nextjs.org docs, (BL) browserslist README, (Samsung) developer.samsung.com. Anything marked (secondary) comes from blogs, forums or memory of widely repeated community findings and should be checked before it becomes a hard rule.

Current stable versions in caniuse on 18 Dec 2026: Chrome 162, Firefox 165, Safari 27.x (iOS 27.3), Samsung Internet 31, Chrome Android 159, Firefox Android 162.

## Takeaway

1. Almost every "works on my laptop, broken on the phone" bug in this stack comes from five places: the iOS URL bar resizing the viewport, `position: fixed` or `sticky` breaking inside a transformed or clipped ancestor, autoplay video rules, WebGL memory and context limits on iPhones and hover styles sticking on touch.
2. Each has a known fix that can be written into the scaffold once and checked by a script, so the agent does not have to remember it per project.
3. Playwright WebKit on Windows or Linux is not Safari. It catches layout and API gaps, not URL bar behaviour, codecs, Low Power Mode, real GPU memory or in-app browser quirks. One real iPhone and one cheap Android remain mandatory before launch.

## Support status of the "new" features we lean on (Dec 2026)

| Feature | Chrome | Safari / iOS | Firefox | Samsung Internet | Baseline | Rule for us |
|---|---|---|---|---|---|---|
| CSS scroll-driven animations (`animation-timeline: scroll()/view()`) | 115+ | 26.0+ | 159+ (27 Oct 2026) | yes | Newly available, Oct 2026 (caniuse; InfoQ secondary) | Gate with `@supports (animation-timeline: view())`. Many iPhones that cannot run iOS 26 (secondary: XS/XR) still exist, so the fallback must be a finished static state, not a blank one. Declare `animation-timeline` after the `animation` shorthand or it is reset (MDN). |
| View Transitions, same document | 111+ | 18.0+ | 144+ | 23+ | Newly available, Oct 2025 (caniuse) | Feature-detect `document.startViewTransition`; call the update directly when missing. |
| View Transitions, cross document (`@view-transition { navigation: auto }`) | 126+ | 18.2+ | 162+ | not yet (31) | Newly available, 8 Dec 2026 (caniuse) | Pure progressive enhancement. Unsupported browsers ignore the at-rule. |
| `:has()` | 105+ | 15.4+ | 121+ | 20+ | Widely available, June 2026 | Safe. |
| Size container queries | 106+ | 16.0+ | 110+ | 20+ | Widely available | Safe. |
| `text-wrap: balance` | 130+ | 17.5+ | 121+ | partial | Newly available | Safe as enhancement. |
| `text-wrap: pretty` | 117+ | 26+ | no | 24+ | Limited | Enhancement only; Firefox falls back to normal wrapping. |
| `dvh`/`svh`/`lvh` | 108+ | 15.4+ | 101+ | 21+ | Widely available | Safe; keep a `100vh` line before for very old engines only if the browserslist demands it. |
| `overflow: clip` | 90+ | 16+ | yes | 15+ | Widely available | Use instead of `hidden` on wrappers so `sticky` keeps working. |
| `overscroll-behavior` | 65+ | 16+ | 59+ | yes | caniuse marks "limited" because of historic notes | Usable; still test the root element on iOS. |
| `backdrop-filter` | 76+ | 9+ prefixed, unprefixed 18 | 103+ | 12+ | Newly available Sept 2024 | Ship both `-webkit-backdrop-filter` and `backdrop-filter`. |
| CSS masks (`mask-image` etc.) | 120+ unprefixed | 15.4+ | 53+ | 25+ | Widely available June 2026 | Prefix still helps Samsung/old Chromium; let the build add it. |
| `-webkit-line-clamp` | prefixed only | prefixed only | prefixed only | prefixed only | Limited | Write `display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:N; overflow:hidden` (Tailwind `line-clamp-*` does this). |
| `background-clip: text` | 4+ | 15.5+ (note) | 49+ | yes | Widely available | Still pair with `-webkit-background-clip:text` and `-webkit-text-fill-color: transparent` for gradient text. |
| `user-select` | yes | unprefixed on macOS, iOS still prefixed | yes | yes | Newly available 14 Dec 2026 | Keep `-webkit-user-select`. |
| `text-size-adjust` | yes | iOS prefixed only, macOS no | no (Android prefixed) | yes | Limited | `-webkit-text-size-adjust: 100%` on `html` (Tailwind preflight already sets it). |
| `scrollbar-gutter`, `scrollbar-width` | 94+, 121+ | 18.2+ | 97+, 64+ | yes | Newly available Dec 2024 | Safe. |
| `scrollend` event | 114+ | 26.2+ | 109+ | 23+ | Newly available Dec 2025 | Feature-detect (`'onscrollend' in window`). |
| `field-sizing` | 123+ | 26.2+ | 152+ | 27+ | Newly available June 2026 | Enhancement for auto-growing textareas. |
| `interpolate-size` / `calc-size()` | 129+ | Technology Preview only | no | 28+ | Limited | Enhancement only; never the sole way an accordion opens. |
| Anchor positioning | 125+ (full 157) | 26/27 | 162+ (note) | partial | Newly available 8 Dec 2026 | Enhancement only until widely available. |
| AVIF | 85+ | 16.4 (macOS), 16.0 iOS | 93+ | 14+ | Widely available July 2026 | Safe as the first format in `next/image`. |
| WebM | yes | 16+ but no alpha (caniuse note) | yes | yes | Widely available | See alpha video section. |
| HEVC | hardware dependent | yes, with alpha | hardware dependent | yes | Limited | Only for Safari alpha video. |
| WebGPU | 113+ | iOS 26+, macOS partial | partial (Windows) | 24+ | Limited | Keep WebGL2 as the default renderer; three.js `WebGPURenderer` falls back to WebGL2. |

## 1. Pitfalls and exact fixes

### 1.1 Viewport height and the mobile URL bar

Problem: on iOS Safari and Chrome Android the URL bar and toolbars collapse while scrolling. `100vh` equals the large viewport, so a `100vh` hero is taller than the visible area on load and bottom content hides under the toolbar. Every bar change fires `resize`, which by default makes ScrollTrigger call `refresh()`, recompute every start/end and visibly jump pinned sections (GSAP).

Fix:
- Hero and pinned sections: `min-height: 100svh` (small viewport, never changes while scrolling). Use `dvh` only for an element that must track the toolbar live, such as a full-screen mobile menu overlay. `lvh` is rarely useful. Do not use `dvh` on anything ScrollTrigger measures: it changes size mid-scroll and causes the same jump you were avoiding.
- GSAP, once, before creating triggers:
  ```js
  ScrollTrigger.config({ ignoreMobileResize: true });
  ```
  (GSAP: "vertical resizes (of 25% of the viewport height) on touch-only devices won't trigger a ScrollTrigger.refresh() ... the start/end trigger positions may be inaccurate but in many scenarios that's preferable to the visual jumps".)
- `ScrollTrigger.normalizeScroll(true)` moves scrolling onto the JavaScript thread, stops the address bar showing and hiding on most devices, stops overscroll bounce and works around iOS bugs that misreport scroll position. GSAP lists its own caveats: still marked experimental, it hands control back during pinch zoom or multi-touch, hides the native mobile scrollbar and the latest iOS in portrait still forces the bar to show and hide. Rule for us: do not enable by default. Enable only on pages with pinned sections that visibly jitter on a real iPhone, and never together with Lenis `syncTouch` (two systems fighting over touch).
- Call `ScrollTrigger.refresh()` after fonts load (`document.fonts.ready`) and after images in pinned areas decode, because those change layout without a resize.
- Chrome Android (108+) resizes only the visual viewport when the on-screen keyboard opens (developer.chrome.com, "viewport resize behaviour"). To make fixed bottom bars move above the keyboard, set `interactiveWidget: 'resizes-content'` in the Next `viewport` export, or handle it with `visualViewport` events.

### 1.2 Safe areas and notches

- Next App Router: `export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }`. Without `viewport-fit=cover`, `env(safe-area-inset-*)` returns 0.
- Pad fixed headers, bottom bars and full-bleed footers: `padding-bottom: max(1rem, env(safe-area-inset-bottom))`; same for left and right in landscape (the notch side).
- Never set `maximum-scale=1` or `user-scalable=no` to stop zoom: it is an accessibility failure and iOS ignores `user-scalable=no` since iOS 10 anyway (WebKit release notes, secondary).
- iOS 26 Safari toolbar redesign: the page now draws behind a floating translucent toolbar and Safari samples colours from fixed elements near the screen edges to tint it; `theme-color` no longer tints the bar the way it used to (secondary). Check a fixed bottom CTA on a real iOS 26 device.

### 1.3 `position: fixed` and `sticky` that stop working

- Any ancestor with `transform`, `filter`, `perspective`, `contain: paint/layout`, `will-change: transform` or `backdrop-filter` becomes the containing block for `position: fixed` descendants (MDN, containing block). The fixed element then scrolls with that ancestor. Common triggers in this stack: a Motion page-transition wrapper animating `transform`, a smooth-scroll wrapper, a GSAP pin spacer (pinned elements get `transform` unless `pinReparent: true` or the fixed child sits outside), a glass card with `backdrop-filter` around a fixed tooltip.
  Fix: render fixed UI (header, cursor, menu, modals, toasts) as a sibling of the animated wrapper, or through a React portal to `document.body`. Animate the page content, not the layout root.
- `position: sticky` silently fails when any ancestor between it and the scroller has `overflow: hidden | auto | scroll` (those create a scroll container). Fix: use `overflow: clip` (does not create a scroll container) for horizontal overflow control.
- `background-attachment: fixed` is ignored on iOS (treated as `scroll`). Use a fixed-position pseudo-element or a GSAP parallax instead.

### 1.4 Horizontal overflow: `overflow-x` on body vs html, and `100vw`

- `overflow-x: hidden` on `body` alone does not stop sideways panning on iOS; people then add it to `html` too, which turns `body` into the scroll container on some engines and breaks ScrollTrigger (it measures `window`), Lenis and `position: sticky`.
  Fix: never set `overflow` on `html` or `body`. Find the overflowing element (the layout checker does this). For deliberate bleed (marquees, off-canvas decorations) wrap the section in `overflow-x: clip`.
- `100vw` includes the classic scrollbar width on Windows and Linux desktop (about 15 to 17 px), so `width: 100vw` produces a horizontal scrollbar on Windows only. Mac and phones use overlay scrollbars, so the bug never shows on the developer's Mac. Fix: use `width: 100%` for full-bleed sections placed outside the centred container, or full-bleed with `margin-inline: calc(50% - 50cqi)` inside a container-type element. `scrollbar-gutter: stable` reserves the gutter and stops layout jumps when a modal locks scroll, but does not fix `100vw`.
- Note for automation: Playwright's headless Chromium hides scrollbars by default, so the `100vw` bug is invisible to the checker unless scrollbars are switched back on (see section 4).

### 1.5 Rubber-band overscroll

- iOS bounces at the top and bottom; Chrome Android shows a stretch effect and pull-to-refresh. Dark sites flash the `html` background during the bounce.
  Fix: set `background-color` on `html` to match the first and last section; `overscroll-behavior-y: none` on `html` (supported on iOS 16+ per caniuse, though GSAP docs say iOS has ignored it in the past, so verify on device); `overscroll-behavior: contain` on modals, drawers and horizontal scrollers so the page behind does not scroll.
- Lenis has its own `overscroll` option (default `true`, mirrors the CSS property) (Lenis).

### 1.6 Autoplay video on iOS and in-app browsers

Rules (WebKit, "New video policies for iOS"):
- `<video muted>` may autoplay without a gesture; video with no audio track may too.
- `playsinline` is required to play inline on iPhone instead of opening full screen.
- Autoplay video pauses when it scrolls out of view.
- If the video gains an audio track or is unmuted without a gesture, playback pauses.

Write it as: `<video autoplay muted loop playsinline preload="metadata" poster="/hero.avif">`. In React set `muted` as a property too (React has had bugs where the `muted` attribute is not reflected into the DOM; `ref.current.muted = true` before `play()` is the safe pattern) (secondary).

Low Power Mode on iOS blocks autoplay entirely (secondary but consistently reported). `video.play()` returns a promise that rejects: catch it and leave the poster visible, never a black box. Treat the poster as the design, the video as an extra.

In-app browsers: iOS apps use `WKWebView`, where inline playback depends on the app setting `allowsInlineMediaPlayback` (Apple WKWebViewConfiguration docs: default is false on iPhone). If an app leaves it off, `playsinline` is ignored and video goes full screen. Instagram and Facebook currently allow inline muted autoplay in most tests (secondary), but test by sending the link to yourself in each app.

### 1.7 Video with transparency (alpha)

- Safari supports alpha only in HEVC (`.mov` or `.mp4`, `hvc1`). Safari plays WebM but "does not support alpha transparency" (caniuse webm note), so a WebM alpha source shows a black box in Safari.
- Chrome and Firefox support alpha in VP9 WebM. Chrome on macOS can decode HEVC but not its alpha (secondary), so source order cannot satisfy both engines on every OS.
- Fix, in order of preference: avoid alpha video (use a matte background baked into the video, a Rive or Lottie file, an animated AVIF or WebP or a sprite sheet); or use a "stacked alpha" video (colour and alpha side by side in one ordinary H.264 file) composited by a tiny WebGL shader (secondary technique, widely used); or select the source in JavaScript after detecting the engine. Always provide an H.264 MP4 for non-alpha hero video; it plays everywhere.

### 1.8 Input zoom and form styling

- iOS Safari zooms the page when focusing an input whose font size is under 16 px and does not zoom back out. Fix: `font-size: max(16px, 1rem)` on `input, select, textarea` (Tailwind: `text-base` on form controls; never `text-sm` on mobile).
- Autofill: Chrome and Safari paint autofilled fields with their own background. Style `input:autofill` and `input:-webkit-autofill` with `-webkit-box-shadow: 0 0 0 1000px var(--field-bg) inset` and `-webkit-text-fill-color: var(--field-fg)`; transitions on `background-color` with a very long duration is an older trick (secondary).
- Date and time inputs on iOS render a native control that ignores some sizing; an empty `type=date` can collapse in height and its text centres (secondary). Set a `min-height` and `::-webkit-date-and-time-value { text-align: start }` (secondary); use `appearance: none` only if you restyle the control completely. On a marketing site prefer a plain text field or a select for dates.
- `-webkit-appearance: none` on buttons and search inputs removes iOS rounded gloss; Tailwind preflight already resets buttons.

### 1.9 Prefixes still needed in 2026

Let the build add them (section 2), but know which ones matter so the agent can verify the built CSS:
- `-webkit-backdrop-filter` (Safari before 18 and iOS before 18)
- `-webkit-background-clip: text` and `-webkit-text-fill-color` for gradient text; `-webkit-text-stroke` for outline text (only exists prefixed, works in every engine)
- `-webkit-mask-*` for older Chromium and Samsung
- `-webkit-line-clamp` with `display: -webkit-box` (only prefixed form exists)
- `-webkit-user-select` (iOS)
- `-webkit-text-size-adjust: 100%` (iOS landscape text inflation)
- `-webkit-tap-highlight-color: transparent` (no standard version; Tailwind v4 preflight sets it on `html`)
- `::-webkit-scrollbar { display: none }` alongside `scrollbar-width: none` for Safari before 18.2

### 1.10 Hover sticking on touch

- On touch screens the first tap triggers `:hover` and it stays until the user taps elsewhere: cards stay "lifted", menus stay open, magnetic buttons stay offset.
- Fix: put hover effects inside `@media (hover: hover) and (pointer: fine)`. Tailwind v4 already compiles the `hover:` variant inside `@media (hover: hover)` (Tailwind v4 upgrade guide), but custom CSS, Motion `whileHover` and GSAP `mouseenter` handlers do not. For Motion use `whileHover` only on components that check `window.matchMedia('(hover: hover)')`, and prefer `whileTap` for touch feedback. For GSAP put pointer effects inside `gsap.matchMedia()` with `"(hover: hover) and (pointer: fine)"`.
- Never hide essential content (captions, prices, buttons) behind hover; on touch it must be visible by default.
- Custom cursors: only mount on `(pointer: fine)`; hide the real cursor only after the custom one has mounted.

### 1.11 `touch-action`, pointer events and gestures

- Use Pointer Events for drag, magnetic and tilt effects; they cover mouse, pen and touch.
- Horizontal carousels and drag sliders: `touch-action: pan-y` so vertical page scroll still works while horizontal drag is handled by script.
- WebGL canvases: `OrbitControls` and many drag handlers set `touch-action: none` on the canvas. On a full-screen hero canvas that traps the user: they cannot scroll past it on a phone (secondary, common report). Fix: disable controls on touch; or set `touch-action: pan-y` and only rotate on horizontal drags; or make the canvas `pointer-events: none` on touch.
- `touch-action: manipulation` removes double-tap zoom delay on custom buttons (not needed for normal links with the width=device-width meta).

### 1.12 Backdrop-filter performance

- Large or many `backdrop-filter: blur()` layers are expensive on mid-range Android and older iPhones, especially over moving content (video, WebGL, parallax), and each one also creates a containing block for fixed descendants (1.3).
- Rules: at most one or two blurred surfaces visible at once, small blur radius (8 to 16 px), never animate the blur radius, never put blur over a playing video on mobile. Provide a solid semi-opaque fallback inside `@supports not (backdrop-filter: blur(1px))` and under `prefers-reduced-transparency: reduce` where supported.

### 1.13 WebGL, three.js, R3F and OGL on phones

- Context limits: browsers cap live WebGL contexts per page; Chromium drops the oldest context past its limit (commonly cited as 16 on desktop and fewer on Android) and Safari behaves similarly (secondary). Each `<Canvas>` (R3F) or `new Renderer()` (OGL) is one context. Fix: one canvas per page. In R3F use drei `<View>` to render several scenes through one canvas; in OGL share one renderer.
- Context loss: iOS drops WebGL contexts under memory pressure and when the tab is backgrounded. Listen for `webglcontextlost` (call `event.preventDefault()` to allow restore) and `webglcontextrestored`; show the static fallback image meanwhile. Test with `gl.getExtension('WEBGL_lose_context').loseContext()`.
- Memory: iOS Safari kills the tab ("A problem repeatedly occurred") rather than throwing when memory runs out; the limit depends on device RAM (secondary). Budget: textures compressed with KTX2/Basis (GPU memory several times smaller than PNG/JPEG), no texture over 2048 px on mobile, `dispose()` geometries, materials and textures on unmount. Do not mount the canvas until it is near the viewport.
- Max texture size: read `gl.getParameter(gl.MAX_TEXTURE_SIZE)`; modern iPhones report 16384 but older and low-end devices report 4096 (secondary). Never ship a texture larger than 4096 without checking.
- Canvas size: iOS limits a single canvas to about 16.7 million pixels (4096 x 4096) and total canvas memory per page (secondary). A full-screen canvas at DPR 3 on a large iPhone is close to that.
- DPR cap: R3F `<Canvas dpr={[1, 2]}>`; OGL `new Renderer({ dpr: Math.min(devicePixelRatio, 2) })`. Pair with drei `<PerformanceMonitor>` to drop to DPR 1 when frames fall.
- Precision: use `precision highp float` only where needed; some Android GPUs give mediump in fragment shaders, which bands gradients and noise (secondary). Test shader output on the cheap Android.
- Fallback when WebGL is unavailable or blocked (some corporate machines, `--disable-gpu`, old Android WebViews): detect with `!!document.createElement('canvas').getContext('webgl2')` and render the poster image. Also fall back under `prefers-reduced-motion: reduce` or when `navigator.connection?.saveData` is true (Chromium only).

### 1.14 Smooth scroll libraries and native momentum

- Lenis smooths wheel input only by default; on touch devices it leaves native momentum alone because `syncTouch` defaults to `false`. Keep it that way. Lenis documents `syncTouch` as "can be unstable on iOS<16" and lists "touch events may behave unexpectedly when syncTouch is enabled on iOS < 16" (Lenis). `infinite: true` requires `syncTouch` on touch, so avoid infinite scroll pages.
- Lenis limitations it documents itself: no CSS scroll-snap support (use `lenis/snap`); "capped to 60fps on Safari ... and 30fps on low power mode"; smooth scroll stops over iframes; fixed elements can lag on pre-M1 macOS Safari; nested scroll areas need `allowNestedScroll` or `data-lenis-prevent` (Lenis).
- Integration with GSAP, as documented by Lenis: `lenis.on('scroll', ScrollTrigger.update)`, drive Lenis from `gsap.ticker.add((t) => lenis.raf(t * 1000))` and `gsap.ticker.lagSmoothing(0)`. Do not also set `autoRaf: true` (two loops).
- Import `lenis/dist/lenis.css` (it disables CSS `scroll-behavior: smooth` while Lenis runs; having both makes anchor jumps double-animate).
- Modals, menus, code blocks and maps need `data-lenis-prevent`; call `lenis.stop()` when a modal opens and `lenis.start()` on close.
- Under `prefers-reduced-motion: reduce` do not start Lenis at all.

### 1.15 Scroll snap

- Lenis does not support CSS scroll snap (above). If a page needs snap (a vertical story), either drop Lenis on that page or use `lenis/snap`.
- `scroll-snap-type: y mandatory` on the root plus content taller than the viewport traps users on iOS (they cannot reach the bottom of a tall section) (secondary). Use `proximity` for vertical page snap and `mandatory` only for horizontal carousels where each item fits.
- Chrome re-snaps after layout changes (images loading, fonts swapping), Safari does not always; give snap items fixed aspect ratios.

### 1.16 View Transitions with fallbacks

```css
@view-transition { navigation: auto; } /* ignored where unsupported */
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation: none !important; }
}
```
```js
function swap(update) {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return update();
  return document.startViewTransition(update);
}
```
- Cross-document transitions only work for same-origin navigations and are now in Chrome, Safari 18.2+ and Firefox 162+, not Samsung Internet 31 (caniuse). In a Next.js App Router site most navigations are client-side, so use same-document transitions (React's `<ViewTransition>` / Next `experimental.viewTransition`, status still experimental in Next docs, secondary) and treat cross-document as a bonus for full page loads.
- `view-transition-name` must be unique on the page at the moment of capture; duplicate names abort the transition with a console error. The checker can catch this (section 4).

### 1.17 Scroll-driven animations with fallbacks

```css
.reveal { opacity: 1; transform: none; } /* finished state is the default */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .reveal { animation: reveal linear both; animation-timeline: view(); animation-range: entry 0% cover 30%; }
  }
}
```
- They run off the main thread in Chrome and follow native scroll position, so they keep working with Lenis (Lenis scrolls the real window).
- Do not mix one element's CSS scroll timeline with a GSAP tween on the same property.

### 1.18 Typography and fonts

- `-webkit-font-smoothing: antialiased` only affects macOS (Safari and Chrome); Windows and Android ignore it. Light text on dark looks thinner on Mac with it on; check the weight on Windows where text looks heavier.
- Faux bold and italic: if a weight or style is missing, browsers synthesise it, Safari most visibly. Use `next/font` with the variable file so the full weight range is declared in `@font-face`, and add `font-synthesis: none` on `html` once every used weight exists.
- Variable font axes: Safari applies the `opsz` axis automatically (`font-optical-sizing: auto` is the default); headlines may look different from a static design comp. Set `font-variation-settings` explicitly only when the comp depends on it.
- `text-rendering: optimizeLegibility` on long text is slow on Android (secondary); leave it off.
- Emoji: Windows uses Segoe UI Emoji and does not draw flag emoji (shows letter pairs). Add `"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji"` at the end of font stacks and avoid flag emoji in UI.
- Large-text settings: Android font scaling and Samsung Internet's own text size setting enlarge text inside fixed-height components. Test at 130% text size; avoid fixed heights on text containers.

### 1.19 Colour scheme and forced dark modes

- Samsung Internet recolours pages itself when its dark mode is on; it uses the site's own dark styles only when the page declares `<meta name="color-scheme" content="light dark">` and provides `prefers-color-scheme: dark` styles (Samsung). Chrome Android has a similar "auto dark" feature for pages (secondary).
- Fix: declare the colour scheme you actually support. Light-only site: `color-scheme: light` on `:root` plus `<meta name="color-scheme" content="light">` (Chrome's opt-out value is reported as `only light`, secondary). Dark-only site: `color-scheme: dark`. Both: `light dark` and real dark tokens. Next: `export const viewport = { colorScheme: 'light' }`.
- Form controls, scrollbars and the default background follow `color-scheme`, so declaring it also stops white inputs on a dark site.

### 1.20 Reduced motion and Low Power Mode

- `prefers-reduced-motion: reduce`: GSAP through `gsap.matchMedia()`, Motion through `<MotionConfig reducedMotion="user">`, CSS through media queries, Lenis not started, WebGL replaced by a still frame or a slow ambient loop with no parallax. Content must be fully visible with motion off.
- Low Power Mode on iOS has no web API. Its effects: autoplay blocked, `requestAnimationFrame` capped at 30 fps (Lenis), CSS animations throttled (secondary). Detect indirectly: `video.play()` rejection, or measure frame rate for one second and drop heavy effects under ~40 fps.
- Chrome's Energy Saver on laptops on battery also caps frame rate (secondary).

### 1.21 `requestAnimationFrame`, throttling and 120 Hz

- rAF stops in background tabs; timers in hidden tabs are throttled hard in Chrome (developer.chrome.com, intensive throttling). GSAP's lag smoothing hides the jump on return; Lenis recommends `lagSmoothing(0)`, so a returning tab may jump one frame. ScrollTrigger refreshes on `visibilitychange` by default (`autoRefreshEvents`, GSAP).
- Cross-origin iframes (embedded maps, video players) are throttled until interacted with in Chromium.
- High refresh: Chrome on 120 Hz Android and ProMotion Macs runs rAF at 120 fps; Safari is capped at 60 (Lenis, WebKit bug 173434). Every custom animation (R3F `useFrame`, OGL loop, cursor followers, lerps) must scale by delta time, never by frame count, or it runs twice as fast on 120 Hz screens. Lerp factor pattern: `1 - Math.pow(1 - k, delta * 60)`.

### 1.22 Images and lazy loading

- AVIF is widely available; `next/image` with `formats: ['image/avif', 'image/webp']`. AVIF decodes slower than WebP; for long image sequences (scroll-scrubbed frames) use WebP or a video (secondary).
- `loading="lazy"` thresholds differ: Chromium starts loading 1250 to 2500 px ahead depending on connection (web.dev), Safari and Firefox load closer to the viewport, so images pop in during fast scrolls on Safari. Never lazy-load above-the-fold images, images inside pinned sections or frames of a scroll sequence; preload those explicitly. Firefox lazy-loads iframes only since 121 (caniuse).
- Give every image `width`/`height` or an aspect ratio to keep CLS at zero; ScrollTrigger positions are also wrong if images change height after `refresh()`.

### 1.23 Browser-specific notes

Safari (macOS and iOS):
- All iOS browsers (Chrome, Firefox, Edge, in-app) use WebKit, except alternative engines allowed in the EU since iOS 17.4, which are rare (Apple developer news). "Works in Chrome on iPhone" therefore means "works in Safari".
- Scroll position and touch coordinates are misreported intermittently on iOS (GSAP normalizeScroll doc), causing jitter in scroll-linked effects.
- `scrollend` only from Safari 26.2.

Firefox:
- Logs "This site appears to use a scroll-linked positioning effect" when JavaScript repositions elements in scroll handlers (firefox-source-docs, linked from GSAP). Harmless, but it signals effects that will lag one frame behind asynchronous scrolling.
- Missing in Firefox today: `text-wrap: pretty`, `interpolate-size`, `text-size-adjust` (desktop). Treat them as enhancements.
- `mix-blend-mode` cursors and blended text over WebGL canvases or `backdrop-filter` layers can composite differently (secondary). Check blend effects in Firefox by eye.
- Playwright's Firefox does not support `isMobile` (already handled in the checker).

Samsung Internet:
- Chromium based but behind Chrome; caniuse shows no cross-document View Transitions and partial anchor positioning in version 31.
- Forced dark mode (1.19), large text setting (1.18), built-in content blockers and a "video assistant" overlay on videos (secondary).
- Debuggable over USB through `chrome://inspect` (secondary).

In-app browsers (Instagram, Facebook, TikTok, LinkedIn, WhatsApp):
- iOS: `WKWebView` (WebKit, but not Safari: no Safari toolbar, app's own bars, inline media depends on app config) or `SFSafariViewController` (real Safari engine and behaviour; some apps, WhatsApp among them, use it, secondary). Android: Android System WebView (Chromium, updated through Play Store, can lag on old devices).
- Effects seen in the field (secondary): different viewport heights because of app toolbars, `100vh` mismatches, autoplay rules set by the app, some apps inject scripts into pages, slow first load because nothing is cached, `window.open` and downloads blocked, cross-document View Transitions missing on older WebViews.
- Rules: no essential feature behind a new API, every effect has a static state, no dependence on `localStorage` persisting between sessions and test by pasting the URL into an Instagram DM and a WhatsApp chat and opening it there.

## 2. Tools that prevent problems automatically

### 2.1 Browser target

- Browserslist queries (BL): `baseline widely available` selects browser versions that support every Widely available feature (interoperable for at least 30 months); `baseline newly available`; `baseline 2024` style year queries; `... with downstream` adds Samsung Internet, Opera and other Chromium or Gecko derivatives through `baseline-browser-mapping`.
- Recommended for this playbook, in `package.json`:
  ```json
  "browserslist": ["baseline widely available with downstream"]
  ```
  This keeps the target moving forward automatically and includes Samsung Internet. It sits above Tailwind v4's own floor (Safari 16.4, Chrome 111, Firefox 128 per Tailwind docs), so the two never disagree.
- Keep the data fresh: `npx update-browserslist-db@latest` in the monthly maintenance task; `baseline-browser-mapping` prints a warning when its data is old.
- Next.js reads `browserslist` from `package.json` for SWC and CSS; without it Next targets roughly Chrome 111, Edge 111, Firefox 111, Safari 16.4 (Next "Supported browsers" page, from memory, secondary).

### 2.2 CSS processing

- Tailwind v4 runs Lightning CSS internally: vendor prefixes, nesting lowering and modern colour fallbacks for its target. Verify, not assume: after `next build`, grep `.next/static/css/*.css` for `-webkit-backdrop-filter` when the source uses `backdrop-blur`. Add this to the checker or CI.
- CSS outside Tailwind's pipeline (plain CSS modules, third-party CSS) may not get prefixes. Options: add `autoprefixer` after `@tailwindcss/postcss` in `postcss.config.mjs` (it reads the same browserslist), or write the prefixed lines by hand for the short list in 1.9. `postcss-preset-env` is not needed with Tailwind v4 and can fight with Lightning CSS; skip it.
- Adding any custom `postcss.config` replaces Next's built-in defaults (Next docs on PostCSS), so list every plugin you rely on.

### 2.3 Linters that know about browser support

- `@eslint/css` with the `css/use-baseline` rule: flags CSS properties, values, selectors and at-rules that are not Baseline (default level: widely available). Best fit because it uses the same Baseline data.
- `eslint-plugin-compat`: flags JavaScript Web APIs (for example `document.startViewTransition`, `scrollend`) that the browserslist target lacks, unless guarded. Set `settings.polyfills` for anything you feature-detect deliberately.
- `stylelint-no-unsupported-browser-features` (wraps `doiuse`) for teams on Stylelint; `doiuse` itself runs as a CLI on built CSS. Either is fine; do not run both linters on the same files.
- Rule for the agent: every lint warning about support must be answered by a feature query (`@supports`, `if ('x' in y)`) or a fallback, not by disabling the rule.

### 2.4 `@supports` and feature-detection patterns to standardise

```css
@supports (animation-timeline: view()) { ... }
@supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)) { ... }
@supports not (height: 100svh) { .hero { min-height: 100vh; } }
@supports (text-wrap: balance) { h1, h2 { text-wrap: balance; } }
@media (hover: hover) and (pointer: fine) { ... }
@media (prefers-reduced-motion: no-preference) { ... }
```
```js
const canVT = 'startViewTransition' in document;
const canWebGL2 = !!document.createElement('canvas').getContext('webgl2');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
```

### 2.5 Polyfills worth using in 2026

- Almost none. Next.js already ships the small set it needs.
- Scroll-driven animations polyfill (`scroll-timeline`): no longer worth it now that all three engines ship; it was heavy and main-thread. Use the `@supports` fallback instead.
- View Transitions: no polyfill; feature-detect.
- `inert`, `dialog`, `:focus-visible`, `IntersectionObserver`, `ResizeObserver`: all widely available, no polyfill.

### 2.6 Data sources

- `web-features` (npm): the Baseline data behind MDN, caniuse and the linters.
- `caniuse-lite`: what Browserslist and Autoprefixer read.
- `baseline-browser-mapping`: maps Baseline status to browser versions, including downstream browsers.
- User-agent parsing (`ua-parser-js` or similar): only for analytics or for a narrow, documented in-app-browser workaround. Never for feature decisions; use feature detection.

## 3. Testing

### 3.1 What Playwright WebKit does and does not reproduce

From PW docs: Playwright's WebKit "is derived from the latest WebKit main branch sources, often before these updates are incorporated into Apple Safari"; it cannot drive branded Safari; "availability of certain features ... may vary between operating systems" and "available media codecs vary substantially between Linux, macOS and Windows"; "for the closest-to-Safari experience you should run WebKit on mac".

It does reproduce: WebKit layout and CSS support gaps, missing JavaScript APIs, flexbox and grid differences, `:has()` and container query behaviour, most font fallback differences, console errors specific to WebKit.

It does not reproduce (practical list):
- iOS URL bar collapse and its resize events, safe-area insets, the home indicator, the iOS 26 floating toolbar.
- iOS touch scrolling physics, momentum, rubber-band and the scroll-position misreporting GSAP describes.
- Low Power Mode, thermal throttling, real GPU memory limits, tab kills and WebGL context loss under pressure.
- Real codec support (HEVC alpha, H.264 licensing differences on Linux builds), autoplay policy as Safari applies it.
- Safari's 60 fps cap, ProMotion behaviour, real font rendering on Apple displays.
- In-app WebViews, SFSafariViewController, iOS form autofill and native date pickers, keyboard behaviour.
- It also runs ahead of shipping Safari, so a feature can pass in Playwright WebKit and still be missing on users' iPhones. Cross-check the version table above.

Device emulation limits (PW emulation docs): `isMobile` makes the meta viewport count and enables touch events; it is not supported in Firefox. `hasTouch` enables touch events. Presets assume a platform and user agent. Emulation changes size, DPR, touch and UA; it does not change the engine, so "iPhone 15" in Chromium is still Chromium.

### 3.2 Real-device options (free or open-source access)

- Own devices first: one iPhone on the current iOS and one cheap Android (Samsung A-series is ideal because it brings Samsung Internet and a weak GPU).
- Android Emulator (Android Studio, free on Windows): Chrome and installable Samsung Internet APK; good for layout and debugging, weak for GPU and performance truth.
- Xcode iOS Simulator: requires a Mac. Runs the real Safari engine of that iOS version but on Mac hardware, so not for performance.
- BrowserStack: free web and mobile testing on its real device cloud for open-source projects (browserstack.com/open-source). Apply with the public repo.
- LambdaTest and Sauce Labs: both have run free plans for open-source projects (secondary); free trials otherwise. Appetize runs iOS and Android simulators in the browser with a small free allowance (secondary).
- Debugging on device:
  - Android: enable USB debugging, open `chrome://inspect` on the desktop Chrome, inspect Chrome and Samsung Internet tabs with full DevTools.
  - iOS: Safari Web Inspector needs a Mac (Settings > Safari > Advanced > Web Inspector on the phone). From Windows there is no free official route; `ios-webkit-debug-proxy` (open source) gives partial access (secondary).
  - On-device consoles when no cable is available: Eruda or vConsole, loaded only when the URL has `?debug=1` and never in production builds by default.
- Opening the local site on a phone:
  - Same Wi-Fi: `next dev` already listens on 0.0.0.0 (Next CLI), open `http://<laptop-LAN-IP>:3000` on the phone. Add the IP to `allowedDevOrigins` in `next.config`: Next "blocks cross-origin requests to dev-only assets and endpoints during development by default", so without it HMR and some assets fail and the page can look broken on the phone only.
  - HTTPS: `next dev --experimental-https` makes a certificate with `mkcert` that is trusted on the laptop only; the phone will not trust it unless you install the mkcert root CA on the phone. Plain HTTP on a LAN IP is not a secure context, so APIs such as device orientation permission, clipboard and service workers do not work.
  - Easiest real HTTPS: Cloudflare quick tunnel `cloudflared tunnel --url http://localhost:3000` (free, no account, random `trycloudflare.com` URL), then `allowedDevOrigins: ['*.trycloudflare.com']`. ngrok works too but the free tier shows an interstitial page and needs an account.
  - Best of all for final checks: a preview deployment URL (production build, real CDN, real caching).

### 3.3 Visual regression

- Playwright `toHaveScreenshot`: baselines are per browser and per OS, so generate and compare inside the same Docker image (the official Playwright image) in CI. Use `animations: 'disabled'` (stops CSS animations and transitions, not GSAP or rAF loops), `mask` for video and canvas, and a `?static=1` or reduced-motion context so GSAP renders final states.
- Lost Pixel (open source, Playwright based) for page-level baselines with a review step; BackstopJS (open source) is the older alternative. Argos has a free hobby tier (performance note says 5,000 screenshots a month) if hosted review is wanted.
- Do not screenshot-diff WebGL scenes; check them with a "canvas is not blank" pixel probe instead.

### 3.4 Recommended free test matrix

Automated on every change (local or CI):
| Engine | Viewports | Context flags | Purpose |
|---|---|---|---|
| Chromium | 320x640, 360x780, 375x812, 390x844, 414x896, 844x390, 768x1024, 1024x768, 1280x800, 1440x900, 1920x1080 | touch + isMobile under 1024 | Layout, overflow, CLS, jank (already in checker) |
| Chromium | 390x844 | `reducedMotion: 'reduce'` | Content visible without motion |
| Chromium | 390x844 | `colorScheme: 'dark'` | Forced dark side effects |
| Chromium | 390x844 | `javaScriptEnabled: false` | Nothing hidden by initial animation states |
| Chromium | 1440x900 | scrollbars visible (`ignoreDefaultArgs: ['--hide-scrollbars']`) | `100vw` overflow on Windows |
| Chromium | 390x844, DPR 3 | CPU throttle 4x, slow 4G | Jank and canvas size on weak phones |
| Chromium | 390x844 | WebGL disabled | Fallback renders, no errors |
| WebKit | 390x844 (isMobile), 1440x900 | | Safari layout and API gaps |
| Firefox | 390x844, 1440x900 | no isMobile | Gecko layout, missing features |

Before launch, by hand (cloud or own devices):
| Device | Browser | Why |
|---|---|---|
| iPhone on current iOS (26 or 27) | Safari, then Instagram and WhatsApp in-app | URL bar, safe areas, autoplay, WebGL memory, momentum, Low Power Mode |
| Older iPhone on the oldest iOS the browserslist covers (iOS 17 or 18) | Safari | Fallbacks for scroll-driven animations, View Transitions |
| Cheap Samsung Android | Samsung Internet and Chrome | Weak GPU, forced dark, text size, backdrop-filter cost |
| Windows laptop | Chrome or Edge, Firefox | Classic scrollbars, font rendering, emoji |
| Mac | Safari | Desktop Safari, trackpad plus Lenis feel, 60 fps cap |

### 3.5 What to check by hand on one real iPhone and one cheap Android (15 minutes each)

1. Load the home page on mobile data, not Wi-Fi: first paint, hero poster then video, fonts with no flash of faux bold.
2. Scroll slowly then flick fast top to bottom: no jumps when the URL bar collapses or expands, pinned sections stay pinned, nothing pops in late.
3. Scroll back up past every pinned section: no reversed or stuck states.
4. Rotate to landscape and back: no horizontal scroll, safe-area padding on the notch side, ScrollTrigger recovers.
5. Tap every card and button: no stuck hover state, tap feedback visible, tap targets comfortable.
6. Focus every form field: no page zoom, keyboard does not cover the submit button, autofill colours fit the design.
7. Open the menu and any modal: page behind does not scroll, rubber-band does not reveal a different background colour.
8. Switch on Low Power Mode (iPhone) or battery saver (Android) and reload: poster shows instead of black video, animations still finish.
9. Turn on Reduce Motion: all content visible, no smooth scroll, no parallax.
10. Switch the phone to dark mode (and Samsung Internet dark mode): colours unchanged if the site is light-only.
11. Set text size to the largest standard step: no clipped headings or buttons.
12. Leave the tab for a minute, return: WebGL scene still renders (no black canvas), scroll position intact.
13. Open the link from an Instagram DM and a WhatsApp chat: layout, video and navigation all work inside the app.
14. Navigate between pages: View Transitions animate or degrade cleanly, scroll restores to the top.
15. Watch for a tab reload ("A problem repeatedly occurred") on the iPhone on the heaviest page: that is a memory kill.

## 4. Additions for `scripts/check-layout.mjs`

The current checker (178 lines) runs Chromium at 11 sizes, optionally Firefox and WebKit at 390x844 and 1440x900, sets `hasTouch` under 1024 and `isMobile` for portrait touch sizes except Firefox and scrolls each page. It reports overflow, clipping, edge text, text under 12 px, tap targets under 44 px, CLS over 0.05, frames over 100 ms, console and page errors and failed requests. Proposed additions, ranked by bugs caught per line of code:

1. Fixed and sticky ancestor scan (catches 1.3 without any device). In the page evaluate step:
   ```js
   const bad = (s) => s.transform !== 'none' || s.filter !== 'none' || s.perspective !== 'none' ||
     /paint|layout|strict|content/.test(s.contain) || /transform|filter/.test(s.willChange) ||
     (s.backdropFilter && s.backdropFilter !== 'none') || (s.webkitBackdropFilter && s.webkitBackdropFilter !== 'none');
   for (const el of document.querySelectorAll('*')) {
     const pos = getComputedStyle(el).position;
     if (pos !== 'fixed' && pos !== 'sticky') continue;
     for (let a = el.parentElement; a && a !== document.documentElement; a = a.parentElement) {
       const s = getComputedStyle(a);
       if (pos === 'fixed' && bad(s)) { issues.push(`Fixed element inside transformed/filtered ancestor: ${describe(el)} in ${describe(a)}`); break; }
       if (pos === 'sticky' && /(hidden|auto|scroll)/.test(s.overflowX + s.overflowY)) { issues.push(`Sticky element inside overflow ancestor (use overflow: clip): ${describe(el)} in ${describe(a)}`); break; }
     }
   }
   ```
   Also flag `overflow` set on `html` or `body` other than `visible`/`clip`.

2. iOS-style URL bar resize simulation (touch viewports only). After the first full scroll: record `getBoundingClientRect()` of pinned elements (`.pin-spacer > *`) and fixed bottom elements, then `page.setViewportSize({ width, height: height + 80 })`, wait 300 ms, scroll a little, set it back to the original height and compare. Report: any pinned element whose top moved more than 2 px while it should be pinned; any fixed bottom element whose `rect.bottom` no longer equals `innerHeight`; count of ScrollTrigger refreshes if `window.ScrollTrigger` is exposed (`ScrollTrigger.addEventListener('refresh', ...)`), where more than zero on a touch context means `ignoreMobileResize` is missing. Chromium with `isMobile` and `hasTouch` makes GSAP treat the context as touch-only, so this works there; note in the report that it only approximates iOS.

3. No-JavaScript and reduced-motion passes (catches content hidden by GSAP `from()` initial states and Motion `initial={{ opacity: 0 }}`). New contexts at 390x844 with `javaScriptEnabled: false` and with `reducedMotion: 'reduce'`. After scrolling, flag visible-area elements containing text whose computed `opacity` is under 0.1 or `visibility: hidden`, and in the reduced-motion pass flag `document.getAnimations()` that are still running with infinite iterations and any `html.lenis` class (Lenis should not start).

4. Visible scrollbar pass for `100vw` (Windows bug). Launch one extra Chromium with `ignoreDefaultArgs: ['--hide-scrollbars']` at 1440x900 and 1920x1080 and rerun only the horizontal-overflow check. Confirm the flag name against the installed Playwright version before relying on it.

5. Video autoplay check. For each `video[autoplay]`: report missing `muted`, `playsinline` or `poster`; after 2 s report `paused === true` or `readyState < 2` in Chromium; report sources lacking an `video/mp4` H.264 option; report `webm` sources with no HEVC alternative when the element is marked transparent (`data-alpha`). In WebKit on Windows/Linux only check attributes, because codec support differs from real Safari (PW docs).

6. WebGL checks.
   - Count canvases with a WebGL context (`canvas.getContext('webgl2') || canvas.getContext('webgl')` returns an existing context for canvases already used): warn above 1.
   - Canvas pixel size: warn when `canvas.width * canvas.height > 16_777_216` at DPR 3 (run a 390x844 context with `deviceScaleFactor: 3`).
   - Forced context loss: call `getExtension('WEBGL_lose_context').loseContext()` on each canvas, wait 1 s, flag page errors and flag the canvas area if no fallback element became visible (convention: `[data-webgl-fallback]`).
   - WebGL disabled run: Chromium launched with `args: ['--disable-webgl', '--disable-3d-apis']`; flag page errors and blank hero areas.
   - Blank canvas probe in the normal run: read a few pixels via `toDataURL` downscaled or `readPixels` with `preserveDrawingBuffer` off handled by screenshot sampling; flag fully transparent or single-colour canvases.

7. Slow device pass (Chromium only, through CDP):
   ```js
   const cdp = await context.newCDPSession(page);
   await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
   await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 });
   ```
   Reuse the existing long-frame collector; report frames over 100 ms and time to first visible hero content.

8. Dark scheme pass: context with `colorScheme: 'dark'` at 390x844. Read `getComputedStyle(document.documentElement).colorScheme` and the `meta[name=color-scheme]` content; if the site has no dark styles (screenshot identical to light) but `color-scheme` is missing or includes `dark`, report "declare color-scheme: light". If the page has dark styles, run the existing contrast and edge checks on it.

9. Static CSS rule scan (once per page, any engine): walk `document.styleSheets` (same-origin) recursively and report
   - `:hover` rules not nested inside a `(hover: hover)` media rule (custom CSS that will stick on touch),
   - `100vw` in width or min-width declarations,
   - `100vh` used for `height` or `min-height` without an `svh`/`dvh` declaration in the same rule,
   - `background-attachment: fixed`,
   - `backdrop-filter` without `-webkit-backdrop-filter` in the built CSS (also grep `.next/static/css` in CI),
   - `animation-timeline` outside an `@supports` rule.

10. Form checks on touch viewports: `input, select, textarea` with computed `font-size` under 16 px ("iOS will zoom on focus"); missing `autocomplete` and `inputmode` on email and phone fields.

11. Viewport meta check: report a missing `viewport-fit=cover` when any fixed element touches the bottom or side edges; report `maximum-scale` or `user-scalable=no` as an accessibility failure; report a missing `color-scheme` declaration.

12. View Transition name check: collect computed `view-transition-name` values that are not `none`; report duplicates on the page. In Chromium, navigate between the given paths with a click on a real link and capture console errors during the transition.

13. Firefox console warnings: in the Firefox run also capture `warning` messages matching `scroll-linked positioning effect` and report them as information, not failures.

14. Broken image decode per engine: after scrolling, report `img` elements with `complete && naturalWidth === 0` (catches AVIF or format issues in WebKit builds) and images inside pinned sections that have `loading="lazy"`.

15. Optional in-app approximation: one WebKit context with `isMobile`, viewport 390x700 (bars of an in-app browser eat more height) and an Instagram-like user agent string, to exercise any UA-based branches and short-viewport layouts. Label it as an approximation in the report.

Report format suggestion: keep one section per browser and context, add a short "context" tag to each heading (`chromium-reduced-motion`, `chromium-nojs`, `chromium-urlbar`). Make passes 3, 4, 8 and 15 opt-in through flags (`--motion`, `--scrollbars`, `--dark`, `--inapp`) with an `--full` flag that turns every pass on, so the default run stays fast.

## Sources

- MDN: animation-timeline, containing block, overscroll-behavior, view transitions, scroll-driven animation timelines.
- caniuse feature data (18 Dec 2026): view-transitions, cross-document-view-transitions, animation-timeline scroll(), css-has, css-container-queries, css-masks, overflow clip, scrollbar-gutter, scrollbar-width, text-wrap balance and pretty, css-overscroll-behavior, css-backdrop-filter, css-line-clamp, background-clip-text, user-select-none, text-size-adjust, scrollend, field-sizing, interpolate-size, css-anchor-positioning, avif, webm, hevc, webgpu, css-touch-action, css-snappoints, loading-lazy-attr, viewport-unit-variants, css-env-function, css-nesting.
- InfoQ, "Firefox 159 Enables CSS Scroll-Driven Animations", Dec 2026 (secondary).
- WebKit blog: "New video policies for iOS".
- GSAP docs: ScrollTrigger.config(), ScrollTrigger.normalizeScroll(), ScrollSmoother (ignoreMobileResize).
- Lenis README (options table, GSAP integration, Limitations).
- Playwright docs: Browsers, Emulation.
- Next.js docs: next CLI (dev options, --experimental-https with mkcert), allowedDevOrigins.
- Browserslist README (Baseline queries, defaults, baseline-browser-mapping).
- Samsung Internet developer blog: "Dark mode in Samsung Internet".
- BrowserStack open source programme page.
