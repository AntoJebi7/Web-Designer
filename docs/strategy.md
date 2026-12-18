# Growth strategy

What the growth strategist sets up on every site and runs every month after launch: measurement, consent, search and AI visibility, lead delivery, integrations, legal pages and operations. The `growth-strategist` agent ([agents/growth-strategist.md](../agents/growth-strategist.md)) follows this file. What the owner has to give is in [onboarding.md](onboarding.md).

Evidence and full code: [growth_analytics_tracking.md](../research/notes/growth_analytics_tracking.md), [growth_search_ai_visibility.md](../research/notes/growth_search_ai_visibility.md), [growth_integrations_operations.md](../research/notes/growth_integrations_operations.md). Dated December 2026. A figure marked "(check)" came from a secondary source or changes often: read the vendor page before quoting it to a client.

Three rules run through everything:

1. **Add a tool only when a decision needs it.** Every tag costs INP and every account is a login nobody checks. No GTM, server-side tagging or five pixels on day one.
2. **The owner owns every account.** Access comes by invite, never by shared passwords. The agency gets Admin, Editor or Manager, not ownership.
3. **Never ask during a build.** Wire everything that needs no account, leave `TODO(client):` where access is missing and ask once, after handover, through [onboarding.md](onboarding.md).

## 1. Default stack per site

| Tier | Tool | When | Cost |
|---|---|---|---|
| 0 | Microsoft Clarity with `consentv2` | Every site, except sites aimed at under 18s | Free |
| 0 | Google Search Console (Domain property) and Bing Webmaster Tools | Every site | Free |
| 0 | Consent banner (vanilla-cookieconsent v3) with Google Consent Mode v2 | Every site that can get EEA, UK or Swiss visitors; India from 13 May 2027 | Free, MIT |
| 0 | Attribution capture stored with each lead | Every site with a form | Free |
| 0 | Google Business Profile | Every business with premises or a service area | Free |
| 1 | GA4 by `@next/third-parties/google`, Consent Mode v2 advanced | Most businesses: anyone who runs or will run Google Ads or wants channel reporting | Free |
| 1 | Looker Studio monthly report (GA4, Search Console, Clarity through a Sheet) | When the owner wants a report | Free |
| 2 | Google Ads conversion tag with enhanced conversions | Only when running Google Ads | Free |
| 2 | Meta Pixel with Conversions API | Only when running Facebook or Instagram ads | Free |
| 2 | LinkedIn Insight Tag, TikTok Pixel, Microsoft UET | Only with spend on that channel | Free |
| 3 | PostHog for flags and A/B tests (replay and autocapture off) | Only with real traffic: thousands of visits a month to the page under test | Free tier |
| 3 | Call tracking numbers | Calls are over a third of leads and ad spend is real | About USD 30 to 50 a month (check) |

Skip GA4 only for tiny sites with no ads whose owner will never open it and for children's sites. For under-18 audiences use a cookieless counter (Umami) and no Clarity. Never run Umami and GA4 side by side: two sets of numbers that never match erode trust.

**Install direct, not through GTM.** One `lib/track.ts` fans every event out to Clarity, GA4 and any ad pixel. Offer GTM only when the owner has a marketer who manages tags. Server-side GTM is not worth it below roughly USD 2,000 a month of ad spend (check). When the site is on Cloudflare and runs Google Ads, turn on Google tag gateway instead (one click in Cloudflare). Partytown does not work with the App Router: do not use it.

**Loading.** Nothing analytics-related in the critical path except the tiny consent default (`beforeInteractive`). Clarity and GA4 load `afterInteractive`. Ad pixels load only after ad consent, on idle. `track()` yields to the main thread (`scheduler.yield` or `setTimeout 0`) before it sends, so clicks paint first. Lighthouse must pass with consent granted and with consent denied.

### Attribution

`lib/attribution.ts` reads the URL on first load and keeps:

