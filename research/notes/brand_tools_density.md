# Brand identity tooling and content density rules

Research date 2026-12-18. Two parts: (A) which brand, colour, type and design-system tools to install for the build pipeline; (B) measurable spacing, density and readability rules for an automated Playwright checker. Star counts, licences and last-push dates for GitHub repos come from `gh api repos/<owner>/<repo>` on 2026-12-18. npm versions come from `npm view`. skills.sh install counts come from the skills.sh directory search on the same day. Anything from a secondary source is marked "(secondary)".

---

## A. Brand identity tooling

### A1. What is already installed (judged from local SKILL.md files)

| Installed | What it really contains | Verdict | Pipeline slot |
|---|---|---|---|
| brand-studio (brand-brief, brand-strategy, brand-identity-system, brand-review, router) | Five short SKILL.md files (16 to 21 lines each) that defer to a 733-line `references/identity-methods.md`: strategy first, five logo methods (monogram, product action, metaphor fusion, negative space, construction geometry), colour discipline ("one dominant palette", "one accent can carry the entire system"), anti-generic rules, board presets. MIT. | Useful. The strategy step asks the right questions and forbids invented research. Weak spot: it outputs prose rather than tokens and has no contrast or gamut maths. | Research and direction |
| color-system | 34 lines. Generic checklist (50 to 950 scales, semantic colours, 4.5:1). No method for choosing a hue for a business. | Thin. Keep as a checklist only. | Build |
| typography-scale, spacing-system, layout-grid, visual-hierarchy | 34 to 43 lines each. Spacing-system gives a 2/4/8/16/24/32/48/64 px scale and "related items: smaller spacing". Visual-hierarchy says "size differences of at least 1.5x". | Thin but correct. No numbers a checker can enforce beyond the scale. | Build |
| critique-color, critique-typography | 44 to 45 line review checklists. | Thin. Superseded by measured tools below. | Review |
| ui-ux-pro-max | 243-line SKILL.md plus CSV data: 194 product palettes, 74 font pairings, 141 UX rules, Python search. | Mixed. The palette data is the generic default set: row 1 "SaaS (General)" is `#2563EB` blue, row 2 "Micro SaaS" is `#6366F1` indigo, the exact colours antislop-ui bans as AI defaults. Use its UX rules and font-pairing search, never its palettes as a final answer. | Direction (fonts), review (UX rules) |
| impeccable (v0.1.30 local) | 89-line router plus 47 reference files including `colorize.md`, `typeset.md`, `layout.md`, `critique-rubric.md` and a live-browser script. Upstream repo pbakaus/impeccable: 127.9k stars, Apache-2.0, pushed 2026-12-18. | Strong. Already covers colourise and typeset; the separate skills.sh entries `pbakaus/impeccable/colorize` and `/typeset` are the same content. Do not re-install. | Build and review |
| design-taste-frontend (taste-skill 2.5.1) | 381-line SKILL.md, `start.mjs deal` picks "three palettes made for the trade", plus `gate.mjs` with density checks (section-air, section-gaps, sparse, empty-area, one-screen, text-contrast, heading-scale) and a rule of "60 to 80 words a screen". | Strongest installed piece for the build and gate. Its trade-dealt palettes are the main defence against generic colour. | Direction, build, review |
| antislop family | antislop-ui bans purple-blue gradients, caps the palette at "2-3 core colors + 1 accent" (R-29), lists the default font roster (Inter, Geist, Space Grotesk) as a tell unless justified. | Useful filter. | Review |
| awesome-design-md | 80+ DESIGN.md files of known product sites. MIT, 142.2k stars. | Reference only. Risk of copying a famous brand. | Direction (reference) |
| frontend-design | Anthropic's aesthetic-direction skill. | Fine as a baseline; superseded by taste-skill and impeccable. | Direction |
| Firecrawl `brand-identity` skill and `branding` format | Alexandria `branding/extract`: "Extract a website's brand identity: logo, color palette, fonts and typography, spacing and button styles, from one public page URL." 1 credit per page. | Useful for research only: pull the client's existing site and three competitors to see what the category already looks like, so the new palette differs on purpose. | Research |
| logo-maker plugin | MCP that generates raster PNG concepts on a paid ManyMotions account; its own instructions say "never promise SVG or vector files or trademark clearance". | Paid and raster only. Not suitable as the default logo path for a free playbook. | Optional, direction |

