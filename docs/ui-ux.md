# UI and UX

Layout, alignment and usability rules. Read with [design-directions.md](design-directions.md) and [quality-standard.md](quality-standard.md).

## Libraries

| Need | Use |
|---|---|
| Styling and tokens | Tailwind CSS (theme tokens in CSS variables, colours in `oklch()`, generated from `DESIGN.md`) |
| Accessible components | shadcn/ui on top of Radix UI primitives |
| Class handling | `clsx` + `tailwind-merge` (the `cn()` helper) and `class-variance-authority` for variants |
| Fonts | `next/font` (self-hosted, no layout shift) or Fontsource with fontaine or Capsize fallbacks; chosen and licensed by [brand.md](brand.md#2-type) |
| Fluid type and spacing | `clamp()` scales generated with Utopia (utopia.fyi) |
| Icons | One Iconify family chosen for the direction, stroke and size matched to the type, plus custom SVG for business-specific items (see [stack.md](stack.md#latest-and-tailored)) |
| Class order | `prettier-plugin-tailwindcss` |
| Accessibility linting | `eslint-plugin-jsx-a11y` |
| Automated checks | Playwright + `@axe-core/playwright`, Lighthouse CI |

## Grid and alignment

- **One container width** for the whole site (for example `max-w-7xl`) with the same side padding on every section: 20px mobile, 32px tablet, 48px+ desktop.
- **12-column grid** on desktop, 4 on mobile. Content snaps to columns. Nothing floats at an arbitrary offset.
- **One left edge.** Headings, body text, buttons and images in a section share the same starting line unless the design breaks it on purpose.
- **Centre alignment only for short blocks** (a hero line, a closing CTA). Paragraphs longer than two lines are left aligned.
- **Line length** 45 to 75 characters for body text, never over 80. `max-w-prose` holds 80 or more characters in most faces, so do not use it: count the real characters per line and set `max-w-[65ch]` or `max-w-lg` (512px) to land in range. Words per section and gaps follow [density.md](density.md).
- **Vertical rhythm**: one spacing scale (4 or 8 based). Section padding uses the same 2 or 3 values across the site, larger on desktop.
- **Optical alignment**: align icons and text by their visual centre. Pull large quotes and display type slightly into the margin when it looks off.
- **Consistent cards**: same radius, padding, shadow and image ratio in a row. Equal heights in a grid row.
- **Balanced headings**: `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs.
- **Heading spacing**: more space above a heading than below it, so it belongs to its own content.

## Hierarchy

- One clear primary action per screen. Secondary actions look secondary.
- Size, weight and colour do the work; avoid boxes and borders around everything.
- 3 or 4 type sizes per page plus the display size. No more.
- Body text 16px minimum on every screen (18px on desktop for reading pages), line height 1.5 to 1.65, never justified.

## Usability

- Tap targets at least 44 by 44 px, with space between them.
- Navigation: 5 to 7 items maximum, the primary action in the header, a clear mobile menu.
- Sticky header shrinks or hides on scroll down and returns on scroll up.
- Links look like links; buttons look like buttons.
- Loading, empty, error and success states designed for every form and dynamic block.
- Never hijack scrolling so much that users lose control. Smooth scroll yes, scroll locking no.
- No pop-ups on entry. No auto-playing sound.

## Responsive

Design mobile first, then check at 375, 768, 1024, 1280 and 1920 px. On every width:

- No horizontal scrolling.
- No text overlapping images unless contrast is guaranteed.
- Images keep their focal point (`object-position`).
- Pinned and horizontal scroll sections fall back to a simple vertical stack on small screens if they feel cramped.

**Phones get their own motion plan, not the desktop one shrunk.** Not every desktop animation belongs on a phone.
- At most one or two pinned scenes on the whole phone page. Turn the rest into simple scroll reveals.
- Replace drag, cursor and hover effects with taps or nothing. No cursor canvases on touch screens.
- One video playing at a time, with images sized for phones. Keep pinned scroll lengths short (200vh or less).
- Test on a touch-emulated phone (360 and 390 wide) scrolling down and back up: no blank screens, no jumps, no sideways scroll, nothing cut off.
