# Search and AI visibility: what a top SEO/GEO strategist sets up and runs for a business site (December 2026)

Scope: everything after the build. The playbook already ships metadata, sitemap, robots, llms.txt, JSON-LD, a GEO audit skill, IndexNow, Bing AI Performance and Search Console Generative AI report mentions, Microsoft Clarity and the Search Console comparison-regex trick. This file adds what was missing, corrects what changed in 2026 and lists exactly what the agent can automate and what it must ask the owner for.

Source key: (official) = Google, Microsoft, OpenAI, Perplexity or Anthropic docs and blogs. (secondary) = industry write-ups or studies; treat numbers as directional.

---

## 0. The ten things that changed in 2026 (read this first)

1. **FAQ rich results are gone.** Google stopped showing them on 7 May 2026 and removed the docs on 12 June 2026. HowTo was already gone. Keep visible FAQ sections for people and AI answers, but stop promising FAQ stars. (official: developers.google.com/search/updates)
2. **Search Console has a "Search generative AI" control** (Settings > Search generative AI), rolled out to every site on 31 August 2026. Default is "Include". A site set to "Exclude" gets no AI Overviews, AI Mode or Discover AI impressions. The agent must check this on every new property. Google's AI guide says a site must be included here to be eligible. (official: support.google.com/webmasters/answer/16908024)
3. **Generative AI performance reports** (Search and Discover) launched 3 June 2026, reached all properties 31 August 2026 and gained **clicks and CTR on 1 December 2026**. Insights now shows **AI query groups with impression share** in 20 point bands. (official: Search Central blog 2026/06 and 2026/12)
4. **The Search Console API now returns generative AI data** (9 December 2026): set `scope: "generativeAi"` on `searchanalytics.query`. Clicks, impressions, CTR by page, country, device, date. No average position, no query rows. History from 18 May 2026. Platform properties are also in the API. (official: developers.google.com/search/blog/2026/12/search-console-api-ai-platforms)
5. **Search Analytics API update** (16 November 2026): branded vs non-branded split, `type: "webMultimodal"` (Lens, Circle to Search, image uploads) and multi-value country and device filters. The older `searchType` field is deprecated in favour of `type`. (official changelog title; details from secondary write-up, check the reference page before coding)
6. **Platform properties and property groups**: verify the brand's YouTube, Instagram, TikTok and X in Search Console and see a combined web plus social view, including AI features. (official)
7. **Favorites and Search profiles**: Preferred Sources and Discover Follows merged into "Favorites". Sites can add a Favorite button; favourited sites show more often as supporting links in AI Mode and AI Overviews. Businesses and creators can claim a Search profile. (official: blog 2026/12/the-ai-search-conversation)
8. **Bing AI Performance** (public preview 10 February 2026) gained Intents, Topics, Citation Share and Compare (16 June 2026) and a Topics Portfolio beta (13 October 2026). Still UI plus CSV/Excel export; no API found. (official)
9. **Shared AI training signal in robots.txt**: `User-Agent: __usage_ai-training` (IETF draft). Microsoft honours it from 1 February 2027, OpenAI "in the coming months", Google "during 2027" and will treat it as a Google-Extended disallow. Microsoft also added page-level `ai-grounding` preferences. (official Bing blog 30 October 2026; secondary summary)
10. **Google Business Profile Q&A was retired** in late 2025 and replaced by Gemini "Ask" answers in Maps that draw on the profile, reviews and website. One industry post in 2026 claims Q&A is back in some regions, so the agent should check the live profile rather than assume. (secondary, conflicting)

Correction for the existing notes: `performance_seo_qa.md` lists "FAQ JSON-LD for rich results". Change that to "FAQ content for people and AI answers; no rich result since May 2026".

---

## 1. Google Search Console in depth

### 1.1 What it gives and cost
Free. The only first-party source for Google queries, indexing, rich result validity, Core Web Vitals field data, AI Overviews and AI Mode visibility, and the Search generative AI control.

### 1.2 Setup for a new Next.js site
**Use a Domain property verified by DNS TXT.** It covers http, https, www and every subdomain, it is the "top-level property" that the branded filter and the AI control inheritance need, and it survives redesigns because nothing lives in the HTML.

Steps:
1. Owner signs in at search.google.com/search-console with the business Google account (not a personal one of the developer).
2. Add property > Domain > `example.com`. Copy the `google-site-verification=...` TXT value.
3. Add the TXT record at the DNS host (Cloudflare, GoDaddy, Hostinger, Vercel DNS). Propagation is usually minutes, sometimes hours.
4. Click Verify. Leave the TXT record in place permanently.
5. Optional backup: a URL-prefix property `https://www.example.com/` verified by HTML tag. In Next.js App Router:
   ```ts
   // app/layout.tsx
   export const metadata = { verification: { google: "TOKEN", other: { "msvalidate.01": "BING_TOKEN" } } };
   ```
6. Submit `https://www.example.com/sitemap.xml` (Sitemaps report or API).
7. Settings > Users and permissions: add the agent's service account email (see 1.5) as **Restricted** for reading or **Full** if it must submit sitemaps.
8. Settings > **Search generative AI**: confirm "Include my site's links and content". Record the setting in the project notes.
9. Settings > Associations: link Google Analytics if used and the YouTube channel; add platform properties for social profiles.
10. Run URL Inspection on the home page and 3 key pages; "Request indexing" on launch day.

DNS TXT vs HTML tag: DNS is the right default (domain-wide, survives code changes, needed for Domain properties). The HTML tag only proves a single URL prefix and breaks if a redeploy drops the meta tag. Use the tag only when the owner cannot touch DNS.

