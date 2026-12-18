# References, light reverse engineering and business data scraping for the Web Designer Brain (Dec 2026)

Scope: free and open-source ways for Claude Code to (a) find the best current reference sites for a business category, (b) study how those sites get their effects and (c) collect the business's own facts, images and video, all feeding an original award-level Next.js + Tailwind + GSAP + Lenis + R3F site.

Verification: licences, stars and last push dates were read from the GitHub API on 2026-12-18. Gallery endpoints were probed with curl the same day. Model and API terms were read on their primary pages (Hugging Face model card, Google Maps Platform pricing, Brandfetch pricing, Codrops licence page). Anything marked "unverified" was not confirmed on a primary page.

Already in the playbook (not repeated in depth): Firecrawl hosted MCP, MotionSites MCP and skill, Playwright, Chrome DevTools MCP (being added), reverse-engineer-anything skill.

---

## 0. Headline findings

1. **Awwwards is scrape-friendly through path-based tag pages, not query strings.** `robots.txt` disallows `/websites/?`, `/search-websites` and `/inspiration/search`, but `/websites/webgl/`, `/websites/3d/`, `/websites/three-js/`, `/websites/gsap/`, `/websites/hotel-restaurant/` and `/websites/food-drink/` all return 200 and are allowed. Every `/sites/<slug>` detail page links its own category and technology tags, so an agent can intersect "category" with "WebGL or 3D" without any query filter. Tested: Firecrawl `links` on a restaurant listing returned about 70 `/sites/` entries with their live URLs in one call.
2. **Curated (curated.design) is already reachable as typed data** through Firecrawl's Alexandria provider `curated-design` (list_sites by industry, list_shelf_sites by style or tag, get_site with live URL, preview image and video). No scraping needed.
3. **One Page Love MCP is announced but not installable yet** (onepagelove.com/claude says "in active development"). Its RSS feed at `https://onepagelove.com/feed` is live (application/rss+xml).
4. **Codrops has a real API**: RSS at `/codrops/feed/` and the WordPress REST API (`/codrops/wp-json/wp/v2/posts?search=three.js`) both return 200. Demos are MIT (verified on tympanus.net/codrops/licensing). Caution: Codrops pages carry `robots: noai, noimageai`, so read the MIT demo repos on GitHub (github.com/codrops) for technique rather than ingesting article pages.
5. **Wappalyzer itself is gone from GitHub** (AliasIO/wappalyzer returns 404 since it went closed in 2023). The maintained fingerprint set is `enthec/webappanalyzer` (GPL-3.0, pushed 2026-12-15). For our stack a 20 line in-page probe through Chrome DevTools MCP is more accurate than any fingerprint list (section 2.1).
6. **The best timing data for GSAP sites comes from GSAP itself**: if `window.gsap` is exposed, `gsap.globalTimeline.getChildren()` and `ScrollTrigger.getAll()` dump every tween's duration, ease and scroll start and end. CDP's Animation domain only sees CSS and WAAPI animations, not rAF-driven GSAP or WebGL.
7. **BRIA RMBG 2.0 is CC BY-NC 4.0 (non-commercial)**, verified on its model card. Use rembg with `birefnet-general` (BiRefNet is MIT) or BEN2 (MIT) instead. Do not ship imgly background-removal-js (AGPL-3.0) in a client bundle.
8. **Google Maps Platform no longer has the USD 200 monthly credit** (replaced March 2025). Places API (New) now gives per-SKU free caps: 10,000 calls a month for Essentials SKUs, 5,000 for Pro (Place Details Pro, Nearby Search Pro), 1,000 for Enterprise. Scraping Google Maps listings breaks the Maps Platform terms; use the API.
9. **Instagram and Facebook prohibit automated collection without permission.** The only clean routes to a business's social media are: the owner exports or shares it, or the owner connects the Instagram Graph API. yt-dlp and gallery-dl are fine tools (Unlicense and GPL-2.0) but the content belongs to its creators.
10. **Firecrawl `branding` format** (already available through the hosted MCP) returns logo, palette, fonts, spacing and button styles from one page. That beats Brandfetch's free tier (100 one-time brand fetches) for our use.

---

## 1. Reference discovery: galleries ranked for automatic use

