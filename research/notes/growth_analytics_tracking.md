# Growth analytics and tracking for a business marketing site (Next.js App Router), as of December 2026

Scope: what a senior growth strategist sets up on a small or mid-size business marketing site, written so an agent can install it without guessing and knows exactly what to ask the owner for. The playbook already installs Microsoft Clarity with a `track(event)` helper (see `docs/analytics.md`). Everything below builds on that.

Confidence markers: **[doc]** means read on the official page during this research. **[2nd]** means a reputable secondary source. **[check]** means a number that changes often; the agent should confirm it on the vendor page before quoting it to a client.

---

## 0. The recommended stack in one table

| Tier | Tool | Install when | Cost | Owner must give |
|---|---|---|---|---|
| 0 (every site) | Microsoft Clarity | Always (except sites aimed at under 18s) | Free | Clarity project ID or a Microsoft account invite to the agency's project |
| 0 | Google Search Console + Bing Webmaster Tools | Always | Free | DNS access (TXT record) or let the agent verify through the HTML file or meta tag |
| 0 | Consent banner with Google Consent Mode v2 and Clarity `consentv2` | Always when any EEA, UK or Swiss visitors are possible; India from 13 May 2027 | Free (open source) | Approval of the privacy policy wording and the business's legal name and contact |
| 0 | UTM and click ID capture stored with each lead | Always when there is a form | Free | Where leads go (email, CRM, Sheet) |
| 1 | GA4 via `gtag.js` (no GTM) with Consent Mode v2 advanced | Any business that runs or will run Google Ads or wants acquisition and channel reporting | Free | GA4 property (or Editor access on their Google account), Search Console link |
| 1 | Looker Studio monthly report (GA4 + Search Console + Clarity via Sheet) | When the business wants a monthly report | Free | Viewer access for whoever reads the report |
| 2 | Google Ads conversion tag + enhanced conversions | Only when running Google Ads | Free (ad spend separate) | Google Ads customer ID and conversion label or Admin invite |
| 2 | Meta Pixel + Conversions API | Only when running Facebook or Instagram ads | Free | Pixel ID, a CAPI access token (Events Manager), Business Manager partner access |
| 2 | LinkedIn Insight Tag | Only B2B with LinkedIn ads | Free | Partner ID |
| 2 | TikTok Pixel + Events API | Only when running TikTok ads | Free | Pixel code and access token |
| 3 | PostHog (feature flags and A/B tests; replay off) | When there is enough traffic to test (roughly 1,000+ conversions per variant per test is the honest bar; below that, use Clarity and judgement) | Free tier is large | Nothing (agency can own the project) or owner's PostHog org invite |
| 3 | Call tracking numbers | When phone calls are a main lead source and ads money is at stake | Paid (from roughly USD 30 to 50 a month) **[check]** | Approval to show tracking numbers |

What a strategist does **not** do on a small business site: GTM plus server-side GTM plus five pixels on day one. Every tag costs INP and every tool costs a login nobody checks. Add a tier only when the business has a decision that needs it.

---

## 1. Microsoft Clarity in depth

### 1.1 What it gives (all free, no traffic cap on collection)
- Session recordings, heatmaps (click, scroll, area), dashboard with UX signals: **dead clicks, rage clicks, excessive scrolling, quick backs, script errors, error clicks** **[doc]** (these are also the metrics in the Data Export API).
- Quick back: the visitor opens a page and returns to the previous page quickly, which usually means the page did not match the expectation (bad link text, wrong landing page for an ad).
- Recordings kept: up to **100,000 sessions per project per day**; above that Clarity samples (200,000 sessions a day keeps every other one) **[doc]**.
- Smart events, funnels, custom tags, identify API, Copilot (AI summaries of recordings and heatmaps plus a chat over the dashboard), AI Visibility (citations of the domain in AI answers, AI bot crawling when a CDN is connected) **[doc]**.
- Hard rule from Microsoft: **Clarity must not be used on websites or apps that target users under 18** **[doc]**. For schools, children's activities and similar clients, skip Clarity and use a cookieless counter (Umami) plus GA4 with care.

### 1.2 Smart events vs custom (API) events **[doc]**
- Clarity auto-defines nine **auto events**: Purchase, Add to Cart, Begin Checkout, Contact Us, Submit Form, Request Quote, Sign Up, Login, Download. It guesses them from button text and URLs, so they are often wrong on custom designs.
- Event types: Button clicks, Page visits, Auto events, API events.
- **Code-free smart events**: Settings > Smart events > New event, from an auto event or from scratch. Only project admins can create them. **Maximum 20 user-defined smart events.**
- **API events**: `window.clarity("event", "form_submit")`. Can be called many times per page; each call is logged. API events cannot be hidden or deleted in settings, only removed from code. No documented cap on API event names.
- Strategist rule: use API events for everything the business cares about (they survive redesigns and are versioned in code). Use code-free smart events only for quick checks on sites the agent did not build.

### 1.3 Custom tags **[doc]**
```js
window.clarity("set", "variant", "hero_b");
window.clarity("set", "lead_source", ["google_ads", "brand"]); // array allowed
```
- Key and value max **255 characters**; max **128 tags per page** (extra ignored); unlimited tags per project; tags show in Filters after 30 minutes to 2 hours.
- Useful tags for a marketing site: `utm_source`, `utm_medium`, `utm_campaign`, `landing_page`, `variant` (A/B test arm), `form_step_reached`, `consent` (`granted` or `denied`), `device_class`, `web_vitals_inp_bucket` (`good`, `ni`, `poor`).

### 1.4 Identify API **[doc]**
```js
window.clarity("identify", customId, customSessionId?, customPageId?, friendlyName?);
// returns a Promise of { id, session, page, userHint }
```
- Only `customId` is required. Clarity hashes it **on the client** before sending. `friendlyName` is shown in the dashboard instead of the hash, so never put an email or a phone number in `friendlyName`.
- Docs say call it **on every page**.
- For a marketing site with no logins: do not call identify with personal data. If useful, call it after a lead submits with the internal lead ID (a random UUID that the CRM also stores). That lets the owner find the recording of a specific lead without sending PII.

