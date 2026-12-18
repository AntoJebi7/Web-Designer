# Web Designer Brain

A working playbook for an AI coding agent (Claude Code, Cursor, Codex) to build modern marketing websites that look current, load fast, get found by search and AI engines yet still come out different every time.

Open this repo (or copy its `skills/` and `docs/` into a project) and the agent reads the rules before it writes any code.


## What it can do

Short recordings of demos built with the playbook's own rules (sample words and shapes, no client work). Open them in [showcase/](showcase/README.md).

<table>
<tr>
<td width="33%"><img src="showcase/media/opening.gif" alt="Loader that turns into the hero"><br><b>Loader becomes the hero.</b> Mark draws, cards deal into a rail, no cut.</td>
<td width="33%"><img src="showcase/media/pinned-slats.gif" alt="Pinned scene with a slat wipe between three words"><br><b>Pinned scroll scene.</b> Blinds wipe between three words.</td>
<td width="33%"><img src="showcase/media/counter.gif" alt="Split-flap board and rolling digit counters"><br><b>Split-flap and dial counters.</b> Words flip in, numbers roll.</td>
</tr>
<tr>
<td><img src="showcase/media/step-form.gif" alt="Step form with chips and a progress bar"><br><b>Short step form.</b> Tapped chips, progress, contact last.</td>
<td><img src="showcase/media/micro.gif" alt="Roll button, magnetic button, underline and card hover"><br><b>Micro-interactions.</b> Roll, magnetic, underline, card lift.</td>
<td><img src="showcase/media/phone-desktop.gif" alt="Same section on desktop and on a phone"><br><b>Phone and desktop.</b> Same section, lighter on the phone.</td>
</tr>
</table>

**Full catalogue: [showcase/CATALOGUE.md](showcase/CATALOGUE.md)** lists every effect, section type, design direction, animation and prompt template by name, with the skills and library that build each one.

Beyond motion:

- **Research first:** the business, its rivals and its own material before any design. [research/](research/README.md), [references](docs/references.md)
- **A different site every time:** rolled direction, type, colour and layout menus. [uniqueness](docs/uniqueness.md), [design directions](docs/design-directions.md)
- **Writing:** plain copy in the house style, checked by a script. [content](docs/content.md)
- **Phone-first checks:** 13 screen sizes, iPhone and Android pitfalls, section fit. [responsive](docs/responsive.md), [browsers](docs/browsers.md), [viewport fit](docs/viewport-fit.md)
- **Search and AI answers:** SEO and GEO built in. [seo-geo](docs/seo-geo.md)
- **Analytics:** Clarity, button tracking and Search Console. [analytics](docs/analytics.md), [strategy](docs/strategy.md)
- **Step forms:** short, tapped, saved and delivered. [interactive forms](docs/interactive-forms.md)
- **Preview, then go live:** a preview site first, then a go-live check that proves forms, CMS, search and analytics on production. [go-live](docs/go-live.md)
- **Review lessons:** every review feeds back into the rules. [review lessons](docs/review-lessons.md)

**Hero prompt library:** [docs/prompts/](docs/prompts/README.md), reusable briefs for signature opening heroes.

**New here? Start with [GUIDE.md](GUIDE.md):** setup, starting a build, watching it live at localhost:3000, running it to the end with `/goal` and going live.

## What it gives you

| Area | Where |
|---|---|
| The quality bar every site must pass | [docs/quality-standard.md](docs/quality-standard.md) |
| The stack and which library does what | [docs/stack.md](docs/stack.md) |
| The agent team and how it works together | [docs/agents.md](docs/agents.md) |
| Business categories: what each kind of business gets | [docs/categories.md](docs/categories.md) |
| Full design recipe and skills plan for each of the 20 categories (real estate in depth: MLS, maps, tours, floor plans) | [docs/category-recipes.md](docs/category-recipes.md) |
| Design directions, so each site looks different | [docs/design-directions.md](docs/design-directions.md) |
| Craft: exact type, colour, spacing and motion values | [docs/craft.md](docs/craft.md) |
| Brand: colour, fonts and logo drawn from the business, with a palette checker | [docs/brand.md](docs/brand.md) |
| Density: words per section, line length, gaps and text over images | [docs/density.md](docs/density.md) |
| Signature techniques with code (product wheel and more) | [docs/techniques.md](docs/techniques.md) |
| Responsive: mobile versions of effects, no overflow | [docs/responsive.md](docs/responsive.md) |
| Phones and browsers: support rules, iPhone and Android pitfalls with fixes, scaffold defaults, testing on a real phone | [docs/browsers.md](docs/browsers.md) |
| Section fit: first screen, headings at the fold, pins, sticky bars, focal points, density per screen | [docs/viewport-fit.md](docs/viewport-fit.md) |
| Skills map: setup, order of use, one owner per job, the scripts to run and how to stop a skill from waiting | [docs/skills-map.md](docs/skills-map.md) |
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
| Deploy: Docker image, IP preview on a shared server, safety rules, domain day | [docs/deploy.md](docs/deploy.md) |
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