| Rank | Source | Machine access (probed 2026-12-18) | Category filter | 3D/WebGL filter | Notes and cautions |
|---|---|---|---|---|---|
| 1 | **Awwwards** awwwards.com | HTML, server rendered, Firecrawl `links` works. Sitemap at `/sitemap.xml`. Blog feed only | Path tags: `/websites/hotel-restaurant/`, `/websites/food-drink/`, `/websites/architecture/`, `/websites/fashion/`, `/websites/e-commerce/` etc | Path tags: `/websites/webgl/`, `/websites/3d/`, `/websites/three-js/`, `/websites/gsap-animation/`, `/websites/scrolling/`, `/websites/transitions/`. Collections: `/awwwards/collections/webgl/` | Respect robots: no `/websites/?...`, no `/search-websites`, no `/elements/*`. Titles carry award level ("Awwwards SOTD", "Honorable Mention", "Nominee"), useful as a score. Screenshots and submissions are the studios' copyright: study only |
| 2 | **Curated** curated.design | Firecrawl Alexandria provider `curated-design` (typed records, includes video previews) | `list_sites` with `category` from `list_filters` | `list_shelf_sites` by style or tag slug | Some sections are Pro-only (`locked: true`) |
| 3 | **Codrops** tympanus.net/codrops | RSS `/codrops/feed/`, WP REST `/codrops/wp-json/wp/v2/posts?search=` (200 JSON) | Not business categories; technique categories | Search "three.js", "WebGL", "WebGPU", "shader", "GSAP" | Demos MIT. Pages say `noai, noimageai`: clone the MIT GitHub repos instead of scraping articles |
| 4 | **Godly** godly.website | SPA (Vite build); `rss.xml` returns HTML, so no feed. Use Playwright or Firecrawl with `waitFor` | Tag pages in the UI | Strong on motion and WebGL picks | Videos are hosted by Godly; study only |
| 5 | **One Page Love** onepagelove.com | RSS `/feed` works. MCP announced, not yet installable (onepagelove.com/claude) | Category pages (restaurant, hotel, app, portfolio) | Weak on 3D | Recheck the MCP page monthly; when it ships add it to the playbook |
| 6 | **Lapa Ninja** lapa.ninja | HTML category pages (`/category/<slug>/page/N/`), `/feed/` returns 404 | Many categories incl food, real estate, creative | Weak | Landing page focus |
| 7 | **Land-book** land-book.com | HTML (`/design/<category>`), `/rss` 404 | Yes | Weak | Same |
| 8 | **SiteInspire** siteinspire.com | Returned 429 to plain curl (rate limited) | Yes, good taxonomy | Weak | Throttle hard or skip |
| 9 | **recent.design** | HTML 200, no feed found | Limited | Some motion | Small curated set |
| 10 | **three.js homepage grid** threejs.org | No JSON feed (`/files/projects.json` 404); parse homepage links | No | Everything is three.js | Good for pure 3D ambition, few business sites |
| 11 | **R3F examples** r3f.docs.pmnd.rs/getting-started/examples and **pmndrs/examples** (MIT) | HTML + GitHub repo | No | All R3F | Code is MIT and directly learnable (section 5) |
| 12 | **Spline community** community.spline.design | HTML 200 | No | 3D scenes | Remix licences vary per file: check each file's terms before use; never assume commercial rights (unverified per file) |
| 13 | **Unicorn Studio community** | `unicorn.studio/community` returned 404 on 2026-12-18; find the current path from the app | No | WebGL effects | Unverified; treat as inspiration only |
| 14 | **webgpu.com/showcase** | HTML 200 | No | WebGPU | Forward-looking techniques |

### 1.1 Automatic "top 5 restaurant 3D" recipe (no paid API)