Gaps in the installed set: (1) no tool turns colour choices into measured OKLCH ramps with contrast numbers; (2) no machine-readable brand token file that the builder and checker both read; (3) no free vector logo or wordmark path; (4) no font-licence-aware font search.

### A2. Candidates found (December 2026)

Install commands are shown for reference only. Nothing was installed.

| # | Tool | What it does | Install | Licence | Last activity | Verdict | Slot |
|---|---|---|---|---|---|---|---|
| 1 | DESIGN.md spec and CLI (google-labs-code/design.md) | Format for "describing a visual identity to coding agents": YAML tokens (colors, typography, rounded, spacing, components) plus prose rationale. CLI: `npx @google/design.md lint DESIGN.md` checks broken token references and "WCAG contrast ratios" and returns JSON; `diff` detects token regressions. | `npx @google/design.md lint DESIGN.md` (no install needed) | Apache-2.0 | 30.1k stars; release 0.4.0 on 2026-07-27; pushed 2026-12-10 | Genuinely useful. It gives the pipeline one source of truth both the builder and the checker read plus a free contrast lint. Spec version is still "alpha". | Direction output, build input, review |
| 2 | jakubkrehel/skills: better-colors, better-typography, better-layout, interface-review | better-colors "builds and checks color systems by generating palettes, naming semantic tokens, converting between formats and measuring contrast"; rule "Never report a contrast value you did not measure"; "One neutral ramp, one accent ramp and only the status ramps the product actually renders". better-typography: "a 60-75 character measure", "Below 18px, use weight 400 or heavier", "Rarely use more than three fonts". | `npx skills add jakubkrehel/skills --skill better-colors --skill better-typography` | MIT | 14.3k stars; pushed 2026-12-12; better-colors 52.5k installs, better-typography 57.0k | Genuinely useful. Measurement-first, short, opinionated where it should be. Already in agent_skills_and_mcps.md as a family; these two are the brand-relevant members. | Build and review |
| 3 | jakubkrehel/oklch-skill | OKLCH conversion, palette generation, "APCA/WCAG checks", gamut and P3 fallbacks, Tailwind v4 `@theme` scales. | `npx skills add jakubkrehel/oklch-skill` | MIT | 299 stars; pushed 2026-12-10; 5.9k installs | Useful and narrow. Overlaps better-colors; install only if better-colors lacks the gamut detail you need. | Build |
| 4 | culori (npm) | Colour maths library: OKLCH, gamut mapping, WCAG contrast, colour difference. Lets a script generate and verify ramps deterministically. | `npm i culori` | MIT | 4.0.2 (2026-04-03); repo danburzo/culori 1.3k stars, pushed 2026-12-07 | Genuinely useful as the engine behind any palette script. Alternative: colorjs.io 0.7.1 (MIT, pushed 2026-12-14). | Build, checker |
| 5 | @adobe/leonardo-contrast-colors | Generates colour scales by target contrast ratio against a background rather than by lightness step, so every text token is contrast-safe by construction. | `npm i @adobe/leonardo-contrast-colors` | Apache-2.0 | 1.1.0 (2026-10-01); adobe/leonardo 2.2k stars | Genuinely useful for the neutral and text ramps. | Build |
| 6 | Style Dictionary | Turns a token file into CSS variables, Tailwind config and other formats. | `npm i -D style-dictionary` | Apache-2.0 | 5.8.1 (2026-12-16); 4.9k stars | Useful only if tokens must feed more than one platform. For a single marketing site, DESIGN.md to CSS variables by script is enough. | Build (optional) |
| 7 | @capsizecss/core | Sizes text by cap height and trims space above caps and below the baseline, so spacing tokens measure what the eye sees. | `npm i @capsizecss/core` | MIT | 4.1.4 (2026-12-17); seek-oss/capsize 1.7k stars | Useful. CSS `text-box-trim` is now "Baseline 2026, Newly available" (MDN), so prefer native CSS and keep Capsize for older browser support. | Build |
| 8 | fontaine (npm) | Generates fallback font metrics so the web font swap causes no layout shift. | `npm i -D fontaine` | MIT | 1.1.1 (2026-12-09) | Useful, small. Next.js `next/font` already does this, so only needed outside Next. | Build |
| 9 | google-fonts-mcp / google-fonts skill (sliday) | MCP and skill that search Google Fonts, "Search proven font pairings", type scales. | `claude mcp add google-fonts -- uvx google-fonts-mcp` or `claude plugin marketplace add sliday/google-fonts-skill` | MIT | sliday/google-fonts-skill 30 stars, pushed 2026-11-02 | Small project, low adoption. Google Fonts are all open-licensed, which removes licence risk. Optional; ui-ux-pro-max already has 74 pairings and the Google Fonts licence file locally. | Direction |
| 10 | rampstackco/claude-skills: brand-identity, logo-design | brand-identity: "logo system, color, typography, imagery, iconography and motion. Stack-agnostic." logo-design: "6 to 12 variants for client review", "Refining a wordmark to production: kerning, optical adjustments". | `npx skills add https://github.com/rampstackco/claude-skills --skill logo-design` | MIT | 1.2k stars; pushed 2026-11-16; 867 installs | Decent structure, low adoption. Its logo-design skill fills the free vector-wordmark gap better than brand-identity (which duplicates brand-studio). | Direction (logo) |
| 11 | rknall/claude-skills: SVG Logo Designer | Creates SVG logos "with different layouts, styles and concepts". | `npx skills add https://github.com/rknall/claude-skills --skill svg-logo-designer` | No licence file detected | 100 stars; last push 2025-10-20 | Stale and unlicensed. Skip. | None |
| 12 | arvindrk/extract-design-system | Extracts tokens from a public site into starter token files. | `npx skills add arvindrk/extract-design-system` | MIT | 404 stars; pushed 2026-09-05; 133.3k installs | skills.sh audit shows "Gen Agent Trust Hub Warn" and "Snyk Warn". Firecrawl `branding` covers the same research need. Skip. | Research |
| 13 | arnabbagxd/Brand-building-skills | Eleven brand-strategy skills (context, strategy, naming, identity brief, voice, story, positioning, messaging, audit, guidelines, target-audience). | `npx skills add arnabbagxd/Brand-building-skills` | MIT | 1.0k stars; pushed 2026-11-06 | Agency questionnaire style. Overlaps brand-studio; its brand-voice and brand-messaging skills could help copy, but brand-studio plus antislop-copywriting already cover it. Optional. | Research |
| 14 | leonxlnx/taste-skill brandkit (now Leonxlnx/imagegen-skills) | skills.sh: "Moved to github.com/Leonxlnx/imagegen-skills. Runs only when called by name." Image-model brand boards. 390.9k installs on the old path. | n/a | MIT | imagegen-skills 167 stars, pushed 2026-10-19 | Install count is inherited from taste-skill. Needs an image model. Skip for a free pipeline. | None |
| 15 | anthropics/skills brand-guidelines, theme-factory | brand-guidelines holds Anthropic's own palette and fonts; theme-factory applies preset themes. | `npx skills add https://github.com/anthropics/skills --skill theme-factory` | Per-skill LICENSE.txt | 209k stars | Not useful for client brands: brand-guidelines is Anthropic's own brand; theme-factory gives preset themes, the opposite of a researched palette. Use only as a template for writing a per-client brand skill. | None |
| 16 | Canva, Figma, Adobe-for-creativity, Superdesign (claude-plugins-official) | Canva: "brand-check Canva designs". Adobe: "background removal to vectorization". Superdesign: canvas drafts and design system setup. | `/plugin install canva@claude-plugins-official` etc. | Vendor terms | Official marketplace, Dec 2026 | All need a vendor account, most with paid tiers. Adobe vectorisation is the only one that fills a gap (turning a raster logo concept into SVG). Optional and not free. | Direction (logo, optional) |
| 17 | GoogleChrome/modern-web-guidance (official marketplace) | "Keep your coding agent up to date with the latest web best practices". | `/plugin install modern-web-guidance@claude-plugins-official` | Apache-2.0 | 31.1k stars; pushed 2026-12-14 | Not brand tooling, but useful for current CSS such as `text-box-trim`, OKLCH and container queries. | Build |
| 18 | Colour MCP servers (standby-design-mcp, mcp-ink-design, tokven) | OKLCH palette generators over MCP. | various | mixed | mcp-ink-design 0 stars; standby-design repo 404 | Unproven or missing repos. A local culori script is more reliable. Skip. | None |
| 19 | Monotype fonts-mcp | `recommend_fonts` over Monotype's catalogue. | see repo | No licence | 1 star; pushed 2026-03-25 | Recommends commercial fonts that need paid licences. Skip. | None |
| 20 | apca-w3 (npm) | APCA contrast for WCAG 3 drafts. | `npm i apca-w3` | "Limited W3 License" (npm) | 0.1.9, last publish 2022-07-04 | Restrictive licence and unchanged since 2022; WCAG 3 is not a Recommendation. Use APCA as an advisory second opinion at most; gate on WCAG 2.2 ratios. | Review (advisory) |

