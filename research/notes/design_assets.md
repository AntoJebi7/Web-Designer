# Free visual design assets and inspiration sources (Dec 2026): gaps in the playbook

Scope: free assets for client marketing sites. Already in the playbook (so not gaps): Awwwards, Godly, Land-book, Lapa Ninja, Spline, MotionSites backgrounds, Lucide, next/font with Google Fonts. Research date 2026-12-18. Verified against primary licence pages where marked; anything I could not verify this session is listed under Gaps, not as a finding.

Ranked "add these" list (highest value first, verified licence unless noted):
1. Fontshare (ITF): premium-looking display/sans fonts, free commercial, self-host allowed, but strict no-modify/no-subset/no-redistribute rules.
2. Iconify (api.iconify.design): one API to 289 icon sets with SPDX licence per set; lets the agent pick Phosphor/Tabler/Hugeicons free/Remix etc. and filter by licence automatically.
3. Poly Haven: CC0 HDRIs, PBR textures, glTF models, public API.
4. Pexels: photos and video, free commercial, API (200 req/hour, 20,000/month), attribution required when using the API.
5. Unsplash: best photo quality, free commercial, but API rules (hotlink, attribution, "non-automated") clash with a fully automated pipeline.
6. Pixabay: photos/video, free, trademark and recognisable-people limits.
7. Sketchfab: huge 3D library; filter to CC0 / CC BY only (NC licences are not allowed for client work).
8. SiteInspire and One Page Love: free inspiration galleries reported to have free MCP servers for agents. Godly has moved to Recent (recent.design).
9. unDraw: free commercial illustrations, but forbids automated scraping/downloading and packs.
10. Mixkit: free video, but two video licences exist, one restricted; check per clip.
Do not use for client work: Pangram Pangram free trials (personal, non-commercial only).

## Fonts beyond Google Fonts: which are truly free for commercial web use?

### Takeaway
Fontshare is the strongest verified gap-filler: "100% free for personal and commercial use", self-hosting via @font-face explicitly allowed, but its v2.0 licence (17 Aug 2026) forbids subsetting, format conversion and redistribution, so the agent must download the official WOFF2 files and must not let a build step subset or convert them. Pangram Pangram free downloads are trial-only and must be excluded from client work.