1. **Category pool.** Firecrawl scrape (`formats: ["links"]`) of `https://www.awwwards.com/websites/hotel-restaurant/` and `/websites/food-drink/` plus `?page=2..4` (allowed: robots only blocks the bare `/websites/?` prefix). Keep `/sites/<slug>` links and their adjacent external live URL.
2. **Technology pool.** Same scrape for `/websites/webgl/`, `/websites/3d/`, `/websites/three-js/`, `/websites/gsap-animation/`. Intersect slugs. If the intersection is under 5, fetch each category candidate's `/sites/<slug>` page and keep those whose tag links include `websites/webgl/`, `websites/3d/` or `websites/three-js/`.
3. **Widen when thin.** Add Curated (`curated-design/list_sites` with the closest industry), `firecrawl_search` for `site:awwwards.com/sites restaurant webgl`, Godly via Playwright, and Codrops WP API hits for the technique you want (for example "menu hover distortion").
4. **Score.** Award level from the page title (SOTD 3, Honourable Mention 2, Nominee 1), recency (date in the H2, for example "Nominee - Oct 17, 2025"), presence of a canvas, and a live-site health check.
5. **Health check each live URL with Playwright**: 200 status, `document.querySelector('canvas')`, LCP under 4 s on a throttled run, no console errors flood, mobile viewport renders (sites that break on mobile get dropped because our output must be mobile-first).
6. **Output** a `references.json` with url, award, tags, detected stack (section 2.1), desktop and mobile screenshots and a 10 s scroll video per site. Keep 5.

---

## 2. Reverse engineering: tools and techniques (study, never copy)

### 2.1 Stack detection

| Rank | Tool | Repo / URL | Licence (verified) | What it gives | Usage | Cautions |
|---|---|---|---|---|---|---|
| 1 | **In-page probe via Chrome DevTools MCP `evaluate_script`** (or Playwright `page.evaluate`) | n/a | n/a | Exact versions of the libraries we care about | See snippet below | Runs the target's JS in a real browser: use a throwaway profile |
| 2 | **projectdiscovery/wappalyzergo** | github.com/projectdiscovery/wappalyzergo | MIT, 1.1k stars, pushed 2026-12-17 | Fast header and HTML fingerprinting (Go library, used by httpx) | `httpx -u https://site -td -json` (httpx bundles it) | Static only: misses libraries bundled into chunks |
| 3 | **enthec/webappanalyzer** | github.com/enthec/webappanalyzer | GPL-3.0, 630 stars, pushed 2026-12-15 | The maintained community copy of the Wappalyzer fingerprint JSON | Use its `src/technologies/*.json` with any engine | GPL applies if you redistribute a modified fingerprint set; using it internally is fine |
| 4 | **s0md3v/wappalyzer-next** | github.com/s0md3v/wappalyzer-next | GPL-3.0, 430 stars, pushed 2026-12-13 | Python CLI that drives a real browser with Wappalyzer fingerprints | `pip install wappalyzer` then `wappalyzer -i https://site --scan-type full` | GPL; heavier |

Probe snippet (run after load and after a scroll):

```js
({
  gsap: window.gsap?.version,
  scrollTrigger: !!window.ScrollTrigger,
  three: window.__THREE__ ?? window.THREE?.REVISION,   // three.js sets window.__THREE__ on import
  threeCanvas: document.querySelector('canvas[data-engine]')?.dataset.engine, // three.js r15x+ stamps its renderer canvas
  lenis: !!window.lenis || document.documentElement.classList.contains('lenis'),
  locomotive: document.documentElement.classList.contains('has-scroll-smooth'),
  spline: !!document.querySelector('spline-viewer') || [...document.scripts].some(s => s.src.includes('splinetool')),
  unicorn: !!window.UnicornStudio,
  next: !!window.__NEXT_DATA__ || !!document.querySelector('script[src*="/_next/"]'),
  nuxt: !!window.__NUXT__, webflow: !!document.documentElement.dataset.wfSite,
  framer: !!document.querySelector('[data-framer-name]'),
  webgl2: !!document.createElement('canvas').getContext('webgl2'),
  canvases: [...document.querySelectorAll('canvas')].map(c => [c.width, c.height])
})
```

### 2.2 Motion and frame analysis