### 1.3 Every useful report in December 2026
| Report | What it answers | Agent use |
|---|---|---|
| Performance: Search results | Queries, pages, countries, devices, search appearance, clicks, impressions, CTR, position | Main data source (API) |
| Branded queries filter (Nov 2025) | Brand vs non-brand split, top-level properties only | Measure non-brand growth (API since Nov 2026) |
| Query groups (Oct 2025) | Semantically grouped queries | Topic-level view (UI) |
| Performance: Discover, Google News | Feed traffic | Only for publishers |
| Web multimodal (Sep 2026) | Lens, Circle to Search, image-upload traffic | Shows image and video value (API `webMultimodal`) |
| **Generative AI performance: Search and Discover** | AI Overviews, AI Mode and Discover AI impressions, clicks, CTR by page, country, device, date | Monthly AI visibility KPI (API `scope=generativeAi`) |
| **Insights** | Top and trending content, query groups, branded card, **Generative AI features card with query groups and impression share** | Content ideas from "trending up" AI groups (UI) |
| Platform properties and property groups | Social and video content in Search and AI features | Brands active on YouTube or Instagram |
| Page indexing | Why pages are not indexed | Weekly check after launch |
| Video indexing | Whether videos are indexed | Sites with video heroes or explainers |
| Sitemaps | Submitted vs discovered | API |
| URL Inspection | Live render, canonical, last crawl, rich result detection | API (2,000 calls a day per property) |
| Core Web Vitals | Field LCP, INP, CLS by URL group | Monthly |
| HTTPS | Pages not served over HTTPS | Launch check |
| Enhancements | Breadcrumbs, Product snippets, Merchant listings, Review snippets, Videos, Events and others with valid and invalid items | After every schema change |
| Shopping tab listings | Merchant eligibility | Ecommerce |
| Manual actions, Security issues | Penalties, hacks | Monthly alert |
| Links | Top linking sites and internal links | Quarterly |
| Crawl stats (Settings) | Response codes, host issues, Googlebot types | After CDN or bot-protection changes |
| Removals | Temporary removals, SafeSearch | On demand |

Google is also testing an "AI-powered configuration" box that builds Performance report filters from a plain-language request (secondary: Search Engine Land). Useful for owners; the agent should still use the API.

### 1.4 The Search Console API for agents
- Endpoints: `searchanalytics.query`, `sitemaps.list/submit`, `sites.list`, `urlInspection.index.inspect`.
- Rows: up to 25,000 per request; page with `startRow`. Data covers 16 months. Fresh data lags about 2 days (use `dataState: "all"` for the latest partial days).
- Dimensions: `query`, `page`, `country`, `device`, `date`, `searchAppearance`, plus `hour` for recent data.
- Filters: `equals`, `contains`, `notContains`, `includingRegex`, `excludingRegex` (RE2 syntax).
- New in late 2026: `scope: "generativeAi"` (AI features), `type: "webMultimodal"`, branded split, multi-value filters. Generative AI scope has no `query` dimension and no position.
- Quotas: URL Inspection 2,000 a day and 600 a minute per property; Search Analytics has per-site and per-project QPS limits and a "load" quota that heavy `query`+`page` requests consume faster.

Auth options, best first:
1. **Service account** (Google Cloud project, enable "Google Search Console API", create service account, download JSON key, owner adds the service account email as a user in Search Console). No browser login, works in CI and cron. Scope `https://www.googleapis.com/auth/webmasters.readonly`.
2. OAuth desktop client with the owner's consent (refresh token stored as a secret). Use when the owner will not add a service account.

Minimal call (Node, `googleapis`):
```ts
import { google } from "googleapis";
const auth = new google.auth.GoogleAuth({ keyFile: process.env.GSC_KEY, scopes: ["https://www.googleapis.com/auth/webmasters.readonly"] });
const sc = google.searchconsole({ version: "v1", auth });
const res = await sc.searchanalytics.query({
  siteUrl: "sc-domain:example.com",
  requestBody: { startDate: "2026-11-01", endDate: "2026-11-28", dimensions: ["query", "page"], rowLimit: 25000, type: "web" }
});
// AI features: requestBody.scope = "generativeAi"; dimensions limited to page, country, device, date
```

MCP servers: as of November 2026 Google has **no official Search Console MCP** (secondary: Orkas). Google does publish an official Google Analytics MCP. Community GSC MCP servers exist (for example `mcp-server-gsc` on npm, `mcp-gsc` in Python, plus hosted ones from Ekamoira, Anaella and Statio). Trade-off: a hosted MCP means handing a third party read access to the client's data. **Recommendation:** ship a small first-party script (`scripts/gsc-pull.ts`) using the official API and a service account, and optionally wrap it as a local MCP tool. It is auditable, free and has no third-party data exposure.

### 1.5 Regex filters that work (Performance > Query > Custom (regex))
Search Console uses RE2. Queries are stored in lower case, so `(?i)` is optional. Test each in the UI before automating.