### A3. Ranked install shortlist

Ranked by gap filled per unit of risk. Items 1 to 4 are free with no account.

1. **DESIGN.md CLI** (no install, run with npx): `npx @google/design.md lint DESIGN.md`. Makes the brand decision a file that builder, gate and humans share, with a free contrast lint.
2. **jakubkrehel better-colors and better-typography**: `npx skills add jakubkrehel/skills --skill better-colors --skill better-typography`. Measured colour and type review that the thin local critique skills lack.
3. **culori plus Leonardo in the playbook's own scripts**: `npm i -D culori @adobe/leonardo-contrast-colors`. Deterministic OKLCH ramps whose text steps meet 4.5:1 by construction.
4. **rampstackco logo-design**: `npx skills add https://github.com/rampstackco/claude-skills --skill logo-design`. Free SVG wordmark and monogram variants; pair with brand-studio's five logo methods.
5. **modern-web-guidance**: `/plugin install modern-web-guidance@claude-plugins-official`. Current CSS (text-box-trim, OKLCH, fluid type) for the build.
6. Optional: `npm i -D @capsizecss/core fontaine` when not on Next.js; `claude mcp add google-fonts -- uvx google-fonts-mcp` if font search inside the agent is wanted.

Do not install: ui-ux-pro-max palettes as final colours (generic defaults), anthropics brand-guidelines or theme-factory for client work, extract-design-system (audit warnings), rknall SVG Logo Designer (stale, no licence), Monotype fonts-mcp (paid fonts), the colour MCP servers listed above (unproven).