| Rank | Tool / technique | Licence | What it gives | Usage line | Cautions |
|---|---|---|---|---|---|
| 1 | **GSAP introspection** | n/a | Every live tween's targets, duration, ease, delay; every ScrollTrigger's trigger, start, end, scrub, pin | `gsap.globalTimeline.getChildren(true,true,false).map(t=>({d:t.duration(),e:t.vars.ease,del:t.delay()}))` and `ScrollTrigger.getAll().map(s=>({t:s.trigger?.className,start:s.start,end:s.end,scrub:s.vars.scrub,pin:!!s.pin}))` | Only works when gsap is on `window` (common on Webflow and many custom sites; bundled sites may hide it) |
| 2 | **Chrome DevTools MCP** github.com/ChromeDevTools/chrome-devtools-mcp | BSD-3-Clause, 63.9k stars, pushed 2026-12-17 | Performance traces with insights (LCP, INP, long tasks), network list, screenshots, `evaluate_script`, CPU and network emulation | `claude mcp add chrome-devtools -- npx chrome-devtools-mcp@latest` then tools `performance_start_trace`, `performance_analyze_insight`, `list_network_requests`, `take_screenshot`, `emulate` | Trace files can be large; summarise inside the tool |
| 3 | **Playwright video + scripted scroll** github.com/microsoft/playwright | Apache-2.0, 102.8k stars | Frame-accurate recordings of scroll choreography at desktop and mobile sizes | `browser.newContext({ recordVideo: { dir: 'refs/vid', size: { width: 1440, height: 900 } } })`, then loop `page.mouse.wheel(0, 120)` with `waitForTimeout(16)`; repeat with `devices['iPhone 15']` | Smooth-scroll libraries (Lenis) need wheel events, not `window.scrollTo` |
| 4 | **CDP Animation domain** (via Playwright `context.newCDPSession(page)`) | n/a | Start time, duration, delay, easing and keyframes of CSS transitions, CSS animations and WAAPI | `await cdp.send('Animation.enable'); cdp.on('Animation.animationStarted', e => log(e.animation))` | Blind to rAF and WebGL motion |
| 5 | **Spector.js** github.com/BabylonJS/Spector.js | MIT, 1.6k stars, pushed 2026-12-07 | Full capture of one WebGL frame: draw calls, shaders (GLSL source), textures, render targets, state | Inject `https://cdn.jsdelivr.net/npm/spectorjs/dist/spector.bundle.js`, then `const s=new SPECTOR.Spector(); s.onCapture.add(c=>save(JSON.stringify(c))); s.captureCanvas(document.querySelector('canvas'))` | Shader source is the author's code: read to learn the technique (for example "fbm noise + displacement"), then write your own |
| 6 | **Lighthouse / Unlighthouse** GoogleChrome/lighthouse, harlan-zw/unlighthouse | Apache-2.0 / MIT | Budget reality check for the reference (weight, LCP, TBT) | `npx unlighthouse --site https://ref.example` | Reference sites are often heavy: do not inherit their weight |

### 2.3 Source maps

| Tool | Licence | Use | Caution |
|---|---|---|---|
| **denandz/sourcemapper** github.com/denandz/sourcemapper | BSD-3-Clause, 1.5k stars, pushed 2026-07-24 | `sourcemapper -url https://site/_next/static/chunks/app.js.map -output refs/src` rebuilds the original tree when a site publicly ships `.map` files | Exposed maps are an accident by the site owner. Reading them to understand structure is research; copying code is infringement. Never commit recovered source to our repo |
| **mozilla/source-map** | BSD-3-Clause (NOASSERTION on GitHub; licence file is BSD) | Programmatic lookups | Same |
| unwebpack-sourcemap | MIT, archived 2022 | Do not use (archived) | |

Quick check: `curl -sI https://site/_next/static/chunks/main.js.map` (200 means maps are public).

### 2.4 "Website to code" cloners (use as study aids only)

| Rank | Project | Licence | Stars / push | What it gives | Usage | Caution |
|---|---|---|---|---|---|---|
| 1 | **JCodesMore/ai-website-cloner-template** | MIT | 41.3k / 2026-12-18 | Agent template that rebuilds a site in Next.js from a URL | Clone and run with Claude Code per README | Output is a derivative of someone else's design and copy: use only to understand section structure, then discard |
| 2 | **abi/screenshot-to-code** | MIT | 81.8k / 2026-11-15 | Screenshot or video to HTML/Tailwind/React | Docker compose per README | Same |
| 3 | **firecrawl/open-lovable** | MIT | 29.1k / 2026-10-09 | Scrape a URL with Firecrawl and rebuild as React | Needs Firecrawl key | Same |
| 4 | **onlook-dev/onlook** | Apache-2.0 | 28.4k / 2026-12-18 | Visual editor for Next.js + Tailwind (edit our own build visually) | `bunx onlook` per README | Not a cloner; useful for our own polish passes |
| n/a | same.new | Closed commercial | | Hosted cloner | Not open source; skip |
| n/a | tldraw/make-real | Archived 2026 | | | Skip |

