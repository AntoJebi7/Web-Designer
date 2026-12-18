# Free performance, SEO/GEO, accessibility, analytics, QA and deployment tooling an agent can run automatically (Next.js marketing sites with heavy motion/3D), as of December 2026

Scope note: the playbook ALREADY has Lighthouse CI, Playwright + axe, eslint-plugin-jsx-a11y, Microsoft Clarity + track(), sitemap/robots/llms.txt/JSON-LD, Rich Results Test, PageSpeed Insights (manual), WAVE, Search Console regex, GEO audit skills. Everything below is what is MISSING, ranked by impact for an automated agent pipeline.

## Ranked list of what is missing (summary table for the report writer)

| Rank | Tool / method | What it adds | Free tier / licence | Agent interface | Build step |
|---|---|---|---|---|---|
| 1 | Hosting commercial-use guardrail (Cloudflare Pages / Netlify Free instead of Vercel Hobby for client sites) | Avoids a ToS violation on every paid client site | Vercel Hobby = personal/non-commercial only; Netlify Free allows commercial (300 credits/mo hard cap); Cloudflare Pages Free 500 builds/mo | `wrangler pages deploy`, `netlify deploy`, `vercel` CLIs | Deploy |
| 2 | Unlighthouse CI (`unlighthouse-ci`) | Lighthouse on EVERY URL (auto-discovered), single budget, exit code gate | Open source, free | `unlighthouse-ci --site URL --budget 80 --build-static` | Post-deploy preview QA |
| 3 | web-vitals `attribution` build + send to Clarity/analytics | Field INP/LCP/CLS with root-cause attribution (needed for GSAP/Lenis/R3F) | Open source | `import {onINP} from 'web-vitals/attribution'` | Code scaffold + monitoring |
| 4 | Next.js Bundle Analyzer (Turbopack, Next 16.1+) | Module graph of client/server bundles, finds 3D/animation bloat | Built into Next | `npx next analyze` | Pre-merge build check |
| 5 | Argos (or Lost Pixel OSS) visual regression | Screenshot diffs across pages/viewports, review UI | Argos Hobby: 5,000 screenshots/mo, commercial use included, single dev; Lost Pixel OSS (MIT per badge) | Playwright SDK / `npx lost-pixel` | PR/CI |
| 6 | Pa11y CI with sitemap | Whole-site a11y sweep (HTML_CodeSniffer/axe runners), threshold exit codes | Open source (LGPL) | `pa11y-ci --sitemap https://site/sitemap.xml --threshold N` | Post-deploy QA |
| 7 | PageSpeed Insights API (automated, not manual) | CrUX field data + Lighthouse lab via HTTP | Free with API key | `curl .../runPagespeed?url=...&key=` | Post-launch monitor |
| 8 | Bing Webmaster Tools AI Performance + IndexNow | Only first-party AI-citation report (Copilot); instant URL push to Bing/IndexNow engines | Free | IndexNow HTTP POST (≤10,000 URLs/post); BWT is UI | Launch + every content change |
| 9 | Search Console Generative AI performance report | Google's own AI Overviews/AI Mode visibility data | Free | UI (+ Search Console API for regular perf) | Post-launch monitoring |
| 10 | Cloudflare Turnstile | Invisible spam protection for forms | Free: unlimited challenges, 20 widgets, 10 hostnames/widget | Siteverify POST from server action | Forms |
| 11 | Resend | Transactional email from contact forms | Free: 3,000/mo, 100/day, 3 domains | REST/SDK | Forms |
| 12 | MDN HTTP Observatory | Security-header grade (CSP, HSTS, etc.) | MPL-2.0, free API | `npx @mdn/mdn-http-observatory host` or `POST /api/v2/scan?host=` | Pre-launch gate |
| 13 | Privacy-friendly analytics alongside Clarity | Cookieless page analytics | Umami Cloud Hobby 100K events/mo, 1 site; Vercel Web Analytics Hobby 50K events/mo (Hobby = non-commercial); PostHog 1M events/mo free | Script tag / npm | Scaffold |
| 14 | Mux (hero video) | Adaptive streaming for heavy hero video | Free: 100K delivery min/mo, 10 videos stored | REST API / `@mux/mux-player-react` | Asset pipeline |
| 15 | Partytown | Moves third-party scripts to a web worker (INP protection) | Open source (beta, "not guaranteed to work in every scenario") | `@qwik.dev/partytown` / Next `strategy="worker"` | Scaffold (selectively) |
| 16 | DPDP/GDPR consent layer | Legal requirement for non-essential cookies (Clarity, GA4) | n/a | CMP or custom banner | Scaffold |

