# Phones and browsers

Most "fine on my laptop, broken on the phone" bugs in our stack come from five places: the iPhone address bar changing the screen height, fixed or sticky elements breaking inside a moved or clipped parent, autoplay video rules, WebGL memory on iPhones and hover states that stick after a tap. Each has a known fix. Put the fixes into every site from the first commit, then let `scripts/check-layout.mjs` prove them.

Research and sources: [cross_browser_devices.md](../research/notes/cross_browser_devices.md). Support data is from December 2026; recheck a feature on caniuse before you rely on it.

## Support rules

| Feature | Status, Dec 2026 | Rule |
|---|---|---|
| CSS scroll-driven animations (`animation-timeline`) | Chrome 115, Safari 26, Firefox 159 | Only inside `@supports (animation-timeline: view())`. The default is the finished, visible state. Write `animation-timeline` after the `animation` shorthand or the shorthand resets it |
| View Transitions, same page | Chrome 111, Safari 18, Firefox 144 | Check `document.startViewTransition` first; without it, run the update directly |
| View Transitions, across pages | Chrome 126, Safari 18.2, Firefox 162, not Samsung Internet 31 | `@view-transition { navigation: auto; }` as a bonus only |
| `svh`, `dvh`, `lvh` | Everywhere | Safe |
| `overflow: clip` | Everywhere | Use it instead of `hidden` on wrappers so `sticky` keeps working |
| `:has()`, size container queries, `text-wrap: balance` | Everywhere | Safe |
| `text-wrap: pretty`, `interpolate-size`, anchor positioning | Partial | Extras only, never the only way something works |
| `backdrop-filter` | Everywhere, Safari needs the prefix before 18 | Ship `-webkit-backdrop-filter` too |
| AVIF | Everywhere | First format in `next/image` |
| WebM with transparency | Not in Safari | Never. See video rules below |
| WebGPU | Partial | WebGL2 stays the default renderer |

A feature that is not "widely available" is an extra: the page must be complete without it.

## Scaffold defaults (every site, from the first commit)

1. **Viewport:** `export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", colorScheme: "light" }` in the root layout. `viewport-fit=cover` makes `env(safe-area-inset-*)` work. Set `colorScheme` to what the site really supports: `light`, `dark` or `light dark` with real dark tokens. Never `maximum-scale=1` or `user-scalable=no`.
2. **Colour scheme:** `color-scheme` on `:root` matches the viewport value. It stops Samsung Internet and Chrome from recolouring the page and keeps form controls the right colour.
3. **Heights:** heroes and pinned sections use `min-height: 100svh`. `dvh` only for an element that must follow the toolbar live, such as a full-screen phone menu. Never plain `100vh`. Never `dvh` on anything ScrollTrigger measures.
4. **ScrollTrigger:** call `ScrollTrigger.config({ ignoreMobileResize: true })` once, before any trigger exists. Call `ScrollTrigger.refresh()` after `document.fonts.ready` and after images in pinned areas decode.
5. **normalizeScroll:** off by default. Turn on `ScrollTrigger.normalizeScroll(true)` only on a page whose pinned sections visibly jitter on a real iPhone. Never on a page where Lenis runs with `syncTouch`.
6. **Lenis:** keep `syncTouch` off (the default), so phones keep native momentum. Drive it from `gsap.ticker` with `lagSmoothing(0)` and `lenis.on("scroll", ScrollTrigger.update)`; no `autoRaf` as well. Import `lenis/dist/lenis.css`. Do not start it under reduced motion. Modals, menus and maps get `data-lenis-prevent`.
7. **Fixed UI through portals:** header, cursor, menu, modals and toasts render as siblings of the animated page wrapper or through a React portal to `document.body`. Any parent with `transform`, `filter`, `perspective`, `contain`, `will-change: transform` or `backdrop-filter` turns `position: fixed` into "scrolls with the parent".
8. **Overflow:** never set `overflow` on `html` or `body`. Wrap sections that bleed on purpose (marquees, off-screen starts) in `overflow-x: clip`. `overflow: hidden` on any parent kills `position: sticky`. Full-bleed blocks use `width: 100%`, never `100vw` (it includes the Windows scrollbar).
9. **Hover only inside `(hover: hover)`:** custom CSS hover rules sit in `@media (hover: hover) and (pointer: fine)`. Tailwind v4 `hover:` already does this; Motion `whileHover`, GSAP `mouseenter` and custom CSS do not. Custom cursors mount only on `(pointer: fine)`. Never hide prices, captions or buttons behind hover.
10. **Form fields at 16px:** `input, select, textarea { font-size: max(16px, 1rem); }`. Under 16px, iOS zooms in on focus and stays zoomed. Style `:autofill` so autofilled fields keep the design colours.
11. **Video:** `<video autoplay muted loop playsinline preload="metadata" poster="...">`. In React also set `ref.current.muted = true` before `play()`. Catch the `play()` promise and keep the poster on failure (Low Power Mode blocks autoplay). The poster is the design; the video is an extra. Always an H.264 MP4 source.
12. **No transparent WebM:** Safari shows it as a black box. Bake the background into the video, use a Rive or Lottie file or an animated AVIF or WebP. A stacked-alpha H.264 file drawn by a small shader also works.
13. **Gated new features:** scroll-driven animations inside `@supports (animation-timeline: view())`, View Transitions behind `startViewTransition` with a reduced-motion opt-out. No polyfills.
14. **Browser target** in `package.json`: `"browserslist": ["baseline widely available with downstream"]`. It moves forward on its own and includes Samsung Internet. Refresh the data monthly with `npx update-browserslist-db@latest`.
15. **Support linting:** `@eslint/css` with the `css/use-baseline` rule for CSS and `eslint-plugin-compat` for JavaScript APIs. Answer every warning with an `@supports` or `if ("x" in y)` guard plus a fallback, never by switching the rule off.
16. **WebGL:** one canvas per page (drei `<View>` for several scenes), `dpr={[1, 2]}`, KTX2 textures no larger than 2048px on phones, `dispose()` on unmount, a poster image when WebGL2 is missing, under reduced motion and on `webglcontextlost`. Scale every custom animation by delta time so 120Hz screens do not run it twice as fast.
17. **Overscroll:** `html` background matches the first and last section; `overscroll-behavior: contain` on modals, drawers and sideways rails.
18. **Fonts:** variable files through `next/font`, `font-synthesis: none` once every used weight exists, emoji fonts at the end of the stack, no flag emoji in UI.