### 2.5 Fair use line for the agent (write this into the playbook)

Allowed: reading public pages; measuring timings, eases, durations, section order, grid and type scale; detecting libraries; capturing a frame to learn which technique produces an effect; noting "hero is a pinned 3 stage scroll with a displacement shader on the dish photo". Producing a written "technique brief" from all of that.

Not allowed: copying any image, video, 3D model, font file, shader source, JS or CSS, or copy text; reproducing a distinctive layout pixel for pixel; using recovered source maps as code; shipping cloner output; hotlinking a reference's assets. Copyright protects expression (code, assets, copy, distinctive arrangement), not ideas or techniques, and site terms (Awwwards, Godly) cover their own screenshots and videos too.

Rule of thumb for the agent: every reference produces a technique brief in our own words, and the build is written from that brief with our own assets. If a section of our build can be overlaid on the reference and matches, redo it.

---

## 3. Scraping the business's own data

### 3.1 Crawlers and extractors (ranked)

| Rank | Tool | Repo | Licence (verified) | What it gives | Usage line | Cautions |
|---|---|---|---|---|---|---|
| 1 | **Firecrawl** (hosted MCP already; self-host option) | github.com/firecrawl/firecrawl, MCP github.com/firecrawl/firecrawl-mcp-server | Core AGPL-3.0 (221.5k stars); MCP server MIT | Markdown, links, images, screenshots, `branding`, JSON extraction, crawl and map | Hosted: `firecrawl_scrape {url, formats:["markdown","images","branding","links"]}`. Self-host: `docker compose up` in the repo | AGPL only bites if you modify and offer Firecrawl itself as a network service; running it for our own pipeline is fine |
| 2 | **Crawlee** (JS and Python) | github.com/apify/crawlee, github.com/apify/crawlee-python | Apache-2.0 (26.8k and 9.7k stars) | Robust crawling with Playwright, queueing, retries, session rotation, storage | `npx crawlee create my-crawler` then a `PlaywrightCrawler` with `enqueueLinks({ strategy: 'same-domain' })` | Respect robots and rate limits |
| 3 | **Crawl4AI** | github.com/unclecode/crawl4ai | Apache-2.0 (89.1k stars, pushed 2026-12-16) | LLM-ready markdown, adaptive crawling, free self-hosted Firecrawl alternative | `pip install crawl4ai && crawl4ai-setup` then `crwl https://site -o markdown` | Same |
| 4 | **Scrapling** | github.com/D4Vinci/Scrapling | BSD-3-Clause (109.8k stars, pushed 2026-12-17) | Adaptive selectors that survive layout changes, fast static and browser fetchers, MCP mode | `pip install "scrapling[all]"` then `scrapling extract get https://site out.md` | Its stealth fetchers exist to evade bot protection: do not use them against sites that block us; the business's own site should not need them |
| 5 | **Playwright** | github.com/microsoft/playwright | Apache-2.0 | Full control for JS-heavy business sites, screenshots, video | `npx playwright codegen https://site` | None beyond site terms |
| 6 | **Scrapy** | github.com/scrapy/scrapy | BSD-3-Clause (65.9k) | Classic high-throughput crawling | `scrapy startproject biz` | Overkill for one business |
| 7 | **trafilatura** | github.com/adbar/trafilatura | Apache-2.0 (7.4k, pushed 2026-12-15) | Clean main text, metadata and dates from pages (blog posts, about pages) | `pip install trafilatura && trafilatura -u https://site/about --markdown` | None |
| 8 | **extruct** | github.com/scrapinghub/extruct | BSD-3-Clause (1.0k, pushed 2026-10-15) | JSON-LD, Microdata, RDFa and Open Graph: often holds the business's address, hours, menu, prices, `sameAs` social links | `pip install extruct` then `python -m extruct https://site` | None |
| 9 | **metascraper** | github.com/microlinkhq/metascraper | MIT (2.8k) | Normalised title, description, logo, image, publisher from any URL (Node) | `npm i metascraper metascraper-logo metascraper-image` | None |
| 10 | **mishushakov/llm-scraper** | MIT (7.0k) | Schema-driven LLM extraction on Playwright pages (Zod) | `npm i llm-scraper` | LLM cost |

