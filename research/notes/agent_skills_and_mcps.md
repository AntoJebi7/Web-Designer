# Free agent skills, MCP servers and agent tooling the Web Designer Brain is missing (Dec 2026)

Scope: things that are NOT already in the playbook (MotionSites skill+MCP, GetLayers, anthropics frontend-design, web-design-guidelines, vercel-react-best-practices, find-skills, ui-taste, elayadesign landing-page-design/redesign-skill, geo-seo-claude, geoskills, SlopScan, official GSAP skills, design-taste-frontend, impeccable). Star counts and licences were read from the GitHub API on 2026-12-18; install counts from the skills.sh directory API the same day.

Install convention: skills install with the open `skills` CLI, `npx skills add <owner>/<repo>` (vercel-labs/skills, MIT, 44.1k stars) — [GitHub](https://github.com/vercel-labs/skills).

## Ranked gap list (summary table)

| # | Name | Owner/repo or URL | What it gives the agent | Licence / cost | Install | Popularity | Build step |
|---|---|---|---|---|---|---|---|
| 1 | Chrome DevTools MCP | ChromeDevTools/chrome-devtools-mcp | Live Chrome: screenshots, `emulate`/`resize_page`, perf traces + insights, built-in `lighthouse_audit`, console/network | BSD-3-Clause, free | `claude mcp add chrome-devtools npx chrome-devtools-mcp@latest` | 63.9k stars | Review/QA, performance |
| 2 | Playwright MCP | microsoft/playwright-mcp | Accessibility-tree browser control, multi-browser screenshots for visual QA | Apache-2.0, free | `claude mcp add playwright npx @playwright/mcp@latest` | 41.2k stars | Review/QA |
| 3 | marketingskills | coreyhaines31/marketingskills | copywriting, copy-editing, content-strategy, marketing-psychology, cro, page/site-architecture, schema, seo-audit, ai-seo, offers, pricing, ab-testing | MIT, free | `npx skills add coreyhaines31/marketingskills` | 67k stars; copywriting skill 293k installs | Research, content/copy, SEO |
| 4 | jakubkrehel/skills (interfaces.dev) | jakubkrehel/skills | better-interface ranked review, better-typography/colors/layout/motion/writing/accessibility, viewport-audit with before/after screenshots, variant | MIT, free | `npx skills add jakubkrehel/skills` | 14.3k stars; better-accessibility 49k installs | Design direction, build, review/QA |
| 5 | emilkowalski/skills | emilkowalski/skills | emil-design-eng, review-animations, improve-animations, choreograph, animation-performance, fix-layout-shift, apple-design, pick-ui-library, break-ui | MIT, free | `npx skills@latest add emilkowalski/skills` or `/plugin install emil@emilkowalski` | 66.4k stars; emil-design-eng 547k, review-animations 390k installs | Motion, review |
| 6 | addyosmani/web-quality-skills | addyosmani/web-quality-skills | Lighthouse/CWV-based skills: performance, core-web-vitals, accessibility, seo, best-practices, web-quality-audit | MIT, free | `npx skills add addyosmani/web-quality-skills` | 3.3k stars; accessibility 82k, seo 63k, CWV 41k installs | Review/QA, SEO |
| 7 | shadcn MCP + registries | ui.shadcn.com/docs/mcp | Browse/search/install from shadcn and any third-party registry (Magic UI, etc.) by natural language | MIT, free | `npx shadcn@latest mcp init --client claude` (per docs; verify) | shadcn-ui/ui 130.9k stars | Build |
| 8 | 21st MCP (formerly Magic MCP) | 21st-dev/magic-mcp, 21st.dev/mcp | Search 12,000+ React/Tailwind components; AI variants | ISC wrapper; free search but only 2 component-code retrievals/day on free account; AI generation needs paid credits | `/plugin marketplace add 21st-dev/claude-code-plugin` then `/plugin install 21st@21st` | 7.1k stars | Build (inspiration) |
| 9 | Next.js DevTools MCP | vercel/next-devtools-mcp | Live Next 16+ runtime errors, routes, logs via `/_next/mcp`; doc gateway; agent-browser gateway | MIT, free | `claude mcp add next-devtools npx next-devtools-mcp@latest` | 836 stars (official Vercel) | Build, QA |
| 10 | Vercel agent-skills (unused parts) | vercel-labs/agent-skills | react-view-transitions, composition-patterns, vercel-optimize, writing-guidelines | No repo-level licence detected by GitHub; official | `npx skills add vercel-labs/agent-skills` | 36k stars; view-transitions 230k, vercel-optimize 165k installs | Motion, build, performance |
| 11 | anti-slop (antislop) | miqdadbadjuber/anti-slop | 40 anti-slop rules in tiers + mandatory PASS/FAIL report; ui, copywriting, layout/mobile, human/a11y, code skills | MIT, free | `npx antislop-ai` or `npx skills add miqdadbadjuber/anti-slop` | 11.6k stars; antislop-copywriting 14.7k installs | Review/QA (slop gate) |
| 12 | ui-ux-pro-max | nextlevelbuilder/ui-ux-pro-max-skill | Searchable design intelligence (styles, palettes, font pairings, UX rules) | MIT, free | `npx skills add nextlevelbuilder/ui-ux-pro-max-skill` | 165k stars; 519k installs | Design direction |
| 13 | awesome-design-md | VoltAgent/awesome-design-md | DESIGN.md files describing real brand systems (Linear, Stripe, Vercel...) to anchor direction | MIT, free | clone or copy a DESIGN.md | 142k stars | Design direction |
| 14 | ui-skills registry + MCP | ibelick/ui-skills (ui-skills.com) | CLI + MCP (`https://www.ui-skills.com/mcp`, tools list_skills/get_skill) over design-engineering skills; fixing-accessibility etc. | MIT, free | `npx ui-skills start` | 12.4k stars; fixing-accessibility 25k installs | Build, review |
| 15 | claude-seo | AgriciDaniel/claude-seo | 30 sub-skills + 20 sub-agents: technical SEO, schema, E-E-A-T, local SEO, llms.txt, Lighthouse agentic browsing | MIT, free (optional paid data extensions) | see repo | 36.2k stars | SEO, handover |
| 16 | Figma MCP (official) / Framelink | figma (remote) / GLips/Figma-Context-MCP | Read frames, variables, screenshots; write to canvas (beta) | Official: Starter/View seats limited to 6 tool calls/month; Framelink MIT (needs Figma API token) | Figma docs / `npx figma-developer-mcp` (Framelink, verify) | Framelink 16.5k stars; guide 2.6k | Design direction (only if a Figma file exists) |
| 17 | Context7 / Ref MCP | upstash/context7; ref-tools/ref-tools-mcp | Up-to-date library docs (Next, Tailwind v4, Motion, R3F) to stop stale-API code | MIT; Context7 free tier with key; Ref has free tier | see repos | 66.6k / 1.2k stars | Build |
| 18 | Sub-agent libraries | msitarzewski/agency-agents; VoltAgent/awesome-claude-code-subagents; wshobson/agents | Ready-made designer / UX researcher / brand guardian / whimsy / finish-gate reviewer / ui-designer agents | MIT | copy .md into `.claude/agents/` | 176.7k / 27.4k / 43.9k stars | Design direction, review |
| 19 | Free stock image MCPs | xcollantes/free-stock-images-mcp; hellokaton/unsplash-mcp-server | Real photography search (Unsplash, Pexels, Pixabay...) instead of AI placeholder art | MIT; requires each provider's free API key | see repos | 22 / 240 stars (small) | Build (imagery) |
| 20 | Lighthouse MCPs (standalone) | priyankark/lighthouse-mcp; danielsogl/lighthouse-mcp-server | Lighthouse scores in an agent loop | MIT | see repos | 221 / 78 stars | QA — largely redundant with #1 |

## Which skills on skills.sh and GitHub are most used for UI/visual design, animation, copywriting, UX review, accessibility, Next.js performance, SEO?

### Takeaway
The highest-install design skills on skills.sh are ones the playbook already has (frontend-design 1.27M, web-design-guidelines 994k, vercel-react-best-practices 999k, design-taste-frontend 914k, ui-taste 1.19M, impeccable 496k); the biggest real gaps are copywriting/content strategy (coreyhaines31/marketingskills), motion review (emilkowalski/skills), a ranked interface reviewer (jakubkrehel/skills), and Lighthouse/CWV quality skills (addyosmani/web-quality-skills).

### Cited Findings
- skills.sh all-time leaderboard top entries: find-skills 4.86M installs, agent-browser 2.12M, anthropics frontend-design 1.27M, uizze.sh ui-taste 1.19M, remotion-best-practices 1.11M — [skills.sh leaderboard via skills.sh directory API](https://www.skills.sh/)
- Design query: design-taste-frontend 914k, emil-design-eng 547k, taste-skill high-end-visual-design 459k, redesign-existing-projects 459k, stitch-design-taste 395k, emilkowalski apple-design 386k, uxpilot-ai ui-design 256k, mattpocock design-an-interface 209k — [skills.sh](https://www.skills.sh/emilkowalski/skills/emil-design-eng)
- Copywriting: coreyhaines31/marketingskills copywriting 293k, content-strategy 206k, marketing-psychology 204k, copy-editing 187k; samber/cc-skills copywriting-hooks 7.3k, copywriting-cta 5.9k, tone-of-voice-creator 6.1k; antislop-copywriting 14.7k — [skills.sh](https://www.skills.sh/coreyhaines31/marketingskills/copywriting)
- marketingskills repo: MIT, 67k stars; skill folders include copywriting, copy-editing, content-strategy, cro, customer-research, competitor-profiling, marketing-psychology, offers, pricing, schema, seo-audit, ai-seo, programmatic-seo, site-architecture, signup, popups, ab-testing, image, video — [GitHub](https://github.com/coreyhaines31/marketingskills)
- Accessibility: addyosmani/web-quality-skills accessibility 82k, jakubkrehel better-accessibility 49k, ibelick fixing-accessibility 25k, wshobson accessibility-compliance 16k, addyosmani/agent-skills accessibility-engineering 14k — [skills.sh](https://www.skills.sh/addyosmani/web-quality-skills/accessibility)
- Animation: emilkowalski review-animations 390k; most other "animation" hits are video tools (HeyGen hyperframes-animation 1.0M, remotion-markup 599k) — [skills.sh](https://www.skills.sh/emilkowalski/skills/review-animations)
- emilkowalski/skills (MIT, 66.4k stars) contains animate, animation-performance, animation-vocabulary, apple-design, break-ui, choreograph, emil-design-eng, find-animation-opportunities, fix-layout-shift, gestures, improve-animations, interrupt-ui, learn-taste, pick-ui-library, review-animations, ui-research; install `npx skills@latest add emilkowalski/skills` or `/plugin install emil@emilkowalski` — [GitHub](https://github.com/emilkowalski/skills)
- jakubkrehel/skills (MIT, 14.3k stars): better-interface "returns one ranked report" across a11y, layout, writing, typography, color, UI polish, motion; viewport-audit "audits your app at every width... saves annotated before and after screenshots"; explain-interface explains how a live site/effect was built from a URL or screenshot; variant builds multiple variants — [GitHub README](https://github.com/jakubkrehel/skills)
- Next.js/perf: vercel-react-view-transitions 230k, vercel-optimize 165k, cloudflare web-perf 159k, addyosmani agent-skills performance-optimization 97k, addyosmani core-web-vitals 41k, vercel/next.js next-cache-components-adoption 42k and next-dev-loop 31k — [skills.sh](https://www.skills.sh/vercel-labs/agent-skills/vercel-react-view-transitions)
- vercel-labs/agent-skills also ships composition-patterns, react-view-transitions, vercel-optimize, writing-guidelines, deploy-to-vercel (repo has no licence detected by GitHub API) — [GitHub](https://github.com/vercel-labs/agent-skills)
- addyosmani/web-quality-skills (MIT, 3.3k stars): "Agent Skills for optimizing web quality based on Lighthouse and Core Web Vitals"; skills accessibility, best-practices, core-web-vitals, performance, seo, web-quality-audit — [GitHub](https://github.com/addyosmani/web-quality-skills)
- SEO: marketingskills seo-audit 289k, ai-seo 193k, programmatic-seo 184k; iannuttall/seo 70k (Apache-2.0; connects agent to real Search Console, GA, Bing data via MCP/CLI); addyosmani seo 63k; firecrawl-seo-audit 33k — [skills.sh](https://www.skills.sh/coreyhaines31/marketingskills/seo-audit), [iannuttall/seo](https://github.com/iannuttall/seo)
- AgriciDaniel/claude-seo: MIT, 36.2k stars, "30 sub-skills + 20 sub-agents covering technical SEO, E-E-A-T, schema, GEO/AEO, agent readiness (Lighthouse Agentic Browsing, WebMCP, llms.txt)... local SEO" with 8 optional live-data extensions — [GitHub](https://github.com/AgriciDaniel/claude-seo)
- nextlevelbuilder/ui-ux-pro-max-skill: MIT, 165k stars, 519k installs — [GitHub](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- anthropics/skills (209k stars) also contains brand-guidelines, theme-factory, canvas-design, webapp-testing, web-artifacts-builder; repo has no top-level licence detected, each skill carries its own LICENSE.txt — [GitHub](https://github.com/anthropics/skills)
- Awesome lists for further discovery: VoltAgent/claude-code-skills (MIT, 38.2k, "1000+ agent skills"), ComposioHQ/awesome-claude-skills (81.8k, no licence), travisvn/awesome-claude-skills (16.1k), heilcheng/awesome-agent-skills (MIT, 6.5k), hesreallyhim/awesome-claude-code (60.3k) — [GitHub API results](https://github.com/VoltAgent/claude-code-skills)

### Inferences
- Copywriting/content strategy is the largest uncovered role: the playbook's skills are visual; marketingskills (copywriting + copy-editing + marketing-psychology + customer-research + page architecture) fills the "content strategist" role and is the best-proven free option.
- For motion, GSAP official skills cover API usage but not taste/review; emilkowalski review-animations + choreograph + animation-performance cover "should this animate, and does it feel right".
- For a QA gate, combine jakubkrehel better-interface + viewport-audit with addyosmani web-quality-audit; they produce ranked reports the agent can loop on.
- Several Emil Kowalski and antislop skills already appear installed in this user's local Claude environment, but they are not listed in the playbook, so the repo should document them.

### Gaps
- No licence detected for vercel-labs/agent-skills and anthropics/skills at repo level; per-skill licences should be checked before vendoring copies into the public repo.
- Did not read the SKILL.md of every recommended skill; descriptions above are from READMEs / directory listings.

## Which MCP servers help website building?

### Takeaway
Chrome DevTools MCP is the single most valuable missing MCP (screenshots, device emulation, perf traces AND a built-in `lighthouse_audit`), with Playwright MCP as the cross-browser complement; shadcn MCP is the free component-registry route, while 21st MCP is useful only for search/inspiration on its free tier (2 code retrievals/day).

### Cited Findings
- chrome-devtools-mcp: BSD-3-Clause, 63.9k stars; config `"command": "npx", "args": ["-y", "chrome-devtools-mcp@latest"]`; tools include take_screenshot, take_snapshot, emulate, resize_page, performance_start_trace/stop_trace, performance_analyze_insight, lighthouse_audit, screencast_start, get_css_styles, list_console_messages; collects usage statistics by default with an opt-out — [GitHub README](https://github.com/ChromeDevTools/chrome-devtools-mcp), [Tool reference](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/tool-reference.md)
- microsoft/playwright-mcp: Apache-2.0, 41.2k stars — [GitHub](https://github.com/microsoft/playwright-mcp)
- vercel-labs/agent-browser: Apache-2.0, 56.5k stars, "Browser automation CLI for AI agents"; skill has 2.12M installs (2nd on skills.sh) — [GitHub](https://github.com/vercel-labs/agent-browser)
- next-devtools-mcp: MIT, "discovers running Next.js 16+ dev servers and proxies their built-in MCP endpoint (/_next/mcp) so agents get live runtime errors, routes, and logs"; `claude mcp add next-devtools npx next-devtools-mcp@latest` — [GitHub](https://github.com/vercel/next-devtools-mcp)
- shadcn MCP server lets assistants "browse, search, and install components from registries", supports multiple and private registries, configured for Claude Code, Cursor, VS Code, Codex — [shadcn docs](https://ui.shadcn.com/docs/mcp)
- 21st MCP (formerly Magic MCP): search 12,000+ React components; "Search is free. A free account gets 2 component-code retrievals a day across the web, MCP and the CLI. Any paid plan installs without limits"; AI variant generation "spends AI credits from Builder + AI"; Claude Code plugin: `/plugin marketplace add 21st-dev/claude-code-plugin`, `/plugin install 21st@21st` — [21st.dev/mcp](https://21st.dev/mcp); repo ISC, 7.1k stars — [GitHub](https://github.com/21st-dev/magic-mcp)
- Magic UI MCP (MIT, 236 stars) and Magic UI library (MIT, 24.3k stars) — [magicuidesign/mcp](https://github.com/magicuidesign/mcp), [magicui](https://github.com/magicuidesign/magicui)
- Jpisnice/shadcn-ui-mcp-server: MIT, 3.1k stars, community alternative — [GitHub](https://github.com/Jpisnice/shadcn-ui-mcp-server)
- Figma official MCP: "Users on the Starter plan or with View or Collab seats on paid plans will be limited to up to 6 tool calls per month"; write-to-canvas "will eventually be a usage-based paid feature, but is currently available for free during the beta" — [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide)
- Framelink Figma-Context-MCP: MIT, 16.5k stars — [GitHub](https://github.com/GLips/Figma-Context-MCP)
- Context7: MIT, 66.6k stars, "Up-to-date docs for AI agents"; Ref MCP MIT 1.2k stars — [upstash/context7](https://github.com/upstash/context7), [ref-tools-mcp](https://github.com/ref-tools/ref-tools-mcp)
- Lighthouse MCPs: priyankark/lighthouse-mcp (MIT, 221 stars), danielsogl/lighthouse-mcp-server (MIT, 78 stars, 13+ tools) — [priyankark](https://github.com/priyankark/lighthouse-mcp), [danielsogl](https://github.com/danielsogl/lighthouse-mcp-server)
- Stock images: xcollantes/free-stock-images-mcp (MIT, 22 stars) covers Unsplash, Pexels, Pixabay, Freepik, Burst; hellokaton/unsplash-mcp-server (MIT, 240 stars) — [xcollantes](https://github.com/xcollantes/free-stock-images-mcp), [hellokaton](https://github.com/hellokaton/unsplash-mcp-server)
- fal MCP claims 1,000+ image/video/audio models with browser sign-in (2 stars; generation is pay-per-use) — [fal-ai/fal-mcp](https://github.com/fal-ai/fal-mcp)

### Inferences
- A dedicated Lighthouse/PageSpeed MCP is unnecessary once Chrome DevTools MCP is added, since it has `lighthouse_audit` plus trace insights; keep Lighthouse CI for the gate.
- Figma MCP is low value for an automatic "business name in, site out" flow (no Figma file exists, and free seats get 6 calls/month); list it as optional.
- 21st MCP should be documented as "inspiration search, free; code pulls limited" so the automated pipeline does not depend on it.

### Gaps
- Exact shadcn MCP init command was not shown in the scraped summary; `npx shadcn@latest mcp init --client claude` is from prior knowledge and should be checked against the docs page.
- No well-adopted free icon (Iconify/Lucide) or Google Fonts MCP was verified; iconify/iconify-mcp does not exist (404). Lucide itself is NOASSERTION licence per GitHub (ISC in practice; not verified here).
- Free-tier image/video generation MCPs were not verified; all found options are pay-per-use or tiny repos.

## Any free sub-agent definitions or CLAUDE.md templates for "designer agent", "UX reviewer", "copywriter"?

### Takeaway
Three MIT libraries provide ready agent files: msitarzewski/agency-agents (176.7k stars) has a full design department including a "UI Finish-Gate Reviewer"; VoltAgent/awesome-claude-code-subagents (27.4k) has ui-designer and design-bridge; wshobson/agents (43.9k) bundles agents + skills as plugins.

### Cited Findings
- agency-agents (MIT, 176.7k stars) design folder: design-brand-guardian, design-image-prompt-engineer, design-inclusive-visuals-specialist, design-persona-walkthrough, design-ui-designer, design-ui-finish-gate-reviewer, design-ux-architect, design-ux-researcher, design-visual-storyteller, design-whimsy-injector — [GitHub](https://github.com/msitarzewski/agency-agents)
- The UI Finish-Gate Reviewer "catches generic, interchangeable UI before it ships by grounding critique in real product evidence, a written design contract, and a hard implementation finish gate", and lists an external free service (UIZZE reference catalogue) — [agent file](https://github.com/msitarzewski/agency-agents/blob/main/design/design-ui-finish-gate-reviewer.md)
- VoltAgent/awesome-claude-code-subagents (MIT, 27.4k): 01-core-development includes ui-designer.md, design-bridge.md, frontend-developer.md — [GitHub](https://github.com/VoltAgent/awesome-claude-code-subagents)
- wshobson/agents (MIT, 43.9k): plugins/agents/skills; includes accessibility-compliance (16k installs) and nextjs-app-router-patterns (36k installs) skills — [GitHub](https://github.com/wshobson/agents), [skills.sh](https://www.skills.sh/wshobson/agents/accessibility-compliance)
- contains-studio/agents (12.4k stars) has no licence and was last pushed 2025-07-28 — [GitHub](https://github.com/contains-studio/agents)
- VoltAgent/awesome-design-md (MIT, 142k): DESIGN.md files from popular brand design systems to "drop into your project" — [GitHub](https://github.com/VoltAgent/awesome-design-md)

### Inferences
- Best fit for the playbook: adapt agency-agents' ux-architect, ux-researcher, brand-guardian, visual-storyteller and ui-finish-gate-reviewer into `.claude/agents/`, with attribution (MIT).
- Do not copy contains-studio agents into the public repo (no licence = all rights reserved).

### Gaps
- No respected individual designer's public CLAUDE.md template specific to marketing sites was found in this pass.
- Agent file contents beyond the finish-gate header were not reviewed for quality or prompt-injection.

## Any tools that score or detect generic AI-looking design?

### Takeaway
Beyond SlopScan and impeccable (already used), the strongest free option is miqdadbadjuber/anti-slop (MIT, 11.6k stars), which forces a PASS/FAIL report against 40 rules; jakubkrehel better-interface and the agency-agents finish-gate reviewer give ranked critiques. No independent, numeric "AI-look score" service with a credible track record was found.

### Cited Findings
- anti-slop: "a rulebook an AI coding agent reads when a task generates, edits, or reviews UI, web pages, user-facing copy, or code comments... 40 rules in three tiers, a Liveliness Toolkit, a mandatory PASS/FAIL report, and seven skills"; it "cannot invent direction, so DESIGN.md supplies that"; install `npx antislop-ai` — [GitHub README](https://github.com/miqdadbadjuber/anti-slop)
- impeccable's tagline: "review with critique and audit, catch AI slop before it ships" (Apache-2.0, 127.9k stars) — [GitHub](https://github.com/pbakaus/impeccable)
- taste-skill describes "art direction, reference images and a browser check instead of generic AI pages" (MIT, 130.6k stars) — [GitHub](https://github.com/Leonxlnx/taste-skill)
- Matthew Blode essay on avoiding AI slop: "better fonts, better icons, stolen taste, and relentless editing" — [blode.co](https://blode.co/writing/you-dont-have-to-make-ai-slop)
- Web search for slop-detection services mostly returned text AI detectors and a parked domain (slopverdict.com is a domain for sale), and a code-focused ai-slop-detector CLI — [slopverdict.com](https://slopverdict.com/), [hermosaai.com](https://hermosaai.com/knowledge/anti-slop-landscape/ai-slop-detector-code)

### Inferences
- Make the QA gate layered: impeccable audit + antislop PASS/FAIL + better-interface ranked report, all run on Chrome DevTools MCP screenshots at several widths.

### Gaps
- No benchmark comparing these slop detectors' accuracy exists in what I found.

## Safety and quality flags

### Takeaway
Most recommended repos are MIT/Apache from known authors; a few directory entries look like install-count farming and should be avoided.

### Cited Findings
- Near-identical "ai-video-generation" skills from 101-skills/superpowers, magentosh/superpowers, qu-skills/superpowers, skills-shell/superpowers, beltsh/superpowers each show 850k–1.17M installs — [skills.sh](https://www.skills.sh/101-skills/superpowers/ai-video-generation)
- chrome-devtools-mcp sends usage statistics by default (opt-out available) and warns against exposing sensitive data to the client — [GitHub README](https://github.com/ChromeDevTools/chrome-devtools-mcp)
- DavidHDev/react-bits (54.5k stars) licence shows NOASSERTION in the GitHub API — [GitHub](https://github.com/DavidHDev/react-bits)

### Inferences
- The cloned "superpowers" entries look like copycat/inflated listings; do not install or recommend them.
- jakubkrehel `afk` and `upskill` skills act autonomously on a branch; fine for local use but keep them out of the automated pipeline unless sandboxed.
- Check React Bits' licence text before vendoring components into client sites.

### Gaps
- No code-level security review of any MCP server was done; only READMEs and metadata were read.