### 1.5 Upgrade API **[doc]**
`window.clarity("upgrade", "lead_form_started")` prioritises the session for recording when sampling kicks in. Call it on `form_start` and on any pricing interaction.

### 1.6 Masking **[doc]**
- Inputs, numbers and email addresses are masked by default. `data-clarity-mask="true"` masks more; `data-clarity-unmask="true"` unmasks. Setting either to `false` does nothing.
- Keep the default ("Balanced"). Add `data-clarity-mask="true"` on any block that shows a submitted name or order summary.

### 1.7 Funnels **[doc]**
- Settings > Funnels > New funnel. Steps can be smart events (including API events) or page visits. Shows conversion rate, sessions converted, median time to convert. No documented limit on funnels or steps.
- Standard lead funnel to create on every site: `page_visit /` (or any landing page) > `cta_click` > `form_start` > `form_step_2` > `form_submit`.

### 1.8 Consent: `consentv2` (mandatory signal for EEA, UK, CH since 31 October 2025) **[doc]**
```js
window.clarity("consentv2", { ad_Storage: "granted", analytics_Storage: "granted" });
window.clarity("consentv2", { ad_Storage: "denied",  analytics_Storage: "denied"  });
window.clarity("consent", false); // erase Clarity cookies and restart in no-consent mode
```
- Keys are **case sensitive** (`ad_Storage`, `analytics_Storage`); values are lowercase `"granted"` or `"denied"`. Partial updates are accepted.
- From **31 October 2025** Clarity enforces a consent signal for visits from the EEA, UK and Switzerland. Without a granted signal, Clarity runs in **no-consent mode**: no cookies, a unique ID per page view, so multi-page sessions and returning visitor data are lost.
- When a visitor rejects, Clarity deletes its cookies, ends the session and stays in no-consent mode on later visits until consent is given.
- Clarity also reads Google Consent Mode: the source code listens to `window.google_tag_data.ics` (the gtag consent state). Calling `consentv2` explicitly is still the documented way and is what the agent should do.
- Older `clarity("consent", true)` (v1) is deprecated.
- The Clarity script source also refuses to start when the browser sends **Global Privacy Control** (GPC), which matters for California.
- Before the script loads, add the queue stub so early consent calls are not lost:
```js
window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
```
- Verify in the browser console: `clarity('metadata', (d, upgrade, consent) => console.log(consent), false, true, true)`.

### 1.9 Next.js App Router install (best practice)
Two options. Both are fine; the inline snippet is smaller and avoids a bundle import.

