# Resources

Outside tools that help. Read any third-party skill's files before installing it; anyone can publish one.

## Design and motion sources

| Resource | What it gives | Notes |
|---|---|---|
| GetLayers (getlayers.ai) | Copy-as-prompt cinematic templates, 3D scenes, interactive gradients, sections and backgrounds; templates ship as Next.js with a Claude Code setup | Check the licence for client work and the pricing |
| Aceternity UI, Magic UI | Copy-paste animated React components | Restyle to the site's direction |
| Spline | No-code 3D scenes to embed | Watch file size |
| Awwwards, Godly, Land-book, Lapa Ninja | Reference sites to show the agent what "current" looks like | Use 2 or 3 references per brief |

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