| Key | Where |
|---|---|
| `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term` | Last touch in `sessionStorage`; first touch in `localStorage` only after analytics consent in strict regions (90 days elsewhere) |
| `gclid`, `gbraid`, `wbraid`, `fbclid`, `msclkid`, `ttclid`, `li_fat_id` | Same, for offline conversion import later |
| `landing_page`, `referrer`, GA client ID, `_fbp`, `_fbc` | Same |

The form sends them as hidden fields; the server re-validates them with Zod (string, max 200 characters) and saves them with the lead. Tag Clarity too (`clarity("set", "utm_source", ...)`) so recordings filter by campaign. The privacy policy says the visit source is stored with each enquiry.

UTM rules for the owner's links: lowercase, words joined by `_`. `utm_medium` must be one GA4 knows (`cpc`, `paid_social`, `social`, `email`, `referral`, `display`, `affiliate`) or traffic lands in "Unassigned". Print QR codes use `utm_medium=qr` plus a GA4 custom channel rule. `utm_campaign` is `yyyy_mm_name`. Never put UTMs on internal links. Give the owner one UTM builder Sheet; only links from it go into ads, bios and print.

### GA4 settings (day one)

- Data retention 14 months (not retroactive).
- Enhanced measurement on, **form interactions off** (it double counts the site's own form events).
- Key events: `generate_lead` (sent only after the server confirms the save), `contact_phone`, `contact_whatsapp`, `book_appointment`. Nothing that does not make money.
- Same event names as Clarity. Register custom dimensions for `form_id`, `cta_location`, `variant`.
- Internal traffic filter for the office IP; unwanted referrals for payment and booking domains.
- Link Search Console (Admin > Product links; needs Owner on Search Console and Editor on GA4).
- Consent Mode v2 **advanced**, scoped by region: default `denied` for the EEA, UK and CH (with `wait_for_update: 500`), `granted` elsewhere, `ads_data_redaction` and `url_passthrough` on. The update call reruns on every page load from the stored choice. Use basic mode only when the client wants zero contact with Google before consent. Full snippet in the analytics note, section 2.2.
- Measurement Protocol (`/mp/collect`) sends `qualify_lead` and `close_convert_lead` from the CRM later, joined by the stored GA client ID.
- BigQuery export only when the owner gives a Google Cloud project; history cannot be backfilled.

### Ads tags (tier 2 only)

- Fire conversions after the server confirms the save, never on click. One `lead.id` (UUID) goes everywhere: Ads `transaction_id`, Meta `event_id`, Clarity identify.
- Google Ads: `gtag('set', 'user_data', ...)` before the conversion event; gtag hashes it. Since April 2026 enhanced conversions for web and leads are one setting; since 15 June 2026 offline imports go through the Data Manager API. Small accounts can import the GA4 `generate_lead` key event instead.
- Meta: Pixel `Lead` with `eventID` plus a server Conversions API call with the same `event_id` and SHA-256 hashed email and phone, sent only when ad consent was granted. Check Event Match Quality after a week.
- A click on Call or WhatsApp is intent, not a lead: key event, lower value than a form.

## 2. Microsoft Clarity

**Install.** Inline snippet through `next/script`, `strategy="afterInteractive"`, production only, ID from `NEXT_PUBLIC_CLARITY_ID`. Add the queue stub before it so early consent calls are not lost:

```js
window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
```

Use a separate project for staging or no Clarity outside production.

**Consent v2.** Since 31 October 2025 Clarity needs a consent signal for EEA, UK and Swiss visits. Without one it runs in no-consent mode: no cookies, a new ID per page view, so multi-page sessions and returning visitors are lost.

```js
window.clarity("consentv2", { ad_Storage: "granted", analytics_Storage: "granted" });
window.clarity("consent", false); // on reject: erase cookies, stay in no-consent mode
```

Keys are case sensitive (`ad_Storage`, `analytics_Storage`). The v1 `clarity("consent", true)` is deprecated. Clarity also refuses to start when the browser sends Global Privacy Control. Check the state in the console with `clarity('metadata', (d, upgrade, consent) => console.log(consent), false, true, true)`.

**Events.**

- Use API events (`clarity("event", name)`) for everything that matters: they live in code and survive redesigns. Code-free smart events (max 20, admins only) are for quick checks on sites the agent did not build. The nine auto events guess from button text and are often wrong on custom designs.
- Create the lead funnel on every site (Settings > Funnels): landing page visit, `cta_click`, `form_start`, `form_step_2`, `form_submit`.
- `clarity("upgrade", "lead_form_started")` on `form_start` and pricing interactions, so those sessions survive sampling (above 100,000 sessions a day per project).
- Mask any block that shows a submitted name or order summary with `data-clarity-mask="true"`. Mask heavy decorative animation containers too: it cuts payload. Canvas content is never recorded.

**Tags.** `clarity("set", key, value)`: max 255 characters, max 128 per page. Useful set: `utm_source`, `utm_medium`, `utm_campaign`, `landing_page`, `variant`, `form_step_reached`, `consent`, `web_vitals_inp_bucket` (from `web-vitals/attribution`).

**Identify.** No personal data. After a lead submits, call `clarity("identify", lead.id)` with the random lead UUID the CRM also stores, so the owner can find that lead's recording. Never put an email or phone in `friendlyName`.

**The under-18 rule.** Microsoft forbids Clarity on sites or apps that target users under 18. Schools, children's classes, toy shops for kids: no Clarity, no pixels; a cookieless counter only.

**Export job.** The Data Export API allows 10 requests per project a day, the last 1 to 3 days only, 3 dimensions, 1,000 rows, no paging. So history needs a daily job: a GitHub Actions cron or Apps Script calls `project-live-insights?numOfDays=1` with dimensions `Source`, `Device`, `URL` once a day and appends rows to a Google Sheet that Looker Studio reads. The token (Settings > Data Export, admin only) lives in the job's secrets, never in the Sheet.

**After launch.** The official Clarity MCP server (`@microsoft/clarity-mcp-server`, OAuth sign-in) lets the agent ask "mobile recordings with rage clicks on /contact in the last 3 days" and fix the cause. Clarity's GA4 integration and AI Visibility (citations, plus AI bot crawling when a CDN is connected) need the owner to authorise them.

## 3. Search and AI visibility

### 3.1 Search Console setup

1. **Domain property** (`example.com`) verified by DNS TXT. It covers every protocol and subdomain, survives redesigns and is the top-level property the branded filter and the AI setting need. Leave the TXT record in place for good. The HTML meta tag (Next.js `metadata.verification`) is the fallback only when nobody can touch DNS.
2. Submit `sitemap.xml`.
3. Add the agent's service account email as a Restricted user (Full if it must submit sitemaps). Pulls then run from CI with no browser login.
4. **Settings > Search generative AI: confirm "Include". Check this on every launch** and record it in `review/growth.md`. A site set to Exclude gets no AI Overviews, AI Mode or Discover AI impressions. The setting reached every site on 31 August 2026; default is Include.
5. Associations: GA4, the YouTube channel and platform properties for the brand's social profiles.
6. URL Inspection on the home page and three key pages; request indexing on launch day.

The API (`searchanalytics.query`) returns 25,000 rows a request, 16 months of data, about 2 days lag. `scope: "generativeAi"` gives AI feature clicks, impressions and CTR by page, country, device and date (no query rows, no position; history from 18 May 2026). `type: "webMultimodal"` covers Lens and Circle to Search. There is no official Search Console MCP: use a small first-party script with a service account rather than a hosted third-party MCP that would read the client's data.

### 3.2 The analyses

Run monthly from the API on non-brand data (the branded filter or a brand regex).

| Analysis | Rule | Action |
|---|---|---|
| Striking distance | Average position 8 to 20, impressions in the site's top quartile | Answer the query in the first 100 words, add a section, 2 to 3 internal links with descriptive anchors, better title. Recheck after 28 days |
| Own CTR curve | Site median CTR per position bucket (1, 2, 3, 4 to 5, 6 to 10) from 3 months; flag pairs under half the median | Rewrite title and description; check whether an AI Overview or local pack sits above. Public CTR studies are context only |
| Cannibalisation | 90 days of `query`+`page`; two or more URLs each over 20% of a query's impressions, positions swapping | Merge, canonicalise or split intent; point internal anchors at one target |
| Decay | Clicks per page, last 28 days vs the previous 28 and vs the same 28 last year; drop over 30% | Stable impressions: CTR problem. Falling impressions: ranking or demand. Refresh facts, prices, dates |
| Position 1 to 3, near-zero clicks | An AI Overview, snippet or local pack answers | Become the cited source: concise answer block, a table, original data |
| No AI impressions | Pages with Search impressions but none in `scope=generativeAi` | Check `nosnippet` and `max-snippet`, freshness, unique facts |
| AI query groups | Insights card, "trending up" groups with 0 to 20% impression share | Competitors are cited instead; build the missing content |
| New queries | First impression in the last 28 days (diff two pulls) | Emerging demand; brief a section or page |

Regex buckets for the Performance filter (RE2, queries are lowercase): questions `^(who|what|when|where|why|how|which|can|does|is|are|should)\b`, conversational `^(\S+\s){6,}\S+$`, plus the comparison and pricing patterns in [seo-geo.md](seo-geo.md).

### 3.3 Bing Webmaster Tools and AI Performance

Bing grounds Copilot and several third-party assistants, so Bing indexing is AI visibility.

- Set up by **importing from Search Console** (sites and sitemaps in one step). Turn on IndexNow. Generate an API key (Settings > API access) for query and page stats. Import Bing Places from the Business Profile.
- **AI Performance** shows citations, cited pages, grounding queries and, since June 2026, Intents, Topics, Citation Share and Compare. UI and CSV only, no API: the monthly routine asks the owner for the CSV or uses a logged-in session. Citations are not clicks. A small site with no grounding queries is not penalised.
- From 1 February 2027 Bing honours `User-Agent: __usage_ai-training` in robots.txt and page-level `<meta name="Bingbot" content="ai-grounding:disallow">`. Never put `ai-grounding:disallow` on a business's service pages.

### 3.4 AI crawlers and robots.txt

Generate `app/robots.ts` so it lives in version control. Default for a business that wants to be found:

| Allow always (search and answers) | Owner's choice (training) |
|---|---|
| Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, Claude-SearchBot, Claude-User, Applebot | GPTBot, ClaudeBot, CCBot, Applebot-Extended, `__usage_ai-training` |

- Default for training is **allow**: models then know the brand's facts. Leave Google-Extended allowed unless the owner accepts less Gemini app presence. Blocking Google-Extended does not affect AI Overviews or AI Mode.
- Blocking OAI-SearchBot removes the site from ChatGPT search answers; blocking PerplexityBot removes it from Perplexity citations.
- Disallow `/api/` for everyone. Full template in the search note, section 4.3.

### 3.5 Cloudflare and WAF bot settings

The CDN can silently override robots.txt. Since 15 September 2026 Cloudflare groups bots into Search, Training and Agent buckets. Bot Fight Mode can challenge PerplexityBot even with a skip rule (check). After onboarding a domain, open Security > Bots and allow the search and answer bots. On Vercel or another WAF, allow verified bots by their published IP ranges (`openai.com/searchbot.json`, `perplexity.ai/perplexitybot.json`). In the first week, confirm 200 responses to OAI-SearchBot, PerplexityBot and Claude-SearchBot in the logs.

### 3.6 Structured data that still works

Structured data is not needed for AI features and there is no special AI schema. Use it for rich results and entity clarity.

| Use | Gets |
|---|---|
| `Organization` (home) with `logo`, `sameAs`, `contactPoint`, `legalName` | Logo and knowledge panel facts |
| `LocalBusiness` subtype (`Plumber`, `Dentist`, `HairSalon`, `Restaurant`, `LegalService` and so on) with one stable `@id`, address identical to the Business Profile, E.164 phone, `geo`, `openingHoursSpecification`, `areaServed`, `hasMap`, `sameAs` | Local details |
| `BreadcrumbList`, `WebSite` | Breadcrumbs, site name |
| `Product` with `Offer`, shipping and return policy; `aggregateRating` from real customer reviews of the product | Product snippets, merchant listings |
| `Event`, `Course` (3 or more on a summary page), `VideoObject`, `Article` with author, `ProfilePage`, `SoftwareApplication` | Their rich results |

- **FAQ rich results are gone**: Google stopped showing them on 7 May 2026 and removed the docs on 12 June 2026. HowTo went in 2023. Keep visible FAQ sections because people and AI answers use them. `FAQPage` markup earns no rich result; keep it only as a light hint of question and answer structure, never sell it as a search feature.
- **No self-serving review stars.** `Review` or `AggregateRating` about the business on its own `LocalBusiness` or `Organization` pages is ignored by Google, even through an embedded widget. Stars stay possible on `Product`, `Course` and similar items.
- Type JSON-LD with `schema-dts` so mistakes fail the build; test with the Rich Results Test and the Schema Markup Validator; watch Search Console Enhancements after launch.

### 3.7 Google Business Profile

The local pack, Maps and the facts Gemini uses for "Ask" answers in Maps come from here.

- Owner claims and verifies (usually a short video of premises and signage), then adds the operator as **Manager**.
- Name exactly as on signage: keywords in the name risk suspension. The primary category is the strongest local factor.
- Services with prices or "from" prices, products or menu, booking link, hours and festival hours, attributes, website URL with `?utm_source=gbp&utm_medium=organic`.
- Real photos, new ones monthly. One or two posts a month.
- Q&A was retired in late 2025 in most markets (some reports say it is back in places: check the live profile). Put the answers on the profile and on the site's service and FAQ pages, because Gemini reads those and the reviews.
- NAP (name, address, phone) lives once in `site.config.ts`; footer, contact page and JSON-LD render from it. Copy the same NAP to Bing Places, Apple Business Connect, Facebook, Instagram, LinkedIn, WhatsApp Business and the one vertical directory that matters (Practo, Zomato, Justdial, Clutch and similar).
- Skip the Business Profile API for a single business: access needs an application and takes weeks. The agent drafts posts and replies; the owner pastes them.

**Reviews.** Ask every customer, never only happy ones: gating and incentives break Google policy and are illegal under the UK DMCC Act and the US FTC rule. Flow: job done, same-day message with the direct review link, one reminder after 3 to 5 days, stop. A `/review` route redirecting to the Google link plus a printed QR code. Reply to every review within 48 hours. The agent drafts replies, the templates and the QR; sending needs the owner's channel.

**AI tracking.** The free first-party measures are the Search Console AI report and Bing AI Performance. For ChatGPT, Perplexity and Claude, take a launch baseline with a free grader and, if the owner approves a few dollars a month, run a fixed panel of 20 to 40 prompts monthly through the vendors' APIs with web search on, three runs each, logging mention, position, cited URLs and competitors named.

**What earns citations** (secondary, directional): branded web mentions correlate with AI Overview visibility far more than backlinks (about 0.66 vs 0.22, check). Each engine cites different domains, so check each. On the site: an About page with founding year, people, licences; the answer in the first sentence under each heading; tables for prices and comparisons; "Last updated" dates; original numbers and photos; SSR text, never text only in canvas or WebGL.

## 4. Lead handling and integrations

### 4.1 Dual delivery

Every lead goes to two places, so one failure never loses it. The Server Action:

1. Verifies Turnstile server-side, checks the honeypot and a minimum fill time, validates with the shared Zod schema.
2. Creates `submission_id` (UUID; also the idempotency key).
3. Runs `Promise.allSettled([ownerEmail, store])`. The owner email carries every field and is the last line of defence.
4. Reports any rejected sink to Sentry with the `submission_id` only, no personal data.
5. Sends the auto-reply only after at least one sink succeeded.
6. Returns a typed result; the thank-you state says what happens next and by when.

Each lead record holds the form fields plus `submission_id`, `submitted_at`, `page_url`, `form_id`, the attribution keys, `consent_marketing` (an unticked box, separate from the enquiry) and `turnstile_ok`.

| Store | When | Notes |
|---|---|---|
| Resend email to owner | Always | `replyTo` set to the lead. Free: 3,000 a month, 100 a day |
| Google Sheet | One-person local business | Apps Script `doPost` with a shared secret, or the Sheets API with a service account |
| HubSpot free | Sales process, outside India | Forms Submission API (no auth) or a private app token. Contact limits (check) |
| Zoho CRM free | India, already on Zoho | Use the `.in` data centre. Free for 3 users (check) |
| Webhook to Make, Zapier or n8n | Owner wants SMS or multi-tool flows | HMAC-signed; monitor it |

Routing rules (service or branch to recipient) live in `lib/lead-routing.ts`. The owner notification lands where they look: a phone mail rule on a fixed subject prefix, or a Telegram, Slack or Google Chat webhook. Agree a written response time and put the honest version in the thank-you state. Rate-limit the form path (Cloudflare's free rule or an in-code limiter).

Auto-reply: transactional only, sent from a subdomain of the business domain, with response time, hours and a WhatsApp link. Turn off open and click tracking on that domain.

### 4.2 WhatsApp

- Default: `https://wa.me/<digits>?text=<encoded message>`. Free, no approval, works with the WhatsApp Business app.
- **Reference code.** WhatsApp clicks are invisible to analytics, so put the source in the message: "Hi, I'd like a quote for kitchen work. (ref GADS-BRAND)". Build the code from the stored `utm_source` and `utm_campaign` (`ORG` for organic) and name the page. The owner sees the source inside the chat and can count it.
- Track the click as `contact_whatsapp` with a `cta_location` tag.
- The WhatsApp Business Platform (Cloud API) only when the owner needs reminders, confirmations or a bot and accepts Meta business verification and per-message pricing (India: marketing about ₹1, utility about ₹0.12 a message; service replies charged since October 2026 after 1,000 free a month; check). Outside the 24-hour window only approved templates can be sent.
- One floating element at most. On mobile a sticky bottom bar (Call, WhatsApp, Book) with `env(safe-area-inset-bottom)` usually beats a bubble. It never covers the cookie banner or a submit button and hides on the contact page and while the keyboard is open.

### 4.3 Booking

| Need | Default |
|---|---|
| Appointments, calls | Cal.com free (Individuals): `@calcom/embed-react`, popup or inline mounted on scroll into view, UTMs passed in `config`, webhooks to the CRM |
| Already in Google Calendar | Appointment schedules link |
| Restaurants | Deep link to the platform the venue already uses. Never build a reservation system |
| Hotels | Deep link to the property's booking engine with dates from a small form |

Booking widgets are heavy iframes: show a "See available times" button first.

### 4.4 Payments

| Option | Use | Notes |
|---|---|---|
| Razorpay Payment Links, Pages or Button | India | 2% plus GST domestic. Activation reviews the live site: Terms, Privacy, Refund and Cancellation, Delivery (goods) and Contact pages must exist first. UPI fee statements conflict across Razorpay's pages (check) |
| Stripe Payment Links or Checkout | Outside India | Stripe India accepts new accounts by invite only (check) |
| UPI intent link and QR | Deposits, small tickets | No gateway fee, no automatic confirmation: the owner reconciles and never trusts screenshots |

Never store card data. Verify every webhook signature. Show total, taxes and refund policy before payment.

### 4.5 Newsletters

Default Resend Marketing (free to 1,000 contacts, same domain setup as form mail). Brevo for larger lists sent rarely (300 emails a day, check). Kit for creators (check). Always double opt-in: a signed token by email, the contact added only after the click. Marketing mail carries `List-Unsubscribe` and one-click unsubscribe headers. Lead magnets (a price guide, a checklist) arrive by email after confirmation, not as an instant download. Never import a list without consent records.

### 4.6 Reviews on the site

- Google's terms let you store only the place ID. Review text from the Places API cannot be saved at build time or cached long; a live fetch costs money per view (check pricing).
- Default: a line such as "Rated 4.8 from 212 Google reviews" linking to the Google reviews, numbers confirmed by the owner and updated by hand. Plus testimonials the business collected itself, with written permission (a `/testimonial` form with a required publish-consent box).
- Never invent or edit review text.

### 4.7 Chat and embeds

- Live chat only if someone answers within minutes. Crisp free (2 seats) or Tawk.to (check), loaded behind a branded static button on click.
- No AI chat unless the owner asks and supplies the approved answer set. If used: answers only from approved content, refuses prices it cannot source, labelled as AI, hands off to WhatsApp or booking, token and per-IP caps.
- YouTube through a facade (`lite-youtube-embed` or `YouTubeEmbed`) on `youtube-nocookie.com`. Instagram: a curated static grid of 6 to 9 posts beats a live feed (tokens expire every 60 days). No `embed.js` grids.
- Open Graph images 1200 by 630, small JPEG (WhatsApp previews fail on large files).

## 5. Legal and consent

| Region | Status | What to do |
|---|---|---|
| EU and EEA | GDPR plus ePrivacy: opt-in for non-essential storage, including analytics and replay. The Digital Omnibus exemption is still a proposal | Opt-in banner, Reject as easy as Accept |
| UK | Data (Use and Access) Act 2025 in force from 5 February 2026 (check): some statistical storage may run without prior consent if users are told and can object. Clarity still enforces consent for UK traffic | Keep opt-in for Clarity and GA4 until the ICO guidance is read for the case |
| Switzerland | revFADP; Clarity enforces consent | Treat like the EEA |
| India | DPDP Rules notified 13 November 2025. Consent Manager provisions from 13 November 2026. Notice, consent, security, breach reporting, erasure and rights from **13 May 2027**. Penalties up to ₹250 crore | Build to it now: itemised notice, unticked marketing box, withdrawal as easy as consent, grievance contact, delete unconverted leads after a stated period, notice in plain English (a scheduled Indian language on request) |
| US | Opt-out model for businesses above thresholds (about USD 26.6 million revenue, check). Ad pixels count as sharing | If covered: "Do Not Sell or Share" link, honour GPC |
| Children | Clarity forbids under 18s; COPPA and DPDP need verifiable parental consent | No Clarity, no pixels, cookieless counting only |

**Banner choice.** vanilla-cookieconsent v3 (MIT, small, accessible, translations) is the default. c15t when a React-native banner is wanted. Klaro is a fine alternative. A Google-certified CMP is needed only for sites that show Google ads, which business sites normally do not. Rules: equal-weight Accept and Reject on the first layer, no pre-ticked boxes, a "Cookie settings" link in the footer, choice stored 6 to 12 months with version and time, applied on every page before any tag fires.

**One consent bridge.** `lib/consent.ts` turns the banner's choice into `gtag('consent', 'update', ...)`, `clarity("consentv2", ...)` and, only when ads are granted, loads the pixels. Code in the analytics note, section 8.3.

**Pages.** Privacy policy (always), cookie policy, terms, refund and cancellation and delivery (required by Indian gateways), an accessibility statement (WCAG 2.2 AA; W3C has a free generator), contact and grievance details. Generate the policy from `content/legal/data-inventory.json`, which lists every form field, tool, vendor, location and retention period, so it always matches the build. Mark it "Prepared from the site's actual data flows; review by a qualified lawyer recommended". The owner approves it. Check the cookie list in DevTools with consent granted and denied.

## 6. Operations

| Area | Default |
|---|---|
| Errors | Sentry free (1 user, 5,000 errors a month, check). `npx @sentry/wizard@latest -i nextjs`, `tunnelRoute`, replays off, low traces rate, `beforeSend` strips form values and emails, alert on new issues only |
| Uptime | UptimeRobot or Better Stack free. Both frame the free tier as personal use: read the terms or use the paid tier for client work. Monitor the home page with a keyword check, the contact page, `sitemap.xml` and a heartbeat for each scheduled job. Alerts to the agency, owner second |
| Email DNS | Send from a subdomain (`send.example.com`). Resend's MX and SPF on that subdomain, DKIM at `resend._domainkey`, DMARC at `_dmarc` starting `p=none` with reports, moving to `p=quarantine` after 2 to 4 clean weeks. One SPF record per hostname: never overwrite the root's Workspace or Zoho SPF. Test with mail-tester and Google Postmaster Tools |
| Domain | In the owner's name, auto-renew, registrar lock, 2FA. TTL 300 s during launch. Export the DNS zone into the handover pack |
| Backups | Git with the owner as a second admin; leads in the store plus the owner's inbox; weekly dataset export if Sanity |
| CMS | Keystatic (content as files in the repo, best for agents; needs a server route, so not with static export; check recent releases). Sanity free when several editors or a polished image workflow are needed. TinaCMS when the owner insists on click-to-edit. Payload when the agency already runs it for other clients. Owners edit text, prices, team, FAQs, testimonials, hours and posts; layout stays in code |

## 7. Language

Sites are English only by default. Do not add a second language, a language switcher or hreflang unless the client asks.

Only if the client asks for a second language: separate URLs per language (`/` and `/<code>/`), never a switch by cookie or `Accept-Language` on one URL; next-intl with `app/[locale]`; reciprocal hreflang with `x-default` in `generateMetadata` and `app/sitemap.ts`; translated titles, alt text and JSON-LD `inLanguage`; a font with the script's subset through `next/font`; a fluent speaker approves every page; CI fails on missing keys. Details: integrations note section 9; search note section 7.3.

## 8. Monthly routine and report

Run on the 3rd of each month (Search Console lags about 2 days). Save raw pulls in `reports/seo/YYYY-MM/` so month-on-month diffs are reproducible.

**Pull.** Search Console: last 28 days vs previous 28 and vs last year by query, page, query+page, country, device, branded split; `generativeAi` scope; `webMultimodal`; URL Inspection on the top 20 money pages; sitemaps. CrUX through the PageSpeed Insights API. Bing query and page stats plus the AI Performance CSV. Business Profile views, calls, directions, review count and rating (owner screenshot unless API access exists). Clarity: AI referrers (chatgpt.com, perplexity.ai, copilot.microsoft.com, gemini.google.com), rage and dead clicks on money pages, funnel drop-off. GA4 leads by channel plus WhatsApp ref codes plus the call log. Crawler hits and status codes from CDN logs where available.

**Analyse.** The table in 3.2, regex buckets, AI CTR vs overall CTR, Bing citation share by topic, Business Profile trend, crawler errors, Sentry issues, uptime.

**Change** (agent drafts, owner approves anything public). Up to 5 page improvements, 1 to 2 new pages from comparison, pricing or question gaps, 1 to 3 decaying pages refreshed, schema fixes, 2 Business Profile posts and review replies. IndexNow ping and sitemap resubmit for changed URLs.

**Report** (one page, plain language, emailed on a fixed day; Looker Studio can schedule it):

1. Headline: leads this month vs last month and vs last year, cost per lead if ads run, one sentence on why.
2. Where leads came from: by channel, WhatsApp ref codes, calls; top 5 campaigns.
3. Search: clicks, impressions, non-brand clicks, top queries and pages, new top-10 queries.
4. AI visibility: Google AI impressions, clicks and CTR; Copilot citations and citation share; AI referrer sessions.
5. Local: Business Profile calls and directions, review count and rating.
6. Site health: Core Web Vitals pass or fail, INP p75, Sentry errors, uptime.
7. Behaviour: top 3 problem pages by rage clicks, dead clicks and quick backs, each with a recording link; form drop-off by step.
8. What changed, what changes next month (3 items max, each tied to a number) and what the agent needs from the owner.

**Quarterly.** Links report, competitor comparison refresh, NAP audit, Search generative AI setting, robots.txt and CDN bot settings, `sameAs` review.
