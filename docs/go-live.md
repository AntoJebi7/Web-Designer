# Go-live configuration check

Run this on the production domain on launch day, then again one week later. Building a feature is not the same as it working live: each line says how to prove it. The setup details live in [strategy.md](strategy.md), [seo-geo.md](seo-geo.md), [analytics.md](analytics.md) and [security.md](security.md). Record every result in `review/growth.md`.

## Forms and leads

- [ ] Send a real test from every form on the live site, on a phone. It arrives in **both** places: the owner's email (with reply-to set to the sender) and the lead store (Sheet, CRM or database). See [strategy.md](strategy.md#41-dual-delivery).
- [ ] The auto-reply reaches the sender and does not land in spam (test with mail-tester; aim for 9/10 or better).
- [ ] Email DNS for the sending subdomain passes: SPF, DKIM, DMARC. The root domain's existing mail (Workspace, Zoho) still works.
- [ ] Spam protection works: honeypot and Turnstile on, a fast bot-like submit is rejected.
- [ ] A failed delivery raises an alert (Sentry) without sending the visitor's details.
- [ ] Booking, WhatsApp and phone links open the right place on a phone.

## CMS (when the client asked for one)

- [ ] The client's editor logs in on the live site with their own account (never a shared password).
- [ ] Edit a price, a FAQ and an image; the change shows on the live site within the stated time.
- [ ] Editors can change content only, never layout. Drafts and preview work.
- [ ] Media uploads are resized and compressed automatically.
- [ ] Content is backed up (Git for file-based CMSes; scheduled export for hosted ones). Pick per [strategy.md](strategy.md#6-operations); reuse a CMS the agency already runs when one exists.

## Search and AI visibility

- [ ] Production allows indexing; every preview and development site stays `noindex` with a blocking `robots.txt`.
- [ ] Search Console Domain property verified, sitemap submitted, **Search generative AI set to Include**, home and key pages inspected and indexing requested ([strategy.md](strategy.md#31-search-console-setup)).
- [ ] Bing Webmaster Tools imported from Search Console; IndexNow on.
- [ ] Google Business Profile matches the site exactly: name, address, phone, hours, link.
- [ ] Every page has a unique title, description and share image; schema passes the Rich Results Test.
- [ ] Old site's URLs redirect (301) to their new pages; no broken links; a branded 404 page.
- [ ] AI crawlers are not blocked by robots.txt or CDN bot settings ([strategy.md](strategy.md#35-cloudflare-and-waf-bot-settings)).
- [ ] After 3 months: run the high-intent filters in Search Console ([seo-geo.md](seo-geo.md#high-intent-searches-in-search-console)).

## Analytics (on by default)

- [ ] Clarity records a session and every custom event fires.
- [ ] Google Analytics shows the visit in Realtime; form leads are marked as key events; Search Console is linked.
- [ ] The consent banner, where required, blocks tags until accepted; check cookies with consent granted and denied.

## Domain, security and speed

- [ ] HTTPS on every host with automatic certificate renewal; `www` and non-`www` resolve to one canonical address.
- [ ] Domain in the owner's name, auto-renew on, registrar lock and 2FA on.
- [ ] Security headers set (HSTS, content-type options, referrer policy, frame protection); no secrets in the client bundle ([security.md](security.md)).
- [ ] Lighthouse on the live URL, phone: Performance 90+, Accessibility 95+, SEO 95+.
- [ ] Uptime monitor on the home page, the contact page and `sitemap.xml`; error alerts reach the agency.

## Legal and handover

- [ ] Privacy policy matches the real data flows and the owner approved it; cookie settings link in the footer.
- [ ] No placeholder text, `TODO(client):` or `DRAFT-REPLACE` image left on production.
- [ ] Handover pack: logins the owner holds, the DNS zone export, how to edit content, who gets alerts, the monthly report day.
