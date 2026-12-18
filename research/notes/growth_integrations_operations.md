# Growth integrations and operations for small and mid business sites (December 2026)

Scope note: analytics, Search Console, SEO and AI search visibility are covered in other notes. This file covers everything else a growth strategist wires into a Next.js App Router marketing site: where leads go, messaging, booking, payments, email lists, reviews, social, legal pages, operations, CMS, multilingual and the owner onboarding checklist. The playbook stack it assumes: React Hook Form + Zod, Server Actions, Resend, Cloudflare Turnstile, Microsoft Clarity, hosting on Cloudflare (Pages or Workers via OpenNext) or Netlify.

Source labels: "fetched" means the page or its machine-readable pricing file was read in this session (18 Dec 2026). "Secondary" means a third-party summary found by search. "Known" means a long-standing fact from prior knowledge, not re-read today; treat specific numbers in "known" items as needing a check before quoting them to a client. Prices change often: the agent should re-read the pricing page at build time and write the date it checked into the client handover.

## 0. Summary for the agent

1. Every lead goes to two places at once (a primary store plus an email to the owner) so one failure never loses a lead. Store UTM, click IDs, landing page and referrer with each lead.
2. Default lead store by client size: Google Sheet for one-person local businesses; HubSpot free (global) or Zoho CRM free (India, use the `.in` data centre) once there is a sales process.
3. For Indian local businesses WhatsApp is the main channel. Start with a `wa.me` click-to-chat link (free, no approval). Only move to the WhatsApp Business Platform (Cloud API) when the owner needs automated replies or notifications and accepts per-message costs and Meta business verification.
4. One floating action at most. On mobile, a sticky bottom bar (Call, WhatsApp, Book) usually beats a floating bubble for local businesses.
5. Third-party widgets (chat, booking, reviews, Instagram, YouTube) load behind a facade: a static button or thumbnail first, the real script only on click or idle.
6. Booking: Cal.com free (Individuals plan) is the default embed. Payments: Razorpay Payment Links or Payment Button in India, Stripe Payment Links elsewhere. Indian gateways require Terms, Privacy, Refund and Contact pages before activation.
7. Newsletter default: Resend Marketing (free to 1,000 contacts, same vendor as form email) or Brevo (free, 300 emails a day). Always double opt-in.
8. Never mark up the business's own reviews with `Review` or `AggregateRating` schema on `LocalBusiness` or `Organization`: Google treats them as self-serving and ignores them.
9. Legal pages are built from a data inventory of the actual site, not from a generic generator. India DPDP core duties apply from 13 May 2027; build to them now.
10. Operations: SPF, DKIM and DMARC on the sending domain before launch; Sentry free for errors; UptimeRobot or Better Stack free for uptime (both are framed as personal-use tiers, see section 8); Keystatic as the default CMS for automated builds, Sanity when the owner needs a polished editor.

---

## 1. Lead handling

### 1.1 What a lead record should contain

Every submission should carry, besides the form fields:

| Field | Source | Why |
|-|-|-|
| `submission_id` | `crypto.randomUUID()` on the server | Idempotency key: stops duplicates when a user double-clicks or a retry fires |
| `submitted_at` | server time, ISO 8601 with timezone | Speed-to-lead measurement |
| `page_url`, `page_title` | hidden field from the client | Which page converts |
| `form_id` / `form_variant` | constant per form | Compare forms and A/B variants |
| `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content` | first-touch and last-touch, see below | Channel attribution |
| `gclid`, `gbraid`, `wbraid`, `fbclid`, `msclkid` | URL on landing | Offline conversion import into Google Ads, Meta and Microsoft Ads later |
| `landing_page`, `referrer` | first page of the session, `document.referrer` | Attribution when there are no UTMs (organic, AI answers, referrals) |
| `language` | current locale | Route to a staff member who speaks it, send the auto-reply in that language |
| `consent_marketing` | unticked checkbox | Separate from the enquiry itself (GDPR, DPDP) |
| `turnstile_ok` | server-side verification result | Spam audit |

Capture pattern (known):
- A small client component in the root layout reads `window.location.search` on first load. If it holds any UTM or click ID, write them to `sessionStorage` as last-touch. Write first-touch once to a first-party cookie or `localStorage` with a 90-day expiry.
- In the EU and UK, a persistent first-touch store is not strictly necessary for the service, so keep only the session copy until the visitor accepts analytics cookies. Outside the EU a 90-day first-party value is normal practice; still list it in the cookie policy.
- The form reads these values into hidden inputs (or passes them as extra Server Action arguments). The Server Action re-validates them with Zod (string, max length 200, strip anything that is not a URL-safe character) so they cannot be used for injection into the CRM.

### 1.2 Where leads should go