**Option A (recommended): inline snippet through `next/script`.**
```tsx
// app/_analytics/Clarity.tsx  (server component is fine; next/script handles it)
import Script from "next/script";

export function Clarity() {
  const id = process.env.NEXT_PUBLIC_CLARITY_ID;
  if (!id || process.env.NODE_ENV !== "production") return null;
  return (
    <Script id="ms-clarity" strategy="afterInteractive">{`
      (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", "${id}");
    `}</Script>
  );
}
```
**Option B: npm package `@microsoft/clarity`.** Methods per the npm readme: `Clarity.init(projectId)`, `Clarity.setTag(key, value)`, `Clarity.event(name)`, `Clarity.identify(...)`, `Clarity.consentV2({...})`, `Clarity.upgrade(reason)`. A known typing issue (GitHub issue #964) made `consentv2()` reject arguments in the lower-level `clarity-js` package; calling `window.clarity("consentv2", {...})` always works.

Use `afterInteractive`, not `lazyOnload`: Clarity needs the first seconds of the session to record the landing behaviour. It loads async and is not render-blocking.

Use **separate Clarity projects** for staging and production or no Clarity outside production (as above), so test sessions do not pollute data.

### 1.10 Data Export API **[doc]**
```
GET https://www.clarity.ms/export-data/api/v1/project-live-insights?numOfDays=1&dimension1=Source&dimension2=Device
Authorization: Bearer <token>
```
- Token: project admin only, Settings > Data Export > Generate new API token (name 4 to 32 characters, letters, digits, `-`, `_`, `.`).
- `numOfDays` 1, 2 or 3 (last 24, 48, 72 hours). Up to 3 dimensions from: Browser, Device, Country/Region, OS, Source, Medium, Campaign, Channel, URL.
- Metrics returned: Scroll Depth, Engagement Time, Traffic, Popular Pages, Browser, Device, OS, Country/Region, Page Title, Referrer URL, Dead Click Count, Excessive Scroll, Rage Click Count, Quickback Click, Script Error Count, Error Click Count. Results in UTC.
- **Limits: 10 requests per project per day, last 1 to 3 days only, 3 dimensions, 1,000 rows, no pagination.** Errors: 401, 403, 400, 429 (daily limit).
- Consequence: to build history, a job must call it **daily** and append to a store (Google Sheet, Supabase, BigQuery). See section 7.

### 1.11 Clarity MCP server **[doc]**
- Official: `npx -y --prefer-online @microsoft/clarity-mcp-server@latest` (also installable as the "Microsoft Clarity" connector in Claude Desktop).
- Auth is now **OAuth sign-in** to the Clarity account; the old `--clarity_api_token` method is being deprecated.
- Tools cover: dashboard metrics, **session recording search** (by URL, device, browser, OS, country, city, JS errors), Clarity documentation Q and A, **AI Visibility citations** (needs a verified AI Visibility domain), **AI bot activity** (needs a CDN connected in Clarity), **Topic Insights** reports.
- Claude Code config (`.mcp.json` in the project or user config):
```json
{ "mcpServers": { "microsoft-clarity": { "command": "npx", "args": ["-y", "--prefer-online", "@microsoft/clarity-mcp-server@latest"] } } }
```
- Practical use for the agent after launch: "list mobile recordings with rage clicks on /contact in the last 3 days", then fix the UI. Plan for the export limits (Microsoft states 10 requests a day, 3 days, 3 dimensions for the token setup; limits for OAuth not published, so assume the same).

### 1.12 Clarity + GA4 integration
Clarity has a built-in Google Analytics integration (clarity.microsoft.com/google-analytics): connect the GA4 property in Clarity settings and GA4 metrics appear inside Clarity and recordings can be filtered by GA4 segments **[2nd]**. It needs the owner's Google account to authorise it, so it is an "ask the owner" item.

---

## 2. GA4: still worth adding next to Clarity?

**Yes, in most cases**, because Clarity is behaviour (why) and GA4 is acquisition and conversions (where from, how many, what it is worth). The deciding reasons:
1. Google Ads bidding and conversion import need GA4 or the Ads tag.
2. Default channel grouping, campaign reporting and the Search Console link live in GA4.
3. Looker Studio has a free native GA4 connector; Clarity has none.
4. Consent Mode **advanced** gives modelled data for visitors who decline, which no other free tool gives.

Skip GA4 only for: tiny sites with no ads and an owner who will never open it (use Clarity plus Search Console) or children's sites where a cookieless counter is wiser.

### 2.1 Events to set up
- **Enhanced measurement** (toggle in the web data stream): page views, scrolls (90 percent), outbound clicks, site search, video engagement (YouTube embeds), file downloads, form interactions. **Turn off "form interactions"** when the site sends its own form events; the automatic one fires on any form and double counts.
- **Recommended lead events** (GA4 lead generation set): `generate_lead` (the main one), then `qualify_lead`, `working_lead`, `close_convert_lead`, `close_unconvert_lead`, `disqualify_lead` sent later from the CRM through Measurement Protocol if the business tracks lead outcomes.
- **Mark as key events** (Admin > Events or Key events): `generate_lead`, `contact_phone_click`, `contact_whatsapp_click`, `book_appointment` (if booking). Keep the list short; a strategist marks only actions that make money.
- Naming: GA4 event names max 40 characters, parameters max 25 per event, parameter values max 100 characters **[check]**. Use lower snake case, the same names as the Clarity events so reports line up.
- Register custom dimensions for parameters you want in reports (`form_id`, `cta_location`, `variant`). Standard property limits: 50 event-scoped and 25 user-scoped custom dimensions **[check]**.
- **Data retention**: change from the default 2 months to **14 months** (Admin > Data collection > Data retention). Do this on day one; it only affects explorations but it cannot be applied retroactively.
- Add internal traffic filter (owner's office IP) and list unwanted referrals (payment pages, booking widgets like Calendly) so sessions are not split.

### 2.2 Consent Mode v2: basic vs advanced **[doc]**
Parameters: `ad_storage`, `ad_user_data`, `ad_personalization`, `analytics_storage`, plus `wait_for_update` (ms) and `region` (ISO 3166-2 codes).

| | Basic | Advanced |
|---|---|---|
| When Google tags load | Only after the visitor consents | On page load, with consent denied by default |
| If visitor declines | Nothing sent | Cookieless pings (no cookies read or set) |
| GA4 behavioural modelling | No | Yes (if the property meets thresholds) |
| Ads conversion modelling | General model only | Advertiser-specific model |

Strategist default: **advanced**, scoped by region. In the EEA, UK and CH default to denied and show an opt-in banner. Elsewhere default to granted (or denied where the business prefers caution). Basic is the choice when the client or its lawyer wants zero contact with Google before consent.

Exact order on the page (must run **before** `gtag.js`):
```js
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
// strict regions: denied until the banner says otherwise
gtag('consent', 'default', {
  ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  analytics_storage: 'denied', wait_for_update: 500,
  region: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH']
});
// everyone else
gtag('consent', 'default', {
  ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted'
});
gtag('set', 'ads_data_redaction', true);
gtag('set', 'url_passthrough', true);
// later, from the banner:
gtag('consent', 'update', { analytics_storage: 'granted', ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' });
```
The region-specific default wins over the general one for visitors from those regions. The update call must also run on each new page load from the stored choice (the docs call out "consent isn't updated on a transition page" as the common bug).

### 2.3 GA4 + Search Console link
- GA4 Admin > Product links > Search Console links. The person linking needs **Owner** on the Search Console property and **Editor** on GA4. One GA4 web stream links to one Search Console property.
- Gives the Search Console collection in GA4 (queries and landing pages with organic clicks next to engagement and key events).
- Search Console data in GA4 starts from the link date for some reports; Search Console itself keeps 16 months.

### 2.4 BigQuery export (free tier)
- Standard GA4 property: daily export up to **1 million events per day**; streaming export has no event cap but is billed **[check]**.
- BigQuery **sandbox** needs no billing account: 10 GB storage and 1 TB of query processing a month, but tables **expire after 60 days** **[check]**. For a small business the sandbox is enough to keep raw events if a scheduled job copies aggregates to a Sheet; for real history add billing (cost for a small site is usually cents a month).
- Worth it only if the business will run custom attribution or join with CRM data. Most small businesses do not need it; switch it on anyway when the owner gives a Google Cloud project, because history cannot be backfilled.

### 2.5 Measurement Protocol
```
POST https://www.google-analytics.com/mp/collect?measurement_id=G-XXXX&api_secret=SECRET
{ "client_id": "<_ga cookie client id>", "events": [ { "name": "qualify_lead", "params": { "session_id": "<id>", "value": 500, "currency": "INR" } } ] }
```
- `api_secret`: GA4 Admin > Data streams > the stream > Measurement Protocol API secrets.
- Use it for events that happen off the site (lead qualified in CRM, deal closed). It supplements gtag; it does not replace it. Store the `_ga` client ID with each lead (section 5) so the later server event joins the right user.
- Validate with the debug endpoint `https://www.google-analytics.com/debug/mp/collect`.

### 2.6 Next.js install
`@next/third-parties/google` gives `<GoogleAnalytics gaId="G-XXX" />` and `sendGAEvent(...)` **[doc]**. It loads `gtag.js` after hydration. It does **not** set consent defaults, so the consent default script above must be added separately and must run first. Simplest robust pattern: one `next/script` with `strategy="beforeInteractive"` for the consent default in `app/layout.tsx`, then `<GoogleAnalytics />`. The library is still labelled experimental by Next.js.

---

## 3. Tag Manager vs direct install

| | Direct (`gtag` / `@next/third-parties`) | Google Tag Manager |
|---|---|---|
| Who changes tags | The agent, in code, through PRs | Marketers in a UI without deploys |
| Performance | Smallest (gtag only) | GTM container JS on top of gtag; grows with every tag |
| Versioning | Git | GTM versions (separate from code) |
| Consent | Code | Built-in consent settings per tag |
| Best for | Sites built and maintained by the agent | Businesses with an in-house or agency marketer who adds pixels themselves |

**Strategist default for this playbook: direct install.** One `lib/analytics.ts` fans every event out to Clarity, GA4 and any ad pixel. Offer GTM only when the owner has a marketer who will manage tags; then use `<GoogleTagManager gtmId="GTM-XXX" />` and push events with `sendGTMEvent({ event: 'generate_lead', ... })`.

### 3.1 Server-side tagging
- Server-side GTM runs a tagging server (Cloud Run or a host like Stape). Google's guidance is several instances for production on Cloud Run, which costs real money each month (tens to over a hundred USD) **[check]**. Stape has a small free plan and cheap paid plans **[check]**.
- Gains: first-party cookies with longer life on Safari, cleaner data, server-side Meta CAPI and Google Ads from one stream.
- Small business verdict: **not worth it** unless ad spend is meaningful (a rough bar is over USD 2,000 a month on ads). Cheaper alternatives below.

### 3.2 Google tag gateway for advertisers (cheaper first-party option) **[doc]**
- Serves the Google tag from the site's own domain and sends some measurement through it, using an existing CDN or load balancer. Cloudflare has a one-click integration (Google tag settings > Google tag gateway > Cloudflare). Google recommends it as "the most durable tag configuration".
- On Vercel or Netlify it can be done with rewrites to the Google endpoints (community discussion vercel/next.js #81009); on Cloudflare it is native.
- Verdict: turn it on when the site is on Cloudflare and runs Google Ads. Ask the owner for Cloudflare access.

### 3.3 Partytown
- Next.js `strategy="worker"` uses Partytown but **does not work with the App Router** and is still experimental **[doc]**. In 2026 there is also a package mix-up: the docs say `@qwik.dev/partytown` while the Next runtime still checks for the deprecated `@builder.io/partytown` (vercel/next.js issues #92826 and #92827).
- Verdict: **do not use** for Clarity or gtag on App Router sites. Use consent gating, `afterInteractive` or `lazyOnload` and the yielding pattern in section 9 instead.

---

## 4. Ads conversion tracking

### 4.1 When a small business needs each
- **None** until the business spends on ads. Organic-only businesses get nothing from pixels except slower pages and a heavier consent banner.
- **Google Ads**: the first one to add for local service and lead businesses (search intent). Needs conversion tracking from day one of spend.
- **Meta**: B2C with visual products or local offers. Pixel alone loses a lot of signal; pair with CAPI.
- **LinkedIn**: B2B only, with LinkedIn ad spend.
- **TikTok**: B2C targeting under 35s with TikTok ad spend.
- **Microsoft Ads (UET)**: cheap clicks in some markets; UET tag supports consent mode through `uetq.push('consent', 'default', { ad_storage: 'denied' })` **[check]**.

### 4.2 Google Ads conversions and enhanced conversions **[doc]**
```js
gtag('config', 'AW-123456789');
// on successful form submit (after the server returns OK):
gtag('set', 'user_data', { email: lead.email, phone_number: lead.phoneE164 }); // gtag hashes with SHA-256
gtag('event', 'conversion', { send_to: 'AW-123456789/AbCdEfGh', value: 1.0, currency: 'INR', transaction_id: lead.id });
```
- **2026 changes**: since **April 2026** enhanced conversions for web and for leads are one combined setting; Google Ads accepts user-provided data from the tag, Data Manager and API at the same time. Since **15 June 2026** offline conversion import and enhanced conversions for leads uploads go through the **Data Manager API**, not the Google Ads API **[doc]**.
- For lead businesses the best setup is: the tag above with `user_data` on the thank-you step, then later mark leads that became customers through **Google Ads Data Manager** (a Sheet or CRM connection in the Ads UI). No developer token needed.
- Simpler alternative: link GA4 to Google Ads and import the GA4 key event `generate_lead`. Fine for small accounts; the native Ads tag is more accurate.
- Turn on "Enhanced conversions" in Google Ads > Goals > Settings and accept the customer data terms. That is an owner action.

### 4.3 Meta Pixel + Conversions API
- Browser: `fbq('init', PIXEL_ID); fbq('track', 'PageView');` and on submit `fbq('track', 'Lead', {}, { eventID: leadId })`.
- Server (Next.js route handler or server action), same `event_id` for deduplication (Meta matches `eventID` with `event_id` and `event` with `event_name` within 48 hours **[2nd]**):
```ts
// app/api/lead/route.ts (excerpt, runs after saving the lead)
import { createHash } from "crypto";
const h = (v: string) => createHash("sha256").update(v.trim().toLowerCase()).digest("hex");

await fetch(`https://graph.facebook.com/${process.env.META_GRAPH_VERSION}/${process.env.META_PIXEL_ID}/events?access_token=${process.env.META_CAPI_TOKEN}`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ data: [{
    event_name: "Lead",
    event_time: Math.floor(Date.now() / 1000),
    event_id: lead.id,
    action_source: "website",
    event_source_url: lead.pageUrl,
    user_data: {
      em: [h(lead.email)], ph: [h(lead.phoneDigitsWithCountryCode)],
      client_ip_address: ip, client_user_agent: ua,
      fbp: lead.fbp, fbc: lead.fbc            // from _fbp and _fbc cookies or build fbc from fbclid
    }
  }]})
});
```
- Only send CAPI when the visitor granted ad consent (store the consent state with the lead).
- No-code alternatives: Meta's CAPI Gateway or partner integrations (Shopify, WordPress); not relevant for a custom Next.js site, where the route handler above is simplest.
- Check "Event Match Quality" in Events Manager after a week; aim for "Good" or better.

### 4.4 LinkedIn Insight Tag and TikTok
- LinkedIn: one script with the partner ID; conversions defined in Campaign Manager (URL-based or event-based `window.lintrk('track', { conversion_id: 123 })`). LinkedIn also has a Conversions API.
- TikTok: `ttq.track('SubmitForm')` or `ttq.track('Contact')`, plus the Events API with the same `event_id` for dedup. Heaviest script of the set; load only after consent and only when ads run.

---

## 5. Lead and call tracking

### 5.1 Form submissions as conversions
- Fire the conversion **only after the server confirms the save**, not on button click. Send one `lead.id` (UUID) to every destination (GA4 `transaction_id`-style param, Ads `transaction_id`, Meta `event_id`, Clarity identify) so it can be deduplicated and traced.
- Keep the existing step events: `form_start`, `form_step_<n>`, `form_error` (with a `field` tag), `form_submit`. Use Clarity funnels for drop-off and recordings for the reason.
- Add Cloudflare Turnstile (free) so bot submissions do not inflate conversions.

### 5.2 Click-to-call, WhatsApp and email clicks
```tsx
<a href="tel:+919800000000" onClick={() => track("contact_phone_click", { cta_location: "header" })}>Call</a>
<a href={waLink(ref)} onClick={() => track("contact_whatsapp_click", { cta_location: "hero" })}>WhatsApp</a>
```
- A click is intent, not a lead. Mark it as a GA4 key event but give it a lower value than a form lead.
- **WhatsApp attribution trick** (free): put a short reference code in the prefilled message, built from the stored UTM, so the owner sees the source in the chat itself:
```ts
const waLink = (ref: string) => `https://wa.me/919800000000?text=${encodeURIComponent(`Hi, I'd like to book a visit. (ref ${ref})`)}`;
// ref examples: "GADS-BRAND", "IG-REEL-DEC", "ORG" built from utm_source and utm_campaign
```
- Click-to-WhatsApp **ads** carry referral data in the WhatsApp Business Platform webhook; that needs the WhatsApp Business API, not the free app.

### 5.3 Call tracking options (cheapest first)
1. **Free**: tap-to-call event + Google Ads call assets (Google reports calls from ads; call reporting with Google forwarding numbers is available only in some countries **[check]**).
2. **Free manual**: a different number per channel (a second SIM or a free virtual number on printed flyers or Google Business Profile) and ask the owner to log calls in a Sheet.
3. **Paid dynamic number insertion (DNI)**: CallRail and similar in the US, UK and Australia (from roughly USD 45 a month **[check]**); in India, Exotel, Knowlarity or MyOperator virtual numbers with call logs and webhooks. Worth it when calls are over a third of leads and ads spend is significant.

### 5.4 UTM conventions and governance
Rules (put them in the project's `DESIGN.md` or a shared Sheet the owner can use):
- **Lowercase only**, words joined by `_`, no spaces.
- `utm_source`: the site or platform (`google`, `meta`, `instagram`, `facebook`, `linkedin`, `newsletter`, `whatsapp`, `flyer`).
- `utm_medium` (must match GA4 default channel rules or traffic falls into "Unassigned"): `cpc` (paid search), `paid_social`, `social` (organic posts), `email`, `referral`, `display`, `affiliate`. For QR codes on print, use `utm_medium=qr` **and** create a GA4 custom channel group rule "Offline QR" because `qr` is not in the default rules.
- `utm_campaign`: `yyyy_mm_name`, for example `2026_12_xmas_offer`.
- `utm_content`: creative or placement (`reel_v2`, `story_cta`). `utm_term`: keyword (paid search only).
- Never put UTMs on internal links (they restart the session in GA4).
- Governance: one Google Sheet "UTM builder" with dropdowns for source and medium and a formula that builds the URL; only links from the Sheet go into ads, bios and print.

### 5.5 Storing attribution with the lead
Capture on first page view, keep first touch and last touch, attach to the form as hidden fields, save with the lead and send to the CRM or email.
```ts
// lib/attribution.ts (client)
const KEYS = ["utm_source","utm_medium","utm_campaign","utm_content","utm_term","gclid","gbraid","wbraid","fbclid","msclkid","ttclid","li_fat_id"];
export function captureAttribution() {
  const p = new URLSearchParams(location.search);
  const now: Record<string,string> = {};
  KEYS.forEach(k => { const v = p.get(k); if (v) now[k] = v.slice(0, 200); });
  const touch = { ...now, landing_page: location.pathname, referrer: document.referrer.slice(0, 300), ts: new Date().toISOString() };
  if (!sessionStorage.getItem("attr_last") || Object.keys(now).length) sessionStorage.setItem("attr_last", JSON.stringify(touch));
  if (hasAnalyticsConsent() && !localStorage.getItem("attr_first")) localStorage.setItem("attr_first", JSON.stringify(touch));
}
export function attributionForLead() {
  return {
    first: JSON.parse(localStorage.getItem("attr_first") ?? "null"),
    last: JSON.parse(sessionStorage.getItem("attr_last") ?? "null"),
    ga_client_id: document.cookie.match(/_ga=GA\d\.\d\.(\d+\.\d+)/)?.[1] ?? null,
    fbp: document.cookie.match(/_fbp=([^;]+)/)?.[1] ?? null,
    fbc: document.cookie.match(/_fbc=([^;]+)/)?.[1] ?? null,
  };
}
```
- `sessionStorage` for last touch is reasonable without consent for the purpose of attaching the source to a lead the visitor chose to send; long-lived first-touch storage waits for analytics consent in strict regions. The privacy policy must say that the source of the visit is stored with the enquiry.
- Also tag Clarity: `clarity("set", "utm_source", ...)` so recordings can be filtered by campaign.

---

## 6. Experimentation and product analytics

| Tool | Free tier | Gives | Pairs with Clarity? |
|---|---|---|---|
| **PostHog** | 1M analytics events, **5,000 web and 2,500 mobile recordings**, 1M feature flag requests, 1,500 survey responses, 100k exceptions per month, no card **[doc]**; 1 year data retention on free **[doc]** | Feature flags, A/B tests with stats, funnels, surveys, replay, heatmaps | Yes, **with PostHog replay and heatmaps turned off** (Clarity does that for free with no cap) |
| **GrowthBook** | Open source (self-host free); cloud has a free starter plan **[check]** | Feature flags and warehouse-native experiments (reads GA4 BigQuery export) | Yes; very light SDK |
| **Umami** | Open source self-host; Cloud Hobby free (about 100k events a month) **[check]** | Cookieless page analytics, events | Yes, as a cookieless counter where GA4 is not wanted |
| **Plausible** | No free cloud plan; from about USD 9 a month for 10k pageviews; Community Edition self-host free (AGPL) **[2nd]** | Cookieless page analytics, goals, Search Console import | Yes, same role as Umami |
| Vercel Web Analytics | Hobby plan free but Hobby is non-commercial | Page analytics | Only on paid Vercel plans for client sites |

### 6.1 What pairs best
- **Default: Clarity + GA4.** No double counting: they measure different things (behaviour vs acquisition and conversions).
- **When testing**: add **PostHog** for feature flags and experiments only. Config to avoid double recording and wasted events:
```ts
posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
  api_host: "/ingest",              // reverse proxy through next.config rewrites, avoids ad blockers
  ui_host: "https://eu.posthog.com",
  disable_session_recording: true,  // Clarity records
  autocapture: false,               // send only the events we choose
  capture_pageview: "history_change",
  persistence: hasAnalyticsConsent() ? "localStorage+cookie" : "memory",
});
```
  Then tag the arm in Clarity so recordings split by variant: `clarity("set", "exp_hero", variant)`.
- **Cookieless counter instead of GA4** (Umami or Plausible) when the owner refuses Google, for children's sites or when strict-region traffic is most of the audience and the client wants full counts without a banner. Do not run Umami and GA4 together "just because"; two sets of numbers that never match erode trust.
- **Honest testing bar**: most small business sites do not have the traffic for valid A/B tests. Use Clarity recordings, heatmaps and before/after comparisons with a fixed period instead. Run a real test only when one page gets thousands of visits a month and the outcome is binary (form submitted or not).

### 6.2 Next.js reverse proxy for PostHog
```ts
// next.config.ts
async rewrites() { return [
  { source: "/ingest/static/:path*", destination: "https://eu-assets.i.posthog.com/static/:path*" },
  { source: "/ingest/:path*", destination: "https://eu.i.posthog.com/:path*" },
]; },
skipTrailingSlashRedirect: true,
```

---

## 7. Dashboards and reporting

### 7.1 Looker Studio (free)
- Native Google connectors: **GA4**, **Search Console** (site impressions and URL impressions tables), Google Ads, Google Sheets, BigQuery.
- **No official Clarity connector.** Two ways in:
  1. A daily job (GitHub Actions cron or Google Apps Script) calls the Clarity Data Export API once with `numOfDays=1` and dimensions `Source`, `Device`, `URL` (uses 1 of 10 daily calls), flattens the JSON and appends rows to a Google Sheet. Looker Studio reads the Sheet.
  2. Clarity's GA4 integration for basic cross-links, then report from GA4.
- Store the Clarity token in the job's secrets, never in the Sheet.

### 7.2 Monthly report a strategist sends (one page plus appendix)
1. **Headline**: leads this month vs last month and vs same month last year; cost per lead if ads run; one sentence on why.
2. **Where leads came from**: leads by channel (GA4 default channel group + WhatsApp ref codes + call log); top 5 campaigns.
3. **Search**: Search Console clicks, impressions, average position, top 10 queries and pages; new queries entering the top 10; AI visibility notes (Clarity AI Visibility citations, Bing Webmaster AI performance, Search Console AI features where available).
4. **Site health**: Core Web Vitals pass or fail (CrUX field data), INP p75, errors (Clarity script error count), uptime.
5. **Behaviour**: Clarity rage clicks, dead clicks and quick backs by page (top 3 problem pages with a recording link each); form funnel drop-off by step; scroll depth on key pages.
6. **What we changed** and **what we will change next month** (3 items max, each tied to a number above).
7. Appendix: raw tables.

Automation for the agent: Looker Studio template with GA4 + Search Console + Sheet sources, scheduled email delivery to the owner on the 1st of each month (Looker Studio > Share > Schedule delivery).

---

## 8. Privacy and consent

### 8.1 Law by region (status checked December 2026)
- **EU and EEA (GDPR + ePrivacy)**: prior opt-in for non-essential cookies and similar storage, including analytics and session replay. Reject must be as easy as accept. The **Digital Omnibus** proposal (European Commission, November 2025) would exempt first-party audience measurement from consent, but it is **still a proposal in the legislative process** as far as could be verified; do not rely on it.
- **UK (UK GDPR + PECR, amended by the Data (Use and Access) Act 2025)**: most remaining DUAA provisions commenced on **5 February 2026** **[2nd]**. The Act adds exemptions so some storage for **statistical purposes to improve the site** can run without prior consent if users get clear information and a simple way to object **[2nd]**. Advertising cookies still need consent. Clarity still enforces its consent signal for UK traffic and third-party replay is a grey area, so keep opt-in for Clarity and GA4 in the UK too until ICO guidance is read for the specific case.
- **Switzerland (revFADP)**: Clarity enforces consent for CH; treat like the EEA.
- **India (DPDP Act 2023 + DPDP Rules 2025)**: Rules notified **13 November 2025**; Data Protection Board provisions immediately; **Consent Manager** registration from **13 November 2026**; the substantive duties (notice, consent, security, breach reporting, retention, data principal rights) from **13 May 2027** **[2nd]**. From then, analytics that processes personal data needs a clear notice and free, specific, informed consent with an easy withdrawal, in English or a scheduled Indian language on request. Penalties go up to INR 250 crore. Build the banner now so Indian clients are ready.
- **US (California CCPA/CPRA and other states)**: opt-out model. Applies to businesses above thresholds (annual revenue around USD 26.6 million after inflation adjustment **[check]** or buying, selling or sharing data of 100,000+ consumers or half of revenue from selling or sharing). Meta Pixel and similar ad tags count as "sharing" for cross-context behavioural advertising. If covered: "Do Not Sell or Share My Personal Information" link, honour **Global Privacy Control** as an opt-out, privacy policy updated yearly.
- **Children**: Clarity forbids under-18 audiences; GA4 and pixels on children's sites carry COPPA and DPDP (verifiable parental consent) risks. Use cookieless counting only.

### 8.2 Free consent banners with Google Consent Mode v2
| Option | Licence | Notes |
|---|---|---|
| **vanilla-cookieconsent v3** (orestbida) | MIT | Small, accessible, categories and services, translations; wire `onConsent`/`onChange` to `gtag('consent','update')` and `clarity('consentv2')`. Best default for this playbook. |
| **c15t** | Open source | React and Next.js components, consent rules for scripts, built-in GCM v2, self-host or hosted backend. Good when a React-native banner is wanted. |
| Klaro | BSD-3 | Mature, config-driven. |
| CookieYes free plan | Proprietary SaaS | Listed by Microsoft as an available Clarity CMP integration **[doc]**; free plan has pageview and feature limits **[check]**. |
| Google certified CMPs (Cookiebot, Usercentrics, CookieYes and others) | Paid tiers | Needed only for publishers showing Google ads (AdSense or Ad Manager) in the EEA, UK or CH, which a business marketing site normally does not. |

Banner rules: equal-weight Accept and Reject buttons on the first layer, no pre-ticked boxes, a "Cookie settings" link in the footer to reopen it, store the choice for 6 to 12 months, record the version and time of consent and apply the stored choice before any tag fires on every page.

### 8.3 One consent bridge (Clarity + GA4 + pixels)
```ts
// lib/consent.ts (client)
type C = { analytics: boolean; ads: boolean };
export function applyConsent(c: C) {
  const g = (v: boolean) => (v ? "granted" : "denied");
  window.gtag?.("consent", "update", {
    analytics_storage: g(c.analytics), ad_storage: g(c.ads),
    ad_user_data: g(c.ads), ad_personalization: g(c.ads),
  });
  window.clarity?.("consentv2", { analytics_Storage: g(c.analytics), ad_Storage: g(c.ads) });
  if (c.ads) loadAdPixels();  // inject Meta, LinkedIn, TikTok only now
  localStorage.setItem("consent_v1", JSON.stringify({ ...c, ts: Date.now() }));
}
```

### 8.4 Privacy policy must cover
Who the controller is (legal name, address, contact email; DPO or grievance officer for India), what is collected (form fields, analytics, recordings, cookies list with names and lifetimes), purposes and legal basis, every processor (Microsoft Clarity, Google, Meta, form email provider, hosting), international transfers, retention periods, rights and how to use them (access, correction, deletion, withdrawal of consent, complaint to the regulator), cookie settings link, children statement, date of last update. Generate a draft from the actual tag list; the owner approves it.

---

## 9. Performance cost and loading strategy

Approximate script weight (compressed transfer; varies by config) **[check]**:

| Tag | Weight | Main-thread risk | Load strategy |
|---|---|---|---|
| Clarity | Small to medium (tens of KB) | Low; records DOM mutations, which costs more on pages with heavy animation | `afterInteractive` |
| GA4 `gtag.js` | Large (well over 100 KB) | Medium | `afterInteractive` through `@next/third-parties` |
| GTM container | gtag plus container plus every tag in it | Grows with tags | Only if GTM is chosen |
| Meta Pixel `fbevents.js` | Large | Medium | After ad consent, on idle |
| LinkedIn Insight | Small | Low | After ad consent, on idle |
| TikTok Pixel | Large | Medium to high | After ad consent, on idle |
| PostHog (no replay, no autocapture) | Medium | Low | Lazy or only on pages under test |

Rules that keep INP and LCP green:
1. **Nothing analytics-related in the critical path.** No `beforeInteractive` except the tiny consent default.
2. **Ad pixels load only after consent and only on sites that run ads**, injected with `requestIdleCallback` (fallback `setTimeout(…, 2000)`).
3. **Yield before tracking inside click handlers** so the visual response paints first:
```ts
// lib/track.ts (extends the existing helper)
const yieldToMain = () =>
  (globalThis as any).scheduler?.yield ? (globalThis as any).scheduler.yield() : new Promise(r => setTimeout(r, 0));