## Pitfalls and exact fixes

| Symptom | Cause | Fix |
|---|---|---|
| Hero button hidden behind the phone toolbar on load | `100vh` equals the tallest screen state | `min-height: 100svh` |
| Pinned sections jump while scrolling on a phone | Toolbar resize triggers `ScrollTrigger.refresh()` | `ignoreMobileResize: true`; `svh`, not `dvh`, on pinned blocks |
| Fixed header scrolls away | A parent has `transform`, `filter` or `backdrop-filter` | Portal it to `document.body` |
| Sticky element never sticks | A parent has `overflow: hidden`, `auto` or `scroll` | `overflow: clip` on that parent |
| Sideways scrollbar on Windows only | `width: 100vw` | `width: 100%` |
| Parallax background frozen on iPhone | `background-attachment: fixed` is ignored on iOS | A fixed layer or a GSAP parallax |
| Card stays lifted after a tap | Hover outside `(hover: hover)` | Move the rule into the media query; `whileTap` for touch feedback |
| Page zooms when a field is tapped | Field text under 16px | `font-size: max(16px, 1rem)` |
| Black box instead of video | Missing `muted` or `playsinline`, or Low Power Mode | Both attributes, poster always visible, catch `play()` |
| Black box instead of a cut-out video | Transparent WebM in Safari | No alpha WebM (scaffold rule 12) |
| Page reloads itself on an iPhone | WebGL memory kill | One canvas, compressed textures, DPR cap, dispose |
| Full-screen canvas traps the thumb | `touch-action: none` from orbit controls | Controls off on touch, or `touch-action: pan-y` |
| White inputs on a dark site, page recoloured in Samsung dark mode | No `color-scheme` | Declare it (scaffold rule 2) |
| Bottom bar under the home indicator | No safe-area padding | `padding-bottom: max(1rem, env(safe-area-inset-bottom))` with `viewport-fit=cover` |
| Animations run double speed on 120Hz phones | Movement per frame | Movement per second: `1 - Math.pow(1 - k, delta * 60)` |

## Open the dev site on a phone

1. Same Wi-Fi: `next dev` listens on all addresses. Open `http://<laptop LAN IP>:3000` on the phone and add that IP to `allowedDevOrigins` in `next.config`, or Next blocks dev assets and the page looks broken on the phone only.
2. Real HTTPS without an account: `cloudflared tunnel --url http://localhost:3000` gives a random `trycloudflare.com` address. Add `allowedDevOrigins: ["*.trycloudflare.com"]`. Use it for anything that needs a secure context (motion sensors, clipboard).
3. Final checks: the preview deployment URL, which runs the production build.
4. A console on the phone with no cable: Eruda or vConsole, loaded only with `?debug=1`, never in production.

## What automation cannot see

Playwright WebKit on Windows is not Safari. It catches layout and API gaps. It does not reproduce the address bar, touch momentum, Low Power Mode, real GPU memory, codecs or in-app browsers. `check-layout.mjs` covers what can be checked by machine. `check-safe-area.mjs` acts like phones with a notch, a camera hole and a home bar and lists what they would cover. The rest is a handover item.

## Handover item: the 15-step real device check

The owner or the team runs this on one real iPhone and one cheap Android (a Samsung A-series phone brings Samsung Internet and a weak GPU), about 15 minutes each, before launch. List it in the handover with a tick box per step.

1. Load the home page on mobile data, not Wi-Fi: poster then video, fonts with no faux bold.
2. Scroll slowly, then flick fast top to bottom: no jumps when the address bar hides or shows, pinned sections stay pinned, nothing pops in late.
3. Scroll back up past every pinned section: nothing reversed or stuck.
4. Rotate to landscape and back: no sideways scroll, padding on the notch side, animations recover.
5. Tap every card and button: no stuck hover, visible tap feedback, comfortable targets.
6. Focus every form field: no zoom, the keyboard does not cover the submit button, autofill colours fit.
7. Open the menu and any modal: the page behind does not scroll, the bounce does not show another colour.
8. Turn on Low Power Mode (iPhone) or battery saver (Android) and reload: poster instead of a black video, animations still finish.
9. Turn on Reduce Motion: all content visible, no smooth scroll, no parallax.
10. Switch the phone to dark mode (and Samsung Internet dark mode): colours unchanged if the site is light only.
11. Set the largest standard text size: no clipped headings or buttons.
12. Leave the tab for a minute and come back: the WebGL scene still draws, scroll position kept.
13. Open the link from an Instagram DM and a WhatsApp chat: layout, video and navigation work inside the app.
14. Move between pages: transitions animate or fall back cleanly, scroll starts at the top.
15. On the heaviest page, watch for the iPhone reloading the tab ("A problem repeatedly occurred"): that is a memory kill.

Free real-device options when the team has no phone at hand: BrowserStack's open-source plan, the Android Emulator (Android Studio, free on Windows), `chrome://inspect` over USB for Android.