| Destination | Free tier (checked or reported) | Best for | Next.js setup | Owner provides | Risk if skipped |
|-|-|-|-|-|-|
| Email to owner via Resend | 3,000 emails a month, 100 a day, 3 domains (fetched, resend.com/pricing.md) | Every site, always on | Already in the playbook. Set `replyTo` to the lead's address so the owner can reply from their mail app | Inbox address(es) for notifications; sending domain DNS access | No record outside the CRM, slow reply |
| Google Sheets | Free with a Google account | One-person local businesses who live in their phone | Option A: Apps Script web app with `doPost(e)` that appends a row; the Server Action `fetch`es it with a shared secret in the body. Option B: Sheets API with a service account (`googleapis` package) and the sheet shared with the service account email | Google account; sheet shared with the service account | Leads only in email, hard to follow up or count |
| HubSpot free CRM | Free CRM with contact storage up to 1,000,000 (secondary, 2026 reviews); forms, email tracking, deal pipeline | SaaS, real estate, B2B services, anyone with a sales follow-up | Option A (no auth): Forms Submission API `POST https://api.hsforms.com/submissions/v3/integration/submit/{portalId}/{formGuid}` with `fields`, `context.pageUri`, `context.pageName` and `context.hutk` if the HubSpot tracking cookie exists (known). Option B: private app token with `crm.objects.contacts.write`, then `POST /crm/v3/objects/contacts` (known) | HubSpot account with Super Admin access for the agency; portal ID; create the form or private app | No pipeline, no follow-up reminders |
| Zoho CRM free | Free edition up to 3 users with leads, contacts, deals, basic workflows (secondary) | Indian businesses already on Zoho Mail or Books | OAuth "self client" in the Zoho API console, store refresh token as a secret, exchange for access token in the Server Action, `POST /crm/v7/Leads` (known; check current API version). Use the right data centre: `accounts.zoho.in` and `www.zohoapis.in` for India accounts | Zoho org; admin login once to generate the refresh token | As above |
| Notion database | Free plan works; API integration token | Founders who already run the business in Notion | `@notionhq/client`, `pages.create` with the database (data source) ID; share the database with the integration | Notion workspace, integration created and shared | Fine for low volume only |
| Airtable | Free plan; API calls on the free plan are capped per month (known: 1,000 a month per workspace; check) | Light ops tracking | REST `POST /v0/{baseId}/{table}` with a personal access token | Base, token | Quota can run out silently |
| Webhook to Make, Zapier or n8n | Zapier free about 100 tasks a month; Make free about 1,000 operations or credits a month; n8n free if self-hosted (known; check) | When the owner wants SMS, WhatsApp alerts or multi-tool flows without code | Server Action posts JSON to the webhook URL with an HMAC signature header | Automation account | Extra moving part; monitor it |
| Netlify Forms | Free tier limited to about 100 submissions a month (known) | Only when the site has no Server Actions | `data-netlify="true"` on a static form | Netlify site | Not compatible with the playbook's Server Action pattern; avoid |

Default choice for the agent:
- Local service business with no CRM: Resend email to owner + Google Sheet.
- Business with a sales process or more than one salesperson: Resend email + HubSpot free (outside India) or Zoho CRM free (India, especially if they use Zoho Mail or Books).
- Ask the owner before choosing; do not create CRM accounts in the agency's name.

### 1.3 Reliable Server Action pattern

