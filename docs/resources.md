# Resources

Outside tools that help. Read any third-party skill's files before installing it; anyone can publish one.

## Design and motion sources

| Resource | What it gives | Notes |
|---|---|---|
| MotionSites (motionsites.ai) | 1,000+ award-level website design prompts by category, animated hero backgrounds, sections, 3D sites. An MCP that lets the agent search and read designs directly. A free Claude skill with 16 free designs, 58 technique recipes and a screenshot review loop | Free skill and free MCP connection; the full library needs a paid plan (3 months, yearly, lifetime or one-off prompt packs; check the site for current prices). Paid plans allow personal and client work. Prompts and media are not to be resold or redistributed, so never commit them to a public repo |
| GetLayers (getlayers.ai) | Copy-as-prompt cinematic templates, 3D scenes, interactive gradients, sections and backgrounds; templates ship as Next.js with a Claude Code setup | Check the licence for client work and the pricing |
| Aceternity UI, Magic UI | Copy-paste animated React components | Restyle to the site's direction |
| Spline | No-code 3D scenes to embed | Watch file size |
| Awwwards, Recent (recent.design, formerly Godly), Land-book, Lapa Ninja | Reference sites to show the agent what "current" looks like | Use 2 or 3 references per brief |

## MotionSites setup

1. **Skill (free):** install `motionsites-web-builder` into `~/.claude/skills/`. `/build-site` uses its examples and technique recipes when it is there.
2. **MCP (needs an account; full library on a paid plan):** in Claude, Settings, Connectors, Add custom connector, name `MotionSites`, URL `https://studio.motionsites.ai/api/mcp`, then sign in. For Claude Code: `claude mcp add --transport http motionsites https://studio.motionsites.ai/api/mcp` then run `/mcp` to sign in. Tools: `find_designs`, `get_prompt`, `find_backgrounds`.
3. Links shared on social media can carry a personal token in the URL. Open the plain `motionsites.ai` address instead and never paste a tokenised link into a repo.

## Agent skills

Install with the skills CLI: `npx skills add <owner/repo> --skill <name>`. Browse at skills.sh.

| Skill | From | Use for |
|---|---|---|
| `frontend-design` | anthropics/skills | Bold, specific design choices instead of generic layouts |
| `web-design-guidelines` | vercel-labs/agent-skills | Reviewing UI against design and accessibility rules |
| `vercel-react-best-practices` | vercel-labs/agent-skills | Clean, fast React and Next.js code |
| `find-skills` | vercel-labs/skills | Searching skills.sh from inside the agent |
| `ui-taste` | uizze.sh | Visual polish and judgement |
| `landing-page-design` | elayadesign/ai-design-skills (MIT) | Landing page from scratch: intake questions, structure, conversion copy, full visual system |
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

## Skip

Tools that poison AI scrapers, trap bots or scramble code. They work against search and AI visibility. See [security.md](security.md).