### A4. Order of use in the pipeline

1. **Research.** Firecrawl `branding` on the client's existing site (if any) and three category competitors; brand-studio `brand-strategy` for positioning, audience, promise and personality. Output: what the category already looks like and where this brand must differ.
2. **Direction.** brand-studio `brand-identity-system` for concept and colour roles; taste-skill `start.mjs deal --trade <trade>` for trade-specific palettes and pairings; ui-ux-pro-max font-pairing search as a second opinion only. Logo: rampstackco `logo-design` for SVG wordmark and monogram variants. Output: `DESIGN.md` with tokens and the reason for every colour.
3. **Tokens.** Script with culori and Leonardo: generate one neutral ramp and one accent ramp in OKLCH, pick text steps by target contrast, write them into DESIGN.md. Run `npx @google/design.md lint DESIGN.md`; zero errors before any page is built.
4. **Build.** design-taste-frontend plus impeccable (`typeset`, `colorize`, `layout`), reading DESIGN.md; better-typography rules for measure, weights and font loading; native `text-box-trim` or Capsize for spacing that measures from cap height.
5. **Review.** taste-skill `gate.mjs`; the density checker in part B; better-colors to measure rendered contrast pairs; brand-studio `brand-review`; antislop-ui checklist; `npx @google/design.md diff` if tokens changed during the build.

Rule for "no typical, no dirty colours" (from installed skill text plus measured tools): reject any accent within a small OKLCH distance of the ui-ux-pro-max default set (`#2563EB`, `#6366F1` and the like), reject muddy mid-chroma browns and greys unless the brief asks for them; require the DESIGN.md prose to tie each colour to the business (material, place, product, audience). The distance threshold is a playbook choice, not a published standard.

Rule for script or curvy display fonts (from better-typography and NN/g hierarchy guidance in part B): use them for at most one element per screen (the hero word or a logo lockup), never for body copy, buttons, navigation or anything under 28 px; body stays a text-cut face at 16 px or more and weight 400 or more.

---

## B. Content density, white space and comprehension

### B1. Evidence