Recommended order for one business: Firecrawl `map` then `scrape` the top pages with `markdown`, `images` and `branding`; extruct for JSON-LD (it often gives the `sameAs` list of official social profiles, which is the safest way to find them); trafilatura for long text; Crawlee only if the site is large.

### 3.2 Maps, listings and social

| Source | Route | Free tier / limits (verified) | Terms caution |
|---|---|---|---|
| **Google Places API (New)** | `POST https://places.googleapis.com/v1/places:searchText` with `X-Goog-FieldMask`, then Place Details | Since March 2025 the USD 200 credit is gone; free caps per SKU per month: Essentials 10,000, Pro 5,000 (Place Details Pro, Nearby Search Pro, Text Search Pro), Enterprise 1,000. Keep the field mask minimal to stay in cheap SKUs | Maps Platform terms forbid scraping Google Maps and limit caching (place IDs may be stored; most other content only briefly). Show required attributions. Review text and user photos belong to their authors: quote sparingly with attribution, never reuse photos as site imagery |
| **Scraping Google Maps listings** (Apify actors, Playwright) | n/a | n/a | Breaches Google's terms; skip |
| **OpenStreetMap / Overpass** | `https://overpass-api.de/api/interpreter` | Free, fair use | ODbL: attribute "© OpenStreetMap contributors"; good for address, coordinates, opening hours when tagged |
| **Instagram** | Instagram Graph API with the owner's Business or Creator account (`/me/media?fields=media_url,caption,permalink`) | Free with an app and the owner's login | Instagram terms prohibit collecting content by automated means without permission. Unofficial scrapers (instaloader, gallery-dl instagram extractor) need the owner's explicit written permission for their own account and still risk the account; prefer the owner exporting or the Graph API |
| **Facebook Pages** | Graph API with page admin token | Free | Same automated-collection prohibition |
| **TikTok / YouTube** | Official APIs for metadata; for media, the owner supplies files | Free quotas | YouTube terms forbid downloading except where YouTube offers a download link or with permission; with the business's written consent for its own videos, yt-dlp is the practical tool |
| **Firecrawl Alexandria** | Typed providers (for example restaurant, real estate, places) via `alexandria_library_search` | Credit billed per capability | Check each provider's terms in its contract |

### 3.3 Media downloaders (the business's own media only)

| Tool | Repo | Licence (verified) | Usage | Caution |
|---|---|---|---|---|
| **yt-dlp** | github.com/yt-dlp/yt-dlp | Unlicense (216.4k, pushed 2026-12-17) | `yt-dlp -f "bv*[height<=1080][ext=mp4]+ba[ext=m4a]/b" -o "media/%(id)s.%(ext)s" <url>` | Tool licence is fine; the content's copyright is the creator's. Record the owner's consent in `brief.md` before downloading |
| **gallery-dl** | github.com/mikf/gallery-dl | GPL-2.0 (20.9k, pushed 2026-12-04) | `gallery-dl --download-archive done.txt -d media <profile-url>` | Same; also platform terms (section 3.2). GPL covers the tool, not the downloaded files |

### 3.4 Logo, brand colours and fonts

| Rank | Tool | Licence / tier (verified) | What it gives | Usage | Caution |
|---|---|---|---|---|---|
| 1 | **Firecrawl `branding` format** | Part of Firecrawl (hosted MCP already installed) | Logo, colour palette, fonts and typography, spacing, button styles from one page | `firecrawl_scrape {url, formats:["branding"]}` | 1 credit per scrape |
| 2 | **node-vibrant** github.com/Vibrant-Colors/node-vibrant | MIT (package.json; 2.5k stars) | Vibrant, muted, dark and light swatches from a logo or hero photo | `Vibrant.from('logo.png').getPalette()` | None |
| 3 | **color-thief** github.com/lokesh/color-thief | MIT (13.7k) | Dominant colour and palette | `colorthief.getPalette(img, 8)` | None |
| 4 | **Brandfetch** brandfetch.com/developers | Free plan: 100 one-time brand fetches, Logo API up to 1M requests a month, Brand Search 500K a month; MCP available | Logos (SVG when available), colours, fonts, firmographics | `https://cdn.brandfetch.io/<domain>?c=<client-id>` for logos | Internal commercial use allowed; sublicensing needs an agreement. Small local businesses are often missing or stale: verify against the live site |
| 5 | **extruct / metascraper-logo** | BSD-3 / MIT | `logo` from JSON-LD, apple-touch-icon, og:image | See 3.1 | Low resolution is common: prefer SVG from the site's header |

