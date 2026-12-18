# References, reverse engineering and the business's own data

Great sites start from great references. The agent finds the best current sites for the category, studies how they work, then builds something original. It also collects the business's own facts and media without breaking anyone's terms.

## 1. Find the top references for a category

Award galleries readable by an agent (robots.txt allows these paths):

| Source | How | Notes |
|---|---|---|
| Awwwards tag pages | `awwwards.com/websites/<tag>/` with tags such as `webgl`, `3d`, `three-js`, `gsap-animation`, `hotel-restaurant`, `food-drink`, `architecture`, `fashion` | `/websites/?` filters and `/search-websites` are blocked. Each `/sites/<slug>` page lists its tags and live URL |
| MotionSites MCP | `find_designs` by category words | Full designs with build prompts |
| Codrops | WordPress API: `tympanus.net/codrops/wp-json/wp/v2/posts?search=<term>` | Read the MIT GitHub demo repos, not the article pages (they carry `noai`) |
| Recent (formerly Godly) | Playwright | No feed |
| One Page Love | RSS feed | An MCP is announced, not yet installable |
| Curated | Firecrawl provider `curated-design` | Typed data with videos |
| CrazyUI (crazyui.com) | Public previews only | 156 designs. Of its 34 motion pieces, 33 are paid (US$12 to US$25 a month or US$15 per 5) and one is free with an account. Use the public previews as idea references only; save any free item to `references/private/crazyui/` |
| Obsydian (free prompts only) | Public previews at `obsydian.website/library?access=Free`; the prompt text needs a free account | Read the free prompts the user saved in `references/private/obsydian/`. Treat each like a MotionSites design: keep the craft, replace the idea, copy and media |
| Oversight Supply (supply.madebyoversight.com, free items only) | 41 free section prompts, one free full template and 30 free React components (free account); the rest is paid from US$15 a month | Each item is licensed for one project, so copy a free prompt into the project and into `references/private/oversight/` with its URL; never publish it. Use the free sections as craft references and adapt them like any other prompt ([prompts/README.md](prompts/README.md)). Checked December 2026 |

**Top five for "restaurant 3D", automatically:** take the category tag list, intersect it with the `webgl`, `3d` and `three-js` lists, rank by award level (Site of the Month, Site of the Day, Honorable Mention) and date, then open each live site with Playwright at 390px and 1440px to confirm it still works. Fill gaps from MotionSites, Curated and Codrops.

## 2. Study how they work (lightly)

| Question | Method |
|---|---|
| Which stack? | Chrome DevTools MCP: run a short script checking `window.gsap`, `window.THREE`, `window.lenis`, Spline and Unicorn markers, `__NEXT_DATA__` |
| What timings and eases? | Where `window.gsap` exists: `gsap.globalTimeline.getChildren()` and `ScrollTrigger.getAll()` list every tween's duration and ease and every scroll start and end |
| How does it move? | Playwright scroll video with real wheel events (so Lenis responds) at desktop and phone sizes |
| What is in the 3D frame? | Spector.js (MIT) captures one WebGL frame: draw calls, shaders, textures |
| How is it built? | Readable source maps if published; open-source starters below |

Write what you learn as a **technique brief in our own words**: the idea, the structure, the timings, why it works. Then build it fresh.

**Fair use, strictly:** learn structure, technique and timing. Never copy assets, images, video, fonts, code, shaders or copy. Cloners and screenshot-to-code tools (ai-website-cloner-template, screenshot-to-code, open-lovable, onlook) are for study only, never for output.

**Starters to learn from (MIT):** darkroomengineering/satus (Next.js, Lenis, GSAP and R3F from the Lenis authors), pmndrs/examples, 14islands/r3f-scroll-rig, Codrops demo repos, the three.js examples.

## 3. The business's own data and media

| Need | Tool | Licence and rules |
|---|---|---|
| Pages, text, logo, colours and fonts from their site | Firecrawl with the `branding` format | Their own site |
| Whole-site crawl | Crawl4AI or Crawlee (Apache-2.0) | Respect robots.txt |
| Clean article text | trafilatura (Apache-2.0) | |
| Existing schema and official social profiles | extruct (BSD-3): read the JSON-LD `sameAs` field | Safest way to find their real profiles |
| Map listing, hours, rating | Google Places API (New): free monthly caps (10,000 Essentials, 5,000 Pro, 1,000 Enterprise calls) | Scraping Google Maps breaks its terms. Use the API |
| Instagram and Facebook content | The owner's Graph API access or files they send | Automated collection is prohibited |
| Their videos | yt-dlp (Unlicense) | Only with the owner's recorded consent |
| Product cutouts | rembg with `birefnet-general` (MIT) or BEN2 (MIT) | Not BRIA RMBG (non-commercial). Not imgly background removal (AGPL) |
| Upscaling a small photo | Real-ESRGAN (BSD-3) | Inactive since 2024; check output closely |
| Image, video and 3D processing | sharp, ffmpeg, gltf-transform, gltfjsx | See [media.md](media.md) |

Record every source in `research/brief.md` and every asset in `media/CREDITS.md`.

## Quality filter

A reference or prompt is used only if it would itself pass our [visual review](quality-standard.md#visual-review) and avoids the [dated](quality-standard.md#not-this-dated-patterns) and [overused](quality-standard.md#not-this-either-overused-now) lists. Free prompts in particular vary a lot. Anything below the bar is dropped; the agent designs from its own knowledge instead. The goal is always to beat the best reference, not to match it.

## Private references folder

`references/private/` is git-ignored. It holds licensed material that may be used but not published: free Obsydian prompts, MotionSites prompts copied from an account, purchased assets. One file per item, named after it (`references/private/obsydian/span.md`), with the source URL on the first line. The design director reads this folder before choosing a reference.

Free Obsydian items to save (from `obsydian.website/library?access=Free`):

- Websites: Span, Signal, Systhems and Workflows (SaaS), Bolt Burger (food), Formae (architecture), Nival (e-commerce), Photo Studio (photography), Lena (portfolio), Drone AX-724 (technology), Building Lights (fantasy), Bloomwave (creative).
- 3D and interactive: Dice, Dominoes, Clouds, Scroll-me, Fancy Blocks.
- Components: Liquid Button, Glassy Button, Shiny Button, Fluid Button, Magnetic Toggle, Menu Icons, Menu Disc, Minimal Navigation, Hover Minicards, Point Text Splash, Torn Paper Carousel.

