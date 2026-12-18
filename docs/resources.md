# Resources

Outside tools that help. Read any third-party skill's files before installing it; anyone can publish one.

## Design and motion sources

| Resource | What it gives | Notes |
|---|---|---|
| MotionSites (motionsites.ai) | 1,000+ award-level website design prompts by category, animated hero backgrounds, sections, 3D sites. An MCP that lets the agent search and read designs directly. A free Claude skill with 16 free designs, 58 technique recipes and a screenshot review loop | Free skill and free MCP connection; the full library needs a paid plan (3 months, yearly, lifetime or one-off prompt packs; check the site for current prices). Paid plans allow personal and client work. Prompts and media are not to be resold or redistributed, so never commit them to a public repo |
| Obsydian (obsydian.website/library) | 65 website and component prompts by category (SaaS, e-commerce, food, real estate, 3D, fantasy, hospitality) plus components (cursors, buttons, navigation, cards). Previews are public | **Free prompts only** (28 of 65; no paid plan). Free prompts need a free account and are licensed for own and client commercial projects. Prompt files may not be redistributed: keep them in `references/private/obsydian/` (git-ignored), never in the public repo |
| GetLayers (getlayers.ai) | Prompt library of cinematic templates, 3D WebGL scenes, sections, video backgrounds and gradients, up to 20 new a week. A free curated set includes the full prompt, no card. Free Next.js 16 starter. Paid: Unlimited US$99 a year or US$139 lifetime; Plus US$149 a year or US$199 lifetime (4K backgrounds, gradients, live tuning, Figma); Full Stack US$249 lifetime adds source code and the GetLayers MCP (search, pull and build layers from Claude Code; generation by credits) | Every layer, free ones included, has a commercial licence with no attribution and no site limit (checked December 2026). **We use the free set only.** Save free prompts to `references/private/getlayers/`, pass them through the quality filter in [references.md](references.md#quality-filter) and reshape each one (subject, palette, type, timing) for the business, never ship one untouched |
| CrazyUI (crazyui.com) | 156 designs with copyable prompts; scroll-driven motion pieces | 33 of 34 motion pieces are paid (US$12 to US$25 a month or US$15 per 5); one is free with an account. **We use public previews as idea references only** and free items through `references/private/crazyui/`. Everything seen there goes through the [Seen it before gate](quality-standard.md#seen-it-before-gate) |
| Aceternity UI, Magic UI | Copy-paste animated React components | Restyle to the site's direction |
| Spline | No-code 3D scenes to embed | Watch file size |
| Awwwards, Recent (recent.design, formerly Godly), Land-book, Lapa Ninja | Reference sites to show the agent what "current" looks like | Use 2 or 3 references per brief |

## MotionSites setup

1. **Skill (free, MIT, github.com/Motionsites-AI/claude-skill):** in Claude Code run `/plugin marketplace add Motionsites-AI/claude-skill` then `/plugin install motionsites-web-builder@motionsites`. On claude.ai, upload the release zip under Customize, Skills. Its screenshot loop needs Playwright (`pip install playwright && python -m playwright install chromium`). `/build-site` uses its examples and technique recipes when it is there.
2. **MCP (needs an account; full library on a paid plan):** in Claude, Settings, Connectors, Add custom connector, name `MotionSites`, URL `https://studio.motionsites.ai/api/mcp`, then sign in. For Claude Code: `claude mcp add --transport http motionsites https://studio.motionsites.ai/api/mcp` then run `/mcp` to sign in. Tools: `find_designs`, `get_prompt`, `find_backgrounds`.
3. Links shared on social media can carry a personal token in the URL. Open the plain `motionsites.ai` address instead and never paste a tokenised link into a repo.

## Agent toolkit (MCP servers)

| Server | Gives the agent | Add to Claude Code |
|---|---|---|
| Chrome DevTools MCP (BSD-3) | Screenshots, device emulation, performance traces, built-in Lighthouse audit | `claude mcp add chrome-devtools npx chrome-devtools-mcp@latest` |
| Playwright MCP (Apache-2.0) | Browser control across Chromium, Firefox and WebKit | `claude mcp add playwright npx @playwright/mcp@latest` |
| shadcn MCP (MIT) | Search and install components from shadcn registries (Cult UI, Motion Primitives and others) | see ui.shadcn.com docs, MCP page |
| next-devtools-mcp (MIT) | Live errors, routes and logs from the Next.js dev server | see the vercel/next-devtools-mcp README |
| Firecrawl | Search and scrape for research and references | hosted connector |
| MotionSites | Award-level reference designs | see above |

21st.dev Magic MCP: search is free but only 2 component pulls a day on a free account, so use it for ideas only. Figma's official MCP allows 6 calls a month on free seats.

Sub-agent collections worth reading for role ideas (MIT): msitarzewski/agency-agents (ux-architect, brand-guardian, a UI finish-gate reviewer), VoltAgent/awesome-claude-code-subagents. Read before copying; contains-studio/agents has no licence, so never copy it.

## Agent skills

Install with the skills CLI: `npx skills add <owner/repo> --skill <name>`. Browse at skills.sh.

| Skill | From | Use for |
|---|---|---|
| `frontend-design` | anthropics/skills | Bold, specific design choices instead of generic layouts |
| `web-design-guidelines` | vercel-labs/agent-skills | Reviewing UI against design and accessibility rules |
| `vercel-react-best-practices` | vercel-labs/agent-skills | Clean, fast React and Next.js code |
| `find-skills` | vercel-labs/skills | Searching skills.sh from inside the agent |
| `copywriting`, `content-strategy`, `copy-editing`, `marketing-psychology`, `cro` | coreyhaines31/marketingskills (MIT) | The copywriter and content strategist role |
| `review-animations`, `emil-design-eng`, `choreograph`, `animation-performance` | emilkowalski/skills (MIT) | Judging whether motion feels right, not just works |
| `better-interface`, `viewport-audit` | jakubkrehel/skills (MIT) | Ranked interface review; screenshots every width to catch overflow and cut-off |
| `web-quality-audit`, `performance`, `accessibility`, `seo` | addyosmani/web-quality-skills (MIT) | Lighthouse and Core Web Vitals fixes |
| `react-view-transitions` | vercel-labs/agent-skills | Correct native page transitions in Next.js |
| `anti-slop` | miqdadbadjuber/anti-slop (MIT) | PASS or FAIL against 40 generic-design rules |
| `ui-ux-pro-max` | nextlevelbuilder/ui-ux-pro-max-skill (MIT): `npx skills add nextlevelbuilder/ui-ux-pro-max-skill` | Searchable design data: 194 palettes, 74 font pairings, 141 UX rules, 80 styles, a design-system generator and a pre-delivery checklist. Input for the design director, never the final answer. Its palette rows are category defaults: never use one as the palette ([brand.md](brand.md#banned-colour-sources)). Its pairings lean on overused faces; use its font data (axes, popularity, licences) for lookups |
| `awesome-design-md` | VoltAgent/awesome-design-md (MIT) | DESIGN.md files of well-known product sites |
| `ui-taste` | uizze.sh | Visual polish and judgement |
| `landing-page-design` | elayadesign/ai-design-skills (MIT, checked December 2026) | Reference only, do not install as an active skill: it fixes one font list, flat backgrounds, a grey heading gradient and a mandatory word reveal for every site, which fights our per-business design; it also asks intake questions. Its useful rules are already in [craft.md](craft.md#rules-adopted-from-other-skills) |
| `figma-designer` | same repo (MIT) | Designs inside Figma with variables, text styles and components in every state. Install only when a Figma file is a deliverable |
| `redesign-skill` | elayadesign/redesign-skill | Upgrading an existing site instead of starting over |
| `motionsites-web-builder` | MotionSites | Reference designs, 58 effect recipes, screenshot review loop |
| `design-taste-frontend`, `impeccable` | skills.sh | Pushing visuals past generic output, design critique |
| `gsap-*` skills | GreenSock (official) | Correct GSAP, ScrollTrigger and React patterns |
| GEO audits | zubair-trabzada/geo-seo-claude, Cognitic-Labs/geoskills | AI search visibility audits (this repo has its own `/geo-audit` too) |

### Installed for the build

The step that uses each one and the exact scripts to run are in [skills-map.md](skills-map.md). Every one is used in full, never by name only.

| Skill | Install | Use for |
|---|---|---|
| `charles-unreasonable-craft`, `charles-design-principles` | `npx skills add LemonFace0309/charles-skills --skill charles-unreasonable-craft --skill charles-design-principles` (MIT) | Design direction and the award bar |
| `charles-ux-animation`, `charles-hero-effects`, `charles-liquid-glass` | `npx skills add LemonFace0309/charles-skills --skill charles-ux-animation --skill charles-hero-effects --skill charles-liquid-glass` | Motion and living heroes |
| `charles-unslop`, `charles-polish` | `npx skills add LemonFace0309/charles-skills --skill charles-unslop --skill charles-polish` | Run in this order before every review round |
| `charles-color-analysis`, `charles-design-tips`, `charles-design-laws` | `npx skills add LemonFace0309/charles-skills --skill charles-color-analysis --skill charles-design-tips --skill charles-design-laws` | Review |
| `charles-extract-aesthetic` | `npx skills add LemonFace0309/charles-skills --skill charles-extract-aesthetic` | Studying one reference |
| `charles-app-audit` | `npx skills add LemonFace0309/charles-skills --skill charles-app-audit` | Security and launch checks |
| `hallmark` | `npx skills add nutlope/hallmark` (MIT) | Its 50 looks and macrostructures as input only. Never its "show three looks and wait" flow |
| genjutsu `cast`, `paint` | `npx skills add https://genjutsu.athevon.dev -g` (MIT); the whole package, so the `_jutsu` modules land in `~/.claude/skills/_jutsu` (both load them) | `cast` for single motion moments, `paint` for art-direction checks, each told "non-interactive, do not ask questions; thesis approved". Never `bunshin`: it asks twice, costs millions of tokens and runs its own pipeline; `/build-site` is ours |
| `threejs-*` | `npx skills add CloudAI-X/threejs-skills` (MIT) | Any 3D |
| `unslop-anything` | `npx skills add erkamyaman/unslop-anything` (MIT) | QA gate `node ~/.claude/skills/unslop-anything/scripts/detect.js app components --json --platform web` (exit 2 means findings), `record.js` wiring guard, `dom-probe.js` and its `review` command |
| `mls-bridge-integration` | already installed in `~/.claude/skills` | Real estate listings from an MLS through Bridge (RESO Web API), server sync and compliance ([category-recipes.md](category-recipes.md#real-estate-listings-mls-maps-tours-and-plans)) |
| text-to-cad (`cad`, `render`) | Claude Code plugin; `cad` CLI at `~/.local/bin/cad`; run `cad telemetry off` | Hard-surface product models exported as GLB, Blender stills and turntables ([3d.md](3d.md#product-models-with-text-to-cad)). Skip `implicits` on Windows |

One-time setup per machine (done on the reference machine): `npm install --prefix ~/.claude/skills/<skill>/scripts` for `charles-polish`, `charles-unreasonable-craft` and `charles-liquid-glass`; `npm i -g puppeteer-core` for hallmark's render tier; `npx antislop-ai --mode during`; `CHROME_PATH` set to Chrome; `python` (not `python3`) for every Python script; `TOGETHER_API_KEY` left unset. The full list is in [skills-map.md](skills-map.md#setup-once-per-machine).

**General rule:** any skill that stops to ask the user about design is used for its knowledge and scripts only. Our build never waits on a design question.

**Skipped:** Superdesign, because it needs an account on its hosted service.

## Brand, colour and type tools

The method is in [brand.md](brand.md). These are the tools it uses. Skills install once per machine; npm packages go in each site project.

| Tool | Install | Use for |
|---|---|---|
| `better-colors`, `better-typography` (MIT) | `npx skills add jakubkrehel/skills --skill better-colors --skill better-typography` | Measured colour systems and type settings; never reports a value it did not measure |
| `logo-design` (MIT) | `npx skills add https://github.com/rampstackco/claude-skills --skill logo-design` | SVG wordmark and monogram variants when the business has no logo, marked as a proposal |
| `brand-studio` (MIT plugin: brief, strategy, identity system, review) | `/plugin marketplace add Israelmusondaayliffe/plugins` then install `brand-studio` from it | Positioning, personality and the five logo methods before any colour or font |
| `impeccable` (Apache-2.0) | `npx skills add pbakaus/impeccable` | `colorize`, `typeset`, `layout`, its overused-font detector, `font-fetch`, `detect` and `first-viewport`. Needs `PRODUCT.md` in the project first |
| `design-taste-frontend` (taste-skill) | `npx skills add leonxlnx/taste-skill` | Trade palettes as seed ideas (`start.mjs deal`, run only from a scratch folder because it arms a Stop hook gate), `copy-lint.mjs`, `photos.mjs`, `icons.mjs`, `perf.mjs`. Read its files; never invoke it through the Skill tool during a build |
| `antislop` family (MIT) | `npx skills add miqdadbadjuber/anti-slop` | Default-font and stock-colour tells in review |
| `ui-ux-pro-max` (MIT) | see the table above | Category convention and font lookups only |
| DESIGN.md CLI (Apache-2.0, spec still alpha) | no install: `npx @google/design.md lint DESIGN.md`, `npx @google/design.md diff A.md B.md` | One token file the builder, checkers and people share; broken references and WCAG contrast in the lint |
| Google Design MCP (free, no key) | `claude mcp add --transport http google-design https://design.googleapis.com/mcp` | `search_fonts` and `describe_font`: live axes, languages and usage notes for Google fonts |
| Firecrawl `branding` (connected) | hosted connector | Existing brand and competitor colours, fonts and logos |
| culori, colorjs.io (MIT) | `npm i -D culori colorjs.io` | Engines for `scripts/check-palette.mjs`: OKLCH, gamut, WCAG and APCA |
| Leonardo (Apache-2.0) | `npm i -D @adobe/leonardo-contrast-colors` | Ramps built to target contrast ratios |
| apcach (MIT) | `npm i -D apcach` | Pick the ramp step that hits a target APCA Lc |
| node-vibrant, colorthief (MIT) | `npm i -D node-vibrant colorthief` | Swatches from a logo or product photo |
| utopia-core (ISC) | `npm i -D utopia-core` | Fluid type and space `clamp()` scales |
| fontaine, Capsize (MIT) | `npm i -D fontaine @capsizecss/core` | Metric-matched font fallbacks outside Next.js; Capsize also trims leading |
| OKLCH picker (oklch.com), Leonardo web app, Huetone | web | Checking a ramp by eye; Huetone is no longer developed |

Optional: the Google Fonts MCP (`claude mcp add google-fonts -- uvx google-fonts-mcp`, MIT, low adoption) for font search inside the agent; the OKLCH skill (`npx skills add jakubkrehel/oklch-skill`) only if `better-colors` lacks gamut detail; `modern-web-guidance` (`/plugin install modern-web-guidance@claude-plugins-official`) for current CSS such as `text-box-trim`.

**Skip, with reasons:**

| Tool | Why |
|---|---|
| Coolors for anything automated | Terms forbid palettes in template creators, applications and model training. Human mood reference only |
| `ui-ux-pro-max` palette rows as final colours | Category defaults (`#2563EB`, `#6366F1`): exactly the generic look we must avoid |
| The `apca-w3` package | Restrictive licence, unchanged since 2022. Use the APCA in colorjs.io |
| A community SVG Logo Designer skill | Stale and no licence |
| extract-design-system skill | Security audit warnings; Firecrawl `branding` covers the need |
| Anthropic's `brand-guidelines` and `theme-factory` skills | Anthropic's own brand and preset themes, the opposite of a researched palette |
| Monotype fonts MCP | Recommends paid fonts; no licence |
| Colour MCP servers (standby-design-mcp, mcp-ink-design, tokven) | Unproven or missing repos; the local scripts are more reliable |
| Fontsource MCP | Very low adoption and unclear licence; read the code first if ever needed |
| logo-maker plugin as the default logo path | Paid and raster only, no SVG |
| Image-model brand kits (taste brandkit, now imagegen-skills) | Needs a paid image model |
| Khroma, Realtime Colors | Fine for a person to browse; terms for automated use not verified, never evidence |

## Checking tools

| Tool | Use |
|---|---|
| PageSpeed Insights, Lighthouse | Performance, accessibility, SEO scores |
| SlopScan (slopscan.co) | Checks a live page for generic "AI-looking" design and gives a fix prompt |
| Google Search Console | Rankings, queries, indexing |
| Microsoft Clarity | Heatmaps, recordings, events |
| Rich Results Test, Schema Markup Validator | Schema checks |
| WAVE, axe DevTools | Accessibility checks |

## Launch, SEO and monitoring tools

Used by [go-live.md](go-live.md) and the monthly routine in [strategy.md](strategy.md#8-monthly-routine-and-report). Licences and activity checked on GitHub and npm on 18 December 2026; all were updated within the last month except where noted.

| Tool | Licence | What it gives | Where it plugs in | Run |
|---|---|---|---|---|
| `claude-seo` (AgriciDaniel/claude-seo) | MIT | Claude Code plugin: 30 sub-skills for technical SEO, Core Web Vitals, schema, local, GEO and `llms.txt` checks, with a ranked fix plan. No telemetry; DataForSEO and Firecrawl extensions are optional and paid | 1 researcher (old-site baseline), 6 qa (pre-launch), monthly audit | `/plugin marketplace add AgriciDaniel/claude-seo`, `/plugin install claude-seo@agricidaniel-claude-seo`, then `/seo audit <url>`. Read its files first; it sets up its own Python env and headless browser |
| `seo-audit`, `schema`, `ai-seo`, `analytics`, `conversion-tracking` (coreyhaines31/marketingskills) | MIT | Plain audit workflows: indexing, canonicals, redirects, titles, structured data, AI search, tracking plans | 6 qa, `growth-strategist` | `npx skills add coreyhaines31/marketingskills --skill seo-audit --skill schema --skill ai-seo` |
| `find-skills` (vercel-labs/skills) | MIT | Searches skills.sh from inside the agent for any missing check | Any step | `npx skills add vercel-labs/skills --skill find-skills` |
| Firecrawl `seo-audit` | Hosted, paid credits | Crawl-based audit of a live or old site | 1 researcher | Connected skill; daily credits run out, so do not rely on it for launch day |
| Lighthouse CI (GoogleChrome/lighthouse-ci) | Apache-2.0 | Lighthouse on every deploy with budgets that fail the build | CI, launch day | `npx @lhci/cli autorun --collect.url=https://example.com` |
| Unlighthouse (harlan-zw/unlighthouse) | MIT | Crawls the whole site and runs Lighthouse on every page | 6 qa, launch day | `npx unlighthouse --site https://example.com` |
| lychee (lycheeverse/lychee) | Apache-2.0 or MIT | Fast link checker; also checks a list of old URLs for redirects and 404s | Redirect map, launch day | `lychee --verbose old-urls.txt` |
| linkinator (JustinBeckwith/linkinator) | MIT | Crawls a live site for broken links | Launch day, monthly | `npx linkinator https://example.com --recurse` |
| axe-core CLI | MPL-2.0 | Accessibility rules, including form labels and errors | 6 qa | `npx @axe-core/cli <url>` |
| Mozilla HTTP Observatory | Free web tool | Grades security headers | Launch day | developer.mozilla.org/en-US/observatory |
| Gmail "Show original", mail-tester, Google Postmaster Tools | Free | SPF, DKIM and DMARC pass or fail; spam score (mail-tester gives about 3 free tests a day); Gmail spam rate | Launch day, monthly | Send the auto-reply to a Gmail address and a mail-tester address |
| UptimeRobot free | Free, commercial use allowed | 50 monitors, 5-minute checks, keyword monitors | Operations | Monitor home (keyword), contact and `sitemap.xml` |

Skipped: google/schemarama (archived in 2024). For schema, use the Rich Results Test, the Schema Markup Validator and `schema-dts` types in the build.

## Licence traps (hard rules)

- Vercel Hobby: no commercial use, so no client sites on it.
- Unicorn Studio free: badge and no commercial licence. Rive free: splash screen on exports.
- Unsplash API: not for automated use. unDraw: no automated downloading.
- Skipped (checked December 2026): Shipframe (getshipframe.com) makes App Store screenshots; we build marketing sites, not apps.
- Fontshare: no subsetting, converting or committing font files to a public repo. Pangram Pangram and Off-Type free fonts: personal trials only. Every site keeps `fonts/LICENCES.md`.
- Coolors: no palettes in automated builders or templates. `apca-w3`: do not ship a changed APCA in a public tool.
- React Bits: use in client projects, never copy its source into this repo.
- Sketchfab: CC0, CC BY or CC BY-SA only, credited. Never NonCommercial or Editorial.
- anthropics/skills and vercel-labs/agent-skills have no repo-wide licence: check each skill's own licence before copying anything.
- Codrops demos: MIT, but check for Shadertoy-derived shaders, which are often non-commercial.

## Skip

Tools that poison AI scrapers, trap bots or scramble code. They work against search and AI visibility. See [security.md](security.md).