Pipeline note: extract palette from the actual logo SVG fills first, then node-vibrant on hero photos for supporting tones, then check contrast with the antislop-human contrast checker before anything ships.

---

## 4. Media processing pipeline

| Rank | Tool | Repo | Licence (verified) | Gives | Usage line | Cautions |
|---|---|---|---|---|---|---|
| 1 | **sharp** | github.com/lovell/sharp | Apache-2.0 (32.9k, pushed 2026-12-17); bundles libvips (LGPL-3.0, dynamic linking is fine) | Resize, AVIF/WebP, crop, blur placeholders | `sharp(in).resize({width:1920}).avif({quality:55}).toFile(out)` | Next.js `next/image` already uses sharp; pre-generate art-directed crops for mobile |
| 2 | **ffmpeg** | ffmpeg.org | LGPL-2.1+ (GPL if built with GPL parts such as x264) | Hero loops, posters, mobile variants | Web hero: `ffmpeg -i in.mov -vf "scale=1920:-2,fps=30" -an -c:v libx264 -crf 24 -preset slow -pix_fmt yuv420p -movflags +faststart hero.mp4`; AV1: `-c:v libsvtav1 -crf 35 hero.webm`; poster: `ffmpeg -ss 1 -i hero.mp4 -frames:v 1 poster.jpg`; mobile: `scale=720:-2` | Patent and licence matters only for redistribution of binaries; using it to encode is fine |
| 3 | **rembg** | github.com/danielgatis/rembg | MIT code (26.3k, pushed 2026-12-17) | Product and dish cutouts | `pip install "rembg[cpu,cli]"` then `rembg i -m birefnet-general in.jpg out.png` | Model licences differ: `u2net` (Apache-2.0) and `birefnet-*` (BiRefNet MIT) are safe; the `bria-rmbg` model in rembg is BRIA's non-commercial licence: do not use for client work |
| 4 | **BiRefNet** | github.com/ZhengPeng7/BiRefNet | MIT (4.5k, pushed 2026-12-15) | State-of-the-art matting backbone (RMBG 2.0 is built on it) | Via rembg or transformers | None |
| 5 | **BEN2** | github.com/PramaLLC/BEN2 | MIT (309, pushed 2026-01-02) | Strong hair and edge matting | `pip install` per README | Small project; slower updates |
| 6 | **gltf-transform** | github.com/donmccurdy/glTF-Transform | MIT (2.2k, pushed 2026-12-10) | One-shot GLB optimisation | `npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt --texture-compress webp --texture-size 2048` | Test on mobile GPUs; Draco or Meshopt decoders must be served |
| 7 | **gltfjsx** | github.com/pmndrs/gltfjsx | MIT (5.9k, last push 2024-11) | GLB to typed R3F component, with `--transform` running gltf-transform | `npx gltfjsx model.glb --transform --types --shadows` | Last push 2024 but stable |
| 8 | **Draco** | github.com/google/draco | Apache-2.0 (7.6k) | Mesh compression | Via gltf-transform `--compress draco` | Meshopt usually decodes faster on mobile |
| 9 | **Real-ESRGAN** | github.com/xinntao/Real-ESRGAN | BSD-3-Clause code (38.2k); last push 2024-08 | 2x/4x upscaling of the business's low-res photos | `realesrgan-ncnn-vulkan -i in.jpg -o out.png -n realesrgan-x4plus -s 2` | Repo is dormant; upscaling invents detail, so never upscale faces or text for legal claims. Upscayl (GUI) is AGPL-3.0 |
| 10 | **Squoosh** | github.com/GoogleChromeLabs/squoosh | Apache-2.0 (26.3k) | Manual codec comparison in the browser | squoosh.app | The old `@squoosh/cli` is unmaintained: automate with sharp instead |
| Avoid | **BRIA RMBG 2.0** (huggingface.co/briaai/RMBG-2.0) | CC BY-NC 4.0, verified on the model card; commercial use needs a BRIA agreement or the paid API | | | Non-commercial only. RMBG 3.0 was announced on the same page; assume the same restriction until its card says otherwise (unverified) |
| Avoid | **imgly background-removal-js** | AGPL-3.0 (7.4k) | In-browser removal | | AGPL in a client bundle forces source disclosure obligations |

