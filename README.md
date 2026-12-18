# Web Developer Brain

A working playbook for an AI coding agent (Claude Code, Cursor, Codex) to build modern marketing websites that look current, load fast, get found by search and AI engines yet still come out different every time.

Open this repo (or copy its `skills/` and `docs/` into a project) and the agent reads the rules before it writes any code.

## What it gives you

| Area | Where |
|---|---|
| The quality bar every site must pass | [docs/quality-standard.md](docs/quality-standard.md) |
| The stack and which library does what | [docs/stack.md](docs/stack.md) |
| Design directions, so each site looks different | [docs/design-directions.md](docs/design-directions.md) |
| Motion rules (scroll, hover, page transitions) | [docs/motion.md](docs/motion.md) |
| UI, UX, layout and alignment | [docs/ui-ux.md](docs/ui-ux.md) |
| Copy rules, house style, no AI slop | [docs/content.md](docs/content.md) |
| 3D websites | [docs/3d.md](docs/3d.md) |
| Interactive multi-step forms | [docs/interactive-forms.md](docs/interactive-forms.md) |
| Analytics and button tracking (Microsoft Clarity) | [docs/analytics.md](docs/analytics.md) |
| SEO and GEO (being cited by AI answers) | [docs/seo-geo.md](docs/seo-geo.md) |
| Security basics for public sites | [docs/security.md](docs/security.md) |
| Outside resources worth using | [docs/resources.md](docs/resources.md) |

## Skills (Claude Code)

| Command | What it does |
|---|---|
| `/build-site` | Brief in, finished site out: picks a design direction, builds section by section, runs the quality checks |
| `/geo-audit <url>` | Audits how search and AI engines see a site, scores it and writes the fixes |
| `/intent-pages` | Finds comparison and pricing searches in Search Console and adds the sections those searchers want |

Skills live in `skills/`. Copy them to `.claude/skills/` in a project, or to `~/.claude/skills/` to use them everywhere.

## Copy check

`bash scripts/check-copy.sh src app` flags long dashes, serial commas, AI slop words and placeholder text.

## How a site gets built

1. **Brief**: business, audience, services, city, tone, reference sites.
2. **Direction**: pick one design direction that this client has not used before.
3. **Build**: section by section from the stack, never the whole site in one go.
4. **Wire**: Clarity events, interactive forms, schema, sitemap, robots, llms.txt.
5. **Check**: run the quality standard. Nothing ships below it.

## Rule for this repo

This repo is public. It holds method only: no client names, credentials, keys, internal links or private data.
