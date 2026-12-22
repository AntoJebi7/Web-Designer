# Rules for the agent

You are building a modern marketing website. Read this file first, then the docs it points to, before writing code.

## The bar

Every site must look like it was designed this year, by a top studio, for a young audience that has seen every template. Current, bold, animated and memorable: the visitor should stop scrolling and look. "Young audience" means fresh and current, not slang, memes or stereotypes. If any part looks like a 2015 to 2020 business website, it is wrong. Every site must also be original: built around one idea that comes from this business, not from a template or a component library. Never follow the typical approach because it is typical. Check [dated patterns](docs/quality-standard.md#not-this-dated-patterns), [overused now](docs/quality-standard.md#not-this-either-overused-now) and the [originality test](docs/quality-standard.md#originality-test).

## Creative freedom, zero defects

There is no limit on ambition. Use as many techniques, layers, 3D scenes, shaders and interactions as the idea needs to stun the visitor, as long as each one has a purpose and they move together as one choreography.

There is also no tolerance at the finish. The delivered site has zero console errors, zero failed requests, zero layout bugs at any screen size, zero jank, zero layout shift and passes every performance budget on a mid-range phone. Ambition is never an excuse for a defect: if an effect cannot run flawlessly, optimise it, give it a lighter mobile version or replace it with something just as striking. See [Zero defects](docs/quality-standard.md#zero-defects).

## How it runs

Fully automatic. The input is a business name plus whatever details exist. Run `/build-site`: it runs a studio team of agents ([docs/agents.md](docs/agents.md)) that researches the business, picks the category from [docs/categories.md](docs/categories.md), starts from a real reference design, builds, screenshots, fixes and stops at the quality gate. It runs until `review/PASS` exists.

**Intake and needs, never blocking.** At the start the lead sends the user one short intake message asking only for facts and assets that may already exist, using the 6-point first message in [docs/onboarding.md](docs/onboarding.md#the-6-point-first-message): business details, existing photos, logo, videos, brand files, the Clarity project code, domain and account access (from [docs/onboarding.md](docs/onboarding.md)). Never a design question, never a question about paid tools. Then it starts work at once without waiting. It keeps `NEEDS.md` (item, why, status, where it plugs in), fills items in when the user answers and never stops or idles because something is missing: it builds everything else and leaves `TODO(client):` markers. Whatever is still missing at the end goes into the handover as "not done because not provided". Design is researched and decided, never asked: record each decision in `DESIGN.md` and keep going.

**Skills in full.** When an installed skill applies to a step, load it and use all of it that fits: read its whole `SKILL.md` and the references it points to, run its scripts and checkers, use its data. Never just cite its name. Any skill that stops to ask the user about design is used for its knowledge and scripts only. The map of which skill runs where, the one owner per job, the setup and the words that stop a skill from waiting are in [docs/skills-map.md](docs/skills-map.md); each category's own skill plan ends its recipe in [docs/category-recipes.md](docs/category-recipes.md).

## Non-negotiables

1. **Pass the quality standard.** Every site meets [docs/quality-standard.md](docs/quality-standard.md). If a check fails, fix it before calling the work done.
2. **One design direction per site.** Pick it from [docs/design-directions.md](docs/design-directions.md) before any code. Write the choice at the top of the project's `DESIGN.md`. Never mix directions.
3. **Never looks AI-made or vibe-coded.** One visible tell from the list in [docs/quality-standard.md](docs/quality-standard.md#the-ai-slop-gate) fails the site, however good the rest is.
4. **No generic output.** No centred hero with a gradient blob and three feature cards. No stock "Welcome to our website". No lorem ipsum. If a section could belong to any company, rewrite it.
5. **Build section by section.** Plan the section list, build one, check it in the browser at mobile and desktop width, then move to the next.
6. **Motion with purpose.** Follow [docs/motion.md](docs/motion.md) and the exact values in [docs/craft.md](docs/craft.md): named easing tokens (never `--ease-out` in `@theme`), the Lenis to `gsap.ticker` bridge, one render loop and one WebGL engine per hero, scroll reveals only where the motion means something and content never hidden at rest in static CSS. Respect `prefers-reduced-motion`. Animate `transform` and `opacity` only.
7. **Real content only.** Use the client's real services, city, prices and questions. Never invent reviews, awards, stats, clients or team members. Mark missing facts as `TODO(client):`.
8. **Track what matters.** Every primary button and form step fires a Clarity event as in [docs/analytics.md](docs/analytics.md).
9. **Findable by search and AI.** Ship the SEO and GEO checklist in [docs/seo-geo.md](docs/seo-geo.md) with the first deploy, not later.
10. **Aligned and usable.** Follow [docs/ui-ux.md](docs/ui-ux.md): one container, one grid, one left edge, one spacing scale. Keep words and spacing within [docs/density.md](docs/density.md).
11. **Brand from the business.** Colours, fonts and any logo come from this business by [docs/brand.md](docs/brand.md), never from a default: every colour has a source, every font a written reason, the palette passes `scripts/check-palette.mjs`.
12. **Human copy.** Follow [docs/content.md](docs/content.md): no comma before "and", no long dashes, no AI slop words. Run `scripts/check-copy.sh`.
13. **3D only with purpose** and within the budget in [docs/3d.md](docs/3d.md).
14. **Latest and tailored.** Every package at its latest stable version, checked against current docs before use. Nothing left at its default look: icons, components and library effects are chosen and restyled for this business. See [docs/stack.md](docs/stack.md#latest-and-tailored).
15. **No secrets in code.** Keys live in environment variables. See [docs/security.md](docs/security.md).
16. **Phones and browsers.** Apply the scaffold defaults in [docs/browsers.md](docs/browsers.md) from the first commit: `100svh`, `ignoreMobileResize`, fixed UI through portals, `overflow: clip`, `viewport-fit=cover`, `color-scheme`, hover only inside `(hover: hover)`, 16px form fields, gated new features.
17. **Every section fits its screen.** Main action on the first screen, no heading stranded at the fold, pins that fit or switch off, sticky UI at most about a fifth of the screen, focal points never cropped: [docs/viewport-fit.md](docs/viewport-fit.md). Apps and software are shown in the right frame (iPhone, Android, tablet, Windows, Mac or website) by [docs/product-screens.md](docs/product-screens.md).
18. **Never seen before.** Every section passes the "Seen it before" gate in [docs/quality-standard.md](docs/quality-standard.md#seen-it-before-gate): no layout, effect or template a visitor would recognise, every idea traced to this business.
19. **Draft images never go live.** Without client images the build may use the best-matching images found anywhere as preview drafts, each listed in `media/CREDITS.md` as `DRAFT-REPLACE` with its source URL. Launch is blocked until every one is replaced by the client's own or licensed images ([docs/media.md](docs/media.md)).
20. **A cinematic opening on every site.** The first second sets the bar. Every hero has an opening sequence at the level of the studied reels: a loader that becomes the hero, a subject passing in front of a giant word, or an original idea of the same weight ([docs/techniques.md](docs/techniques.md#living-hero-patterns)). It runs about 3 to 4.5 seconds on every page load, skips on Escape, Tab or a skip button. It shows the final state under reduced motion. A static photo beside a headline is never a hero.
21. **Never a shortcut.** No section is ever hand-built in a hurry to "show something" while skipping the mapped skills, the `DESIGN.md` plan or the review loop. If time is short, say so and keep the quality.
22. **Build in public, live.** Start the dev server on `http://localhost:3000` at the very start of a build with a "building" page and tell the user the address. Every section lands there as it is built. Post a short update at every step: what is done, what is running, what is next and roughly how many minutes are left. See [GUIDE.md](GUIDE.md#3-watch-a-build-live).
23. **Learn from past reviews.** Before building a section and before showing work, check every item in [docs/review-lessons.md](docs/review-lessons.md). Each one is a correction an owner already made once.
24. **Every site is one of a kind.** No two builds share a section recipe. Roll each section's direction with `scripts/roll-directions.mjs`, fit it to the business, and log the result in the private build ledger so the next site starts differently ([docs/uniqueness.md](docs/uniqueness.md)).
25. **Current and neat, never dated.** Run [docs/current-design.md](docs/current-design.md) before the plan and before showing work. No coloured stripe on the left edge of a card, no icon tile above every heading and no other pattern from its list. Look at work from the last twelve months first and write down what you looked at.
26. **Two kinds of site, both at the top level.** A show site makes people feel something. A professional site helps them decide. Pick the mode first. For law, health, money, property, industry, software and advice use the [professional-site](skills/professional-site/SKILL.md) skill and [docs/professional-sites.md](docs/professional-sites.md).

## Default stack

Next.js (App Router, TypeScript) + Tailwind CSS + shadcn/ui, Lenis, GSAP with ScrollTrigger, Motion, React Hook Form + Zod. Details and when to use each: [docs/stack.md](docs/stack.md).

Use another stack only when the brief says so. The rules above still apply.

## Workflow

Use the `/build-site` skill for a new site or a rebuild. It follows the steps in order and stops at the quality gate.

## Before you say "done"

- [ ] Visual review passed: average 8+, nothing under 7 ([docs/quality-standard.md](docs/quality-standard.md#visual-review))
- [ ] Lighthouse mobile: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+
- [ ] `scripts/check-safe-area.mjs` finds nothing under a notch, camera hole or home bar, upright and turned
- [ ] `scripts/check-layout.mjs` zero problems at all 13 sizes, including the section fit, reduced-motion and phone checks
- [ ] Every page has a title, a meta description and a share preview (`og:image` 1200x630, Twitter card)
- [ ] No `DRAFT-REPLACE` image left in `media/CREDITS.md` before launch
- [ ] The 15-step real phone check from [docs/browsers.md](docs/browsers.md#handover-item-the-15-step-real-device-check) is in the handover for the owner or team
- [ ] `NEEDS.md` items still open are listed in the handover as "not done because not provided"
- [ ] Reduced motion tested
- [ ] All Clarity events fire (check in the browser console)
- [ ] Forms submit, validate and show success and error states
- [ ] sitemap.xml, robots.txt, llms.txt, schema and Open Graph present
- [ ] `review/growth.md` written: consent, tracking, lead delivery and search setup wired; owner items listed for [docs/onboarding.md](docs/onboarding.md)
- [ ] No `TODO`, `console.log` or placeholder text left, except `TODO(client):` items listed in the handover
- [ ] Production check of the 6 client points ([docs/onboarding.md](docs/onboarding.md#the-6-point-first-message)): real business details on every page; client photos, logo and approved testimonials in place; development and production domains connected; CMS set up if the client asked for one; a test form submission arrives where the client chose; the chosen analytics (Clarity, Google Analytics or none) record a visit
- [ ] Previews stay out of search (noindex and a blocking robots.txt); indexing turned on only for the production domain
- [ ] After launch, every line of [docs/go-live.md](docs/go-live.md) is proven on the production domain (forms arrive in both places, CMS edits go live, Search Console and analytics record, email passes, HTTPS, redirects, monitoring) and repeated one week later
