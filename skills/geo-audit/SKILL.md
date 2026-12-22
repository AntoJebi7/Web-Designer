---
name: geo-audit
description: Audit how Google, Google AI Overviews and other AI engines see a business website, score it out of 100 and write the fixes. Use with a URL, before launch and every 2 to 4 weeks after.
---

# GEO audit

Before any job read the shared rules in [CLAUDE.md](../../CLAUDE.md). Paths such as `docs/` and `scripts/` start at the top folder of this repo, two levels above this file, not in the website project.

Input: a website URL. Read `docs/seo-geo.md` first.

## Phase 1: Discovery

Fetch the homepage and main pages. Work out the business type, city or region and main services. Write 5 searches a real customer would type to find this kind of business. Show them to the user before going on.

## Phase 2: Audit

Run these checks in parallel with subagents where available. Each returns a score out of 10 and specific findings with page URLs.

1. **AI answers**: search the 5 queries. Is the business named or cited?
2. **Competitors**: who is named instead and what they have that this site lacks.
3. **Reviews**: count, rating, recency, whether reviews mention the services and city.
4. **Service pages**: one page per service, depth, clarity, price information.
5. **Customer questions**: FAQ coverage of real questions, answers in the first sentence.
6. **Schema**: LocalBusiness or Organization, Service, BreadcrumbList, Product or Event where real. Valid? Flag `Review` or `AggregateRating` on the business's own LocalBusiness or Organization (self-serving, ignored) and any claim of FAQ rich results (gone since 7 May 2026). `FAQPage` is optional and earns no rich result.
7. **Google Business Profile**: complete, categories, photos, posts, matches the site.
8. **Citations**: name, address and phone identical across the site and directories.
9. **Trust**: about page, team, credentials, case studies, real photos.
10. **Technical**: robots.txt (are OAI-SearchBot, PerplexityBot and Claude-SearchBot allowed?), CDN or WAF bot settings that block them anyway, the Search Console "Search generative AI" setting (must be Include; ask for a screenshot if no access), sitemap, llms.txt, speed, server-rendered content, text drawn only in canvas or WebGL, an LCP element that fades in from opacity 0, hreflang reciprocity on multilingual sites.
11. **Content gaps**: topics and pages the top 3 competitors have that this site lacks.

## Phase 3: Report

- Overall score out of 100 (sum of the 11 checks scaled, with check 1 weighted double)
- Where the business appears and where it does not
- The top 10 fixes ranked by impact and effort, each with the page it affects
- Save the report as `geo-report-YYYY-MM-DD.md` so the next audit can compare

## Phase 4: Fix (only after the user approves)

Write the files for the approved fixes: service pages, FAQ answers (for people and AI answers), JSON-LD schema, llms.txt, robots.txt changes and review-request message templates. Use the business's real services, city and prices.

Never publish anything. Never invent reviews, awards, numbers or facts about the business; mark unknowns as `TODO(client):`. Follow `docs/content.md` for all copy.