| Purpose | Regex |
|---|---|
| Questions | `^(who\|what\|when\|where\|why\|how\|which\|can\|could\|does\|do\|is\|are\|should\|will)\b` |
| Comparison and money (reel trick, extended) | `\b(vs\|versus\|compare\|comparison\|alternatives?\|best\|top\|cheapest\|cheap\|affordable\|price\|pricing\|cost\|fees?\|charges?\|rates?\|reviews?\|rating)\b` |
| Transactional | `\b(buy\|book\|booking\|hire\|order\|quote\|appointment\|enquiry\|contact\|call)\b` |
| Local intent | `\b(near me\|nearby\|open now\|in chennai\|chennai\|madurai\|coimbatore\|[a-z]+ nagar)\b` (swap in the client's towns and areas) |
| Long conversational (AI-style, 7+ words) | `^(\S+\s){6,}\S+$` |
| Tamil script queries | `\p{Tamil}` |
| Romanised Tamil hints (Tanglish) | `\b(enna\|epdi\|evlo\|enga\|kadai\|vilai)\b` (extend from real data) |
| Brand fallback (if branded filter unavailable) | `(brandname\|brand name\|brnd\|common misspelling)` then use "Doesn't match regex" for non-brand |
| Problem and symptom queries | `\b(not working\|problem\|issue\|fix\|repair\|broken\|leak\|pain\|error)\b` |

### 1.6 Better methods than the reel trick (all automatable from the API)
1. **Striking distance**: queries where average position is 8 to 20 and impressions are in the top quartile for the site. Action: strengthen the ranking page (answer the query in the first 100 words, add a section, add 2 to 3 internal links from related pages with descriptive anchors, improve title). Re-check after 28 days.
2. **Own CTR curve instead of public benchmarks**: compute the site's median CTR for each position bucket (1, 2, 3, 4 to 5, 6 to 10) from 3 months of non-brand data. Flag query-page pairs whose CTR is under half the site median for their bucket. Action: rewrite title and description, check if an AI Overview or a local pack sits above. Public CTR studies (Advanced Web Ranking CTR study, Siege Media 2026 AI CTR study) are context only; AI Overviews moved averages a lot. Industry data for December 2026: AI search CTR 1.46% vs 1.79% for non-AI results across 52 sites (secondary: Keywords Everywhere), while Google says half of sites with daily AI impressions get a higher CTR from AI features than from Search overall (official, 1 December 2026 post as reported).
3. **Cannibalisation**: pull `query`+`page` for 90 days. A query where 2 or more URLs each hold more than 20% of its impressions and positions swap week to week is a candidate. Action: merge, canonicalise or differentiate intent; fix internal anchors so one page is clearly the target.
4. **Content decay**: compare clicks for each page, last 28 days vs the same 28 days a year ago (seasonality) and vs the previous 28 days. Flag drops over 30% with stable impressions (CTR problem) or falling impressions (ranking or demand problem). Action: refresh facts, prices, dates, screenshots; add what competitors now cover.
5. **High impressions, near-zero clicks, position 1 to 3**: usually an AI Overview, featured snippet or local pack is answering. Action: make the page the cited source (concise answer block, original data, a table) rather than chasing the click.
6. **Gen AI gap analysis**: pages with Search impressions but no generative AI impressions (API `scope=generativeAi` vs normal scope). Check snippet eligibility (no `nosnippet`, no tiny `max-snippet`), freshness and whether the page states unique facts.
7. **Insights "trending up" AI query groups and low impression share**: Google's own suggested workflow. A core topic with 0 to 20% share means competitors are cited instead.
8. **New query discovery**: queries whose first impression date is within the last 28 days (diff two pulls). These are emerging demand.
9. **Page-level query spread**: pages ranking for many unrelated queries may need splitting; pages ranking for nothing need merging or noindex.

---

## 2. Bing Webmaster Tools

What it gives: Bing index control, IndexNow, keyword and backlink data, Site Scan, and the **only first-party AI citation report for Copilot and Bing AI answers** (AI Performance). Bing results also ground Copilot and third-party assistants through Microsoft's grounding services (Web IQ, Foundry), so Bing indexation is AI visibility. Free.

Setup:
1. Owner signs in at bing.com/webmasters with a Microsoft, Google or Facebook account.
2. **Import from Google Search Console** (fastest: imports verified sites and sitemaps). Otherwise verify by XML file, meta tag `msvalidate.01` (Next.js `verification.other`) or CNAME.
3. Submit sitemap. Turn on IndexNow (the playbook already pings it).
4. Settings > API access: generate an **API key** for the agent.
5. Bing Places for Business: import from Google Business Profile.

AI Performance (UI only, daily refresh, CSV/Excel export):
- Total citations, cited pages, average cited pages per day, **grounding queries** (grouped phrases, not prompts), page-to-query mapping.
- Preview since June 2026: **Intents** (Informational, Commercial, Navigational, Learn and Solve, Research, Creation, Local), **Topics**, **Citation Share** (your share of all citations for a grounding query; no competitor names), **Compare** periods. Topics Portfolio beta since October 2026.
- Citations are not clicks. Low-volume sites may see no grounding queries; that is not a penalty.

Bing Webmaster API (JSON over HTTPS with the API key, for example `https://ssl.bing.com/webmaster/api.svc/json/GetQueryStats?siteUrl=...&apikey=...`): query stats, page stats, crawl issues, URL submission. AI Performance data is not documented in the API, so the monthly routine either asks the owner for a CSV export or uses a logged-in browser session.

New Microsoft AI preferences (effective as Bing crawls from **1 February 2027**):
- Training: robots.txt `User-Agent: __usage_ai-training` with `Disallow: /` or a path, or per page `<meta name="Bingbot" content="ai-training:disallow">`.
- Grounding (page level only): `<meta name="Bingbot" content="ai-grounding:disallow">` or `ai-grounding:disallowextended` (Microsoft products only, not third-party grounding). Both default to Allow.
- `NoArchive` and `NoCache` stop counting as AI preferences after 1 March 2027.
- For a business that wants AI visibility: publish nothing (default Allow) or explicitly allow. Never add `ai-grounding:disallow` to service pages.

---

## 3. Google Business Profile and local SEO

What it gives: the local pack, Maps, the knowledge panel and the facts Gemini uses to answer "Ask" questions about the business in Maps. Google's own AI guide names Business Profile and Merchant Center as the way local and product details reach AI responses. Free.

### 3.1 Setup checklist
1. Owner creates or claims the profile at business.google.com with the business Google account. Verification is usually a short video of the premises, signage and tools; sometimes phone, email or postcard.
2. Add the agency or agent operator as **Manager** (not Owner).
3. Business name exactly as on signage and documents. Adding keywords to the name breaks the guidelines and risks suspension.
4. **Primary category** is the strongest local factor; add relevant secondary categories. Check competitors' categories (the agent can read them from public listings).
5. Address or service area (service-area businesses hide the address). Phone in local format, website URL with UTM (`?utm_source=gbp&utm_medium=organic`), hours, special hours for festivals (Pongal, Diwali, Christmas), attributes, accessibility, payment options.
6. **Services** with descriptions and prices or "from" prices. **Products** for retail or packaged services. **Menu** for restaurants. **Booking link** if the site has one.
7. Photos: logo, cover, exterior, interior, team, work samples; add new ones monthly. Real photos, no stock.
8. Description: 750 characters, plain facts, no links or offers.
9. **Posts** (Updates, Offers, Events): one to two a month keeps the profile fresh; offers and events show in the profile. Posts do not need to be long.
10. Messaging and call history: Google ended Business Messages chat in July 2024; use WhatsApp click-to-chat on the website instead.
11. Q&A: retired late 2025 in most markets (Gemini "Ask Maps" answers instead). Practical consequence: put the answers people need on the profile (services, prices, attributes, hours) and on the website's FAQ and service pages, because Gemini pulls from those and from reviews.

### 3.2 Reviews strategy
- Ask every customer, not only happy ones. **Review gating** (filtering who gets the link) and **incentives** break Google policy; the UK DMCC Act (April 2025) and the US FTC rule (October 2024) make fake or incentivised reviews illegal; India has the IS 19000:2022 online review standard and consumer protection rules.
- Request flow: job done or purchase confirmed > same day message (WhatsApp, SMS or email) with the direct review link (`https://g.page/r/<id>/review` from the profile's "Ask for reviews" button) > one reminder after 3 to 5 days > stop. Print a QR code at the counter.
- Reply to every review within 48 hours. Name the service in the reply naturally; never paste customer personal details.
- Ask customers to mention what they bought and the area; review text shows in local results and feeds Gemini summaries.
- Spread reviews across Google, plus the one vertical site that matters (Practo for clinics, Zomato and TripAdvisor for food and hotels, Justdial for local services, G2 or Clutch for B2B). AI engines cite vertical directories heavily for local questions (secondary: listings about 48.7% of ChatGPT local citations).
- What the agent can automate: draft reply suggestions, a review-request page on the site (`/review` redirecting to the Google link), the QR code, the message templates and a monthly review count and rating trend. Sending messages needs the owner's channel and customer consent.

### 3.3 NAP consistency and citations
NAP = name, address, phone. Keep one canonical version (the GBP version) in a `site.config.ts` and render footer, contact page and JSON-LD from it so they never drift.

Free citations worth doing (India focus plus global):
| Tier | Listings |
|---|---|
| Must | Google Business Profile, Bing Places (import from GBP), Apple Business Connect (Apple Maps and Siri), Facebook page, Instagram business profile, LinkedIn company page, WhatsApp Business profile |
| India local | Justdial, Sulekha, IndiaMART (B2B), local chamber or trade association directory |
| Vertical | Practo (health), Zomato, Swiggy, TripAdvisor (food, hotels), Urban Company (home services, if a partner), Houzz (design and build), Clutch and GoodFirms (agencies) |
| Data aggregators | OpenStreetMap (feeds many apps), Foursquare places data |
| Entity | Wikidata only if the business is notable with independent sources; never create a Wikipedia article for a client |

The agent can prepare a citation sheet (exact NAP, description, categories, photos, links) and check existing listings for mismatches by searching the business name. Creating accounts needs the owner's email or phone OTP.

### 3.4 Google Business Profile APIs
- Business Information API, Performance API (daily views, calls, direction requests, website clicks, monthly search keywords), v4 Posts (`localPosts`), v4 Reviews (list and reply) and a new **Reviews API v1alpha** (late 2026), Verifications API, Notifications via Pub/Sub. (official)
- Access is **not automatic**: create a Cloud project, then apply through the GBP API contact form ("Application for Basic API Access"). Google asks that the profile be complete and linked to the official website. Approval takes days to weeks; quota starts at 0 until approved.
- Realistic plan: for a single small business, skip the API. The owner adds the operator as Manager, and the agent drafts monthly posts, replies and photo captions for the owner or operator to paste. Apply for API access only when managing many locations.

### 3.5 LocalBusiness schema linking
- One `LocalBusiness` subtype node with a stable `@id` (`https://www.example.com/#business`), referenced from every page's `WebPage.about` or `publisher`.
- Required in practice: `name`, `address` (PostalAddress identical to GBP), `telephone` (E.164, `+91...`), `url`, `image`, `geo`, `openingHoursSpecification`, `priceRange`, `areaServed` for service-area businesses.
- `hasMap` and `sameAs` pointing to the GBP Maps URL (`https://maps.google.com/?cid=<CID>`), Facebook, Instagram, LinkedIn, YouTube, Justdial and the Wikidata item if one exists. Same list as the footer social links.
- Multi-location: one page per real location, each with its own LocalBusiness node and `parentOrganization` pointing to the Organization `@id`.
- Self-written reviews of your own business in `aggregateRating` on LocalBusiness or Organization do **not** earn stars (self-serving reviews rule). Show Google reviews as content if wanted, without rating markup.

---

## 4. AI search visibility (ChatGPT, Perplexity, AI Overviews and AI Mode, Gemini, Copilot, Claude)

### 4.1 How each picks sources (evidence)
| Engine | Retrieval | What the docs say | Practical lever |
|---|---|---|---|
| Google AI Overviews and AI Mode | Google index via RAG plus **query fan-out** (many related sub-queries) | Page must be indexed and snippet-eligible and the site included in the Search generative AI control; built on core ranking systems; no special markup or llms.txt needed (official) | Normal SEO, rank for the fan-out sub-questions, unique non-commodity content, images and video |
| Gemini app | Google Search grounding | Controlled by Google-Extended for training and Gemini Apps grounding (official) | Do not block Google-Extended if Gemini app answers matter |
| ChatGPT search | OpenAI's own index (OAI-SearchBot) plus partner search | Sites opted out of OAI-SearchBot are not shown in ChatGPT search answers (official) | Allow OAI-SearchBot and its IP ranges at the CDN |
| Perplexity | Own index (PerplexityBot) plus live fetch (Perplexity-User) | PerplexityBot is search only, not training (official) | Allow both; freshness matters (secondary: about half of citations under 13 weeks old) |
| Copilot and Bing AI answers | Bing index, grounding | Measured in Bing AI Performance (official) | Bing indexation, IndexNow, no `ai-grounding:disallow` |
| Claude | Claude-SearchBot index, Claude-User live fetch | Blocking them may reduce visibility in Claude answers (official help article) | Allow both |

What studies say (secondary, directional):
- Branded web mentions correlate with AI Overview visibility at about r = 0.66, backlinks at about 0.22 (Ahrefs, 75,000 brands).
- Only 7 of the 50 most-cited domains overlap across AI Overviews, ChatGPT and Perplexity (Ahrefs). Each engine needs its own check.
- ChatGPT's most-cited domains in November 2026: Wikipedia about 10%, Reddit about 6% (Ahrefs ranking). YouTube overtook Reddit as the most-cited domain across LLM answers in Q1 2026 (Tinuiti). Perplexity leans on Reddit, LinkedIn and vertical directories.
- For local questions, business listings and directories dominate ChatGPT citations.
- Google's own guidance (December 2026): unique first-hand content, images and video for multimodal search, authentic participation on platforms and forums, and "seeking inauthentic mentions isn't as helpful as it might seem".

### 4.2 Signals the agent should build or ask for
Content on the site:
- A clear entity home: About page with founding year, founders, location, credentials, licences, awards, press. Same facts everywhere.
- Answer-first sections: the first sentence under each H2 answers the heading. Tables for prices, specs and comparisons. Visible "Last updated" dates on pages that change.
- Original data: prices, timelines, counts of jobs done, before and after photos, case studies with numbers. This is the "non-commodity" content Google keeps asking for.
- Images with descriptive filenames, alt text and captions; short videos (YouTube, embedded with VideoObject).
- Author or expert pages (ProfilePage schema) for clinics, law firms and consultants.

Entity consistency:
- Organization or LocalBusiness JSON-LD with `sameAs` to every official profile; the same name, logo and description on GBP, LinkedIn, Facebook, Instagram, YouTube, Crunchbase (startups), Justdial.
- Wikidata item only when notability exists (press coverage, registrations). Wikipedia is out of scope for client work.

Off-site (owner must act or approve):
- Reviews on Google and one vertical site.
- YouTube channel with real explainers (Google brings platform content into AI answers; verify it as a platform property).
- Genuine participation in Reddit, Quora or local forums by the owner, disclosed. No paid fake posts.
- Local press, association listings, partner pages, supplier "where to buy" pages. These are the "mentions" that correlate with citations.
- Favorite button on the site (Google's new Favorites feature) so loyal visitors see the site more often in AI Mode.

### 4.3 Robots rules for AI crawlers (with trade-offs)
Official user agents (December 2026):
| Agent | Owner | Purpose | Block effect |
|---|---|---|---|
| Googlebot | Google | Search and Search AI features | Disappears from Google |
| Google-Extended | Google | Gemini training and Gemini Apps grounding (robots token only, no separate crawler) | No effect on AI Overviews or AI Mode; less Gemini app presence |
| Bingbot | Microsoft | Bing, Copilot grounding | Disappears from Bing and Copilot |
| OAI-SearchBot | OpenAI | ChatGPT search index | Not shown in ChatGPT search answers |
| ChatGPT-User | OpenAI | User-triggered fetches; robots may not apply | Cannot be read when a user shares the URL |
| GPTBot | OpenAI | Model training | Opts out of training only |
| OAI-AdsBot | OpenAI | Checks ChatGPT ad landing pages | Only matters if running ChatGPT ads |
| PerplexityBot | Perplexity | Search index, not training | Not cited by Perplexity |
| Perplexity-User | Perplexity | User-triggered fetch, generally ignores robots | n/a |
| Claude-SearchBot | Anthropic | Claude search index | Less Claude visibility |
| Claude-User | Anthropic | User-triggered fetch | Less Claude visibility |
| ClaudeBot | Anthropic | Training | Opts out of training only |
| Applebot / Applebot-Extended | Apple | Siri and Spotlight / Apple AI training | Extended affects training only |
| CCBot | Common Crawl | Open dataset used by many model trainers | Training only |
| `__usage_ai-training` | IETF draft token | Shared training preference (Microsoft from Feb 2027, OpenAI and Google later) | Preference, not a crawl block |

Recommended default for a business that wants to be found (agent proposes, owner decides on training):
```txt
# Search and answer engines: allow
User-agent: Googlebot
User-agent: Bingbot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: Applebot
Allow: /

# Training: owner's choice. Default for small businesses is allow,
# because models then "know" the brand's facts. To opt out, uncomment:
# User-agent: GPTBot
# User-agent: ClaudeBot
# User-agent: CCBot
# User-agent: Applebot-Extended
# Disallow: /
# User-agent: __usage_ai-training
# Disallow: /
# (Leave Google-Extended allowed unless the owner accepts less Gemini app presence.)

User-agent: *
Disallow: /api/
Sitemap: https://www.example.com/sitemap.xml
```
In Next.js generate this from `app/robots.ts` so it stays in version control.

The CDN can silently override robots.txt:
- Cloudflare (since 15 September 2026): Search, Training and Agent buckets; new ad-monetised domains start with training disallowed and agents blocked on ad pages; Bot Fight Mode can challenge PerplexityBot even with a skip rule; the old "Block AI bots" toggle is retired. Check Security > Bots after onboarding a domain. (secondary summary of Cloudflare's post)
- Vercel Firewall and other WAFs have AI bot rules. Allow verified search bots by published IP ranges (openai.com/searchbot.json, perplexity.ai/perplexitybot.json).
- Verify with logs: look for 200 responses to OAI-SearchBot, PerplexityBot and Claude-SearchBot in the first week.

### 4.4 Free or freemium tools to track AI citations
| Tool | Free part | Use |
|---|---|---|
| Search Console Generative AI report and Insights | Free, Google only | Primary KPI for Google AI |
| Bing AI Performance | Free, Copilot and Bing | Primary KPI for Microsoft AI |
| HubSpot AI Search Grader | Free one-off snapshot (ChatGPT, Perplexity, Gemini) | Launch baseline |
| Mangools AI Search Grader | Free one-off across 8 LLMs | Baseline |
| Ahrefs free AI Visibility Checker, Semrush free checker | Free previews | Baseline |
| AthenaHQ | Free plan (secondary) | Light ongoing tracking |
| Otterly, Peec AI, SE Ranking (SE Visible), Profound, Semrush AI Toolkit, Ahrefs Brand Radar | Paid, roughly USD 30 to 300 a month, trials | Only if the owner pays |
| Google Alerts, Talkwalker Alerts | Free | Web brand mentions |
| Clarity and analytics referrers | Free | Sessions from chatgpt.com, perplexity.ai, copilot.microsoft.com, gemini.google.com |

DIY tracker the agent can run (cheap, no subscription): a fixed panel of 20 to 40 prompts (category, comparison, local "best X in Y", brand questions), sent monthly through APIs with web search on (OpenAI Responses API web search tool, Perplexity Sonar, Gemini with Google Search grounding, Claude web search). Log: brand mentioned (yes or no), position in the answer, cited URLs, competitors named. Caveats: API answers differ from consumer apps, answers vary run to run (run each prompt 3 times), and it costs a few dollars a month in API usage, which the owner must approve.

---

## 5. Structured data that still earns rich results (December 2026)

Current Google gallery: Article, Breadcrumb, Carousel, Course list, Dataset, Discussion forum, Education Q&A, Employer aggregate rating, Event, Image metadata, Job posting, Local business, Math solver, Movie, Organization, Product (snippets and merchant listings), Profile page, Q&A, Recipe, Review snippet, Software app, Speakable, Subscription and paywalled content, Vacation rental, Video.

Retired: FAQ (May 2026), HowTo (2023), and in the June 2025 simplification Book actions, Course info, Claim review, Estimated salary, Learning video, Special announcement and Vehicle listing. Leftover markup does no harm but earns nothing.

Google's AI guide is explicit that structured data is not required for AI features and there is no special AI schema. Use it for rich results and entity clarity.

| Business type | Markup | Rich result or benefit | Notes |
|---|---|---|---|
| Any | Organization (home page) | Logo, knowledge panel facts | `logo`, `sameAs`, `contactPoint`, `legalName`, identifiers such as `vatID` or `taxID` |
| Any | BreadcrumbList | Breadcrumb trail | Every page below home |
| Any | WebSite | Site name | `name`, `alternateName` |
| Local service (plumber, electrician, salon, clinic, lawyer) | LocalBusiness subtype: `Plumber`, `Electrician`, `HVACBusiness`, `HairSalon`, `BeautySalon`, `Dentist`, `MedicalClinic`, `Physician`, `LegalService`, `Attorney`, `AutoRepair`, `HealthClub`, `ProfessionalService` | Knowledge panel details | No self-serving review stars |
| Restaurant or cafe | `Restaurant` / `CafeOrCoffeeShop` with `servesCuisine`, `menu`, `acceptsReservations` | Restaurant carousel with Carousel markup | Pair with GBP menu |
| Hotel, homestay | `Hotel`, `LodgingBusiness`; VacationRental | Vacation rental needs Google's partner programme | |
| Shop, D2C | Product with `offers` (Offer: `price`, `priceCurrency`, `availability`), `shippingDetails`, `hasMerchantReturnPolicy` (organisation-level return policy allowed), `aggregateRating` from real customer reviews | Product snippets, merchant listings, Shopping tab | Pair with Merchant Center feed for AI shopping answers |
| SaaS, app | SoftwareApplication with `offers`, `aggregateRating` | Software app rich result | |
| Events, workshops | Event with `startDate`, `eventStatus`, `eventAttendanceMode`, `location`, `offers` | Event experience | Update status if cancelled or moved |
| Coaching, institutes | Course with `provider` (needs 3 or more courses on a summary page) plus Carousel | Course list | Course info result retired |
| Video explainers | VideoObject with `thumbnailUrl`, `uploadDate`, `contentUrl` or `embedUrl`, `Clip` or `SeekToAction` for key moments | Video results, key moments | Video must be the main content of the page for video indexing |
| Blog, guides | Article or BlogPosting with `author` (Person with `url`), `datePublished`, `dateModified` | Article features | |
| Team, authors | ProfilePage with `mainEntity` Person | Profile treatment, entity clarity | |
| Reviews (third-party products) | Review or AggregateRating on Product | Review snippet | Must be visible on the page |

Validation pipeline:
1. Type JSON-LD with Google's `schema-dts` package so errors fail the TypeScript build.
2. Render JSON-LD server-side in a `<script type="application/ld+json">` per page (Next.js `generateMetadata` plus a component).
3. Playwright test parses every JSON-LD block on key pages and checks required fields.
4. Rich Results Test (search.google.com/test/rich-results) on staging URLs; Schema Markup Validator (validator.schema.org) for non-Google types.
5. After launch: Search Console Enhancements reports and URL Inspection API (`richResultsResult`).

---

## 6. Content strategy for search

### 6.1 Topic clusters
- One pillar page per core service (what, who for, process, pricing range, proof, FAQ, CTA).
- Supporting pages answer the fan-out questions Google generates: cost, duration, materials, comparisons, problems, local regulations, seasonal timing. Take them from GSC question and comparison regex pulls, Insights AI query groups, Bing grounding queries and "People also ask".
- Link supporting pages to the pillar with descriptive anchors and back.
- Google warns that creating a page for every query variation "primarily to manipulate rankings or generative AI responses" is scaled content abuse. Cluster by distinct user need, not by keyword variant.

### 6.2 Service plus location pages without doorway penalties
Google's spam policy treats near-identical city pages that funnel to one place as doorways. Rules:
- Create a location page only where the business has a real presence or regularly works, and can say something specific.
- Each page needs unique substance: jobs done in that area with photos, local team or visiting schedule, travel time and call-out fee, area-specific issues (hard water in X, coastal corrosion in Y), local testimonials, map and directions, local landmarks served.
- Fewer stronger pages beat many thin ones. For service-area businesses, a single "Areas we serve" page plus 3 to 6 real area pages is typical.
- Each location page links to its GBP (if a separate verified location) and carries its own LocalBusiness node only if it is a real address.

### 6.3 Comparison and pricing pages (the reel trick, done properly)
- Build them from GSC comparison-regex queries with impressions and few clicks, and from Bing "Commercial" intent grounding queries.
- Comparison page: honest table (features, price, best for), when the competitor is the better choice, sources, last updated date. AI answers cite balanced tables far more readily than one-sided pages.
- Pricing page: real numbers or "from" ranges in INR, what changes the price, examples ("2BHK deep clean: from ₹X"), what is included, payment terms. Price is among the most asked fan-out questions and AI answers prefer pages that state it.
- Mark Product or Service offers only where prices are real and visible.

### 6.4 Programmatic SEO rules
- Only when each page has unique data the user wants (inventory, local stats, specifications, availability).
- Quality gate per page: minimum unique fields filled, no empty template sections, human review of a sample.
- Roll out in batches (50 to 100 pages), watch Page indexing "Crawled, currently not indexed" ratio; if most pages are not indexed, stop and improve.
- `noindex` thin combinations; keep them out of the sitemap.
- AI-written drafts are fine under Google's guidance if reviewed for accuracy, including metadata and structured data.

### 6.5 Refresh cadence
| Page type | Cadence | Trigger |
|---|---|---|
| Pricing, offers, hours | When they change; review monthly | Owner input |
| Money pages (services, products) | Quarterly | Decay or striking-distance flag |
| Comparison pages | Quarterly | Competitor price or feature change |
| Guides with statistics | Yearly | New data |
| Seasonal pages (festival, monsoon, exam season) | 4 to 6 weeks before season | Calendar |
| Case studies | Add new ones monthly | Completed jobs |
Update `dateModified` only for substantive changes. Ping IndexNow on every change.

---

## 7. Technical SEO for animated JS sites

### 7.1 Content visibility
- All indexable text must be in the server HTML (SSR or SSG). Check with `curl -s URL | grep "key phrase"` and the URL Inspection "View crawled page" HTML. The agent can run both.
- **Text drawn in WebGL, canvas or SVG paths is invisible to search and AI crawlers.** Mirror it in real DOM text (visually layered or in an accessible caption).
- Googlebot renders with a very tall viewport and does not scroll or click. Content revealed by IntersectionObserver usually renders; content that loads only after a click, hover or real scroll event does not. Many AI crawlers do not run JavaScript at all, so SSR text matters even more for them.
- Hide-then-animate pattern: set the hidden initial state from JavaScript (or under `@media (scripting: enabled)`), not in static CSS, so the text is present and visible if JS fails. Respect `prefers-reduced-motion`.
- Tabs and accordions are fine (full weight under mobile-first indexing) as long as the text is in the DOM.
- Hiding text to deceive (same colour as background, off-screen keyword blocks) is spam.

### 7.2 Core Web Vitals (p75 field data)
- LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less.
- **Do not fade in the LCP element from opacity 0.** Chrome only records LCP when the element is painted visibly, so a 1 s hero fade adds about 1 s to LCP. Animate a secondary element, or start the headline visible and animate transform only.
- Lazy-load 3D canvases (dynamic import, `ssr: false`) behind a static poster image that is the LCP candidate.
- Reserve space for animated and late-loading elements (CLS). Keep scroll handlers passive; run one rAF loop (GSAP ticker driving Lenis).
- Field data: Search Console CWV report, CrUX via PageSpeed Insights API, web-vitals attribution build into Clarity (already in `performance_seo_qa.md`).

### 7.3 English plus Tamil (hreflang)
- Separate URLs per language: `/` (English) and `/ta/` (Tamil). Never swap language by cookie or `Accept-Language` on the same URL; Googlebot usually crawls without `Accept-Language`.
- Codes: `en-IN`, `ta-IN` and `x-default` (usually the English home or a language chooser). Every version lists every version including itself (reciprocal), with absolute URLs.
- Next.js: `alternates: { canonical, languages: { "en-IN": "...", "ta-IN": "...", "x-default": "..." } }` in `generateMetadata`; add `xhtml:link` alternates in the sitemap via `app/sitemap.ts` `alternates.languages`.
- `<html lang="ta">` on Tamil pages; translated title, description, JSON-LD (`inLanguage: "ta"`), image alt text and URL slugs (Tamil script slugs work; ASCII transliterated slugs are easier to share).
- Load Noto Sans Tamil (or Mukta Malar, Catamaran) via `next/font` with the Tamil subset; check line-height because Tamil glyphs are taller.
- Real translation by a fluent speaker, not raw machine output; check GSC for Tamil-script (`\p{Tamil}`) and Tanglish queries to decide which pages deserve Tamil versions first.
- Tamil content also feeds Gemini and AI Mode answers in Tamil, where competition is lower.

---

## 8. Monthly SEO/GEO routine an agent can run

Run on the 3rd of each month (GSC data lags about 2 days). Store raw pulls in `reports/seo/YYYY-MM/` as CSV or JSON so month-on-month diffs are reproducible.

**Pull (automated):**
1. GSC Search Analytics, last 28 days vs previous 28 and vs same period last year: `query`, `page`, `query+page`, `country`, `device`; branded vs non-branded.
2. GSC `scope=generativeAi` by `page`, `country`, `device`, `date` for Search and Discover.
3. GSC `type=webMultimodal` by page.
4. URL Inspection API for the top 20 money pages (index status, canonical, rich results).
5. Sitemaps status. Page indexing counts (UI or inspection sampling).
6. PageSpeed Insights API (CrUX) for home and top templates.
7. Bing Webmaster API query and page stats; Bing AI Performance CSV (owner export or browser session).
8. GBP Performance API (if approved) or the owner's monthly screenshot: views, calls, directions, website clicks, search keywords; review count and average rating.
9. Clarity: sessions by referrer (AI referrers), rage clicks and dead clicks on money pages.
10. DIY AI prompt panel (section 4.4) if approved.
11. Server or CDN logs (if available): AI crawler hits and status codes.

**Analyse (automated):**
- Striking distance list, low CTR vs own curve, cannibalisation pairs, decaying pages, new queries, question and comparison regex buckets, pages with Search but no AI impressions, AI CTR vs overall CTR, Bing citation share by topic, GBP trend, crawler access errors.

**Change (agent drafts, owner approves anything public):**
- Up to 5 page improvements (titles, intros, new sections, tables, internal links).
- 1 to 2 new pages from comparison, pricing or question gaps.
- Refresh 1 to 3 decaying pages.
- Schema fixes from Enhancements errors.
- 2 GBP posts and replies to new reviews (drafts).
- IndexNow ping and sitemap resubmit for changed URLs.

**Report (one page, plain language, for the owner):**
- Clicks, impressions, non-brand clicks; AI impressions, AI clicks and CTR (Google); Copilot citations and citation share (Bing); calls and directions (GBP); leads from forms and WhatsApp; review count and rating.
- What changed this month and why; what is planned next month; what the agent needs from the owner (photos, prices, reviews push, approvals).

Quarterly extras: Links report, competitor comparison refresh, citation audit (NAP check), Search generative AI control and robots and CDN bot-setting check, Wikidata and sameAs review, hreflang validation.

---

## 9. Access the agent must request from the owner (one checklist)

| Item | Why | How the owner grants it | Can the agent work without it? |
|---|---|---|---|
| DNS access or a person who can add a TXT record | Search Console Domain property, Bing CNAME option | Registrar or Cloudflare login, or the owner adds the record the agent supplies | Fallback: HTML tag (URL-prefix only) |
| Google Search Console | All Google data and the AI control | Owner creates property, adds the agent's service account email as Restricted or Full user | No real data without it |
| Google Cloud project with Search Console API (agent can create) | API pulls | Agent creates; owner adds service account to GSC | n/a |
| Bing Webmaster Tools | Bing and Copilot data | Owner signs in and imports from GSC; shares API key; exports AI Performance CSV monthly | Partly (IndexNow works without it) |
| Google Business Profile | Local pack, Maps, Gemini Ask answers | Owner claims and verifies, adds operator as Manager | Agent can only draft content |
| GBP API approval (multi-location only) | Automated posts, reviews, metrics | Owner or agency applies via GBP API contact form | Yes, by manual paste |
| Microsoft Clarity | Behaviour, AI referrers | Owner adds operator to the project or shares a Data Export API token | Partly |
| Google Analytics 4 (optional) | Conversions | Owner grants Viewer or Analyst | Yes |
| CDN or hosting dashboard (Cloudflare, Vercel) | Bot settings, logs, AI crawler access | Member access or the owner changes settings on request | Risky without it: bots may be blocked silently |
| Social and YouTube accounts | Platform properties in GSC, sameAs | Owner verifies in GSC | Yes, but less data |
| Customer contact channel and consent | Review requests | Owner sends from WhatsApp Business, SMS or email tool | Agent supplies templates and QR only |
| Business facts | Prices, areas served, licences, founding year, team, photos | Owner fills a one-time fact sheet | No: AI answers need real facts |
| Training opt-in decision | robots.txt training rules | Owner picks allow or disallow after the agent explains | Agent defaults to allow search, asks about training |
| Budget approval (optional) | Paid AI trackers or DIY tracker API usage | Owner approves amount | Yes, with free tools |

What the agent can do fully on its own: robots.ts, sitemap.ts, metadata and hreflang, JSON-LD with typed validation, SSR content checks, CWV fixes, IndexNow pings, GSC and Bing API pulls once access exists, analysis scripts, page drafts, GBP post and reply drafts, citation sheet, review-request page and QR code, the monthly report.

---

## 10. Suggested playbook changes

1. Launch checklist: add "Search Console Domain property via DNS", "Search generative AI control = Include", "service account added", "Bing import from GSC", "GBP Manager access", "CDN AI bot settings checked".
2. Add `scripts/gsc-pull.ts` (service account, normal and `generativeAi` scopes) and `scripts/seo-analyse.ts` (striking distance, own CTR curve, cannibalisation, decay, regex buckets) plus a monthly report template.
3. Replace "FAQ JSON-LD for rich results" with "FAQ content; no FAQ rich result since 7 May 2026".
4. robots.ts template with the agent table above and a training opt-in variable; add `__usage_ai-training` support.
5. Schema module with `schema-dts` types for Organization, LocalBusiness subtypes, Product and Offer, Event, VideoObject, BreadcrumbList, ProfilePage; Playwright JSON-LD test.
6. GEO audit skill: add checks for the Search Console AI control, CDN bot blocking, LCP element fade-in, canvas-only text, hreflang reciprocity and self-serving review markup.
7. Owner fact sheet template (NAP, prices, areas, licences, photos, social links) feeding `site.config.ts`.

---

## Sources

Official:
- Google, Optimizing your website for generative AI features: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google, Control how your content is used for generative AI: https://developers.google.com/search/docs/fundamentals/gen-ai-controls
- Search Console Help, Search generative AI control: https://support.google.com/webmasters/answer/16908024
- Search Console Help, Generative AI performance report: https://support.google.com/webmasters/answer/16984139
- Search Central blog, Generative AI performance reports (3 June 2026): https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports
- Search Central blog, Generative AI insights, clicks, property groups (1 December 2026): https://developers.google.com/search/blog/2026/12/search-generative-ai-insights
- Search Central blog, How to be heard within the AI search conversation (1 December 2026): https://developers.google.com/search/blog/2026/12/the-ai-search-conversation
- Search Central blog, Generative AI data and platform properties in the Search Console API (9 December 2026): https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms
- Search Central blog, Branded queries filter (20 November 2025): https://developers.google.com/search/blog/2025/11/search-console-branded-filter
- Search Analytics API reference: https://developers.google.com/webmaster-tools/v1/searchanalytics/query
- Google Search documentation updates (FAQ deprecation May and June 2026): https://developers.google.com/search/updates
- Structured data gallery: https://developers.google.com/search/docs/appearance/structured-data/search-gallery
- Business Profile APIs and prerequisites: https://developers.google.com/my-business/content/prereqs
- Bing AI Performance help: https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c
- Bing blog, AI Visibility Insights (16 June 2026): https://blogs.bing.com/search/2026/6/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare/
- Bing blog, Training and grounding preferences (30 October 2026): https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/
- OpenAI crawlers: https://developers.openai.com/api/docs/bots
- Perplexity crawlers: https://docs.perplexity.ai/docs/resources/perplexity-crawlers
- Anthropic crawlers: https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler
- IETF draft, AI training preference signal: https://datatracker.ietf.org/doc/draft-kelley-aipref-training-preference-signal/

Secondary (directional):
- Keywords Everywhere AI Overviews tracker (CTR figures, rollout dates): https://keywordseverywhere.com/news/ai-overviews/
- Level Agency on Search Console AI reports: https://www.level.agency/perspectives/google-search-console-ai-reports/
- NeoTeo on the shared AI training signal: https://www.neoteo.com/en/what-the-shared-ai-training-signal-in-robotstxt-actually-does
- Massive on Cloudflare AI crawler defaults (15 September 2026): https://www.joinmassive.com/blog/cloudflare-ai-crawler-defaults
- Orkas on Search Console MCP options: https://orkas.ai/blog/google-search-console-mcp/
- Most-cited domains in ChatGPT and Perplexity (Ahrefs data, December 2026 re-check): https://kulbhushanpareek.com/insights/which-websites-chatgpt-and-perplexity-cite-most-often
- ChatGPT vs Perplexity brand citations (Ahrefs correlation, Tinuiti Q1 2026): https://astiva.ai/blog/chatgpt-vs-perplexity-brand-recommendations
- Free AI visibility tools tested: https://metricusapp.com/blog/best-free-ai-visibility-tools-2026/
- GBP changes 2026 (Q&A retirement): https://thehawktech.com/google-business-profile-changes-2026/
- Search Console API November 2026 update: https://seovengers.com/technical-seo/google-search-console-api-update/
