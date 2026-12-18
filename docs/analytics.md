# Analytics and button tracking

Microsoft Clarity is free and gives heatmaps, session recordings and custom events.

## Install (Next.js)

1. Create a project at clarity.microsoft.com and copy the project ID.
2. Store it as `NEXT_PUBLIC_CLARITY_ID` in the environment, never hard-coded.
3. Load the Clarity script once in the root layout with `next/script` and `strategy="afterInteractive"`, in production only, with the queue stub before it so early consent calls are not lost.
4. Send consent with `clarity("consentv2", { ad_Storage, analytics_Storage })` from the consent banner (keys are case sensitive; the old `clarity("consent", true)` is deprecated). Since 31 October 2025 Clarity needs this signal for EEA, UK and Swiss visits; without it Clarity runs in no-consent mode and loses multi-page sessions ([Clarity docs](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-consent-api-v2)). Check the state in the console with `clarity('metadata', ...)`; check GA4 under Admin > Consent settings ([GA4 Help](https://support.google.com/analytics/answer/14275483)).
5. Never install Clarity on a site aimed at people under 18: Microsoft forbids it. Use a cookieless counter instead.

The full setup (consent banner, GA4 next to Clarity, funnels, tags, the daily export job, attribution on every lead) is in [strategy.md](strategy.md).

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
| `form_start` / `form_step_<n>` / `form_submit` / `form_error` | Interactive form. `form_submit` fires after the server confirms the save, not on click |
| `scroll_<section>_seen` | Key section reached (optional, use for the 2 or 3 sections that matter) |

## Using the data

- In Clarity, filter recordings by event (for example sessions with `form_start` but no `form_submit`).
- Check heatmaps after the first 2 weeks and move or rewrite what people ignore.
- Create a funnel in Clarity (Settings > Funnels): landing page, CTA click, `form_start`, `form_step_2`, `form_submit`.
- Combine with Search Console data ([seo-geo.md](seo-geo.md)) to see which searches bring visitors who convert.