How much people read
- NN/g 1997: "79 percent of our test users always scanned any new page they came across; only 16 percent read word-by-word." Concise text (about half the words) gave "58% better" measured usability, scannable layout "47% better", objective language "27%", all three combined "124% better usability".: [NN/g, How Users Read on the Web](https://www.nngroup.com/articles/how-users-read-on-the-web/)
- NN/g 2008: "users have time to read at most 28% of the words during an average visit; 20% is more likely." "users read half the information only on those pages with 111 words or less"; "they spend only 4.4 seconds more for each additional 100 words".: [NN/g, How Little Do Users Read?](https://www.nngroup.com/articles/how-little-do-users-read/)
- NN/g 2013 (1.5 million fixations): share of users who looked at body paragraphs by position: 1st 81%, 2nd 71%, 3rd 63%, 4th 32%.: [NN/g, Website Reading](https://www.nngroup.com/articles/website-reading/)
- NN/g 2017 (reviewed 2026-08-19): "Include the most important points in the first two paragraphs on the page." F-pattern holds "both on desktop and on mobile".: [NN/g, F-Shaped Pattern](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)

Scanning patterns
- NN/g 2019 names four text-scanning patterns, worst to best: F-pattern, spotted, layer-cake, commitment. Layer-cake (eyes jump between headings) is "by far the most effective way in which users can scan pages" short of reading every word. Even committed readers comprehend better "when the content is chunked and calls out its main points in subheadings".: [NN/g, Text Scanning Patterns](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/)

Chunking, proximity, hierarchy
- NN/g chunking (2016): "Short paragraphs, with white space to separate them"; "Short text lines of text (around 50-75 characters)"; group sizes "anywhere from three to six".: [NN/g, Chunking](https://www.nngroup.com/articles/chunking/)
- NN/g proximity (2020): "Items close together are likely to be perceived as part of the same group"; use "varying amounts of whitespace to either unite or separate elements".: [NN/g, Proximity](https://www.nngroup.com/articles/gestalt-proximity/)
- NN/g visual hierarchy (2021): "Use no more than 3 sizes"; "Limit how many elements are big to a maximum of 2"; "Use no more than 3 contrast variations for complex designs"; "An element that has more space around it will be perceived as one group and thus will receive more attention.": [NN/g, Visual Hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/)
- NN/g cognitive load (2013): "Avoid visual clutter: redundant links, irrelevant images and meaningless typography flourishes slow users down".: [NN/g, Minimize Cognitive Load](https://www.nngroup.com/articles/minimize-cognitive-load/)

Line length and text spacing
- Baymard (2022): "The optimal line length for body text is 50-75 characters"; users facing long lines "immediately go back"; set `max-width` "around `70ch` or `34em`".: [Baymard, Optimal Line Length](https://baymard.com/research-articles/line-length-readability)
- WCAG 1.4.8 (AAA): "Width is no more than 80 characters or glyphs (40 if CJK)"; "Text is not justified"; line spacing "at least space-and-a-half within paragraphs"; "paragraph spacing is at least 1.5 times larger than the line spacing". This is framed as a user mechanism, not an author requirement.: [W3C, Understanding 1.4.8](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html)
- WCAG 1.4.12 (AA): content must survive line height 1.5x font size, paragraph spacing 2x, letter spacing 0.12x, word spacing 0.16x.: [W3C, Understanding 1.4.12](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html)

Reading level
- NN/g: "Aim at an 8th-grade reading level" for broad consumer audiences; "A 12th-grade reading level is often a good target" for graduates.: [NN/g, Legibility, Readability and Comprehension](https://www.nngroup.com/articles/legibility-readability-comprehension/)
- NN/g: homepage text at "6th grade reading level", other pages "8th grade".: [NN/g, Lower-Literacy Users](https://www.nngroup.com/articles/writing-for-lower-literacy-users/)
- NN/g: "Sentences should be no more than 15-20 words"; "for the web aim to use fewer than 50% of the words you would use in a printed publication"; "It's fine to have paragraphs that contain only 1-2 sentences".: [NN/g, Plain Language for Experts](https://www.nngroup.com/articles/plain-language-experts/)

Mobile
- NN/g 2016: "Readers can understand short, simple text content on mobile devices just as well as on computers"; "hard passages actually took longer on mobile". So mobile density rules are about length and difficulty, not a lower comprehension ceiling.: [NN/g, Mobile Content](https://www.nngroup.com/articles/mobile-content/)

Contrast over images
- WCAG F83: failure "when people with low vision are not able to read text that is displayed over a background image". Quick check: contrast against "the area of the image that is darkest (for dark text) or lightest (for light text)"; otherwise "check to see if the background behind each letter has sufficient contrast".: [W3C, F83](https://www.w3.org/WAI/WCAG22/Techniques/failures/F83)
- WCAG 1.4.3: 4.5:1 normal text, 3:1 large text ("approximately 18.5px and 24px" for 14pt bold and 18pt); "4.499:1 would not meet the 4.5:1 threshold".: [W3C, Understanding 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

Spacing scales
- Utopia fluid space: one base step (example `--space-s` 18 px at 320 px to 20 px at the max viewport) with multipliers 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6 and "space pairs" such as s-l that interpolate; output is CSS `clamp()`, for example `--space-s: clamp(1.125rem, 1.0739rem + 0.2273vw, 1.25rem)`. The mapping of multipliers to step names is in the calculator URL, not explained in page text.: [Utopia space calculator](https://utopia.fyi/space/calculator/); [Utopia, fluid type scales](https://utopia.fyi/blog/designing-with-fluid-type-scales/)
- Utopia (16 March 2021) frames space as a "fluid space palette": a base size times multipliers gives named steps, and "custom space pairs" interpolate between two steps across viewports so gaps grow faster than type on large screens: [Utopia, Painting with a fluid space palette](https://utopia.fyi/blog/painting-with-a-fluid-space-palette/)
- 4 and 8 point grids: the installed spacing-system skill uses a 4 px base with 8 px steps. The Material 3 spacing page did not render for automated fetch, so the "4dp grid" statement is from training knowledge, not verified this session.
- Capsize trims "the space above capital letters and below the baseline" so gaps measure what the eye sees; CSS `text-box-trim` is "Baseline 2026, Newly available".: [Capsize](https://github.com/seek-oss/capsize); [MDN text-box-trim](https://developer.mozilla.org/en-US/docs/Web/CSS/text-box-trim)

Targets
- WCAG 2.5.8 (AA): targets "at least 24 by 24 CSS pixels" or spaced so 24 px circles do not intersect; 2.5.5 (AAA) uses 44 by 44.: [W3C, Understanding 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- WCAG 1.4.10 reflow: no two-way scrolling at "320 CSS pixels" width.: [W3C, Understanding 1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)

Readability scores for copy
- Flesch Reading Ease = 206.835 - 1.015 x (words/sentences) - 84.6 x (syllables/words); Flesch-Kincaid Grade = 0.39 x (words/sentences) + 11.8 x (syllables/words) - 15.59. Band 60 to 70 is "8th & 9th grade ... Plain English". The formulas "neglect between-reader differences and effects of content, layout and retrieval aids" and were "developed for school books". (secondary): [Wikipedia, Flesch-Kincaid](https://en.wikipedia.org/wiki/Flesch%E2%80%93Kincaid_readability_tests)
- Hemingway Editor "targets a grade 9 reading level" and says "our highlights and scores are only a guide": [Hemingway help](https://hemingwayapp.com/help/docs/readability). Readable (vendor): general public text "should aim for a grade level of around 8": [Readable](https://readable.com/readability/flesch-reading-ease-flesch-kincaid-grade-level/). Vendors disagree on band edges.
- GOV.UK: "Plain English is mandatory"; "split up sentences that are over 25 words long"; "Paragraphs should have no more than 5 sentences each": [GOV.UK clear language](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/). The often-quoted GOV.UK "reading age of 9" was not found on current pages; treat as unverified.
- Short text breaks the formulas: "for short sentences, one long or complex word can strongly skew the results": [retext-readability](https://github.com/retextjs/retext-readability). textstat needs "at least 3 sentences"; SMOG on "fewer than 30 sentences" is "statistically invalid". Brand names, product terms and headline fragments also distort syllable and sentence counts, so score only body paragraphs.
- Libraries: textstat (Python, MIT, 0.7.13 released 2026-02-18, repo pushed 2026-10-26, 1.4k stars) is the maintained choice; text-readability (npm, ISC, 1.1.1, 2025-03-06) is its Node port; retext-readability (MIT, 8.0.0, 2023) flags a sentence when 4 of 7 formulas agree; flesch-kincaid, syllable and readability-scores are dormant since 2022.

Visual complexity and first impressions
- 2012 first-impression study (Google Research preprint): visual complexity and prototypicality "affect aesthetic perception even within 17ms"; "Websites of high visual complexity lead to a more negative first impression than websites of medium or low complexity"; "websites with low VC and high PT were perceived as highly appealing": [author preprint](https://research.google.com/pubs/archive/38315.pdf)
- CHI 2013 aesthetics study (450 sites, 548 volunteers): complexity metrics computable from a screenshot or DOM: "Number of text groups", "Number of image areas", text versus non-text area, "Number of quadtree leaves"; complexity model R2 = .65, colourfulness R2 = .78; appeal model "explains 48% of the variance" of ratings formed after 500 ms: [author PDF](https://www.eecs.harvard.edu/~kgajos/papers/2013/reinecke13aesthetics.pdf). No published pass threshold, so use these counts relative to reference sites.
- 2006 first-impression study: "visual appeal can be assessed within 50 ms" (secondary, abstract snippet): [Behaviour & Information Technology](https://www.tandfonline.com/doi/abs/10.1080/01449290500330448)
- Clutter tools: kargaranamir/visual-clutter (MIT, last push 2023-11-11) computes Feature Congestion and Subband Entropy from an image but states "Windows is NOT supported"; run it on Linux, WSL or CI against Playwright screenshots, as a relative score only.

White space myth
- The common claim that white space raises comprehension by about 20% traces to a 2004 paper (Computers in Human Behavior 20(4)), which studied hypertext structure with older adults, not margins. A critique concludes the paper "does not support the assertion" (secondary) (LinkedIn critique, 2026). Do not cite the 20% figure; justify spacing with the measured rules in B2.

### B2. Rules for the automated Playwright checker

Measure at viewports 390x844, 768x1024, 1280x800 and 1440x900. "Text block" means a visible element whose own text (not descendants' block text) is non-empty: p, li, h1 to h6, blockquote, figcaption, label, a and button outside running text. Use `getBoundingClientRect` and `getComputedStyle`. Each rule names its source; thresholds marked "playbook" are our calibration, not a published standard; tune them on a set of award-winning sites before they gate builds.

| ID | Rule | How to measure | Threshold | Source |
|---|---|---|---|---|
| D1 | Line length | For each body paragraph: element width divided by the average glyph width (render "0" in the same font to get 1ch) or count characters per rendered line with a Range per line | FAIL above 80 characters; WARN outside 45 to 75 | Baymard 50 to 75; WCAG 1.4.8 80 |
| D2 | Line height of body text | computed `line-height` / `font-size` for p and li | FAIL below 1.4; WARN below 1.5 | WCAG 1.4.12 (1.5 must be supportable); taste of better-typography |
| D3 | Paragraph gap | Vertical gap between consecutive p in the same container | FAIL below 0.75 x font-size; WARN below 1 x font-size | Playbook, derived from WCAG 1.4.8 "1.5 times larger than the line spacing" as an upper aim |
| D4 | Proximity order | For each heading: gap above it (to previous block) must exceed gap below it (to its own content) | FAIL if gap_above <= gap_below; WARN if gap_above < 2 x gap_below | NN/g proximity; playbook ratio |
| D5 | Minimum gap between unrelated text blocks | Any two text blocks in different containers whose boxes are vertically adjacent | FAIL below 1 x the larger font-size; within a card or group allow 0.25 x | Playbook, from NN/g "varying amounts of whitespace" |
| D6 | Touching or overlapping | Pairwise box intersection of visible text blocks, buttons and images not in a declared overlay (`data-overlay`) | FAIL on any overlap of text with text; FAIL if text box edge is under 4 px from another interactive element's box | Playbook; WCAG 2.5.8 spacing for targets |
| D7 | Container padding | For cards, buttons and sections with a background or border: inner padding from border to text box | FAIL below 12 px on cards (16 px at 1280 and above); buttons at least 0.5 x font-size vertical and 1 x horizontal | Playbook, matches 4/8 scale |
| D8 | Spacing scale adherence | Collect all margins, paddings and gaps in px; snap to the DESIGN.md spacing tokens (or Utopia clamp values at that viewport) | WARN if more than 10% of values are off-scale by more than 2 px | spacing-system skill; Utopia |
| D9 | Section rhythm | Vertical padding of top-level sections | FAIL if any section padding is under 48 px at 1280 or under 32 px at 390; WARN if all sections share one identical value (antislop "Uniform spacing") | Playbook; antislop-ui |
| D10 | Words per section | Count words of visible text inside each top-level section, excluding nav and footer | FAIL above 150 words; WARN above 100; hero WARN above 40 | NN/g 20 to 28% read, "half the information only on pages with 111 words or less"; taste-skill "60 to 80 words a screen" |
| D11 | Words per viewport | Slide a viewport-height window down the page; count words fully inside | WARN above 80 at 1280; above 60 at 390 | taste-skill; NN/g |
| D12 | Paragraph length | Words and sentences per p | WARN above 60 words or above 3 sentences; FAIL above 100 words | NN/g "1-2 sentences" fine, chunking |
| D13 | Sentence length | Words per sentence in body copy | WARN if mean above 20 or any sentence above 30 | NN/g "no more than 15-20 words" |
| D14 | Elements per viewport | Count distinct visible "units" (text blocks, images, buttons, cards, icons) whose box centre is in the viewport | WARN above 12 at 1280, above 8 at 390 | Playbook, informed by NN/g chunk size "three to six" groups and the CHI 2013 text-group counts (see B1) |
| D15 | Hierarchy | Distinct font sizes per viewport; count of elements at the largest size | WARN above 3 sizes of heading per viewport; FAIL if more than 2 elements share the largest size | NN/g "no more than 3 sizes", "maximum of 2" big |
| D16 | Headings available for layer-cake scanning | Any run of body text longer than 150 words without a heading or list | WARN | NN/g layer-cake, F-pattern |
| D17 | Text over images | For text whose ancestors have a background image, video, canvas or gradient: screenshot the element's box with text hidden (`color: transparent`), then sample pixels under each line box; compute WCAG contrast against the worst pixel band (darkest 5% for light text, lightest 5% for dark text) | FAIL below 4.5:1 (3:1 for large text) at the 5th percentile pixel; WARN if luminance standard deviation under the text is high (busy image) | WCAG F83, 1.4.3; percentile is playbook |
| D18 | Font roles | Script, display or decorative families (by family name in DESIGN.md roles) | FAIL if used on p, li, button, nav a, input or any element under 28 px; WARN if more than one element per viewport | better-typography (light weights only at 28 px and up); playbook |
| D19 | Body size and weight | p and li computed size and weight | FAIL below 16 px at any viewport; FAIL weight below 400 under 18 px | better-typography; wondelai web-typography "body 16px+" |
| D20 | Targets | Buttons and links outside sentences | FAIL below 24x24 px without spacing exception; WARN below 44x44 at 390 | WCAG 2.5.8 and 2.5.5 |
| D21 | Reflow | At 320 px width: `document.documentElement.scrollWidth > 320` | FAIL | WCAG 1.4.10 |
| D22 | Text spacing stress test | Inject the WCAG 1.4.12 bookmarklet values (line-height 1.5, paragraph 2em, letter 0.12em, word 0.16em) then rerun D6 and check clipped text (`scrollHeight > clientHeight` with overflow hidden) | FAIL on new overlap or clipping | WCAG 1.4.12 |
| D23 | Readability of copy | Run on prose blocks of 100 words or more per section only; score with text-readability or textstat | WARN if Flesch-Kincaid grade above 9 for consumer sites (above 12 for professional B2B); never FAIL | NN/g 6 to 8th grade; formula limits below |

Implementation notes
- Overlap and gap checks should ignore elements with `opacity: 0`, `visibility: hidden`, zero size or `aria-hidden` decorative layers. Run them after fonts load (`document.fonts.ready`) and after entrance animations settle (wait for `getAnimations()` to finish) or with reduced motion set.
- Use Range client rects per line (not element boxes) for D1 and D17, because inline text boxes are narrower than their block.
- Overlays that are meant to overlap (hero text on an image) must declare it in markup (`data-overlay`) so D6 skips them and D17 checks them instead.
- axe-core 4.14.1 (`@axe-core/playwright`, MPL-2.0) already reports colour contrast but marks text over images as "needs review"; D17 fills that gap.
- taste-skill `gate.mjs` already checks section air, section gaps, sparse sections, text contrast and heading scale. Reuse it and add only D1 to D7, D10 to D18 and D22 where it has no equivalent.