---

## 5. Open-source 3D website starters and examples worth learning from

| Rank | Project | Licence (verified) | Why it matters |
|---|---|---|---|
| 1 | **darkroomengineering/satus** github.com/darkroomengineering/satus | MIT (1.0k, pushed 2026-12-16) | Next.js App Router starter from the Lenis authors: Lenis, GSAP, R3F wiring and performance defaults in exactly our stack |
| 2 | **pmndrs/examples** github.com/pmndrs/examples | MIT (pushed 2026-11-30) | The source of the R3F examples gallery: scroll scenes, portals, product configurators, transmission glass |
| 3 | **14islands/r3f-scroll-rig** github.com/14islands/r3f-scroll-rig | MIT (1.0k, pushed 2026-12-17) | Syncs WebGL meshes to DOM elements while scrolling with Lenis: the core pattern behind many award sites |
| 4 | **Codrops demos** github.com/codrops | MIT per tympanus.net/codrops/licensing (recent: TextCharacterAnimations, LookbookHoverEffects, SeamTransitions, interlude) | Small, focused technique demos with write-ups |
| 5 | **mrdoob/three.js examples** | MIT (121.6k, pushed 2026-12-18) | Canonical reference for every renderer feature incl WebGPU and TSL |
| 6 | **pmndrs/drei** | MIT (10.3k) | Helpers (ScrollControls, MeshTransmissionMaterial, Environment, useGLTF) |
| 7 | **darkroomengineering/lenis** | MIT (17.9k, pushed 2026-12-17) | Smooth scroll; read its GSAP ScrollTrigger integration notes |
| 8 | **brunosimon/folio-2025** | MIT (2.1k, pushed 2026-11-04) | Full award-level three.js portfolio by the Three.js Journey author; folio-2019 also MIT. Three.js Journey course itself is paid; only some lessons and the author's repos are free |
| 9 | **gkjohnson/three-gpu-pathtracer** | MIT (2.2k) | Path-traced product shots rendered in the browser for hero stills |
| 10 | **KhronosGroup/glTF-Sample-Assets** | Per-asset licences (repo has no single SPDX id) | Test models for the pipeline; check each asset's licence file before shipping any |

---

## 6. Suggested automatic pipeline (order of operations)

1. **Brief**: business name to official URL (search), then extruct JSON-LD `sameAs` for official socials.
2. **Business data**: Firecrawl `map` + `scrape` (markdown, images, branding); trafilatura for long text; Places API (New) with a tight field mask for hours, address, rating; OSM as a free fallback. Store consent notes for any social media pulled.
3. **Media**: owner-supplied or site images to sharp (AVIF/WebP, mobile crops), rembg `birefnet-general` cutouts, ffmpeg hero loops, gltf-transform for any 3D.
4. **References**: section 1.1 recipe to pick 5.
5. **Study**: per reference, Playwright desktop and mobile scroll videos, stack probe, GSAP and ScrollTrigger dump, Chrome DevTools MCP performance trace, one Spector.js frame if WebGL. Write a technique brief in our own words.
6. **Build** from the briefs with our own assets; overlay check against each reference to confirm we did not copy.

## 7. Quick install lines

```bash
claude mcp add chrome-devtools -- npx chrome-devtools-mcp@latest
npm i -D playwright @gltf-transform/cli gltfjsx sharp node-vibrant
pip install crawl4ai trafilatura extruct "rembg[cpu,cli]" yt-dlp gallery-dl
go install github.com/projectdiscovery/httpx/cmd/httpx@latest   # bundles wappalyzergo for -td
go install github.com/denandz/sourcemapper@latest
```
