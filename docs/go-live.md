# Go-live configuration check

Run this on the production domain on launch day, then again one week later. Building a feature is not the same as it working live: each line names the check, then **Proof:** what to show for it. The setup details live in [strategy.md](strategy.md), [seo-geo.md](seo-geo.md), [analytics.md](analytics.md) and [security.md](security.md). Record every result in `review/growth.md`. Numbers in brackets point to [Sources](#sources); every source was read on 18 December 2026.

## Forms and leads

- [ ] Every form sends a real test from a phone and it lands in **both** places: the owner's email (reply-to set to the sender) and the lead store. **Proof:** the email and the stored row carry the same `submission_id`. See [strategy.md](strategy.md#41-dual-delivery).
- [ ] The auto-reply reaches the inbox, not spam. **Proof:** in Gmail, "Show original" reads SPF, DKIM and DMARC `PASS`; mail-tester scores 9/10 or better. [1]
- [ ] Email DNS on the sending subdomain: SPF, DKIM (2048-bit if the provider allows) and DMARC starting at `p=none` with reports. The root domain's own mail still works. **Proof:** `dig TXT send.example.com` and `dig TXT _dmarc.example.com`; one mail sent to and from the root mailbox. [1]
- [ ] Spam protection: honeypot, minimum fill time and Turnstile checked on the server (a token lasts 300 seconds and is meant for one use). **Proof:** a two-second submit and a form left open over 5 minutes are both rejected. [2]
- [ ] A failed delivery raises a Sentry alert holding only the `submission_id`. **Proof:** break the store URL on a preview, submit, see the issue with no name, email or phone in it.
- [ ] Forms work for everyone: visible labels, `autocomplete` on name, email and phone, errors in text next to the field and announced, usable by keyboard alone. **Proof:** tab through and submit empty; a screen reader reads each error; axe shows no form issues. [3]
- [ ] Booking, WhatsApp and phone links open the right place. **Proof:** tap each one on a real phone.

## CMS (when the client asked for one)

- [ ] The client's editor logs in on the live site with their own account, never a shared password. **Proof:** the accepted invite.
- [ ] A price, a FAQ and an image edited by the editor show on the live site within the promised time. **Proof:** edit time and live time noted.
- [ ] Editors change content only, never layout; drafts stay off the live site until published. **Proof:** a draft is not visible on production.
- [ ] Uploaded images are resized and compressed. **Proof:** a large phone photo arrives through `next/image` at display size (network panel).
- [ ] Content is backed up **and a restore was tested** (Git history for Keystatic; a scheduled export for Sanity, TinaCMS Cloud or Payload). **Proof:** the latest backup restored into a scratch branch or dataset and the site builds from it. [4]

## Search and AI visibility

- [ ] Production is indexable; every preview and development site is `noindex` with a blocking `robots.txt`. **Proof:** `curl -sI https://example.com` has no `X-Robots-Tag: noindex`; the preview's does; URL Inspection says "Indexing allowed". [5]
- [ ] One canonical address: `http` and the other `www` form reach the final URL in one redirect; each page has a self-referencing canonical. **Proof:** `curl -sIL http://www.example.com` shows one hop, then 200. [6]
- [ ] Search Console Domain property verified by DNS TXT, sitemap status "Success", **Settings > Search generative AI on Include** (the default; on all sites since 31 August 2026). **Proof:** screenshot of the setting. [7]
- [ ] URL Inspection on the home page and three key pages, indexing requested. **Proof:** "URL is on Google" within a week.
- [ ] Bing Webmaster Tools imported from Search Console; IndexNow key file live. **Proof:** `curl https://example.com/<key>.txt` returns the key; a ping returns 200 or 202. [8]
- [ ] Old site's URLs redirect in one hop to the closest new page. Next.js `permanent: true` sends 308, which Google treats like 301. **Proof:** the old URL list run through lychee shows one 308 then 200, no chains. [9] [10]
- [ ] Missing pages return a real 404 with the branded page, not a 200 "soft 404". Use 410 for pages removed on purpose if you like; Google treats all 4xx alike. **Proof:** `curl -sI https://example.com/no-such-page` shows 404. [10]
- [ ] AI search and answer bots are not blocked by `robots.txt` or the CDN. On Cloudflare, AI traffic settings allow Search; Training and Agent follow the owner's choice (new domains since 15 September 2026 block those two on pages with ads by default). Bot Fight Mode ignores WAF skip rules, so a challenged answer bot means turning it off or moving to Super Bot Fight Mode. **Proof:** CDN logs show 200s to OAI-SearchBot, PerplexityBot and Claude-SearchBot in week one. [11] [12]
- [ ] Every page has a unique title, description and share image; JSON-LD passes the Rich Results Test and the Schema Markup Validator. Nobody is promised FAQ rich results: Google stopped showing them on 7 May 2026. **Proof:** both validators clean for the home page and one service page. [13]
- [ ] `llms.txt`, if shipped, returns 200, but it is never sold as SEO: Google Search does not use such files. **Proof:** `curl -sI https://example.com/llms.txt`. [14]
- [ ] Google Business Profile verified and matching the site exactly: name, address, phone, hours, link. Make name, address, category or hours edits before launch: they can trigger re-verification. **Proof:** "Verified" status and a side-by-side NAP check. [15]
- [ ] After 28 days: the Core Web Vitals report (field data) passes: INP 200 ms or less, LCP 2.5 s or less, CLS 0.1 or less at the 75th percentile. Small sites may show "not enough data"; then use PageSpeed Insights origin data. **Proof:** report screenshot. [16] [17]
- [ ] After a month: the Search generative AI performance report shows AI Overview and AI Mode impressions; the monthly pull uses API `scope: "generativeAi"`. **Proof:** the first monthly report. [18] [19]
- [ ] After 3 months: run the high-intent filters in Search Console ([seo-geo.md](seo-geo.md#high-intent-searches-in-search-console)).

## Analytics (on by default)

- [ ] Clarity records a session and every custom event fires. **Proof:** a recording filtered by `form_start`; in the console, `clarity('metadata', ...)` shows the consent state. [20]
- [ ] GA4 Realtime shows the visit; `generate_lead` is a key event; Search Console is linked. **Proof:** DebugView shows the event after a test lead.
- [ ] Consent: where required, the banner blocks non-essential tags until accepted; Clarity gets `consentv2` (enforced for EEA, UK and Swiss visits since 31 October 2025). **Proof:** cookies in DevTools with consent granted and denied; Tag Assistant shows `denied` then `granted`; GA4 Admin > Consent settings shows signals received. [20] [21]

## Domain, security and speed

- [ ] HTTPS on every host with automatic certificate renewal. **Proof:** `curl -sI http://example.com` redirects to `https`.
- [ ] Domain in the owner's name, auto-renew on, registrar lock and 2FA on. **Proof:** registrar screenshot; `whois` shows `clientTransferProhibited`.
- [ ] Security headers: HSTS, CSP with `frame-ancestors`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`. No `X-XSS-Protection` (or set it to `0`). **Proof:** Mozilla HTTP Observatory grade B or better. [22] [23]
- [ ] No secrets in the client bundle ([security.md](security.md)). **Proof:** a search of `.next/static` for key prefixes (`sk_`, `re_`, `secret`) finds nothing.
- [ ] `/.well-known/security.txt` with a `Contact` line and an `Expires` date under a year away. **Proof:** the file returns 200. [24]
- [ ] Lighthouse on the live URL, phone: Performance 90+, Accessibility 95+, SEO 95+. **Proof:** a Lighthouse CI or Unlighthouse report for every page, not just the home page. [25]
- [ ] Uptime monitor on the home page (keyword check), the contact page and `sitemap.xml`; alerts reach the agency. **Proof:** a monitor pointed at a wrong keyword sends an alert. [26]

## Legal and handover

- [ ] Privacy policy matches the real data flows and the owner approved it; consent rules fit the visitor regions in [strategy.md](strategy.md#5-legal-and-consent); a cookie settings link sits in the footer. **Proof:** the owner's written approval.
- [ ] No placeholder text, `TODO(client):` or `DRAFT-REPLACE` image left on production. **Proof:** `grep -rn "TODO(client)\|DRAFT-REPLACE" .next/server` finds nothing; `bash scripts/check-copy.sh content` passes.
- [ ] Handover pack: logins the owner holds, the DNS zone export, how to edit content, who gets alerts, the monthly report day.

## Tools for these checks

Free and open source unless noted; install lines in [resources.md](resources.md#launch-seo-and-monitoring-tools).

| Check | Tool |
|---|---|
| Lighthouse on every page, in CI | Lighthouse CI (Apache-2.0), Unlighthouse (MIT) |
| Broken links and redirect chains | lychee (Apache-2.0 or MIT), linkinator (MIT) |
| Full SEO and GEO audit by the agent | `claude-seo` plugin (MIT); `seo-audit` and `schema` from coreyhaines31/marketingskills (MIT); Firecrawl `seo-audit` (spends paid credits) |
| Schema | Rich Results Test, Schema Markup Validator |
| Headers | Mozilla HTTP Observatory |
| Mail | Gmail "Show original", mail-tester (about 3 free tests a day), Google Postmaster Tools |

## Sources

| # | Source | URL | Checked |
|---|---|---|---|
| 1 | Google: email sender guidelines | https://support.google.com/a/answer/81126 | 2026-12-18 |
| 2 | Cloudflare Turnstile: server-side validation | https://developers.cloudflare.com/turnstile/get-started/server-side-validation/ | 2026-12-18 |
| 3 | W3C WAI: forms tutorial | https://www.w3.org/WAI/tutorials/forms/ | 2026-12-18 |
| 4 | Sanity: dataset CLI (export and import) | https://www.sanity.io/docs/cli-reference/dataset | 2026-12-18 |
| 5 | Google: robots meta tag and X-Robots-Tag | https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag | 2026-12-18 |
| 6 | Google: consolidate duplicate URLs | https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls | 2026-12-18 |
| 7 | Search Console Help: Search generative AI control | https://support.google.com/webmasters/answer/16908024 | 2026-12-18 |
| 8 | IndexNow documentation | https://www.indexnow.org/documentation | 2026-12-18 |
| 9 | Next.js: redirects | https://nextjs.org/docs/app/api-reference/config/next-config-js/redirects | 2026-12-18 |
| 10 | Google: HTTP status codes and network errors | https://developers.google.com/search/docs/crawling-indexing/http-network-errors | 2026-12-18 |
| 11 | Cloudflare changelog: AI traffic options (1 July 2026) | https://developers.cloudflare.com/changelog/post/2026-07-01-ai-traffic-options/ | 2026-12-18 |
| 12 | Cloudflare: Bot Fight Mode | https://developers.cloudflare.com/bots/get-started/bot-fight-mode/ | 2026-12-18 |
| 13 | Google: FAQ structured data (deprecation notice) | https://developers.google.com/search/docs/appearance/structured-data/faqpage | 2026-12-18 |
| 14 | Google: AI features and your website | https://developers.google.com/search/docs/appearance/ai-features | 2026-12-18 |
| 15 | Business Profile Help: verify with video | https://support.google.com/business/answer/14271705 | 2026-12-18 |
| 16 | web.dev: Web Vitals thresholds | https://web.dev/articles/vitals | 2026-12-18 |
| 17 | Search Console Help: Core Web Vitals report | https://support.google.com/webmasters/answer/9205520 | 2026-12-18 |
| 18 | Search Central blog: generative AI performance reports | https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports | 2026-12-18 |
| 19 | Search Console API: searchanalytics.query | https://developers.google.com/webmaster-tools/v1/searchanalytics/query | 2026-12-18 |
| 20 | Microsoft Clarity: Consent API v2 | https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-consent-api-v2 | 2026-12-18 |
| 21 | GA4 Help: verify consent settings | https://support.google.com/analytics/answer/14275483 | 2026-12-18 |
| 22 | OWASP: HTTP headers cheat sheet | https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html | 2026-12-18 |
| 23 | MDN: HTTP Observatory | https://developer.mozilla.org/en-US/observatory | 2026-12-18 |
| 24 | RFC 9116: security.txt | https://www.rfc-editor.org/rfc/rfc9116 | 2026-12-18 |
| 25 | Lighthouse CI | https://github.com/GoogleChrome/lighthouse-ci | 2026-12-18 |
| 26 | UptimeRobot: who the free plan is for | https://help.uptimerobot.com/en/articles/11604710-who-is-uptimerobot-s-free-plan-for | 2026-12-18 |