1. Verify Turnstile token server-side (`https://challenges.cloudflare.com/turnstile/v0/siteverify`). Reject on failure.
2. Check a hidden honeypot field and a minimum fill time (for example under 2 seconds is a bot).
3. Validate with the same Zod schema the client used.
4. Generate `submission_id`.
5. Run the sinks with `Promise.allSettled([sendOwnerEmail(), writeToCrm(), writeToSheet()])`. The owner email is the last line of defence and must include every field, so a CRM failure never loses data.
6. Report any rejected promise to Sentry with the `submission_id` (never the lead's personal data in the error message).
7. Send the auto-reply to the lead only after at least one sink succeeded.
8. Return a typed result; the client shows a thank-you state that says what happens next and by when.
9. Rate limiting: Cloudflare's free plan includes a basic rate-limiting rule (known); apply it to the form endpoint path. On Netlify use an in-code limiter keyed by IP with a KV store or Upstash free tier.

### 1.4 Auto-reply email

- Transactional only: thank them, restate what they asked for, give the expected response time, a direct phone or WhatsApp link and the business hours. No promotions, no newsletter add unless they ticked the box.
- Send from the business domain (for example `hello@send.example.com` with reply-to `hello@example.com`), never from a Gmail address.
- Send in the language of the page they submitted from.
- Turn off open and click tracking for transactional mail on that Resend domain: tracking links and pixels hurt deliverability and are personal data processing that needs a mention in the privacy policy.

### 1.5 Speed to lead and routing

- Evidence: the HBR study by Oldroyd, McElheran and Elkington (2011) found firms that contacted leads within an hour were about seven times as likely to qualify them as those that waited longer and the often-quoted MIT/InsideSales work found five-minute response far outperformed thirty minutes (known; both are old and US B2B, so use as direction, not a promise).
- Practical setup for small businesses: owner notification arrives where they actually look. Options, cheapest first:
  - Email to the owner's phone with a unique subject prefix ("New lead: Kitchen remodel, Anna Nagar") so they can set a phone notification rule.
  - Telegram bot (free Bot API) or Slack, Discord or Google Chat incoming webhook (free).
  - WhatsApp notification to the owner via the Cloud API utility template (costs per message, needs setup in section 2). Only for clients already on the platform.
- Routing rules live in one config file (`lib/lead-routing.ts`): map `service`, `location` or `language` fields to recipient emails. HubSpot and Zoho can also round-robin owners in their workflows on paid tiers; on free tiers do it in code.
- Agree a written response SLA with the owner (for example "within 15 minutes during business hours, next morning otherwise") and put the honest version in the thank-you state.

### What to ask the owner (leads)
- Who receives leads, on which device and how fast they can respond.
- Do they use a CRM, Google Sheets, Zoho or nothing? Who should own the account?
- Should different services or branches go to different people?
- Business hours and the promised response time.

---

## 2. Messaging

### 2.1 WhatsApp click-to-chat (default)

- Format (known): `https://wa.me/<country code and number, digits only>?text=<URL-encoded message>`, for example `https://wa.me/919876543210?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20...`. Build the text per page so the owner sees which page the chat came from ("Hi, I'm on the Kitchen remodel page").
- Costs nothing, needs no approval and works with the free WhatsApp Business app.
- Add UTM-like context in the prefilled text because WhatsApp clicks are invisible to analytics otherwise. Track the click as a Clarity custom event or analytics event.
- Risk if skipped (Indian local business): many customers will not fill a form but will message.

### 2.2 WhatsApp Business Platform (Cloud API)

- Pricing model (secondary, several BSP pages in Oct to Dec 2026; confirm on Meta's pricing page): per delivered message since 1 July 2025, set by category and the recipient's country code. BSPs report that from 1 October 2026 replies inside the 24-hour customer service window are also charged, at the utility rate, after a monthly free allowance of 1,000 service messages. Reported India rates: marketing about USD 0.0118 (about ₹1), utility, authentication and service about USD 0.0014 (about ₹0.12) per message. Free-form replies are only allowed inside the 24-hour window; outside it you must use a pre-approved template.
- Requirements (known): Meta Business portfolio, business verification (business documents and a matching website and domain), a phone number for the API (since 2025 "coexistence" lets an existing WhatsApp Business app number also use the API; check eligibility), display name approval, templates approved per category.
- Access routes: direct Cloud API from Meta (no platform fee, you build the webhook and inbox yourself) or a BSP or inbox tool (Interakt, AiSensy, WATI, Gupshup in India; Twilio or 360dialog globally) which adds a monthly fee or markup but gives a shared inbox and broadcast UI.
- Next.js setup: a route handler `app/api/whatsapp/webhook/route.ts` with `GET` for the verify token handshake and `POST` for incoming messages (verify the `X-Hub-Signature-256` header with the app secret). Send messages with `POST https://graph.facebook.com/<version>/<phone_number_id>/messages`.
- When it is worth it: appointment reminders, order or booking confirmations, lead alerts to staff, a menu-style bot for FAQs. Not worth it for a brochure site with a handful of chats a week.
- Risk: marketing templates sent without opt-in get the number quality-rated down or blocked.

### 2.3 Floating chat buttons done well

- One floating element at most. Never stack WhatsApp, chat, call and back-to-top bubbles.
- Bottom-right on desktop; on mobile prefer a sticky bottom bar with two or three labelled actions (Call, WhatsApp, Book) that respects `env(safe-area-inset-bottom)`.
- Tap target at least 44 by 44 CSS pixels, visible label or `aria-label`, focus ring, contrast 3:1 against the page.
- Must not cover the cookie banner, form submit buttons, carousel controls or the last line of the footer. Add bottom padding to the page equal to the bar height.
- Hide while an on-screen keyboard is open (listen to `visualViewport` resize) and on the contact page where the form is the goal.
- Do not animate it in a loop; a single entrance after first interaction is enough.

### 2.4 Live chat (free options)

| Tool | Free tier (fetched or secondary) | Notes |
|-|-|-|
| Crisp | Free forever: website chat widget, 2 seats, shared inbox, mobile apps, contact form, no AI credits (fetched, crisp.chat pricing page) | Paid plans are flat per workspace (Mini USD 45 a month) |
| Tawk.to | Live chat free with unlimited agents; removing branding about USD 29 per property a month; AI Assist is a paid add-on (secondary) | Funded by paid add-ons and outsourced agents. Heavy script; load on interaction |
| Brevo chat | Included in Brevo's free plan (secondary) | Useful if Brevo is already the newsletter tool |

Setup: render a static button styled like the brand. On click (or `requestIdleCallback` after 5 seconds on desktop only), inject the vendor script with `next/script` `strategy="lazyOnload"` or a manual `document.createElement('script')`, then open the widget through its API (`$crisp.push(['do','chat:open'])`, `Tawk_API.maximize()`). This keeps INP and LCP clean.

Risk if skipped: none for most local sites. Live chat only helps when someone answers within minutes. An unanswered chat widget is worse than none; ask the owner who will staff it.

### 2.5 AI chat assistants on the site

- Real risks:
  - Liability for wrong answers: in Moffatt v. Air Canada (BC Civil Resolution Tribunal, February 2024) the airline was held responsible for its chatbot's wrong refund policy (known).
  - Made-up prices, availability or medical, legal and financial advice.
  - Prompt injection and abuse that runs up model costs.
  - Personal data sent to a model provider: needs a privacy policy entry and, under GDPR, a processor agreement.
  - Extra JavaScript and a chat panel that hides content on mobile.
- When it is worth it: SaaS with documentation, hospitality or real estate with a large FAQ or inventory, businesses with many after-hours enquiries. Not worth it for a ten-page brochure site.
- If used: answer only from owner-approved content (retrieval over the site's own pages and an FAQ file), refuse prices and promises not in that content, always offer a hand-off ("Message us on WhatsApp", "Book a call"), label it as an AI assistant, log conversations with retention limits, cap tokens and requests per IP. Build with a server route handler (for example Vercel AI SDK with a small, cheap model) or use the vendor's AI (Crisp Hugo, Tawk AI Assist) on paid plans.
- Default for the agent: do not add an AI chat unless the owner asks and supplies the approved answer set.

### What to ask the owner (messaging)
- WhatsApp number to use (business app or personal?) and who answers it.
- Do they want live chat and who will staff it in what hours?
- Do they already use a WhatsApp inbox tool or BSP?

---

## 3. Booking and payments

### 3.1 Booking tools

| Tool | Free tier (fetched) | Embed in Next.js | Owner provides | Notes |
|-|-|-|-|-|
| Cal.com | Individuals plan free forever: unlimited booking links and calendars, email and SMS notifications, integrations, payment options. Teams USD 12 per user a month (fetched, cal.com/pricing) | `npm i @calcom/embed-react`; inline `<Cal calLink="business/30min" config={{ layout: 'month_view' }} />` in a client component or a popup button via `getCalApi()` then `cal('ui', {...})` (known). Pass UTM and page data with `config` prefill or query params | Cal.com account, calendar connection, event types and durations, buffer times | Open source (AGPL) so it can be self-hosted later. Webhooks available to push bookings into the CRM |
| Calendly | Free: basic scheduling, one calendar connection, limited event types. Standard Plus USD 18 per seat a month adds unlimited event types, automations, payments (fetched, calendly.com/pricing) | Inline or popup widget script; load with `next/script` `lazyOnload` | Calendly account | Webhooks and payments need paid plans (known) |
| Google Calendar appointment schedules | Booking pages are free with a personal Google account; Workspace plans add premium features such as payment via Stripe and booking from multiple calendars (known; check current list) | Link button or iframe embed | Google account | Good for owners who live in Google Calendar |
| Restaurants | Use the platform the restaurant already uses. India: Swiggy Dineout, Zomato's District app, EazyDiner. Global: OpenTable, Resy, SevenRooms, TheFork, Tock (known) | Deep link button "Reserve a table" to the venue's listing or the platform's widget behind a facade | Venue listing URL or widget code | Do not build a custom reservation system; double bookings are the risk |
| Hotels | Use the property's booking engine (eZee, Cloudbeds, SiteMinder, Little Hotelier and others) | Deep link with check-in and check-out query parameters from a small date form | Booking engine URL format | Direct booking saves OTA commission; make the CTA prominent |

Performance: booking widgets are heavy iframes. Show a button "See available times" that opens the popup or mount the inline embed only when its section scrolls into view (`IntersectionObserver`).

Risk if skipped: service businesses lose bookings to the back-and-forth of "when are you free?".

### 3.2 Payments

| Option | Cost (fetched unless marked) | Setup | Owner provides |
|-|-|-|-|
| Razorpay (India) | Standard domestic gateway fee 2% plus GST, 3% for Amex, Diners, international and corporate cards, no setup or annual fee. A 90-day 0% platform fee offer applies to new merchants activated on or after 1 July 2026 up to ₹5 lakh GMV (fetched, Razorpay blog pages). Razorpay's own pages disagree on UPI: one says 0% bank MDR but a 2% platform fee still applies; confirm in the merchant agreement | No-code: Payment Links (shareable), Payment Pages (hosted page), Payment Button (script embed). Code: Orders API on the server + Checkout script on the client + webhook `payment.captured` to a route handler with signature verification | PAN, business proof, bank account, GST if registered, a live website with Terms, Privacy, Refund and Cancellation, Shipping or Delivery (if goods) and Contact pages. Activation reviews the website, so build these pages first |
| Stripe Payment Links | Standard card pricing per country (known: US 2.9% + 30c). Stripe India has accepted new accounts by invitation only since 2024 (known; check) | Create link in the dashboard, use as button href; or Checkout Sessions via Server Action for dynamic amounts, plus a webhook route handler | Stripe account in the business's name | Best outside India |
| UPI intent link or QR | Zero MDR on bank-to-bank UPI for the merchant (known); no gateway fee | `upi://pay?pa=<merchant VPA>&pn=<name>&am=<amount>&cu=INR&tn=<note>` as a link on mobile and a static QR image on desktop | A merchant VPA from their bank or a business app (PhonePe Business, Paytm for Business, Google Pay for Business) | No automatic confirmation: the owner reconciles manually and must not trust screenshots. Fine for deposits and small tickets; use a gateway for anything that needs automatic confirmation |

Never store card data. Verify every webhook signature. Show the total, taxes and refund policy before payment.

### What to ask the owner (booking and payments)
- Do customers book appointments, tables, rooms or calls? Which tool do they already use?
- Do they take deposits or full payment online? Which gateway account exists, in whose name?
- Refund and cancellation policy in their own words.

---

## 4. Email marketing and newsletters

### 4.1 Free tiers (fetched 18 Dec 2026 unless marked)

| Tool | Free tier | Good for |
|-|-|-|
| Resend Marketing (Broadcasts) | 1,000 contacts, unlimited broadcasts to them, 3 segments, 10,000 automation runs a month. Broadcasts do not count against the 3,000 transactional emails (resend.com/pricing.md) | Sites already using Resend; one vendor, one domain setup |
| Brevo | Up to 100,000 contacts stored, 300 emails a day, Brevo logo on emails (secondary, several 2026 pricing reviews) | Larger lists with infrequent sends; includes SMS and chat |
| MailerLite | 250 subscribers, 2,500 emails a month, 2 user seats, 3 automations active, sign-up forms. Cut from 1,000 then 500 subscribers in earlier years (mailerlite.com/pricing) | Simple drag-and-drop editor for owners |
| Kit (formerly ConvertKit) | Free up to 10,000 subscribers (kit.com/pricing summary) | Creators, coaches, course sellers |
| Buttondown | Free for the first 100 subscribers (buttondown.com/pricing) | Writers who want Markdown and a clean archive |

Default for the agent: Resend Marketing when the list will stay under 1,000; Brevo when the owner expects a larger list but sends rarely; Kit for creator businesses.

### 4.2 Double opt-in

- Why: proves consent (GDPR Article 7 burden of proof; German courts expect it), keeps fake and mistyped addresses out, protects the sending domain's reputation.
- Two ways:
  - Provider-managed: Brevo has a double opt-in contact endpoint with a confirmation template; MailerLite has a double opt-in setting for forms and API (known; check each).
  - Self-built (works with any provider): the Server Action stores nothing permanent, sends a confirmation email via Resend with a signed token (HMAC of email + timestamp, 48-hour expiry). The route `app/confirm/route.ts` verifies the token and only then adds the contact to the list through the provider API.
- Marketing emails need a visible unsubscribe link plus `List-Unsubscribe` and `List-Unsubscribe-Post: List-Unsubscribe=One-Click` headers (RFC 8058). Gmail and Yahoo require one-click unsubscribe for bulk senders since 2024 (known); Resend Broadcasts add these when the template has `{{{RESEND_UNSUBSCRIBE_URL}}}` (fetched).

### 4.3 Lead magnets

- Good ones for small businesses: a price guide ("What a kitchen remodel costs in Chennai in 2027"), a checklist, a seasonal menu, a property shortlist, a free trial or template for SaaS.
- Deliver the file by email after confirmation, not as an instant download, so the address is proven real.
- Store the file in `public/` with an unguessable path or on R2 or S3 with a signed URL.
- Track the magnet name with the contact (a tag or attribute) so follow-up emails can be relevant.

### What to ask the owner (email)
- Do they have an existing list? Where, how many contacts and how was consent collected? (Do not import lists without documented consent.)
- How often will they really send? Who writes the emails?
- Any lead magnet they can offer?

---

## 5. Reviews and social proof

### 5.1 Google reviews: what is allowed

- Places API (New) returns at most 5 reviews per place, ordered by relevance, with no paging and no owner replies (secondary, lobstr.io test of 20 places, consistent with Google's reference). The reviews field sits in a higher-priced SKU: reported 1,000 free requests a month then about USD 25 per 1,000 (secondary; check the Maps Platform pricing page).
- Display rules (fetched, Places API policies page): show the Google Maps attribution (logo or the text "Google Maps" where space is tight) when not on a Google map; show each review's author name, photo and link to their profile where provided; do not alter or obscure Google attribution.
- Storage rules (fetched, Maps Service Specific Terms section 15 and policies page): only the place ID can be stored indefinitely; latitude and longitude may be cached for 30 days; everything else, including review text, may not be copied into your own database. A build-time fetch saved into the repo or an ISR cache with a long revalidate is therefore against the terms. A compliant setup fetches at request time (dynamic route or client fetch) which costs money per page view.
- Google's Business Profile API lets a verified owner read their own reviews and reply, after API access approval (known); the same display spirit applies.
- Third-party widgets (Elfsight, Trustindex, EmbedSocial and others) handle the fetching but add a script and usually a vendor badge; free tiers are small (known; check).

Recommended default for the agent:
1. A "Rated 4.8 from 212 Google reviews" line with a link to the Google Maps reviews URL, with the number checked and updated by the owner or a scheduled job that only stores the rating and count the owner confirms. (Rating and count from the API are still Google content; the simplest compliant approach is to state them as the business's own claim and link to the source, updated manually.)
2. Hand-picked testimonials the business collected itself, with written permission from each customer.
3. Optionally a compliant live widget on one page (Reviews page) behind a facade.

### 5.2 Review schema rules

- Google's review snippet guidelines (fetched): if the entity being reviewed controls the reviews about itself, its pages using `LocalBusiness` or any `Organization` type are not eligible for star review rich results, including reviews shown through an embedded Google or Facebook widget. This has applied since September 2019.
- So: do not add `AggregateRating` or `Review` to the business's own `LocalBusiness` schema. Stars may still be eligible on `Product`, `Course`, `Recipe`, `SoftwareApplication` and similar item types when the reviews are about that item and follow the guidelines.
- Never invent or edit review text. The US FTC rule on fake reviews and testimonials (in force since October 2024) bans fake reviews, buying positive reviews and suppressing negative ones (known). India's Consumer Protection rules and the BIS standard IS 19000:2022 on online consumer reviews set similar expectations and the CCPA dark patterns guidelines (2023) cover fake urgency and disguised ads (known).

### 5.3 Collecting testimonials for free

- Build it with the existing stack: a `/testimonial` page with React Hook Form + Zod (name, role or town, rating, text, optional photo, a required consent checkbox "You may publish my name and words on your website and social media"). Store via the same lead sinks, flagged as testimonial.
- Ready-made tools with free tiers: Senja, Testimonial.to, Famewall (known; free tiers are small and add a badge). Use only if the owner wants video testimonials.
- Ask happy customers at the right moment: after a completed job, with a WhatsApp message linking to both the Google review link (`https://search.google.com/local/writereview?placeid=<PLACE_ID>`, known) and the testimonial page. Do not offer incentives for Google reviews; Google's policies forbid it.

### What to ask the owner (reviews)
- Google Business Profile link and the place ID (or let the agent find it).
- Existing testimonials with permission records, photos, client logos and permission to show them.
- Awards, certifications, press mentions, years in business, number of customers served (with proof).

---

## 6. Social

### 6.1 Open Graph images

- Next.js App Router: `app/opengraph-image.tsx` (and per-route files) using `ImageResponse` from `next/og`, 1200 by 630, plus `alt` export (known). Add `twitter-image` or reuse the same image with `summary_large_image`.
- Keep the file small; WhatsApp link previews often fail on large images (the commonly cited limit is about 300 KB; known, not officially documented). Use JPEG for photo-based cards.
- Indic scripts: `ImageResponse` (Satori) needs the font file passed in explicitly (for example Noto Sans Tamil TTF) and complex script shaping in Satori has had known problems. Test Tamil OG images visually; if conjuncts break, pre-render static PNG cards for the Tamil pages.
- After launch, refresh caches with Facebook Sharing Debugger and LinkedIn Post Inspector.

### 6.2 Social profile linking

- Footer and contact page link to the real profiles only (Google Business Profile, Instagram, Facebook, LinkedIn, YouTube, X, Threads as relevant). No dead or empty profiles.
- Add the same URLs to `sameAs` in the `Organization` or `LocalBusiness` JSON-LD (coordinated with the SEO notes).
- Use simple SVG icons with accessible names, not icon font kits.

### 6.3 Instagram feeds

- The Instagram Basic Display API was shut down on 4 December 2024 (secondary, Smash Balloon). Feeds now need the Instagram API with Instagram Login (launched July 2024, no Facebook Page needed, host `graph.instagram.com`, `instagram_business_*` permissions), which only works for professional (Business or Creator) accounts (secondary, socialfetch.dev).
- Long-lived tokens last 60 days and must be refreshed (known), so a self-built feed needs a scheduled refresh job and somewhere to keep the token. That is fragile for a small site.
- Options in order of preference:
  1. A curated static grid of 6 to 9 of the owner's best posts (images exported with permission, each linking to the post) plus a "Follow us" button. Fast and stable.
  2. A feed service with a free tier (Behold, LightWidget, Elfsight; known) that returns JSON or a widget; render the JSON with `next/image`.
  3. Self-built with the Instagram API and a token refresh cron.
- Avoid Instagram's official `embed.js` for grids; it is heavy and shifts layout.

### 6.4 YouTube embeds

- Use a facade: `lite-youtube-embed` (Paul Irish) or `@next/third-parties/google` `YouTubeEmbed`, which wraps it (known). The full player loads only on click.
- Use `youtube-nocookie.com` for privacy-enhanced mode, give each embed a title and set an explicit aspect ratio to avoid layout shift.

### What to ask the owner (social)
- Every profile URL, admin access to Instagram (professional account?) and Facebook Page if a feed or Cloud API is wanted.
- Brand photos and video they own rights to.

---

## 7. Trust and legal

### 7.1 Pages every site needs

| Page | When required | Must contain |
|-|-|-|
| Privacy policy | Always (any form, analytics, Clarity, email) | Who the controller is, what data each form and tool collects, purposes, lawful basis (GDPR) or consent and legitimate uses (DPDP), processors (Resend, CRM, Clarity, Cloudflare, Turnstile, Sentry, booking and payment tools), transfers outside the country, retention periods, rights and how to use them, grievance or contact officer, date |
| Cookie policy and banner | When non-essential cookies or similar storage are used (Clarity, ads pixels, chat widgets) | List of cookies by category, consent banner with equal Accept and Reject in the EU and UK, preference link in the footer |
| Terms of use or service | Recommended for all; required by Indian payment gateways | Use of site, IP, liability limits, governing law |
| Refund, cancellation and delivery policies | Required by Razorpay and most gateways for activation | Clear timelines and process |
| Accessibility statement | Required for public sector in the EU and UK; strongly advised under the European Accessibility Act (in force since 28 June 2025 for many consumer e-commerce and service sites; microenterprises providing services are exempt) | Standard targeted (WCAG 2.2 AA), known limitations, contact for problems, date |
| Contact and grievance details | DPDP and Indian consumer e-commerce rules expect a reachable grievance contact | Name or role, email, phone, address |

### 7.2 India: DPDP Act 2023 and DPDP Rules 2025

- The Rules were notified on 13 and 14 November 2025 (fetched, PIB and DLA Piper). Phased start: Data Protection Board provisions immediately; Consent Manager provisions after 12 months (13 November 2026); core obligations, including notice, consent, security safeguards, breach reporting and erasure, after 18 months (13 May 2027) (fetched, Lexology and other summaries).
- What this means for a marketing site (known from the Act and Rules; confirm with a lawyer for regulated sectors):
  - A standalone, plain-language notice that itemises the personal data collected and the specific purpose, how to withdraw consent, how to exercise rights and how to complain to the Board. The Act allows the notice in English or any language in the Eighth Schedule, so offering Tamil is a good practice for Tamil Nadu audiences.
  - Consent must be free, specific, informed, unconditional and unambiguous with a clear affirmative action; withdrawing must be as easy as giving it. So: an unticked marketing checkbox, separate from the enquiry.
  - An enquiry form can rely on the "voluntarily provided for a specified purpose" legitimate use, but the notice still has to say what you do with it.
  - Delete leads that never converted after a stated period (for example 12 or 24 months) and say so.
  - Children (under 18): verifiable parental consent; avoid collecting children's data on marketing sites.
  - Penalties go up to ₹250 crore per breach category.

### 7.3 GDPR, UK GDPR and ePrivacy (for EU and UK visitors or clients)

- Lawful basis per purpose, Article 13 notice at the point of collection (a short line under the form linking the policy), processor agreements with each vendor, international transfer basis (most US vendors rely on the EU-US Data Privacy Framework or SCCs).
- Cookies: prior consent for non-essential cookies under ePrivacy and PECR. Microsoft Clarity requires a consent signal for visitors in the EEA, UK and Switzerland (known: enforced from 31 October 2025, sent with `clarity('consentv2', {...})`; coordinate with the analytics notes). The UK Data (Use and Access) Act 2025 relaxes consent for some low-risk analytics cookies once commenced (known; check commencement before relying on it).
- Free open source consent banner: `vanilla-cookieconsent` by Orest Bida (MIT, v3; known). It supports categories, Google Consent Mode and blocking scripts until consent.

### 7.4 Policy generators: quality

- Free or freemium: TermsFeed, FreePrivacyPolicy, GetTerms, Termly (free tier), Iubenda (paid for most features) (known).
- Common problems: generic clauses that do not match the real tools, no DPDP sections, US-centric wording, upsell badges and sometimes terms that forbid reuse without attribution.
- Better approach for the agent: generate the policy from a data inventory file (`content/legal/data-inventory.json` listing every form field, tool, vendor, location and retention) so the policy always matches the build. Mark it "Prepared from the site's actual data flows; review by a qualified lawyer recommended" and get the owner to approve it.
- Accessibility statement: W3C WAI has a free generator at `https://www.w3.org/WAI/planning/statements/generator/` (known).

### What to ask the owner (legal)
- Legal business name, registered address, GSTIN or company number if any, a named grievance or privacy contact.
- Countries they sell to. Any regulated sector (health, finance, legal, children)?
- Retention wishes for leads and customer data.
- Refund, cancellation and delivery terms.

---

## 8. Operations

### 8.1 Uptime monitoring

| Tool | Free tier (fetched) | Caveat |
|-|-|-|
| UptimeRobot | 50 monitors, 5-minute checks, HTTP, port, ping and keyword, 1 basic status page; no SSL or domain expiry monitoring, no multi-location, monthly email reports stop after 3 months (uptimerobot.com/pricing.md) | The plan table labels Free as "Personal projects, basic checks". For client sites the agency should consider Solo (EUR 12 a month) |
| Better Stack | "Free for personal projects": 10 monitors and heartbeats, 1 status page, Slack and email alerts, also 100,000 exceptions a month, 5,000 session replays, 3 GB logs for 3 days (betterstack.com/pricing.md) | Same personal-use framing |

What to monitor per site: the home page (keyword check for a phrase that only appears when the page renders correctly), the contact page, `sitemap.xml` and a heartbeat pinged by any scheduled job. Alerts go to the agency, with the owner as a second contact. Track SSL and domain expiry separately if on a free plan (calendar reminders, registrar auto-renew).

### 8.2 Error monitoring

- Sentry Developer plan: free for one user, 5,000 errors, 5 million spans, 50 replays and 5 GB logs a month, 30-day retention; no extra volume on the free plan (secondary, two Nov 2026 pricing reviews agreeing with sentry.io/pricing).
- Setup: `npx @sentry/wizard@latest -i nextjs` creates the client and server init files, `instrumentation.ts`, `global-error.tsx` and wraps `next.config` with `withSentryConfig` (known). Set `tunnelRoute` so ad blockers do not drop events, upload source maps with an auth token in CI, set `replaysSessionSampleRate: 0` and a low `tracesSampleRate` to stay in quota and add `beforeSend` to strip form field values and email addresses. On Cloudflare Workers via OpenNext, check the current Sentry guidance for the Workers runtime.
- Add one inbound filter for browser-extension noise and set an alert on "new issue" only.
- Risk if skipped: broken forms go unnoticed for weeks.

### 8.3 Backups

- Code: the Git repository on GitHub, with the owner as an organisation owner or a second admin.
- Content: Git-based CMS content is already in the repo. For Sanity, schedule a GitHub Action that runs `sanity dataset export` weekly to a private storage bucket (Sanity's free plan does not include managed backups; known).
- Leads: the CRM plus the owner email copy. Export the Google Sheet or CRM monthly if the owner wants an extra copy.
- DNS: export the zone file after launch and keep it with the handover documents.

### 8.4 Domain and DNS

- Domain registered in the owner's name and account, auto-renew on, registrar lock on, 2FA on, recovery email the owner controls. The agency gets delegated access, not ownership.
- Cloudflare free plan for DNS: proxied records, free TLS, DNSSEC, Email Routing to forward `hello@` to a Gmail inbox for free, WAF basics (known). Cloudflare Registrar sells at cost but does not support every TLD (check `.in` and `.co.in` support before transferring; if unsupported, keep the registrar and only move DNS).
- Keep TTLs short (300 s) during launch, raise afterwards.

### 8.5 Email deliverability for form emails

- Send from a subdomain such as `send.example.com` or `mail.example.com` so marketing or transactional reputation does not affect the owner's main mailbox.
- Records Resend asks for (known): an MX and SPF TXT on the sending subdomain (pointing at Amazon SES infrastructure), a DKIM TXT at `resend._domainkey` and a DMARC TXT at `_dmarc.example.com`.
- DMARC: start with `v=DMARC1; p=none; rua=mailto:dmarc@example.com` and move to `p=quarantine` after two to four weeks of clean reports. Gmail and Yahoo require SPF or DKIM for all senders and SPF, DKIM, DMARC and alignment for bulk senders since February 2024; Microsoft applied similar rules to Outlook.com from May 2025 (known).
- One SPF record per hostname. If the root domain already has Google Workspace or Zoho Mail SPF, do not overwrite it; Resend's SPF lives on the subdomain.
- Test with mail-tester.com and Google Postmaster Tools.

### 8.6 CMS so owners can edit content

| CMS | Cost (fetched where marked) | How it fits an automated Next.js build | Owner experience | Hosting needs |
|-|-|-|-|-|
| Keystatic | Free, open source (MIT); Keystatic Cloud has a free tier for small teams (known) | Content lives as Markdown, MDX, YAML or JSON in the repo, typed by a schema in `keystatic.config.ts`, read with the Reader API in Server Components. The agent can create and edit content as files, review diffs and roll back with Git | Clean admin at `/keystatic`; edits commit to GitHub. In GitHub mode the owner needs a GitHub account or use Keystatic Cloud login | Needs a server route (`app/api/keystatic/[...params]/route.ts`), so not with `output: 'export'`. Fine on Netlify and on Cloudflare via OpenNext. Development pace slowed in 2025; check recent releases |
| Sanity | Free: up to 20 user seats, 2 roles, unlimited content types, live preview, hosted content database; Growth USD 15 per seat a month (fetched) | Content in Sanity's cloud, queried with GROQ via `next-sanity`; Visual Editing and the Presentation tool work with App Router. Schema is code in the repo | The most polished editor of the group; image CDN with crops and hotspots | Any host. Build triggers through webhooks to the host's deploy hook |
| Payload 3 | Free, open source (MIT); runs inside the Next.js app (known) | Admin panel and API live in the same Next.js project; schema in TypeScript | Good admin UI | Needs a database (Postgres, SQLite or MongoDB) and server runtime; heavier for a brochure site. Cloudflare D1 templates exist (known; check maturity) |
| TinaCMS | Free plan: visual editing, unlimited collections, 2 users, 3 roles, 100 GB bandwidth a month; Team USD 24 per project a month (fetched) | Git-based like Keystatic, with on-page visual editing | Click-to-edit on the live page is the friendliest for non-technical owners | Needs Tina Cloud or a self-hosted backend |
| Decap CMS | Free, open source | Static admin page in `public/admin` editing Markdown in Git | Dated UX | Netlify Identity and Git Gateway are deprecated (known), so it needs a GitHub OAuth proxy. Last resort |

Recommendation for the playbook:
- Default: Keystatic in GitHub mode (or Keystatic Cloud). Content as files suits an AI agent best: it can generate all pages as content files, run type checks and the owner edits the same files through a UI. No database, no extra bill.
- When the owner has several editors, edits daily or needs a polished image workflow: Sanity free.
- When the owner insists on clicking text on the live page: TinaCMS free (2 users).
- Only edit what owners change: text blocks, team members, services, prices, FAQs, testimonials, blog posts, opening hours, gallery. Keep layout and design in code so edits cannot break the design.

### What to ask the owner (operations)
- Domain registrar login (or invite), DNS host, existing email provider (Google Workspace, Zoho Mail, Microsoft 365) so DNS changes do not break mail.
- Who edits the site, how often and which parts.
- Who should get downtime and error alerts.

---

## 9. Multilingual sites (example: English plus Tamil)

### 9.1 next-intl with App Router

- Structure: `app/[locale]/...` with a routing config (`defineRouting({ locales: ['en', 'ta'], defaultLocale: 'en' })`), `i18n/request.ts` loading `messages/<locale>.json` and the middleware for locale detection. In Next.js 16 the middleware file is named `proxy.ts` (known); follow next-intl's current docs for the file name.
- Generate static params for each locale; set `<html lang={locale}>`; `setRequestLocale(locale)` in layouts and pages for static rendering.
- SEO: `alternates.languages` in `generateMetadata` for hreflang (`en`, `ta`, `x-default`) and the same alternates in `sitemap.ts`. Coordinate with the SEO notes.
- Use ICU messages for plurals and numbers; format money and numbers with `Intl.NumberFormat('en-IN')` or `'ta-IN'` for lakh and crore grouping.
- Keep slugs ASCII and identical across languages (`/ta/services/kitchen`) unless the owner wants translated slugs; shareability and fewer redirect bugs.

### 9.2 Translation workflow

1. English is the source. Every string lives in `messages/en.json` with stable keys; long content lives in CMS entries per locale.
2. A glossary file lists brand names, product names and terms that stay in English or have a fixed Tamil form.
3. The agent drafts Tamil with an LLM using the glossary and the page context.
4. A native Tamil speaker (owner or reviewer) approves each page. Legal pages need human review before publishing.
5. A CI check fails the build if a key exists in `en.json` but not in `ta.json`.
6. Tamil forms: labels, errors and the auto-reply email are translated too; Zod error messages come from the message files.

### 9.3 Fonts and layout for Indic scripts

- Google Fonts with Tamil support (known): Noto Sans Tamil, Noto Serif Tamil, Anek Tamil (variable), Mukta Malar, Catamaran, Hind Madurai, Pavanam, Meera Inimai. Load with `next/font/google` and `subsets: ['tamil', 'latin']` and pair with a Latin font of similar x-height.
- Tamil text usually runs longer than English and has taller glyphs: use line-height 1.6 to 1.8 for body, avoid fixed-height buttons and cards, never set `text-transform: uppercase` or letter-spacing on Tamil and test headings at 320 px width for overflow.
- Long Tamil words can overflow narrow columns; `overflow-wrap: anywhere` on headings is a safe fallback. CSS `hyphens: auto` does not help for Tamil in most browsers.
- Language switcher: label each language in its own script ("English", "தமிழ்"), no flags, keep the visitor on the same page when switching.
- OG images in Tamil: see section 6.1.

### What to ask the owner (multilingual)
- Which languages, which pages, who reviews the translations and whether forms and emails must also be translated.

---

## 10. Owner onboarding checklist

Ask for all of these in one intake form at the start. Access is always granted to the agency, never by sharing passwords; the owner keeps ownership of every account.

### Priority 1: needed before the build starts
- Business basics: legal name, trading name, address(es), phone, WhatsApp number, email, opening hours, service area, GSTIN or company number if any.
- Brand assets: logo files (SVG preferred), colours, fonts, brand guidelines, photos and videos they own, with rights confirmed.
- Content: services or products with prices (or price ranges), team members with photos and permission, FAQs, unique selling points, testimonials with permission, certifications, awards.
- Goals: main conversion (call, WhatsApp, form, booking, purchase), target customers, top three competitors, languages.
- Lead routing: who receives leads, on which channel, response time promise, CRM or sheet preference.
- Domain: registrar access (delegate or invite), current DNS host, current email provider.

### Priority 2: needed before launch
- Google Business Profile manager access (the SEO notes cover Search Console and analytics access).
- Email sending: approval to add Resend DNS records; the address leads should come from and reply to.
- CRM or Google account for the lead store, shared with the agency.
- Booking tool account (Cal.com or existing), event types, durations, buffers, availability.
- Payment gateway account in the business's name (Razorpay or Stripe), KYC done by the owner.
- Legal inputs: grievance contact, refund and cancellation terms, retention wishes, countries served, regulated sector flags.
- Social profile URLs and admin access where feeds or messaging are wanted.
- CMS editors: names and emails of people who will edit content.

### Priority 3: after launch, within the first month
- Newsletter tool choice, existing list with consent records, lead magnet idea.
- WhatsApp Business Platform decision (only if volume justifies it), Meta business verification documents.
- Review collection routine: who asks customers, when and the Google review link.
- Live chat staffing decision.
- Monitoring: who gets uptime and error alerts, escalation phone number.
- Handover pack: account list with owners, DNS zone export, CMS guide, how to reach the agency.

---

## Gaps and items to re-check at build time

- WhatsApp Business Platform rates and the October 2026 service-message change come from BSP summaries, not Meta's own page; check Meta's current rate card before quoting.
- HubSpot free user and contact limits, Zoho CRM API version, Airtable, Zapier and Make free quotas were not re-read from official pages today.
- Razorpay's UPI fee statements conflict across its own pages; confirm in the merchant dashboard.
- Stripe India onboarding status (invite only) is from prior knowledge.
- Instagram oEmbed changes in 2026 (one source says oEmbed no longer needs an access token from 15 May 2026) are unverified.
- Keystatic project activity and Keystatic Cloud free limits should be checked before committing a client to it.
- UptimeRobot and Better Stack free tiers are framed as personal use; read their terms before using them for paid client work.