`node scripts/check-layout.mjs http://localhost:3000 / /contact` checks 13 screen sizes (including a foldable and a short laptop) for sideways scroll, cut-off text, edge problems, tiny text and small tap targets, with screenshots. It also checks type and spacing: body line length and line height, body size on phones, too many font families, script fonts used where they cannot be read, overlapping text and heading spacing. Section fit: the main action on the first screen, headings stranded at the fold, pinned or sticky content taller than the screen, sticky bars over 22% of the screen and cropped focal areas, with one screenshot per section. Phones and browsers: fixed or sticky elements that break inside their parents, form fields that make iOS zoom, autoplay video rules, extra WebGL contexts, a CSS scan for `100vh`, sticky hover and fixed backgrounds, a reduced-motion pass and a no-JavaScript pass.

## Palette check

`node scripts/check-palette.mjs palette.json` checks a palette before any page is built: contrast (WCAG 2.2 and APCA), gamut, weak or muddy colours, near-duplicates, stock default colours, competitor clashes and gradients that grey out. Needs `npm i -D culori colorjs.io` in the site project.

## Copy check

`bash scripts/check-copy.sh src app` flags long dashes, serial commas, AI slop words and placeholder text.

## How a site gets built

Type `/build-site` and the business name. Everything else is automatic:

1. **Intake, never blocking**: one short message asks for what may already exist (business details, photos, logo, videos, brand files, the Clarity code, domain and account access). Work starts at once without waiting. `NEEDS.md` tracks each item (why, status, where it plugs in) and answers are put in whenever they arrive. Never a design question, never a question about paid tools.
2. **Research**: the agent reads the business's site, map listing and socials for real facts.
3. **Category**: it picks the category and gets a direction, hero idea and section list.
4. **Reference**: it starts from a real award-level design (MotionSites if connected), then makes it the business's own until nobody could have seen it before.
5. **Build**: phone and browser defaults first, then section by section, with motion, Clarity events, the multi-step form, schema, sitemap, robots and llms.txt. With no client images it uses draft preview images marked `DRAFT-REPLACE`.
6. **Look and fix**: `charles-unslop` and `charles-polish`, then screenshots, a ten-point visual score, a section-by-section fit review, fixes until it scores 8 or more.
7. **Gate**: the quality standard. Nothing ships below it. In the same round the growth strategist wires consent, tracking, lead delivery and search setup. It runs until `review/PASS` exists.
8. **Handover**: the site, the scores, what was not done because it was not provided, the draft images to replace before launch, the 15-step real phone check and one onboarding list for the owner in three tiers.

Missing facts are listed as `TODO(client):` items instead of being invented. A missing item never stops the build.

## Run it unattended

Start it with `/goal` so Claude keeps working until `review/PASS` exists. See [docs/autonomy.md](docs/autonomy.md).

## Works best with

- The MotionSites skill and MCP (see [docs/resources.md](docs/resources.md#motionsites-setup))
- The skills in [docs/skills-map.md](docs/skills-map.md), each used in full: GSAP official skills, the `charles-*` skills, `hallmark` looks, genjutsu `cast` and `paint`, `threejs-*`, text-to-cad, `mls-bridge-integration`, `unslop-anything`, `impeccable`, `frontend-design`, `design-taste-frontend`, `web-design-guidelines`
- A screenshot tool (Playwright) so the agent can see what it built

## Rule for this repo

This repo is public. It holds method only: no client names, credentials, keys, internal links or private data.
