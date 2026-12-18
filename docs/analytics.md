# Analytics and button tracking

Microsoft Clarity is free and gives heatmaps, session recordings and custom events.

## Install (Next.js)

1. Create a project at clarity.microsoft.com and copy the project ID.
2. Store it as `NEXT_PUBLIC_CLARITY_ID` in the environment, never hard-coded.
3. Load the Clarity script once in the root layout with `next/script` and `strategy="afterInteractive"`.
4. Respect consent where the law requires it (EU visitors): load Clarity only after consent, or call Clarity's consent API.

## Track buttons with one helper

```ts
// lib/track.ts
export function track(event: string, tags?: Record<string, string>) {
  if (typeof window === "undefined" || !(window as any).clarity) return;
  const clarity = (window as any).clarity;
  if (tags) for (const [k, v] of Object.entries(tags)) clarity("set", k, v);
  clarity("event", event);
}
```

Use it on every element in the event list:

```tsx
<Button onClick={() => track("cta_hero_primary")}>Book a visit</Button>
```

## Event naming

`<area>_<element>_<action>` in lower snake case. Keep the list in the project's `DESIGN.md`.

| Event | When |
|---|---|
| `cta_hero_primary` | Main hero button |
| `cta_hero_secondary` | Second hero button |
| `cta_nav` | Button in the header |
| `cta_closing` | Final call to action |
| `contact_whatsapp` / `contact_phone` / `contact_email` | Contact links |
| `pricing_select_<plan>` | Plan chosen |
| `form_start` / `form_step_<n>` / `form_submit` / `form_error` | Interactive form |
| `scroll_<section>_seen` | Key section reached (optional, use for the 2 or 3 sections that matter) |

## Using the data

- In Clarity, filter recordings by event (for example sessions with `form_start` but no `form_submit`).
- Check heatmaps after the first 2 weeks and move or rewrite what people ignore.
- Combine with Search Console data ([seo-geo.md](seo-geo.md)) to see which searches bring visitors who convert.