export async function track(event: string, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  await yieldToMain();
  const w = window as any;
  Object.entries(params).forEach(([k, v]) => w.clarity?.("set", k, String(v)));
  w.clarity?.("event", event);
  w.gtag?.("event", event, params);
}
```
4. Clarity on pages with GSAP, Lenis or WebGL: Clarity records DOM changes; canvas content is not recorded. If a page animates hundreds of DOM nodes per frame, mark the decorative container with `data-clarity-mask="true"` to cut payload and check INP with Clarity on and off in a Lighthouse timespan run.
5. Measure field INP with `web-vitals/attribution` and send the bucket to Clarity tags and GA4 so slow interactions can be found in recordings.
6. Run Lighthouse CI with and without the consent granted state; budgets must pass in both.
7. Partytown: not on App Router (section 3.3).

---

## 10. What the agent asks the owner for (copy into the onboarding message)

Ask once, in one message, grouped. Mark each item "needed now" or "only if you run ads".

**Needed now**
1. Business legal name, address, privacy contact email (and grievance officer name for India) for the privacy policy.
2. Which countries visitors come from (decides banner strictness).
3. Where leads should go: email address, Google Sheet or CRM name and an API key or webhook URL.
4. Domain DNS access (Cloudflare, GoDaddy, Hostinger and so on) or permission for the agent to add a TXT record, to verify Search Console and Bing Webmaster Tools.
5. A Google account to own GA4 and Search Console (the business should own them; the agent gets **Editor** on GA4 and **Full** user on Search Console). If they have none, the agent creates the property in an agency account and transfers ownership later.
6. Microsoft account email to be invited as Clarity **Admin** (the agency creates the project; the owner gets access).
7. Is the site aimed at people under 18? (If yes: no Clarity, cookieless analytics only.)

**Only if running ads**
8. Google Ads customer ID and Admin access for the agency's manager account (MCC) link; permission to accept enhanced conversions terms.
9. Meta Business Manager: partner access to the ad account and dataset (pixel); the agent generates the CAPI token in Events Manager.
10. LinkedIn Campaign Manager or TikTok Ads Manager access if those channels are used.
11. Average value of a lead or a customer (for conversion values and ROAS).
12. Phone numbers that may be replaced by tracking numbers and the monthly budget for a call tracking tool.

**Optional**
13. Cloudflare access (for Google tag gateway and Clarity AI bot activity).
14. A Google Cloud project with billing (BigQuery export history).
15. Who gets the monthly report and on which day.

---

## 11. Install order for the agent (checklist)

1. Consent banner (vanilla-cookieconsent) + `lib/consent.ts` bridge + consent default script (`beforeInteractive`).
2. Clarity snippet (`afterInteractive`, production only) + `consentv2` wiring + queue stub.
3. `lib/track.ts` fan-out (Clarity + GA4) with yielding; event list from `docs/analytics.md` plus `generate_lead`, `contact_phone_click`, `contact_whatsapp_click`.
4. `lib/attribution.ts` + hidden fields on forms + store with each lead + WhatsApp ref code.
5. GA4 via `@next/third-parties/google`; in GA4: retention 14 months, form interactions off, key events marked, custom dimensions registered, internal traffic and unwanted referrals set, Search Console linked.
6. Search Console and Bing Webmaster verified, sitemap submitted.
7. Clarity: funnel `cta_click > form_start > form_submit`, Clarity GA4 integration (owner action), Data Export token stored for the daily job.
8. Ads tags only if ads run: Google Ads conversion with `user_data`; Meta Pixel + CAPI route with shared `event_id`.
9. Looker Studio template + daily Clarity export job to a Sheet + scheduled monthly email.
10. Privacy policy generated from the final tag list; cookie list matches what is actually set (check in DevTools > Application > Cookies with consent granted and denied).
11. Verify: GA4 DebugView, Clarity live sessions, Meta Test Events, Google Tag Assistant, `clarity('metadata', …)` consent check, Lighthouse with consent granted.

---

## Sources

- Microsoft Clarity client API: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-api (updated 9 December 2026)
- Clarity consent API v2: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-consent-api-v2
- Clarity CMP integration guide: https://learn.microsoft.com/en-us/clarity/setup-and-installation/cmp-integration-guide
- Clarity smart events: https://learn.microsoft.com/en-us/clarity/setup-and-installation/smart-events
- Clarity funnels: https://learn.microsoft.com/en-us/clarity/setup-and-installation/funnels
- Clarity identify API: https://learn.microsoft.com/en-us/clarity/setup-and-installation/identify-api
- Clarity custom tags: https://learn.microsoft.com/en-us/clarity/filters/custom-tags
- Clarity Data Export API: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-data-export-api
- Clarity MCP server: https://learn.microsoft.com/en-us/clarity/third-party-integrations/clarity-mcp-server (updated 19 November 2026) and https://github.com/microsoft/clarity-mcp-server
- clarity-js types and consent source: https://github.com/microsoft/clarity (packages/clarity-js), issue #964
- npm package: https://www.npmjs.com/package/@microsoft/clarity
- Google consent mode developer guide: https://developers.google.com/tag-platform/security/guides/consent
- gtag reference (consent parameters): https://developers.google.com/tag-platform/gtagjs/reference
- GA4 consent mode basic vs advanced: https://support.google.com/analytics/answer/9976101
- Google Ads enhanced conversions: https://support.google.com/google-ads/answer/9888656 and enhanced conversions for leads (Data Manager API from 15 June 2026): https://support.google.com/google-ads/answer/14274408
- Google tag gateway for advertisers: https://developers.google.com/tag-platform/tag-manager/gateway and Cloudflare: https://developers.cloudflare.com/google-tag-gateway/
- Next.js third parties: https://nextjs.org/docs/app/guides/third-party-libraries ; scripts and worker strategy: https://nextjs.org/docs/app/guides/scripts ; Partytown package issues: https://github.com/vercel/next.js/issues/92826 and /92827
- PostHog pricing: https://posthog.com/product-analytics/pricing and https://posthog.com/pricing
- DPDP Rules timeline: Hindustan Times (13 November 2025 notification), secureroot.co (13 November 2026 and 13 May 2027 dates)
- UK DUAA commencement (5 February 2026): ICO announcement via secondary reports; verify specific cookie exemptions on ico.org.uk before advising a UK client
- EU Digital Omnibus proposal on cookies: European Commission, November 2025 (proposal stage)
- Plausible and Umami pricing: vendor pages via comparison sites (verify before quoting)
