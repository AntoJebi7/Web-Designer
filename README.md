# Web Designer Brain

A working playbook for an AI coding agent (Claude Code, Cursor, Codex) to build modern marketing websites that look current, load fast, get found by search and AI engines yet still come out different every time.

Open this repo (or copy its `skills/` and `docs/` into a project) and the agent reads the rules before it writes any code.

## What it gives you

| Area | Where |
|---|---|
| The quality bar every site must pass | [docs/quality-standard.md](docs/quality-standard.md) |
| The stack and which library does what | [docs/stack.md](docs/stack.md) |
| The agent team and how it works together | [docs/agents.md](docs/agents.md) |
| Business categories: what each kind of business gets | [docs/categories.md](docs/categories.md) |
| Full design recipe for each of the 16 categories | [docs/category-recipes.md](docs/category-recipes.md) |
| Design directions, so each site looks different | [docs/design-directions.md](docs/design-directions.md) |
| Craft: exact type, colour, spacing and motion values | [docs/craft.md](docs/craft.md) |
| Brand: colour, fonts and logo drawn from the business, with a palette checker | [docs/brand.md](docs/brand.md) |
| Density: words per section, line length, gaps and text over images | [docs/density.md](docs/density.md) |
| Signature techniques with code (product wheel and more) | [docs/techniques.md](docs/techniques.md) |
| Responsive: mobile versions of effects, no overflow | [docs/responsive.md](docs/responsive.md) |
| Media: finding, checking and crediting assets | [docs/media.md](docs/media.md) |
| References, reverse engineering and scraping the business's own data | [docs/references.md](docs/references.md) |
| Motion rules (scroll, hover, page transitions) | [docs/motion.md](docs/motion.md) |
| UI, UX, layout and alignment | [docs/ui-ux.md](docs/ui-ux.md) |
| Copy rules, house style, no AI slop | [docs/content.md](docs/content.md) |
| 3D websites | [docs/3d.md](docs/3d.md) |
| Interactive multi-step forms | [docs/interactive-forms.md](docs/interactive-forms.md) |
| Analytics and button tracking (Microsoft Clarity) | [docs/analytics.md](docs/analytics.md) |
| Growth strategy: measurement, consent, Search Console, AI visibility, leads, legal, monthly routine | [docs/strategy.md](docs/strategy.md) |
| Owner onboarding checklist: what to ask for after handover, in three tiers | [docs/onboarding.md](docs/onboarding.md) |
| SEO and GEO (being cited by AI answers) | [docs/seo-geo.md](docs/seo-geo.md) |
| Security basics for public sites | [docs/security.md](docs/security.md) |
| Outside resources worth using | [docs/resources.md](docs/resources.md) |
| Running unattended until done | [docs/autonomy.md](docs/autonomy.md) |
| The research behind all of this | [research/](research/README.md) |

## Skills (Claude Code)

| Command | What it does |
|---|---|
| `/build-site <business name>` | Fully automatic: researches the business, picks category, direction and a reference design, builds, screenshots and fixes, then runs the quality gate |
| `/geo-audit <url>` | Audits how search and AI engines see a site, scores it and writes the fixes |
| `/intent-pages` | Finds comparison and pricing searches in Search Console and adds the sections those searchers want |

Agents live in `agents/` (researcher, design director, copywriter, section builder, visual reviewer, QA auditor, growth strategist). Copy them to `.claude/agents/` in a project or `~/.claude/agents/`.

Skills live in `skills/`. Copy them to `.claude/skills/` in a project, or to `~/.claude/skills/` to use them everywhere.

## Layout check

`node scripts/check-layout.mjs http://localhost:3000 / /contact` checks 11 screen sizes for sideways scroll, cut-off text, edge problems, tiny text and small tap targets, with screenshots. It also checks type and spacing: body line length and line height, body size on phones, too many font families, script fonts used where they cannot be read, overlapping text and heading spacing.

## Palette check

`node scripts/check-palette.mjs palette.json` checks a palette before any page is built: contrast (WCAG 2.2 and APCA), gamut, weak or muddy colours, near-duplicates, stock default colours, competitor clashes and gradients that grey out. Needs `npm i -D culori colorjs.io` in the site project.

## Copy check

`bash scripts/check-copy.sh src app` flags long dashes, serial commas, AI slop words and placeholder text.

## How a site gets built

Type `/build-site` and the business name. Everything else is automatic:

1. **Research**: the agent reads the business's site, map listing and socials for real facts.
2. **Category**: it picks the category and gets a direction, hero idea and section list.
3. **Reference**: it starts from a real award-level design (MotionSites if connected), then makes it the business's own.
4. **Build**: section by section, with motion, Clarity events, the multi-step form, schema, sitemap, robots and llms.txt.
5. **Look and fix**: screenshots, a ten-point visual score, fixes until it scores 8 or more.
6. **Gate**: the quality standard. Nothing ships below it. In the same round the growth strategist wires consent, tracking, lead delivery and search setup.
7. **Handover**: the site, the scores and one onboarding list for the owner: the accounts and facts still needed, in three tiers.

Missing facts are listed as `TODO(client):` items instead of being invented.

## Run it unattended

Start it with `/goal` so Claude keeps working until `review/PASS` exists. See [docs/autonomy.md](docs/autonomy.md).

## Works best with

- The MotionSites skill and MCP (see [docs/resources.md](docs/resources.md#motionsites-setup))
- GSAP official skills, `frontend-design` or `design-taste-frontend`, `web-design-guidelines`
- A screenshot tool (Playwright) so the agent can see what it built

## Rule for this repo

This repo is public. It holds method only: no client names, credentials, keys, internal links or private data.
