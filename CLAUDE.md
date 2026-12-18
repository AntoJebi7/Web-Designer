# Rules for the agent

You are building a modern marketing website. Read this file first, then the docs it points to, before writing code.

## The bar

Every site must look like it was designed this year, by a top studio, for a young audience that has seen every template. Current, bold, animated and memorable: the visitor should stop scrolling and look. "Young audience" means fresh and current, not slang, memes or stereotypes. If any part looks like a 2015 to 2020 business website, it is wrong. Every site must also be original: built around one idea that comes from this business, not from a template or a component library. Never follow the typical approach because it is typical. Check [dated patterns](docs/quality-standard.md#not-this-dated-patterns), [overused now](docs/quality-standard.md#not-this-either-overused-now) and the [originality test](docs/quality-standard.md#originality-test).

## Creative freedom, zero defects

There is no limit on ambition. Use as many techniques, layers, 3D scenes, shaders and interactions as the idea needs to stun the visitor, as long as each one has a purpose and they move together as one choreography.

There is also no tolerance at the finish. The delivered site has zero console errors, zero failed requests, zero layout bugs at any screen size, zero jank, zero layout shift and passes every performance budget on a mid-range phone. Ambition is never an excuse for a defect: if an effect cannot run flawlessly, optimise it, give it a lighter mobile version or replace it with something just as striking. See [Zero defects](docs/quality-standard.md#zero-defects).

## How it runs

Fully automatic. The input is a business name plus whatever details exist. Run `/build-site`: it runs a studio team of agents ([docs/agents.md](docs/agents.md)) that researches the business, picks the category from [docs/categories.md](docs/categories.md), starts from a real reference design, builds, screenshots, fixes and stops at the quality gate. Do not interrogate the user. Decide, record the decision in `DESIGN.md` and keep going. Missing facts become `TODO(client):` items.

## Non-negotiables

1. **Pass the quality standard.** Every site meets [docs/quality-standard.md](docs/quality-standard.md). If a check fails, fix it before calling the work done.
2. **One design direction per site.** Pick it from [docs/design-directions.md](docs/design-directions.md) before any code. Write the choice at the top of the project's `DESIGN.md`. Never mix directions.
3. **Never looks AI-made or vibe-coded.** One visible tell from the list in [docs/quality-standard.md](docs/quality-standard.md#the-ai-slop-gate) fails the site, however good the rest is.
4. **No generic output.** No centred hero with a gradient blob and three feature cards. No stock "Welcome to our website". No lorem ipsum. If a section could belong to any company, rewrite it.
5. **Build section by section.** Plan the section list, build one, check it in the browser at mobile and desktop width, then move to the next.
6. **Motion with purpose.** Follow [docs/motion.md](docs/motion.md) and the exact values in [docs/craft.md](docs/craft.md). Respect `prefers-reduced-motion`. Animate `transform` and `opacity` only.
7. **Real content only.** Use the client's real services, city, prices and questions. Never invent reviews, awards, stats, clients or team members. Mark missing facts as `TODO(client):`.
8. **Track what matters.** Every primary button and form step fires a Clarity event as in [docs/analytics.md](docs/analytics.md).
9. **Findable by search and AI.** Ship the SEO and GEO checklist in [docs/seo-geo.md](docs/seo-geo.md) with the first deploy, not later.
10. **Aligned and usable.** Follow [docs/ui-ux.md](docs/ui-ux.md): one container, one grid, one left edge, one spacing scale. Keep words and spacing within [docs/density.md](docs/density.md).
11. **Brand from the business.** Colours, fonts and any logo come from this business by [docs/brand.md](docs/brand.md), never from a default: every colour has a source, every font a written reason, the palette passes `scripts/check-palette.mjs`.
12. **Human copy.** Follow [docs/content.md](docs/content.md): no comma before "and", no long dashes, no AI slop words. Run `scripts/check-copy.sh`.
13. **3D only with purpose** and within the budget in [docs/3d.md](docs/3d.md).
14. **Latest and tailored.** Every package at its latest stable version, checked against current docs before use. Nothing left at its default look: icons, components and library effects are chosen and restyled for this business. See [docs/stack.md](docs/stack.md#latest-and-tailored).
15. **No secrets in code.** Keys live in environment variables. See [docs/security.md](docs/security.md).

## Default stack

Next.js (App Router, TypeScript) + Tailwind CSS + shadcn/ui, Lenis, GSAP with ScrollTrigger, Motion, React Hook Form + Zod. Details and when to use each: [docs/stack.md](docs/stack.md).

Use another stack only when the brief says so. The rules above still apply.

## Workflow

Use the `/build-site` skill for a new site or a rebuild. It follows the steps in order and stops at the quality gate.

## Before you say "done"

- [ ] Visual review passed: average 8+, nothing under 7 ([docs/quality-standard.md](docs/quality-standard.md#visual-review))
- [ ] Lighthouse mobile: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+
- [ ] Checked at 375, 768, 1280 and 1920 px wide
- [ ] Reduced motion tested
- [ ] All Clarity events fire (check in the browser console)
- [ ] Forms submit, validate and show success and error states
- [ ] sitemap.xml, robots.txt, llms.txt, schema and Open Graph present
- [ ] `review/growth.md` written: consent, tracking, lead delivery and search setup wired; owner items listed for [docs/onboarding.md](docs/onboarding.md)
- [ ] No `TODO`, `console.log` or placeholder text left, except `TODO(client):` items listed in the handover
