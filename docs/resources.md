# Resources

Outside tools that help. Read any third-party skill's files before installing it; anyone can publish one.

## Design and motion sources

| Resource | What it gives | Notes |
|---|---|---|
| MotionSites (motionsites.ai) | 1,000+ award-level website design prompts by category, animated hero backgrounds, sections, 3D sites. An MCP that lets the agent search and read designs directly. A free Claude skill with 16 free designs, 58 technique recipes and a screenshot review loop | Free skill and free MCP connection; the full library needs a paid plan (3 months, yearly, lifetime or one-off prompt packs; check the site for current prices). Paid plans allow personal and client work. Prompts and media are not to be resold or redistributed, so never commit them to a public repo |
| Obsydian (obsydian.website/library) | 65 website and component prompts by category (SaaS, e-commerce, food, real estate, 3D, fantasy, hospitality) plus components (cursors, buttons, navigation, cards). Previews are public | **Free prompts only** (28 of 65; no paid plan). Free prompts need a free account and are licensed for own and client commercial projects. Prompt files may not be redistributed: keep them in `references/private/obsydian/` (git-ignored), never in the public repo |
| GetLayers (getlayers.ai) | Prompt library of cinematic templates, 3D WebGL scenes, sections, video backgrounds and gradients, up to 20 new a week. A free curated set includes the full prompt, no card. Free Next.js 16 starter. Paid: Unlimited US$99 a year or US$139 lifetime; Plus US$149 a year or US$199 lifetime (4K backgrounds, gradients, live tuning, Figma); Full Stack US$249 lifetime adds source code and the GetLayers MCP (search, pull and build layers from Claude Code; generation by credits) | Every layer, free ones included, has a commercial licence with no attribution and no site limit (checked December 2026). **We use the free set only.** Save free prompts to `references/private/getlayers/`, pass them through the quality filter in [references.md](references.md#quality-filter) and reshape each one (subject, palette, type, timing) for the business, never ship one untouched |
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
| `ui-ux-pro-max` | nextlevelbuilder/ui-ux-pro-max-skill (MIT): `npx skills add nextlevelbuilder/ui-ux-pro-max-skill` | Searchable design data: 194 palettes with reasoning, 74 font pairings, 141 UX rules, 80 styles, a design-system generator and a pre-delivery checklist. Input for the design director, never the final answer |
| `awesome-design-md` | VoltAgent/awesome-design-md (MIT) | DESIGN.md files of well-known product sites |
| `ui-taste` | uizze.sh | Visual polish and judgement |
| `landing-page-design` | elayadesign/ai-design-skills (MIT, checked December 2026) | Reference only, do not install as an active skill: it fixes one font list, flat backgrounds, a grey heading gradient and a mandatory word reveal for every site, which fights our per-business design; it also asks intake questions. Its useful rules are already in [craft.md](craft.md#rules-adopted-from-other-skills) |
| `figma-designer` | same repo (MIT) | Designs inside Figma with variables, text styles and components in every state. Install only when a Figma file is a deliverable |
| `redesign-skill` | elayadesign/redesign-skill | Upgrading an existing site instead of starting over |
| `motionsites-web-builder` | MotionSites | Reference designs, 58 effect recipes, screenshot review loop |
| `design-taste-frontend`, `impeccable` | skills.sh | Pushing visuals past generic output, design critique |
| `gsap-*` skills | GreenSock (official) | Correct GSAP, ScrollTrigger and React patterns |
| GEO audits | zubair-trabzada/geo-seo-claude, Cognitic-Labs/geoskills | AI search visibility audits (this repo has its own `/geo-audit` too) |

## Checking tools

| Tool | Use |
|---|---|
| PageSpeed Insights, Lighthouse | Performance, accessibility, SEO scores |
| SlopScan (slopscan.co) | Checks a live page for generic "AI-looking" design and gives a fix prompt |
| Google Search Console | Rankings, queries, indexing |
| Microsoft Clarity | Heatmaps, recordings, events |
| Rich Results Test, Schema Markup Validator | Schema checks |
| WAVE, axe DevTools | Accessibility checks |

## Licence traps (hard rules)

- Vercel Hobby: no commercial use, so no client sites on it.
- Unicorn Studio free: badge and no commercial licence. Rive free: splash screen on exports.
- Unsplash API: not for automated use. unDraw: no automated downloading.
- Fontshare: no subsetting, converting or committing font files to a public repo. Pangram Pangram and Off-Type free fonts: personal trials only.
- React Bits: use in client projects, never copy its source into this repo.
- Sketchfab: CC0, CC BY or CC BY-SA only, credited. Never NonCommercial or Editorial.
- anthropics/skills and vercel-labs/agent-skills have no repo-wide licence: check each skill's own licence before copying anything.
- Codrops demos: MIT, but check for Shadertoy-derived shaders, which are often non-commercial.

## Skip

Tools that poison AI scrapers, trap bots or scramble code. They work against search and AI visibility. See [security.md](security.md).
