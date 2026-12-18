# SEO and GEO

SEO gets the site ranked in Google results. GEO (generative engine optimisation) gets it named and cited in AI answers: Google AI Overviews, ChatGPT, Perplexity, Gemini. Both reward the same thing: clear, specific, trustworthy answers on focused pages.

## Ship with every site

- [ ] Unique `<title>` and meta description on every page (Next.js Metadata API)
- [ ] Canonical URL, `lang` attribute, semantic HTML (one `h1`, ordered headings)
- [ ] `sitemap.xml` and `robots.txt` generated (`app/sitemap.ts`, `app/robots.ts`)
- [ ] `llms.txt` at the root: a short plain summary of the business, services and key pages. Cheap to add and some AI tools read it, but Google says Search ignores it: never sell it as a ranking factor
- [ ] IndexNow key file and a ping on publish; Bing Webmaster Tools (its AI Performance report shows Copilot citations) and Search Console (Generative AI performance report) connected
- [ ] Open Graph and Twitter card images
- [ ] JSON-LD schema: `Organization` or `LocalBusiness`, `Service` per service, `FAQPage`, `BreadcrumbList`; `Review` or `AggregateRating` only with real reviews
- [ ] One page per service, never all services on one page
- [ ] FAQ section answering what customers actually ask, with the direct answer in the first sentence
- [ ] Name, address and phone identical everywhere (site, Google Business Profile, directories)
- [ ] Trust pages: about, team, credentials, case studies
- [ ] Fast and crawlable: content rendered on the server, not only after JavaScript runs
- [ ] robots.txt allows the search and AI crawlers the client wants citing them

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
6. Schema markup
7. Google Business Profile signals
8. Local citations and name, address and phone consistency
9. Trust signals
10. Technical access: robots.txt, sitemap, speed, llms.txt
11. Content gaps against the top 3 competitors

It produces a score out of 100, the top 10 fixes ranked by impact and effort, and, after approval, the files for those fixes.

Ready-made alternatives on skills.sh (read the code before installing): `zubair-trabzada/geo-seo-claude` and `Cognitic-Labs/geoskills`.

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
