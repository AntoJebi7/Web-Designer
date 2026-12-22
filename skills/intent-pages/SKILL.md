---
name: intent-pages
description: Find high-intent comparison, alternative and pricing searches in Google Search Console and add the sections those searchers want to the pages that already rank. Use for sites with a few months of Search Console data.
---

# Intent pages

Before any job read the shared rules in [CLAUDE.md](../../CLAUDE.md). Paths such as `docs/` and `scripts/` start at the top folder of this repo, two levels above this file, not in the website project.

## 1. Get the data

Ask the user for a Search Console export (Performance → Search results → Export) covering the last 3 months, with queries and pages, or walk them through the filter in `docs/seo-geo.md`:

- Comparison regex:
  `\b(vs|versus|compare[sd]?|comparing|comparisons?|alternatives?|competitors?|instead of|replacements?|better than|differences? between|switch(ing)? (from|to)|substitutes?|similar to|equivalent to)\b`
- Pricing regex:
  `\b(price|prices|pricing|cost|costs|how much|rates?|charges?|fees?|cheap|affordable)\b`

## 2. Find the gaps

Filter the queries with both patterns. Sort by impressions (high) and click-through rate (low). For the top 10, note the query, the page that ranks, impressions, clicks and what the searcher wants to know.

## 3. Plan

For each query decide:

- **Add a section** to the ranking page (comparison table, pricing block, alternatives list, reviews, FAQ answer), or
- **Create a dedicated page** (for example "X vs Y", "X alternative", "Service price in City") when the topic deserves its own page.

Show the plan to the user and wait for approval.

## 4. Write

Write the approved sections and pages following `docs/content.md` and `docs/ui-ux.md`. Comparisons must be fair and factual; never invent competitor facts or prices. Answer each question in the first sentence under its heading; that is what AI answers quote. `FAQPage` markup is optional and earns no rich result since 7 May 2026, so never promise one. Add a clear call to action and a `track()` event on it.

## 5. Re-check

Ask the user to compare clicks and CTR for those queries 4 to 6 weeks after publishing.
