# SEO and GEO

SEO gets the site ranked in Google results. GEO (generative engine optimisation) gets it named and cited in AI answers: Google AI Overviews, ChatGPT, Perplexity, Gemini. Both reward the same thing: clear, specific, trustworthy answers on focused pages.

## Ship with every site

- [ ] Unique `<title>` and meta description on every page (Next.js Metadata API)
- [ ] Canonical URL (one host: `https`, with or without `www`, the other form redirecting in one hop), `lang` attribute, semantic HTML (one `h1`, ordered headings)
- [ ] Missing pages return a real 404 status (`notFound()`), never a 200 error page; old URLs redirect in one hop (Next.js `permanent: true` sends 308, which Google treats like 301; [Google](https://developers.google.com/search/docs/crawling-indexing/http-network-errors))
- [ ] `sitemap.xml` and `robots.txt` generated (`app/sitemap.ts`, `app/robots.ts`)
- [ ] `llms.txt` at the root: a short plain summary of the business, services and key pages. Cheap to add and some AI tools read it, but Google says Search does not use it ([Google](https://developers.google.com/search/docs/appearance/ai-features)): never sell it as a ranking factor
- [ ] IndexNow key file and a ping on publish
- [ ] Search Console Domain property verified by DNS TXT, sitemap submitted and **Settings > Search generative AI set to Include** (checked on every launch: Exclude means no AI Overviews or AI Mode; [Search Console Help](https://support.google.com/webmasters/answer/16908024)). Bing Webmaster Tools imported from Search Console (its AI Performance report shows Copilot citations). Without owner access these stay `TODO(client):` items; see [strategy.md](strategy.md#3-search-and-ai-visibility)
- [ ] Open Graph and Twitter card images
- [ ] JSON-LD schema: `Organization` or `LocalBusiness`, `Service` per service, `BreadcrumbList`. Never `Review` or `AggregateRating` about the business on its own `LocalBusiness` or `Organization`: Google ignores self-serving stars. Ratings belong on `Product` or `Course` items with real reviews
- [ ] No promise of FAQ rich results: Google stopped showing them on 7 May 2026 ([Google](https://developers.google.com/search/docs/appearance/structured-data/faqpage)). `FAQPage` markup is optional, earns no rich result and is kept only as a light structure hint
- [ ] One page per service, never all services on one page
- [ ] FAQ section answering what customers actually ask, with the direct answer in the first sentence (for people and AI answers, not for a search feature)
- [ ] Name, address and phone identical everywhere (site, Google Business Profile, directories)
- [ ] Trust pages: about, team, credentials, case studies
- [ ] Fast and crawlable: content rendered on the server, not only after JavaScript runs
- [ ] robots.txt allows the search and answer crawlers (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot and their user fetchers); training bots are the owner's choice; the CDN's bot settings do not block them. See [strategy.md](strategy.md#34-ai-crawlers-and-robotstxt)
- [ ] No text only in canvas, WebGL or SVG paths: mirror it in real DOM text. Never fade the LCP element in from opacity 0

## Write for AI answers

- Lead with the answer, then the detail.
- Use the words customers search with, including the city and the service.
- Give specifics: prices or price ranges, timelines, areas served, what is included.
- Short sections with descriptive headings; lists and tables where they help.
- Never fake reviews, awards, numbers or claims. AI engines and Google both punish it. It is also dishonest.

## GEO audit (run before launch and every 2 to 4 weeks)

Use the `/geo-audit` skill. It checks:

1. Whether the business appears in AI answers for 5 likely customer searches
2. Which competitors appear instead and why
3. Reviews: count, rating, recency, service and city mentions
4. Service pages: one per service, depth, clarity
5. FAQ coverage
6. Schema markup (no self-serving review stars, no FAQ rich result promises)
7. Google Business Profile signals
8. Local citations and name, address and phone consistency
9. Trust signals
10. Technical access: robots.txt, CDN bot settings, the Search Console Search generative AI setting, sitemap, speed, llms.txt, canvas-only text, LCP fade-in, hreflang reciprocity
11. Content gaps against the top 3 competitors

It produces a score out of 100, the top 10 fixes ranked by impact and effort, and, after approval, the files for those fixes.

Ready-made alternatives (read the code before installing): `zubair-trabzada/geo-seo-claude`, `Cognitic-Labs/geoskills` and the wider `claude-seo` plugin (MIT; technical SEO, schema, local and GEO audits). See [resources.md](resources.md#launch-seo-and-monitoring-tools). After launch, measure instead of guessing: the Search generative AI performance report in Search Console and Bing's AI Performance report ([strategy.md](strategy.md#31-search-console-setup)).

## High-intent searches in Search Console

Once a site has a few months of data, find the searches from people comparing options before they buy. Use the `/intent-pages` skill, or by hand:

1. Search Console → Performance → Search results → Add filter → Query → Custom (regex).
2. Paste:

```
\b(vs|versus|compare[sd]?|comparing|comparisons?|alternatives?|competitors?|instead of|replacements?|better than|differences? between|switch(ing)? (from|to)|substitutes?|similar to|equivalent to)\b
```

3. Sort by high impressions and low clicks.
4. On the page that ranks, add the section that searcher wants: a comparison table, pricing, alternatives or reviews.

Also try a pricing filter: `\b(price|prices|pricing|cost|costs|how much|rates?|charges?|fees?|cheap|affordable)\b`

Prefer conversion pages (comparison, alternatives, pricing, service-in-city) over general blog posts for these searches.
