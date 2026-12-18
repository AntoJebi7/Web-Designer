# Owner onboarding

The build never stops to ask. It wires everything that needs no account and lists what is missing in `review/growth.md`. After handover, send the owner the open items from this list in one message, grouped by tier. Ask once; do not drip questions.

Two rules for every item:

- **Invite, never share passwords.** The owner keeps ownership of every account; the agency gets Admin, Editor or Manager.
- **Say why.** Each item below has the reason in one line. Owners give access faster when they know what it buys them.

The method behind each item is in [strategy.md](strategy.md).

## The 6-point first message

Send this short list first, in the intake message. The full tiers below follow only after handover.

1. **Business details:** name, address, phone, email and hours.
2. **Photos and brand:** logo, the client's own photos and videos, plus any reviews or testimonials to add.
3. **Domain access:** for both the development (preview) site and the live production site.
4. **CMS:** does the client need a content editor to update the site themselves, or not? This decides whether the build includes a CMS.
5. **Form responses:** where form submissions go (which email, phone or sheet).
6. **Analytics:** which analytics they want, for example Microsoft Clarity, Google Analytics, or none.

The build starts at once and never waits for these answers; missing items go into `NEEDS.md`.

## Tier 1: needed now

| # | What to give | Why | How |
|---|---|---|---|
| 1 | Business facts: legal and trading name, address, phone, WhatsApp number, email, hours, service area, prices or "from" prices, licences, founding year, GSTIN or company number | Site copy, the Business Profile, schema and AI answers all need the same real facts | Fill in the `TODO(client):` list in `review/growth.md` |
| 2 | Photos, logo files and testimonials you own, with permission from each customer quoted | Replaces stand-in media; real photos rank and convert better | Upload to a shared folder; one line per testimonial confirming permission |
| 3 | Privacy contact and legal inputs: a named privacy or grievance contact, countries you serve, regulated sector (health, finance, legal, children), how long to keep leads | Privacy policy, banner strictness and India's DPDP duties from 13 May 2027 | Reply with the details; approve the drafted privacy policy |
| 4 | Is the site aimed at people under 18? | Microsoft forbids Clarity on such sites; we switch to cookieless counting | Yes or no |
| 5 | Lead routing: which email addresses get leads, on which phone, how fast you reply, which address leads come from and reply to; a Google Sheet, HubSpot or Zoho to hold them | Every lead goes to two places so none is lost; the thank-you message states an honest reply time | Reply with the addresses and promise; share the Sheet with the service account email we give you, or invite us to the CRM as Super Admin |
| 6 | The WhatsApp number to use and who answers it | The WhatsApp button and its source reference codes | Reply with the number (Business app preferred) |
| 7 | Domain and DNS access | Verifies Search Console and Bing, sets up form email (SPF, DKIM, DMARC) | Invite us as Administrator at your DNS host (for example Cloudflare), or add the records we send you. Tell us your current email provider so mail keeps working |
| 8 | Google Search Console | All Google search data and the "Search generative AI" setting that decides whether you can appear in AI Overviews | Add the Domain property with your business Google account, then Settings > Users: add our service account email as Full user |
| 9 | Google Analytics 4 | Where visitors come from and which channels bring leads | Create the property with your Google account and add us as Editor, or let us create it and transfer ownership to you. Then link it in Clarity (Settings > Setup > Google Analytics) |
| 10 | Microsoft Clarity | Recordings and heatmaps that show why visitors leave | Give a Microsoft account email; we invite you as Admin on the Clarity project and can transfer it to you |
| 11 | Bing Webmaster Tools | Bing and Copilot search data, including which pages Copilot cites | Sign in at bing.com/webmasters, import from Search Console, add us as a user, generate an API key under Settings > API access. Export the AI Performance CSV monthly or let us do it |
| 12 | Google Business Profile | Maps, the local pack and the facts Gemini uses to answer questions about you | Claim and verify the profile, then add us as Manager. Send the profile link |
| 13 | Hosting or CDN dashboard (Cloudflare, Netlify, Vercel) | Bot settings can silently block ChatGPT, Perplexity or Claude from reading the site | Invite us as a member, or change the bot settings we specify |
| 14 | AI training choice | Search and answer bots are always allowed; training bots are your call. Default is allow, so models know your facts | Reply "allow" or "block training" |
| 15 | Booking setup, if customers book | Lets visitors book without back and forth | Cal.com account (or your current tool), event types, durations, buffers and availability; invite us to the team |
| 16 | Who edits the site | Gives each editor a login to the content editor | Names and emails of editors and which parts they change |
| 17 | Who gets downtime and error alerts | Broken forms or an outage get fixed the same day | Name and phone or email for alerts |

## Tier 2: only if you run ads or sell online

| # | What to give | Why | How |
|---|---|---|---|
| 18 | Google Ads | Conversion tracking so Google bids on leads, not clicks | Send the customer ID and accept our manager account link with Admin access; accept the enhanced conversions terms in Goals > Settings |
| 19 | Meta (Facebook and Instagram) ads | Pixel plus Conversions API keep lead signals accurate | Business Manager: give our business partner access to the ad account and the dataset (pixel); we generate the Conversions API token |
| 20 | LinkedIn, TikTok or Microsoft Ads | Same, for each channel you spend on | Add us to Campaign Manager, TikTok Ads Manager or Microsoft Advertising |
| 21 | Average value of a lead or a customer | Conversion values and return on ad spend | One number per service is enough |
| 22 | Call tracking decision | Shows which ads make the phone ring | Which numbers may be replaced by tracking numbers and the monthly budget for the tool |
| 23 | Cloudflare access for the Google tag gateway | Keeps ad measurement working when browsers block third-party tags | Same invite as item 13 |
| 24 | Payment gateway | Take deposits or payments online | Razorpay (India) or Stripe account in the business's name with KYC done by you; invite us as a team member. Refund, cancellation and delivery terms in your own words |
| 25 | Merchant Center, for shops | Product details in Google Shopping and AI shopping answers | Create the account and add us as Admin |

## Tier 3: optional

| # | What to give | Why | How |
|---|---|---|---|
| 26 | Monthly report: who reads it and on which day | A one-page report on leads, search and AI visibility | Names, emails and a day of the month |
| 27 | Social and YouTube profiles | Linked from the site and verified in Search Console so they show in search and AI answers | Every profile URL; verify each as a platform property in Search Console or add us to do it |
| 28 | Directory listings | Consistent name, address and phone on Bing Places, Apple Business Connect, Justdial or your trade's directory | Be ready for a one-time code by SMS or email when we create each listing |
| 29 | Review routine | More recent reviews lift Maps and AI answers | Who asks customers and when; we supply the message, link and QR code |
| 30 | Newsletter | Repeat business from people who opted in | Tool choice, any existing list with records of how consent was collected, a lead magnet idea |
| 31 | WhatsApp Business Platform | Automated reminders and confirmations; costs per message and needs Meta verification | Decide yes or no; if yes, business documents for Meta verification |
| 32 | Live chat | Only useful if someone answers within minutes | Who staffs it and in which hours |
| 33 | Google Cloud project with billing | Keeps raw GA4 data beyond the default history | Create a project and add us as Editor; cost is usually cents a month |
| 34 | Budget for AI visibility tracking | Monthly check of how ChatGPT, Perplexity and Gemini answer about you | Approve a small monthly API budget or a paid tracker |
| 35 | Business Profile API, multi-location only | Automated posts, replies and metrics across many locations | Apply through Google's API access form with us |