### Cited Findings
- Fontshare: "All Fontshare fonts are 100% free for personal and commercial use." Two types: "Closed Source" (ITF Free Font License, FFL) and "Open Source" (SIL OFL). — [Fontshare licences](https://www.fontshare.com/licenses/itf-ffl)
- ITF FFL is Version 2.0, dated 17 Aug 2026. — [Fontshare licences](https://www.fontshare.com/licenses/itf-ffl)
- FFL grants use "in any media, including Print, Websites, Mobile or Desktop Applications ... at any scale". — [Fontshare licences](https://www.fontshare.com/licenses/itf-ffl)
- FFL: "You may self-host the Font Software on your own servers ... through standard webfont technologies such as CSS @font-face. Self-hosting by end users is permitted and recommended ... Use of the Fontshare API is optional." — [Fontshare licences](https://www.fontshare.com/licenses/itf-ffl)
- FFL: crediting ITF/Fontshare is optional ("You may, but are not required to, identify or credit"). Logos made with the fonts may be registered as trademarks. — [Fontshare licences](https://www.fontshare.com/licenses/itf-ffl)
- FFL prohibits modification "includ[ing] modifying or replacing glyphs, subsetting, format conversion, or altering font names" without written consent. — [Fontshare licences](https://www.fontshare.com/licenses/itf-ffl)
- FFL prohibits redistribution "through another font website, font library, marketplace, repository ... publicly accessible servers". It also prohibits giving the font files "directly to external designers, agencies, contractors"; such third parties "must obtain their own copy directly from Fontshare". — [Fontshare licences](https://www.fontshare.com/licenses/itf-ffl)
- FFL prohibits making the fonts "available as a selectable font for third-party users to create, edit, customize or generate their own content" via a SaaS, design tool or template editor. — [Fontshare licences](https://www.fontshare.com/licenses/itf-ffl)
- Fontshare also offers an API that serves fonts from ITF servers. ITF does not guarantee its availability and may "discontinue access ... without prior notice". — [Fontshare licences](https://www.fontshare.com/licenses/itf-ffl)
- Pangram Pangram: "All of our fonts are free to try for personal use as long as it is not used in a commercial project." — [Pangram Pangram FAQ](https://pangrampangram.com/pages/faq)
- Off-Type uses the same wording: free to try for personal use, not commercial. — [Off-Type FAQ](https://off-type.com/pages/faqs)

### Inferences
- How the agent should use Fontshare: download official WOFF2 files and load them with `next/font/local`. Do not use the Fontshare CDN API in production (it could disappear without notice). Do not run subsetting tools (glyphhanger, fonttools pyftsubset) on FFL fonts. Fonts marked "Open Source" on Fontshare are OFL and can be subset.
- Agency risk to flag: the FFL clause that third parties must get their own copy means the cleanest route is for the client's repo/site to fetch the files from Fontshare itself. The playbook must not commit FFL font files to a public GitHub repo, because that is redistribution through a "publicly accessible server/repository".
- Pangram Pangram, Off-Type and similar "free trial" foundries should be on a deny-list for client builds. They are a common source of "premium-looking" fonts in reels.

### Gaps
- Not verified this session (check before relying on them). From training knowledge: Velvetyne and Collletttivo publish mostly under SIL OFL; Uncut.wtf is a catalogue linking to fonts under mixed licences (each must be checked); Geist (Vercel), Inter/Inter Display (rsms) and Mona Sans/Hubot Sans (GitHub) are OFL; Open Foundry fonts are OFL. My search for Velvetyne/Collletttivo licence pages returned only directory listings. I found no primary page this session.
- I did not check whether Geist, Mona Sans and Inter Display are on Google Fonts as of Dec 2026, which would make them already covered by next/font/google.

## Icons and illustration

### Takeaway
Iconify's public API is the single best automation hook. It exposes 289 icon collections, each with an SPDX licence field, so the agent can pick a distinctive set (Phosphor, Tabler, Hugeicons free, Solar, etc.) and refuse CC BY-SA or attribution-required sets for client work. unDraw is free for commercial use but forbids automated downloading and AI training.

### Cited Findings
- Iconify's collections endpoint (`https://api.iconify.design/collections`) returned 289 collections with licence metadata. — [Iconify API via Firecrawl Alexandria provider](https://api.iconify.design/collections)
- Licences per Iconify metadata:
  - MIT: Phosphor (9,072 icons), Tabler (6,991), Huge Icons free set (6,114), Fluent UI System (20,311), Boxicons, Myna UI.
  - Apache 2.0: Remix Icon (3,188), Material Symbols, MingCute, IconPark, IBM Carbon.
  - ISC: Lucide (2,198).
  - CC BY 4.0 (attribution required): Solar (10,152) and Streamline free (3,000).
  - CC0: Simple Icons (3,478 brand logos).
  - CC BY-SA 4.0 (share-alike): OpenMoji.
  — [Iconify collections](https://api.iconify.design/collections)
- Hugeicons offers a free core set plus a Pro subscription across ten styles. — [Unikist: Hugeicons](https://unikist.com/resources/hugeicons) (secondary)
- unDraw: free for commercial and non-commercial use, "You do not need to ask permission from or provide credit". — [unDraw licence](https://undraw.co/license)
- unDraw prohibits compiling assets "to replicate a similar or competing service" and distributing them "in packs". It says this "extends to automated and non-automated ways to link, embed, scrape, search or download the assets ... without our consent". Its tl;dr also warns against adding them "in an app". — [unDraw licence](https://undraw.co/license)
- unDraw explicitly prohibits using its assets to train or fine-tune AI/ML models. — [unDraw licence](https://undraw.co/license)

### Inferences
- How the agent should use Iconify: `npm i @iconify/react` or `unplugin-icons`, or fetch SVGs from `https://api.iconify.design/{prefix}/{name}.svg`. Filter collections by `license_spdx` in {MIT, Apache-2.0, ISC, CC0-1.0}. Using Phosphor or Tabler instead of Lucide is a cheap way to stop sites looking like default shadcn.
- Streamline free and Solar need a credit line (CC BY 4.0). If the agent uses them, it must add attribution in the footer or credits page.
- unDraw's "automated ... download without our consent" clause means a fully automatic pipeline should not fetch unDraw illustrations programmatically. A human can download them manually. unDraw's flat style also reads as generic "2019 SaaS", which works against the anti-slop goal.

### Gaps
- Not verified: Humaaans and Open Peeps (both CC0 per training knowledge), Iconoir (MIT per training knowledge; it was not in the first 50 Iconify rows returned).
- 3D icon packs (e.g. free Figma 3D icon sets) were not researched. I found no primary licence page this session.

## Photos and video: APIs and licence limits

### Takeaway
Pexels is the best fit for automated sourcing. It has a free commercial licence, video included, and an API (200 requests per hour, 20,000 per month) that only needs a visible "Photos provided by Pexels" link and photographer credit. Unsplash has the best image quality, but its API guidelines require hotlinking and attribution and say the API is for "non-automated" experiences. For an automated builder, download hero images manually or use Pexels.

### Cited Findings
- Unsplash licence: free for commercial and non-commercial use, no permission or attribution needed. Not allowed: selling images without significant modification, or compiling images "to replicate a similar or competing service". — [Unsplash License](https://unsplash.com/license)
- Unsplash API guidelines (updated 2026-07-27):
  - Must use hotlinked `photo.urls`.
  - Must hit `download_location` when an image is chosen.
  - Must attribute the photographer and Unsplash with UTM links.
  - Keys must stay secret.
  - "The API is to be used for non-automated, high-quality, and authentic experiences."
  — [Unsplash API Guidelines](https://help.unsplash.com/en/articles/2511245-unsplash-api-guidelines)
- Pexels licence: free, attribution not required, modification allowed. Not allowed: showing identifiable people "in a bad light or in a way that is offensive"; implying endorsement by people or brands in the image; reselling unaltered copies; using the content as part of a trademark or business name. — [Pexels License](https://www.pexels.com/license/)
- Pexels API: show "a prominent link to Pexels" whenever you make a request, credit photographers when possible. Default limit is 200 requests per hour and 20,000 per month; unlimited is free on request if you meet the terms. Video endpoints are at `/v1/videos/`. — [Pexels API docs](https://www.pexels.com/api/documentation/)
- Pixabay: free, no attribution, modification allowed. Prohibited:
  - selling content standalone;
  - commercial use of content with recognisable trademarks or brands "in relation to goods and services";
  - immoral use, "especially Content which features recognisable people";
  - misleading use;
  - use in a trademark or business name.
  Users must check third-party rights themselves. — [Pixabay licence summary](https://pixabay.com/service/license-summary/)
- Mixkit has separate licences: "Stock Video Free License", "Stock Video Restricted License", Music, SFX, Templates and Art. — [Mixkit License](https://mixkit.co/license/)
- A 2026 review reports that some Mixkit clips are under a restricted licence that is not for online ads, brand social or commercial projects, so each clip's licence must be checked. — [biogpt.io Mixkit test](https://www.biogpt.io/mixkit-tested-what-you-actually-get-from-the-free-video-asset-library/) (secondary; the Mixkit primary page only showed headings)

### Inferences
- Rule for the agent: avoid images of identifiable people or visible brand logos in hero or endorsement positions (Pexels and Pixabay both restrict implied endorsement and trademarks). Never use stock in a client's logo.
- Unsplash's "non-automated" clause makes an automated Unsplash API pipeline risky. Safer: the agent proposes Unsplash picks, a human downloads them, and the files are self-hosted. The licence itself allows that.
- For hero video backgrounds, Pexels video via API is the cleanest automatable source. Mixkit needs a per-clip licence check, so it should not be used blindly.

### Gaps
- Coverr licence and API not verified this session.
- Pixabay API rate limits and its hotlinking rule were not checked (training knowledge says the Pixabay API forbids permanent hotlinking; unverified).

## 3D models, HDRIs and textures

### Takeaway
Poly Haven (CC0, public API) is the safest automatic source for HDRIs, PBR textures and glTF models. Sketchfab is much larger, but the agent must filter to CC0, CC BY or CC BY-SA and add credit lines. Its NonCommercial licences are banned for client work.

### Cited Findings
- Poly Haven: all HDRIs, textures and 3D models are CC0. They can be used for any purpose including commercial, credit is not required, and redistribution is allowed. — [Poly Haven license](https://polyhaven.com/license)
- Poly Haven's ToS forbids "web scraping or data mining without express permission" of the website. The public API at api.polyhaven.com has separate API terms. — [Poly Haven license/ToS](https://polyhaven.com/license); [API ToS](https://github.com/Poly-Haven/Public-API/blob/master/ToS.md)
- Sketchfab licence set (from api.sketchfab.com/v3/licenses):
  - CC BY: credit required, commercial allowed.
  - CC BY-SA: credit plus share-alike, commercial allowed.
  - CC BY-ND: credit, no distributing modified versions, commercial allowed.
  - CC BY-NC, BY-NC-SA, BY-NC-ND: no commercial use.
  - CC0: no credit, commercial allowed.
  - Also "Free Standard", "Standard" and "Editorial" (newsworthy use only).
  — [Sketchfab licences API](https://api.sketchfab.com/v3/licenses)

### Inferences
- How the agent should use Poly Haven: call `api.polyhaven.com` to get a 1k/2k `.hdr` for environment lighting in react-three-fiber (`<Environment files=...>`) or a glTF model. CC0 removes all attribution bookkeeping.
- Sketchfab rule: only download models whose licence slug is `cc0`, `by` or `by-sa`. Write the credit line to a CREDITS file and the site footer. Reject anything `-nc` or `ed`.

### Gaps
- Not verified this session (training knowledge only):
  - Kenney, Quaternius and ambientCG are CC0.
  - gltf-transform (`@gltf-transform/cli`, MIT) handles Draco/Meshopt compression and texture resizing to WebP/KTX2 via `npx @gltf-transform/cli optimize in.glb out.glb`.
  Confirm before stating as fact.

## Gradients, noise, mesh gradients, patterns, colour tools

### Takeaway
Not researched to primary-source level this session (tool budget went on licence checks for higher-risk assets).

### Cited Findings
- None verified this session.

### Inferences
- These are mostly generators whose output belongs to the user. The licence risk is low compared with fonts and photos. The value for the agent is in tools with code or URL-parameter output it can call directly, such as Realtime Colors, uicolors.app and oklch.com, rather than GUI-only tools.

### Gaps
- Not checked: Realtime Colors, Coolors, Huemint, uicolors.app, oklch tools, mesh-gradient generators, fffuel.co, haikei.app (output licence terms, APIs). All need a follow-up pass.

## Inspiration galleries the agent can read: which are most current in 2026?

### Takeaway
Godly has been replaced: godly.website now redirects to Recent (recent.design), so the playbook entry "Godly" is out of date. For agents, SiteInspire and One Page Love are reported to run free, no-account MCP servers. Mobbin and Refero offer agent access only on paid plans.

### Cited Findings
- "Recent is the successor to Godly ... godly.website now redirects here". It curates websites plus branding, motion, 3D and typography, updated daily, with a Web filter. — [Colorlib 2026 list](https://colorlib.com/wp/showcase-inspiration-sites-web-design/)
- The same claim, plus "Recent ... came back in 2026, and says it takes the place of Godly". — [regards.design comparison 2026](https://www.regards.design/blog/best-web-design-inspiration-sites)
- SiteInspire: 410,000+ sites since 2008 (per regards.design), hand-picked, free; "its read-only MCP server and REST API need none [no account]". — [regards.design](https://www.regards.design/blog/best-web-design-inspiration-sites) (secondary; regards.design is a competing gallery; not verified on siteinspire.com)
- "SiteInspire and One Page Love run free MCP servers that need no account, and Are.na has an official MCP server and an open API. Mobbin, Refero and Savee open theirs on paid plans." — [regards.design](https://www.regards.design/blog/best-web-design-inspiration-sites)
- Free tiers: Refero shows about 3% of its library; Mobbin shows its latest four apps and four sites. Fully free: SiteInspire, One Page Love, Minimal Gallery, Awwwards, Recent, and Httpster as an archive. — [regards.design](https://www.regards.design/blog/best-web-design-inspiration-sites)
- SiteInspire's homepage is active in Dec 2026 (entries numbered around 13,700, e.g. "Palé Hall") and carries Mobbin partnership placements. — [Siteinspire](https://www.siteinspire.com/)
- 2026 lists also recommend Typewolf and Fonts in Use for typography, Brand New and Identity Designed for branding, Motionographer for motion, and Page Flows for product flows. — [SocialScript 2026](https://www.socialscript.in/blog/design-inspiration-sites-for-2026)
- Refero is for real product screenshots, filterable by company, page type and component. — [Colorlib 2026](https://colorlib.com/wp/showcase-inspiration-sites-web-design/)

### Inferences
- Playbook fix: rename Godly to "Recent (recent.design, formerly Godly)".
- Add SiteInspire and One Page Love as agent-readable sources if their MCP servers check out. Add Typewolf and Fonts in Use as the type-pairing references, which serve the "premium font" goal directly.

### Gaps
- I could not verify the SiteInspire and One Page Love MCP servers on a primary page. My search returned only generic MCP articles. Verify the endpoint URLs before adding them.
- Not checked for 2026 currency: Httpster (described as an archive, so possibly no longer updated), Minimal Gallery, Dark Mode Design, SaaS Landing Page, Navbar Gallery, Footer.design, CSS Design Awards, FWA, Codrops.