## Performance with heavy motion/3D

### Takeaway
The playbook's Lighthouse CI tests a hand-listed set of URLs in the lab; it is missing whole-site scanning (Unlighthouse), field-data attribution for INP (web-vitals attribution build), automated CrUX checks (PSI API) and a bundle analyzer that now ships inside Next.js 16.1 (`next analyze`). For motion-heavy sites, Lenis should be driven from GSAP's ticker (one rAF loop) and third-party scripts kept off the main thread.

### Cited Findings
- Unlighthouse CI: "The `unlighthouse-ci` binary runs Lighthouse on every page of your site and fails your CI build if any score drops below a budget"; `npm install -g @unlighthouse/cli`; `unlighthouse-ci --site https://staging.example.com --budget 80`; exit code 1 = budget failed, 0 = passed; works in GitHub Actions/GitLab/any bash pipeline — [Unlighthouse CI docs](https://unlighthouse.dev/integrations/ci)
- Unlighthouse vs Google LHCI: LHCI needs a manual URL list and per-page budget config; Unlighthouse auto-discovers the entire site, single threshold, outputs interactive dashboard/JSON/CSV; `--build-static` generates a static HTML report; can upload to an existing LHCI server (`--reporter lighthouseServer`) — [Unlighthouse CI docs](https://unlighthouse.dev/integrations/ci)
- Unlighthouse uses system Chrome or downloads one to `~/.unlighthouse`; crawls sitemap, scans in parallel — [Unlighthouse CLI guide](https://unlighthouse.dev/guide/getting-started/installation)
- PageSpeed Insights API returns both CrUX real-user data and Lighthouse lab data; can be called without a key but "using one is recommended for consistent automation": `curl https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=https://web.dev/&key=yourAPIKey` — [PSI API Get Started](https://developers.google.com/speed/docs/insights/v5/get-started)
- Next.js Bundle Analyzer for Turbopack is "available in v16.1 and later", integrated with Turbopack's module graph, inspects server and client modules with import tracing; run `npx next analyze`. `@next/bundle-analyzer` remains the Webpack option — [Next.js docs: package bundling](https://nextjs.org/docs/app/guides/package-bundling)
- web-vitals library: the "attribution" build adds diagnostic info to each metric to identify root cause; ~1.5 KB brotli larger; import from `web-vitals/attribution` (`onLCP`, `onINP`, `onCLS`) — [GoogleChrome/web-vitals README](https://github.com/GoogleChrome/web-vitals)
- Lenis README: built to drive "WebGL scroll scenes, GSAP ScrollTrigger, and parallax off one loop"; recommended GSAP sync is `gsap.ticker.add((time)=>lenis.raf(time*1000))` and `gsap.ticker.lagSmoothing(0)` (single rAF loop, no double loop) — [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis)
- INP: any task >50 ms during an interaction is a long task that blocks paint; split long tasks and yield to the main thread (e.g., `scheduler.yield`) — [Serpify INP checklist](https://serpifyhq.com/en/blog/fixing-inp-event-handler-checklist) (secondary); React-specific: measure with web-vitals, fix with `useTransition`, `scheduler.yield` — [Tekraze](https://tekraze.com/improve-inp-react/) (secondary)
- Third-party scripts (chat widgets, pixels, pop-ups) are "the usual cause of a poor INP score" — [Orbilon Tech](https://orbilontech.com/third-party-scripts-slow-inp/) (secondary)
- Partytown relocates resource-intensive third-party scripts into a web worker, off the main thread; README warns it "is not guaranteed to work in every scenario" (see its FAQ/Trade-offs) — [QwikDev/partytown](https://github.com/QwikDev/partytown)
- Mux free plan: no credit card, 100K free monthly delivery minutes, up to 10 videos stored, on-demand only — [Mux pricing](https://www.mux.com/pricing)
- Vercel Hobby includes only 5,000 image transformations/month (relevant for `next/image` on image-heavy sites) — [Vercel Hobby plan](https://vercel.com/docs/plans/hobby)

### Inferences
- Recommended pipeline step order: `next analyze` (budget the 3D/animation chunks) → deploy preview → `unlighthouse-ci --budget` (whole site) → `pa11y-ci --sitemap` → Argos screenshots → after launch, scheduled PSI API calls per key URL for CrUX field data.
- For R3F/GSAP sites: lazy-load the Canvas (dynamic import, `ssr:false`), drive Lenis from the GSAP ticker, wrap expensive state updates in `startTransition`, and report `web-vitals/attribution` INP into Clarity custom tags or analytics so the agent can see which interaction is slow.
- Because Vercel Hobby only gives 5K image transforms, pre-optimising images at build time with sharp (AVIF/WebP) and serving static assets is safer than relying on runtime optimisation, especially on non-Vercel hosts.
- Mux free (10 videos) is enough for one hero video per client site; otherwise ship self-encoded H.264+AV1/VP9 MP4/WebM with a poster image.

### Gaps
- WebPageTest free tier: the pricing page returned 404 and search found no reliable current figures; free-plan limits and API access as of Dec 2026 are unverified.
- PSI API daily quota numbers were not stated on the fetched page; not verified.
- No primary source fetched for sharp/AVIF settings, ffmpeg hero-video presets, glyphhanger/fonttools subsetting, or R3F `frameloop="demand"`; these are well-known tools but were not re-verified this session.
- No authoritative (web.dev/Chrome) source fetched specifically on INP with GSAP/Lenis/R3F; guidance above combines Lenis README with secondary INP articles.

## Visual regression and screenshot QA

### Takeaway
Argos is the best free hosted option (5,000 screenshots/month, commercial use included for an individual developer, Playwright integration); Chromatic's free tier is also 5,000 snapshots but Chrome-only and Storybook-centric. Lost Pixel is the open-source self-hosted alternative that can consume Playwright screenshots.

### Cited Findings
- Argos Hobby plan: $0 forever, up to 5,000 screenshots/month, for an individual developer; Pro $100/mo flat for 35,000 — [Argos pricing](https://argos-ci.com/pricing)
- Argos (vendor blog, Oct 2026): Hobby "commercial use included"; Chromatic free 5,000 snapshots/mo (Chrome only); Percy free 5,000 screenshots/mo; Chromatic Starter $179/mo — [Argos blog: visual testing pricing 2026](https://argos-ci.com/blog/visual-testing-pricing) (vendor-authored comparison, treat as biased)
- Chromatic Free: $0/month, 5,000 billed snapshots ("equivalent to 25k turbosnaps"), no credit card; free for open source on request — [Chromatic pricing](https://www.chromatic.com/pricing)
- Lost Pixel: "open-source visual regression testing tool" for Storybook, Ladle stories and application pages; "Custom shots" mode accepts a directory of images, "best suitable for custom Cypress/Playwright integrations"; positioned as OSS alternative to Percy/Chromatic/Applitools — [lost-pixel README](https://github.com/lost-pixel/lost-pixel)

### Inferences
- For an agent with no Storybook, Argos + Playwright (`@argos-ci/playwright`) is the lowest-friction choice; for zero-vendor, use Playwright `toHaveScreenshot()` baselines committed to the repo, then Lost Pixel for review UI.
- For animation-heavy pages, screenshots must be taken with `prefers-reduced-motion: reduce` emulated or with animations paused, or diffs will be flaky.

### Gaps
- BackstopJS current maintenance status was not checked.
- Argos Hobby "single developer" restriction vs agency use was not clarified on the primary pricing page beyond "for an individual developer".

## Accessibility beyond axe

### Takeaway
Add Pa11y CI with `--sitemap` for whole-site sweeps and threshold-based exit codes; add reduced-motion emulation tests in Playwright. APCA remains a WCAG 3 draft, so WCAG 2.2 AA contrast ratios remain the legal baseline.

### Cited Findings
- Pa11y CI: accessibility test runner for CI, tests a list of URLs or a sitemap: `pa11y-ci --sitemap https://example.com/sitemap.xml`; options `--sitemap-exclude`, `--threshold`; exit codes 0 pass / 1 technical fault / 2 failures reached threshold; by default only errors are reported (warnings/notices opt-in) — [pa11y-ci README](https://github.com/pa11y/pa11y-ci)
- Cloudflare Turnstile states WCAG 2.2 AAA compliance on all plans (relevant to accessible forms vs CAPTCHAs) — [Turnstile plans](https://developers.cloudflare.com/turnstile/plans/)

### Inferences
- Playwright can emulate `reducedMotion: 'reduce'` per context; the agent should run the a11y suite twice (motion on/off) and assert that GSAP/Lenis/R3F respect it (e.g., via `gsap.matchMedia()`), since heavy motion sites are the most likely to violate WCAG 2.3.3 / 2.2.2.

### Gaps
- WCAG 2.2 new criteria (2.4.11 Focus Not Obscured, 2.5.7 Dragging Movements, 2.5.8 Target Size Minimum 24×24, 3.2.6 Consistent Help, 3.3.7 Redundant Entry, 3.3.8 Accessible Authentication) are from prior knowledge and were not re-fetched from W3C this session — verify at https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/.
- APCA status (WCAG 3 draft, not normative) not re-verified this session.

## SEO/GEO in 2026

### Takeaway
Google's official guide (2026) says llms.txt and "special" AI markup are ignored by Google Search, structured data is not required for AI features (but still useful for rich results), and visibility should be measured in Search Console's Generative AI performance report. Bing Webmaster Tools' AI Performance report is the only first-party AI-citation dashboard (Copilot), and IndexNow is the free instant-indexing protocol.

### Cited Findings
- Google: "You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search (including its generative AI capabilities), as Google Search itself doesn't use them." Creating llms.txt "will neither harm nor help your site's visibility or rankings in Google Search, as Google Search ignores them." — [Google Search Central: Optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- Google: no need to "chunk" content; "Structured data isn't required for generative AI search, and there's no special schema.org markup you need to add", but keep using it for rich-result eligibility — [same guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- Google: monitor with the Search Console "Generative AI performance report" and "Insights report"; review the "agent-friendly website best practices" guide (web.dev/articles/ai-agent-site-ux) for browser agents; semantic HTML helps agents and screen readers — [same guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- llms.txt adoption is concentrated in developer docs; adoption "is not proof of crawler support or measurable visibility gains"; robots.txt, sitemaps and source quality are higher priority — [NinjaStudio](https://ninjastudio.ai/blog/do-you-need-llms-txt-file) (secondary)
- Bing Webmaster Tools AI Performance report: free for verified site owners; shows which pages are cited in Copilot/Bing AI summaries, total citations and grounding queries; described as the only dedicated AI-citation tool from a major search platform — [DigitalCLT](https://digitalclt.com/blog/seo-blogs/how-to-use-bings-ai-performance-report-for-better-visibility/); [Cadence SEO](https://www.cadenceseo.com/blog/bings-new-ai-performance-tool-review-what-it-means-for-ai-visibility-and-seo-strategy/) (secondary; Microsoft primary post not fetched)
- IndexNow: up to 10,000 URLs per POST (JSON with host, key, urlList); ownership proven by hosting a UTF-8 key file (8–128 hex-ish chars) at site root; HTTP 200 on success — [IndexNow documentation](https://www.indexnow.org/documentation)

### Inferences
- Keep llms.txt (cheap, harmless) but stop presenting it as a ranking lever; the playbook should prioritise: crawlable SSR HTML (critical for 3D/animated sites where text may be in canvas), Organization/LocalBusiness/Product JSON-LD for rich results, FAQ content for people and AI answers (no FAQ rich result since 7 May 2026; see growth_search_ai_visibility.md), consistent NAP + sameAs entity links, and IndexNow ping on every deploy.
- A post-deploy script can compute changed URLs from the sitemap diff and POST them to `https://api.indexnow.org/indexnow` with the key file in `public/`.
- Add "Verify in Bing Webmaster Tools (import from Search Console)" to the launch checklist so AI-citation data exists for the client.
- `next/og` (ImageResponse) for OG images and `app/sitemap.ts` over next-sitemap are standard App Router practice, but not re-verified this session.

### Gaps
- No free tool with an API was found that reliably tracks citations in ChatGPT/Perplexity/Gemini; most AI-visibility trackers are paid. Not researched in depth.
- Microsoft's own announcement of the AI Performance report was not fetched; date and exact metrics rely on secondary sources.
- next-sitemap vs app/sitemap and next/og were not fetched from Next.js docs this session.

## Analytics alongside Clarity and consent

### Takeaway
Free cookieless options: Umami Cloud Hobby (100K events/mo, 1 site), PostHog (1M events/mo free), Vercel Web Analytics (50K events/mo on Hobby, which is non-commercial). India's DPDP Rules were notified 13 Nov 2025 with phased commencement; the main consent/notice obligations start 13 May 2027, so consent banners for Clarity/GA4 should be built now.

### Cited Findings
- Umami Cloud Hobby: $0, up to 100K events/month, 1 website, 6-month retention, community support; Pro $20/mo for 1M events, 20 sites, API and MCP access — [Umami pricing](https://umami.is/pricing)
- PostHog free: "No credit card, not a trial", full monthly free tier on every product, unlimited team members, 1 project, 1-year retention, usage stops at free limits — [PostHog pricing](https://posthog.com/pricing); first 1M events/month free — [CostCompass](https://costcompass.cc/guides/posthog-cost-tracking/) (secondary)
- Vercel Web Analytics Hobby: 50,000 events/month included, cannot buy more; collection pauses at limit; custom events not available on Hobby — [Vercel Analytics limits](https://vercel.com/docs/analytics/limits-and-pricing); Speed Insights Hobby: 10,000 events over last 30 days — [Vercel Hobby](https://vercel.com/docs/plans/hobby)
- DPDP Rules 2025 notified 13 Nov 2025; enforced in phases over 18 months — [Gadgets360](https://www.gadgets360.com/internet/news/government-notifies-digital-personal-data-protection-dpdp-rules-2025-rti-act-amended-9635142); Rule 4 (Consent Managers) commences 13 Nov 2026, Rules 3 and 5–16, 22, 23 on 13 May 2027 — [MyConsent+](https://myconsentplus.com/learn/dpdp-removal-of-difficulties-order-2026/) (secondary)
- DPDP requires notice before collection, clear affirmative consent, and withdrawal — [Clym](https://www.clym.io/blog/india-dpdpa-2025-rules-explained); explicit consent before non-essential cookies — [CorpoTech Legal](https://corpotechlegal.com/dpdp-act-and-cookie-policy-on-websites/) (secondary legal commentary)

### Inferences
- Default stack: Clarity (heatmaps/replay, needs consent in EU/India) + Umami Cloud (cookieless, per-site free) — one Umami Hobby account per client since Hobby is 1 website. GA4 only if the client runs Google Ads.
- Vercel Analytics is not an option for commercial client sites on Hobby (see Deploy).

### Gaps
- EU ePrivacy/GDPR position on cookieless analytics (consent exemption) not researched with primary sources.
- Plausible Community Edition licence/self-host details not fetched.

## Deploy, forms and security headers

### Takeaway
Vercel Hobby is contractually restricted to "personal or non-commercial use", so client sites need Vercel Pro, Netlify Free (commercial allowed, 300 credits/mo hard cap) or Cloudflare Pages Free. Use Resend Free (3,000 emails/mo, 100/day) + Cloudflare Turnstile (free, unlimited verifications) for forms, and MDN HTTP Observatory (CLI/API) as a security-header gate.

### Cited Findings
- Vercel Terms: "You shall only use the Services under a Hobby plan for your personal or non-commercial use." Vercel may disable/remove Hobby deployments without notice — [Vercel Terms of Service](https://vercel.com/legal/terms)
- Vercel Hobby limits: 100 GB fast data transfer, 1M CDN requests, 1M function invocations, 4 CPU-hrs active CPU, 5K image transformations/mo; a Hobby team exceeding limits can be paused and "doesn't resume on its own" — [Vercel Hobby](https://vercel.com/docs/plans/hobby); [Vercel fair use](https://vercel.com/docs/limits/fair-use-guidelines)
- Netlify Free: "you can deploy commercial projects, personal sites…", no credit card — [Netlify blog: Introducing Free plan](https://www.netlify.com/blog/introducing-netlify-free-plan/); Free = 300 credits/month hard limit, no auto-recharge — [Netlify docs: credit-based plans](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans/); ~15 credits per production deploy, 20 credits per GB bandwidth, projects pause when exhausted (≈20 deploys or 15 GB) — [Justin McKelvey, Dec 2026](https://justinmckelvey.com/blog/netlify-pricing) (secondary)
- Cloudflare Pages Free: 1 concurrent build, 500 builds/month, 20-min build timeout, 100 custom domains/project, 20,000 files, 25 MiB max asset, 100 `_headers` rules, 2,100 redirects, 100 projects/account; Functions count against Workers limits — [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/)
- Resend Free: $0, 3,000 emails/month (100/day), 3 domains; Pro $20 for 50,000/mo, no daily limit; API rate limit is the same on every plan — [Resend pricing](https://resend.com/pricing)
- Cloudflare Turnstile Free: unlimited challenges/verification requests, up to 20 widgets, 10 hostnames per widget, 7-day analytics, Cloudflare branding — [Turnstile plans](https://developers.cloudflare.com/turnstile/plans/); server validates token via Siteverify API — [Vercel KB: BotID vs Turnstile](https://vercel.com/kb/guide/vercel-botid-vs-cloudflare-turnstile)
- Vercel BotID Basic is free on all plans (alternative to Turnstile when on Vercel) — [Vercel KB](https://vercel.com/kb/guide/vercel-botid-vs-cloudflare-turnstile)
- MDN HTTP Observatory: `npx @mdn/mdn-http-observatory mdn.dev` CLI; JSON API `POST https://observatory-api.mdn.mozilla.net/api/v2/scan?host=<host>` for CI, rate-limited to one scan per host per minute (cached result returned otherwise); MPL-2.0 — [mdn/mdn-http-observatory](https://github.com/mdn/mdn-http-observatory)

### Inferences
- Agent rule: if the site is for a paying client, never deploy to Vercel Hobby; default to Cloudflare Pages (static export or `@opennextjs/cloudflare`) or Netlify Free, or bill the client for Vercel Pro.
- Resend's 100/day cap is fine for contact forms; one Resend account with 3 domains covers only 3 clients — use separate accounts or Pro for agencies.
- Security headers: generate CSP/HSTS/Referrer-Policy/Permissions-Policy in `next.config` `headers()` (or `_headers` on Cloudflare/Netlify), then gate deploy on `npx @mdn/mdn-http-observatory <host>` grade.

### Gaps
- Cloudflare Pages/Workers terms on commercial use for Free were not fetched (no restriction found in limits page). Cloudflare's current recommendation of Workers static assets vs Pages for Next.js was not checked.
- securityheaders.com current status/API not checked.
