# Brand typography: choosing fonts that fit the business and setting them for readability (Dec 2026)

Scope: how an agent that starts from only a business name picks a type system that belongs to that business, uses script and display faces only where they work and sets text so it is legible, readable and understood. Research date 2026-12-18. Primary sources are linked; anything not checked against a primary source this session is marked "(secondary)". Opinions on taste are marked "(judgement)". Tamil is out of scope for now and kept to one short optional section.

## Takeaways (read this first)

1. Type is chosen from the business, not from the model's memory. Write a one-paragraph type brief (personality, category, era, place, product, audience age) and pick faces that answer it. Record the reason for every family in the project's DESIGN.md.
2. Treat the 2026 defaults as "needs a written reason": Inter, Roboto, Open Sans, Lato, Montserrat, Poppins, DM Sans, Plus Jakarta Sans, Manrope, Outfit, Figtree, Space Grotesk, Geist, Syne, Instrument Serif, Instrument Sans, Playfair Display, Cormorant, Fraunces, Bricolage Grotesque. Google Fonts popularity rank under 100 is a usable "this is common" signal.
3. Script, handwritten and decorative faces go on the logo, one hero word, short accents and signatures only. Never body, navigation, buttons, form fields, long headings, small sizes or all caps. Checker limits: script text no longer than 30 characters (about 4 words), at least 24px, never uppercase.
4. Body text: at least 16px on every viewport, line height 1.5 to 1.65, measure 45 to 75 characters (hard fail above 80), left aligned, no justified text, paragraph gap at least 0.75 of a line.
5. No more than 2 families plus an optional mono for code or data; no more than 4 static weights per family or one variable file per family.
6. Use a fluid scale (Utopia style clamp with a rem term) with a ratio of about 1.2 on small screens and 1.25 to 1.333 on large screens; keep each step's max no more than 2.5 times its min (secondary) so 200% zoom still works.
7. Load fonts with next/font (self-hosted, `display: swap` default, automatic metric-matched fallback) or with Fontsource plus Capsize or fontaine fallbacks so fonts cause no layout shift.
8. Licence first: Google Fonts and Fontsource (OFL or Apache) can be committed, subset and self-hosted. Fontshare can be self-hosted but must not be subset, converted or committed to a public repo. Pangram Pangram free files are trial only: never in client work.
9. `text-wrap: balance` on headings is Baseline widely available (Nov 2026). `text-wrap: pretty` is still not in Firefox, so it is progressive enhancement. `text-box: trim-both cap alphabetic` became Baseline newly available on 18 Aug 2026.
10. A Playwright checker can measure all of the above; thresholds are in the last section.

## 1. Method: from business name to type system

### 1.1 Type brief (agent fills this in before looking at any font)

| Input | Question | Example (artisan bakery in a 1920s market hall) |
| --- | --- | --- |
| Personality | Three adjectives the owner would agree with | warm, honest, crafted |
| Category | What do competitors use? (look at 5 real competitor sites) | most use script logos and Montserrat |
| Era | Which decade does the brand look back to or forward to? | 1920s shopfront signwriting |
| Place | Local lettering: signage, tickets, enamel plates, menus, packaging | hand-painted shop fascias, price tickets |
| Product | What objects carry the brand? | paper bags, stamps, chalkboards |
| Audience | Age band and reading context (on the move, at a desk, older readers) | locals 30 to 70, mobile first |
| Register | Persuade (marketing), Read (long text), Operate (forms, booking) | mostly Persuade, some Operate |

Rule: name one "object from the business's world" whose lettering the display face should echo (shop sign, wine label, boarding pass, school exercise book, race number, pharmacy box). This is the main defence against generic picks; the local `impeccable` skill phrases it as "choose faces like objects from the subject's world" and adds that a subject cliché (books want a serif, tech wants mono) is not a reason (`~/.claude/skills/impeccable/reference/new-work.md`).

### 1.2 Map the brief to a typographic genre

| Brief signal | Genre to look in | Avoid as reflex |
| --- | --- | --- |
| Engineering, precision, B2B, logistics | Neo-grotesque or grotesque with character, condensed widths for data | Inter, Geist, generic geometric sans |
| Warm, human, community, health | Humanist sans (open apertures), soft serif text faces | Poppins, Nunito everywhere |
| Heritage, craft, food, drink | Wedge or bracketed serifs, slab, signwriting-derived display | Playfair Display, Lobster, Pacifico |
| Fashion, beauty, luxury | High-contrast Didone or glyphic serif with an optical size axis, wide sans for labels | Playfair or Cormorant on every luxury site |
| Editorial, law, finance, education | Text serif with opsz (Source Serif 4, Literata, Newsreader) plus a quiet sans | Merriweather plus Montserrat |
| Kids, play, learning | Rounded or soft sans with clear letter shapes (single-storey a only if age appropriate), school handwriting models | Comic-style display for body |
| Sport, energy, events | Condensed or variable-width grotesques, numerals with weight | Bebas Neue on everything |
| Software, AI, dev tools | Grotesque with technical details, a mono only for code or data | Space Grotesk, Space Mono, JetBrains Mono as display |

### 1.3 Build a candidate pool, then filter

1. Pool: Google Fonts and Fontsource first (commit-safe), then Fontshare, Velvetyne, Collletttivo, Open Foundry, League of Moveable Type, uncut.wtf (licence per font). The local `ui-ux-pro-max` data has all 1,934 Google families with category, axes, subsets and popularity rank (`google-fonts.csv`) plus a licence file built from the google/fonts repo (`google-font-licenses.json`, 1,894 OFL, 35 Apache 2.0, 5 UFL, verified 2026-08-13).
2. Hard filters: licence allows commercial web use and self-hosting; covers the site's languages (check `subsets`); has the weights you need (or a variable `wght` axis); italic exists if the body needs italics (synthetic italics are poor).
3. Legibility filters for the body face: clear distinction between I l 1 and O 0; open apertures on a, e, c, s; x-height at least about 0.48 of the em (measured with fontTools `OS/2.sxHeight / unitsPerEm`; Inter 0.546, Noto Sans 0.554, Mukta 0.468 measured this session); regular weight stem not hairline.
4. Distinctiveness filter for the display face: Google Fonts popularity rank above 150, or a non-Google source, unless the brief gives a reason. Popularity ranks from the local data (Aug 2026; ranks are bucketed so ties occur): Roboto 2, Inter 3, Lato 3, Open Sans 3, Montserrat 5, Poppins 8, Plus Jakarta Sans 13, DM Sans 13, Playfair Display 16, Manrope 22, Outfit 23, Instrument Serif 27, DM Serif Display 31, Figtree 32, Bricolage Grotesque 33, Source Serif 4 37, Fraunces 65, Syne 66, Geist 109.
5. Render a specimen page with the business's real copy (name, hero line, a 60-word paragraph, prices, a form label, a button) for three candidate pairs. Pick on the screenshot, not on the font name.
6. Write the reason: "Display: X because it echoes <object>; Body: Y because <legibility reason>; Rejected: Z because <reason>".

### 1.4 Pairing rules

- One voice face plus one workhorse face. The workhorse does body, navigation, buttons, forms and captions.
- Pair by contrast in one dimension (serif versus sans, or wide versus narrow) and similarity in another (x-height, proportions or era). Two faces that differ in everything look accidental (judgement).
- A superfamily (same designer's sans and serif) is the safe option when the brief is unclear.
- A single variable family with width and optical size axes can do the whole site; this is often more distinctive than a pair (judgement).

### 1.5 Current versus dated in late 2026 (judgement, based on the local Google Fonts trending and newly added data)

Reads as current:
- Grotesques with some grit or variable width used at large sizes, tight but not crushed tracking.
- Text serifs with an optical size axis used large for headlines (opsz on Google Fonts: Bodoni Moda 6..96, Literata 7..72, Newsreader 6..72, Source Serif 4 8..60, Hedvig Letters Serif 12..24, Big Shoulders 10..72, Roboto Flex 8..144).
- Faces new to Google Fonts since mid 2025 that are not yet everywhere: Zalando Sans (with wdth 75..125), Libertinus Serif and Sans, Alan Sans, Stack Sans Text, Elms Sans, Vend Sans, Host Grotesk, Funnel Display and Funnel Sans, Mona Sans and Hubot Sans (wdth 75..125).
- Handwriting that models a real school hand (the Playwrite families, one per country) for short, honest notes.

Reads as dated or as "made by an AI":
- Geometric sans on everything; Montserrat or Poppins uppercase with wide tracking.
- Playfair Display plus a light sans as the "luxury" formula; Cormorant plus Montserrat for every wedding.
- Lobster, Pacifico, Great Vibes and Dancing Script as headline faces.
- Monospace labels used for "terminal" mood on non-tech brands; huge uppercase eyebrow labels with extreme tracking (the local `antislop` skill forbids both without purpose).
- Hairline weights (100 to 200) for body text; gradient-filled headline text.

### 1.6 Category starting points (candidates to test, not answers)

All names below were checked against the local Google Fonts data (popularity rank in brackets) unless marked Fontshare. Each still needs the specimen test and the reason.

| Category | Display or voice | Workhorse | Script or accent (short use only) |
| --- | --- | --- | --- |
| Bakery | Young Serif (198), Gloock (559) | Hanken Grotesk (48), Albert Sans (171) | Caveat Brush (246) for a price ticket or "fresh today" |
| Wedding or events | Gilda Display (191), Bellefair (171), Bodoni Moda with opsz (153) | Libre Caslon Text (277) or a quiet sans | Pinyon Script (97), Mea Culpa (354), Ephesis (193) for names only |
| Café | Familjen Grotesk (299), Darker Grotesque (126) | Albert Sans, Schibsted Grotesk (60) | Homemade Apple (126) for a menu note |
| Salon or beauty | Italiana (285), Bodoni Moda (153) | Hanken Grotesk | Mrs Saint Delafield (269) for a signature |
| Luxury or hospitality | Fontshare serifs (Zodiak, Gambetta, Erode, Boska; check licence rules), Bodoni Moda | Fontshare Switzer or General Sans, or Libertinus Sans | Monsieur La Doulaise (802) for one word |
| Kids or learning | Grandstander (583), Sniglet (434), Baloo 2 (75) | Andika (136), Lexend (98), Atkinson Hyperlegible Next (271) | Playwrite IN (372) or Playwrite GB S (411): school-model handwriting |
| Tech or SaaS | Mona Sans or Hubot Sans with wdth, Host Grotesk (241), Funnel Display (244) | Reddit Sans (243), Radio Canada Big (127) | none; use Martian Mono (965) or Sometype Mono (489) only for code or data |
| Clinic or care | Hedvig Letters Serif (309) | Atkinson Hyperlegible Next, Inclusive Sans (485) | none |

## 2. Script, handwritten and display fonts: where they work

Evidence:
- NN/g: "strangely shaped fonts (e.g., emulating handwriting or gothic style) have reduced legibility" and advises a clean typeface for legibility. [NN/g, Legibility, Readability, and Comprehension](https://www.nngroup.com/articles/legibility-readability-comprehension/)
- Processing fluency: instructions printed in a hard-to-read brush script made people estimate an exercise routine would take longer (8.2 versus 15.1 minutes) and made them less willing to do it; a recipe in a hard-to-read font was judged to need more skill. [PubMed 19000208, Psychological Science 2008;19(10):986-8](https://pubmed.ncbi.nlm.nih.gov/19000208/); figures from [BPS, The Psychologist](https://www.bps.org.uk/psychologist/if-its-easy-read-its-easy-do-pretty-good-and-true) (secondary for the numbers). The same article reports 41% of people deferred a purchase choice when product information was in a hard-to-read font versus 17% in an easy one (secondary). Marketing translation: script on a price list, booking step or CTA makes the task feel harder.
- Script faces have no usable all-caps form: capitals are built to start words, not to sit side by side (judgement, standard practice).

### Where script and display faces work

| Use | Limits |
| --- | --- |
| Logo or wordmark | Outline to SVG or keep as live text with an `aria-label`; any length the mark needs |
| One hero word or short phrase inside a sans or serif headline | 1 to 4 words, at most 30 characters, at least 32px on mobile, 48px or more on desktop |
| Signature under a founder note or testimonial | A name, at least 24px |
| Short accent labels: "since 1987", "fresh today", a price ticket, a sticker | At most 30 characters, at least 24px, decorative role only, the meaning must also exist in plain text |
| Section numerals or a single drop-cap letter | One glyph, large |
| Display (non-script) decorative faces: stencil, inline, pixel, blackletter | Headlines of up to about 6 words at 40px or more; never paragraphs |

### Where they must never go

Body text, navigation, buttons and CTAs, form labels and inputs, error and success messages, prices and opening hours as the only source, long headings (more than about 6 words), any size below 24px, all caps or letter-spaced script, text over busy photos, alt text replacements, anything a user must read to complete a task.

### Category notes

- Bakery and café: hand-drawn or brush accents suit chalkboard and ticket objects; keep menus and prices in the workhorse face.
- Wedding: script for the couple's names and one date line; schedule, venue address and RSVP form in the serif or sans. Do not set script in uppercase on invitations either.
- Salon: a signature-style script for the stylist's name or one brand word; services and prices in sans.
- Luxury: high-contrast serifs need large sizes; hairlines vanish below about 24px on low-density screens, so use the face's optical size axis or a text cut for smaller sizes (judgement).
- Kids: children learning to read benefit from letterforms close to what they are taught; Playwrite families are modelled on national school handwriting (Google Fonts describes them that way, secondary). Keep body in a plain, open sans.
- Tech: no script at all; a mono belongs to code, data, keys and version numbers.

## 3. Readability and legibility: evidence and settings

| Setting | Value to use | Source |
| --- | --- | --- |
| Line length (measure) | 50 to 75 characters including spaces; CSS `max-width` about `70ch` or `34em`, adjusted per font | [Baymard, Readability: The Optimal Line Length](https://baymard.com/research-articles/line-length-readability): long lines are "intimidating and overwhelming"; users observed fatigued at 100+ characters |
| Line length hard cap | 80 characters (40 for CJK) | [W3C WCAG 2.2 SC 1.4.8 Visual Presentation](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html) (AAA) |
| Justification | Do not justify body text | WCAG 1.4.8: "Text is not justified"; uneven word gaps create "rivers" that hinder some readers |
| Line height, body | 1.5 to 1.65; never below 1.4 | WCAG 1.4.8 asks for space-and-a-half within paragraphs; WCAG 1.4.12 requires layout to survive 1.5 |
| Line height, headings | 1.05 to 1.25 for 40px and above; 1.25 to 1.35 for 20 to 32px | (judgement; large text needs proportionally less leading) |
| Paragraph spacing | At least 0.75 of a line between paragraphs; WCAG AAA asks for 1.5 times the line spacing | WCAG 1.4.8 |
| Text spacing resilience | Page must not clip or overlap when users set line height 1.5, paragraph spacing 2em, letter spacing 0.12em, word spacing 0.16em | [W3C WCAG 2.2 SC 1.4.12 Text Spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html) (AA) |
| Body size | 16px minimum on every viewport (17 to 20px for long reading or older audiences) | NN/g: "use a reasonably large default font size", older users need bigger text; [NN/g seniors](https://www.nngroup.com/articles/usability-seniors-improvements/); Lighthouse treats text under 12px as hard to read on mobile ([Chrome docs](https://developer.chrome.com/docs/lighthouse/seo/font-size); audit removed in Lighthouse 13 but the rule stands); iOS Safari zooms into inputs set below 16px (secondary) |
| Smallest text | 14px for secondary text, 12px absolute floor (legal footnotes only) | Lighthouse rule above |
| Contrast | 4.5:1 for normal text, 3:1 for large text (24px, or 18.66px bold), 7:1 for AAA | WCAG 2.2 SC 1.4.3 and 1.4.6; NN/g [Low-Contrast Text Is Not the Answer](https://www.nngroup.com/articles/low-contrast/) |
| Font choice and age | Within-reader speed varied 35% between a person's fastest and slowest of 5 good fonts; no single font best for all; reading speed fell about 1.5 words per minute per year of age; wrong fonts penalise readers over 35 more | [NN/g, Best Font for Online Reading](https://www.nngroup.com/articles/best-font-for-online-reading/) summarising ACM TOCHI 29(4) article 38, 2022 (doi 10.1145/3502222). Use proven text faces for body; do not chase novelty there |
| Comprehension | Short words, short sentences, 8th grade reading level for consumers, inverted pyramid | NN/g Legibility article |
| Letter spacing, caps | Uppercase labels at small sizes: +0.04em to +0.08em; never track lowercase body | (judgement; standard practice) |
| Letter spacing, display | 48px and up: 0 to -0.03em; many variable fonts with opsz do this for you | (judgement); Apple style guidance on tracking per size in the local `apple-design` skill |
| Weight on dark backgrounds | Light text on dark looks heavier; drop one weight step (for example 400 to 350 on a variable font) or use a GRAD axis (Roboto Flex GRAD -200..150) which changes weight without changing width; never use weights below 300 for reversed body | (secondary, judgement) |
| Italics | For short emphasis and titles, not for paragraphs; load a true italic if you use any | (judgement) |
| All caps | Short labels only (about 25 characters); never for paragraphs | (judgement) |
| Hyphenation | `hyphens: auto` only with a correct `lang` attribute; browsers hyphenate only if `lang` is set and a dictionary exists; useful in narrow columns and German-like languages, avoid in headings | [MDN hyphens](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/hyphens); Baseline widely available 18 Mar 2026 (web-features 3.51.0) |
| Font count | 2 families plus optional mono; 4 static weights per family at most | (judgement; performance) |

### Modern CSS line and box controls (status from web-features 3.51.0, Apache 2.0, downloaded 2026-12-18)

| Feature | Status | Use |
| --- | --- | --- |
| `text-wrap: balance` | Baseline widely available since 2026-11-13 | h1 to h3, short intros, captions, blockquotes. Chromium balances blocks of 6 lines or fewer, Firefox 10 or fewer ([MDN text-wrap-style](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap-style)) |
| `text-wrap: pretty` | Not Baseline: Chrome 117, Safari 26, no Firefox | Body paragraphs to avoid one-word last lines; MDN warns it costs performance, so use on article text, not on every element |
| `text-box: trim-both cap alphabetic` (`text-box-trim`, `text-box-edge`) | Baseline newly available 2026-08-18 (Chrome 133, Safari 18.2, Firefox 154) | Trim the half-leading above caps and below the baseline so buttons, badges and heading stacks align optically; keep a fallback padding for older browsers |
| `font-size-adjust` and `@font-face size-adjust` | Baseline newly available 2024-07-25 | Match fallback x-height to the web font |
| `ascent-override`, `descent-override`, `line-gap-override` | Baseline newly available 2026-12-14 (Safari 27.3 completed support) | Metric-matched fallbacks; now safe everywhere |
| `font-optical-sizing` | Baseline widely available | Leave at `auto` so opsz fonts adapt to size |
| `lh`, `rlh`, `cap` units | Baseline widely available 2026 | Size icons and gaps to the line (`1lh`) and caps (`1cap`) |
| `initial-letter` | Chromium only | Drop caps: progressive enhancement only |

## 4. Scales, variable fonts and loading

### Fluid type scale

- Utopia calculator defaults (checked 2026-12-18): min viewport 360px with 18px base and ratio 1.2; max viewport 1240px with 20px base and ratio 1.25; output is `clamp()` per step with a rem term plus a vw term, for example `--step-0: clamp(1.125rem, 1.0739rem + 0.2273vw, 1.25rem)`. [Utopia type calculator](https://utopia.fyi/type/calculator/). npm `utopia-core` 1.6.0 (ISC) generates the same in code.
- Ratios: 1.125 to 1.2 for dense marketing pages on mobile; 1.25 (major third) or 1.333 (perfect fourth) for desktop; 1.414 or more only for poster-like landing pages with few levels.
- Always include a rem term in `clamp()`; pure `vw` sizes do not grow with browser zoom and can fail WCAG 1.4.4. Keep each step's max at or under 2.5 times its min (secondary, widely cited fluid-type accessibility guidance).
- Limit the system to about 6 to 8 steps: caption, small, body, lead, h3, h2, h1, display.

### Optical sizing and variable fonts

- A variable font with `wght` (and `opsz` or `wdth`) is usually one file instead of four to eight; next/font loads only `wght` unless you add `axes` such as `['opsz']` or `['wdth']` ([Next.js font docs](https://nextjs.org/docs/app/api-reference/components/font), updated 2026-12-15).
- With an opsz axis, the browser picks heavier hairlines and looser spacing at small sizes and finer detail at large sizes automatically (`font-optical-sizing: auto`).

### Loading without layout shift

- next/font (Next.js 16.5.3 latest on npm): downloads Google font CSS and files at build time and self-hosts them ("No requests are sent to Google by the browser"); `display` defaults to `swap`; `preload` defaults to true and preloads only on routes that use the font; `adjustFontFallback` defaults to true for Google fonts and `'Arial'` for local fonts, generating a size-adjusted fallback to reduce CLS; `subsets` controls what is preloaded. Source: Next.js docs above.
- Outside Next.js: install from Fontsource (`@fontsource-variable/<family>`, licence carried per package, for example `@fontsource/anek-tamil` 5.3.1 is OFL-1.1) and generate metric-matched fallbacks with:
  - Capsize (`@capsizecss/core` 4.1.4, `@capsizecss/metrics` 4.5.0, `@capsizecss/unpack` 4.0.1, all MIT): `createFontStack` outputs fallback `@font-face` rules with size and metric overrides; `createStyleObject` trims leading to cap height. [github.com/seek-oss/capsize](https://github.com/seek-oss/capsize)
  - fontaine 1.1.1 (MIT): automatic fallback `@font-face` from font metrics at build time for Vite, webpack, Nuxt and others; repository moved from `unjs` to `made-in-common` ([github.com/made-in-common/fontaine](https://github.com/made-in-common/fontaine)).
- Subsetting: subfont 7.3.0 and glyphhanger 7.3.0 (MIT) subset to the characters a site uses. Allowed for OFL and Apache fonts; forbidden for Fontshare (ITF FFL 2.0 bans subsetting and format conversion; see `design_assets.md`).
- `font-display`: `swap` for body and headings (text visible at once); `optional` for decorative script accents so a slow network shows the fallback instead of a late swap.
- Budget: aim for 2 to 3 font files on first load and under about 100 KB of WOFF2 in total (judgement). Latin subset WOFF2 files measured this session were 9 to 27 KB each.

## 5. Sources and licences for client work

| Source | Licence | Commercial web | Self-host | Subset or convert | Commit to public repo |
| --- | --- | --- | --- | --- | --- |
| Google Fonts | OFL (1,894), Apache 2.0 (35), UFL (5, Ubuntu family) per google/fonts METADATA | Yes | Yes | Yes (OFL: keep reserved font name rules in mind when renaming) | Yes, with licence file |
| Fontsource | Mirrors upstream licence per package (npm `license` field) | Yes | Yes (that is its purpose) | Yes for OFL and Apache | Yes |
| Fontshare (ITF) | ITF Free Font Licence 2.0 (17 Aug 2026) or OFL per family | Yes | Yes, recommended | No for FFL fonts | No: redistribution and handing files to contractors forbidden; download per project |
| Velvetyne | Libre fonts ("Libre fonts for everyone"), mostly OFL; check each download | Yes for OFL | Yes | Yes for OFL | Yes for OFL (site was showing a strike page on 2026-12-18; licence per font not re-verified) |
| Collletttivo | "Open-Source type foundry", 16 typefaces (Borges, Ronzino, Absans, Coconat, Apfel Grotezk, Sinistre...) | Yes for OSS licence | Yes | Per licence | Per licence; read the bundled licence file |
| Open Foundry | Curates fonts with open-source licences (SIL, MIT...); "if licensing is incorrect, the original source prevails" | Check original source | Yes | Per licence | Per licence |
| uncut.wtf | Catalogue of 163 typefaces "free for commercial use"; licence per font, hosted by each designer | Check each font | Usually | Per licence | Per licence |
| Use & Modify | Mixed: OFL, Apache, CC BY, CC BY-SA, CC0 and some custom EULAs listed on the site | Check each font; avoid custom EULAs | Per licence | Per licence | Per licence |
| League of Moveable Type | Open-source foundry since 2009, OFL | Yes | Yes | Yes | Yes |
| Pangram Pangram | Free "free-to-try" files are "for your personal projects, portfolio, pitches" | No (trial only) | No | No | No |

Agent rule: store a `fonts/LICENCES.md` in each client repo listing family, source URL, licence, version and whether subsetting is allowed.

## 6. Tools, skills and MCPs

| Tool | What it does | Licence or cost | Verdict |
| --- | --- | --- | --- |
| Google Design MCP (`https://design.googleapis.com/mcp`) | Tools `search_fonts` (by category or BCP47 script tag such as `en_Latn`) and `describe_font` (description, axes, languages, usage guidance); also colour scheme and icon tools. No API key or OAuth needed. Tested this session: `describe_font` for Anek Tamil returned axes `wdth 75..125`, `wght 100..800`. [Docs](https://developers.google.com/design-mcp/reference/mcp/tools_list/describe_font) | Free | Add: lets the agent check axes and language support live instead of guessing |
| Fontsource MCP (github.com/Nightious-Tools/fontsource-mcp) | Search 2,000+ fonts, download WOFF2, check text coverage, generate CSS; no key | Repo licence "Other" (NOASSERTION), 1 star, last push 2026-11-10 | Optional; low adoption, read the code before trusting |
| Capsize | Leading trim and fallback font stacks from metrics | MIT | Add for non-Next stacks |
| fontaine | Build-time metric fallbacks | MIT | Add for Vite or Astro |
| Utopia / utopia-core | Fluid type and space scales | ISC | Add |
| Wakamai Fondue (wakamaifondue.com) | Drop a font file to see features, axes, character set and generated CSS | Free web tool (secondary, not opened this session) | Use manually |
| fontTools (Python) | Read UPM, x-height, cap height, vertical metrics, glyph bounds | MIT | Used in this research; good for automated x-height checks |
| Local `typography-scale` | Generic scale template (12 to 64px, 1.25 or 1.333 ratio, line heights 1.2/1.5/1.75, tracking rules, 45 to 75 characters) | Local | Adds a vocabulary; lacks fluid clamp scales, brand-led selection, script rules, licences, loading and CLS |
| Local `critique-typography` | Reviews scale usage, readability, consistency and token use on a screen | Local | Useful review frame; says "14px on mobile minimum", which conflicts with the 16px floor here; no script-font or licence checks; not automated |
| Local `ui-ux-pro-max` (74 pairings) | Searchable pairings with Google Fonts URLs and Tailwind config, plus all Google families with axes and popularity | Local | Its data files are valuable (popularity, axes, licences). The pairings lean on defaults: Inter is a heading or body font in 12 of 148 slots, Space Grotesk in 7, Plus Jakarta Sans in 6 and "Classic Elegant" is Playfair Display plus Inter. Use it for lookups, not for picks |
| Local `impeccable` | Has an `overused-font` detector and a list of training-data default faces | Local | Use its detector in the review step |
| Local `antislop`, `antislop-ui` | Rule R-06: typeface must have a brand reason; forbids default mono and extreme-tracked caps labels | Local | Keep |

## 7. Tamil and English bilingual (optional, not in current scope)

Keep for later; Tamil content is not used for now.

- All candidate Tamil families on Google Fonts are OFL (verified in `google-font-licenses.json`): Noto Sans Tamil (wght 100..900, wdth 62.5..100), Noto Serif Tamil (with italics), Anek Tamil (wght 100..800, wdth 75..125), Mukta Malar (7 static weights), Catamaran (wght 100..900), Hind Madurai (300 to 700), Baloo Thambi 2 (display, wght 400..800), Arima (display, wght 100..700), Tiro Tamil (serif with italic), Meera Inimai, Pavanam, Kavivanar (handwriting), Coiny (display), Karla Tamil Upright and Inclined. The Google Design MCP `search_fonts` with `ta_Taml` returns the same set.
- Measured this session (fontTools on Fontsource Tamil subsets): Tamil glyph ink spans 1.16 to 1.48 em (Catamaran tallest, Noto Sans Tamil shortest), so body line height for Tamil should be about 1.7 to 1.8 and headings at least 1.3; Tamil characters average about 0.7 em advance versus about 0.5 em for Latin, so set measure in `em` (about 34em) rather than counting characters.
- Body Tamil at 17 to 18px when paired with 16px Latin, or use `size-adjust` on the Tamil `@font-face` (judgement based on the measured heights).
- W3C Tamil gap analysis flags letter spacing adding stray space (avoid tracking Tamil), styling part of a syllable failing and underlines needing to clear vowel signs. [W3C taml-gap](https://www.w3.org/TR/taml-gap/)
- Set `lang="ta"` on Tamil runs; never synthesise italics for Tamil; never apply Latin uppercase transforms.

## 8. Reviewer checklist and Playwright thresholds

Run at 390px and 1440px widths after fonts load (`await page.evaluate(() => document.fonts.ready)`).

| Check | How to measure | Pass | Warn | Fail |
| --- | --- | --- | --- | --- |
| Body font size | `getComputedStyle(p).fontSize` for `main p, main li` | at least 16px | 15px | below 15px |
| Any visible text | all text nodes with non-zero box | at least 12px | 12 to 13px outside footer | below 12px |
| Line length | for each paragraph of 2+ lines: characters divided by rendered line count (use `Range.getClientRects()` and count distinct `top` values) | 45 to 75 | 76 to 80 or 35 to 44 | above 80 |
| Body line height ratio | `lineHeight / fontSize` on paragraphs | 1.45 to 1.8 | 1.4 to 1.45 | below 1.4 |
| Heading line height | elements at 32px or more | 1.0 to 1.3 | 1.3 to 1.4 | below 0.95 (clipping risk) |
| Paragraph spacing | gap between consecutive `p` boxes divided by line height | at least 0.75 | 0.5 to 0.75 | below 0.5 |
| Families in use | distinct first family in computed `fontFamily` across visible text, excluding icon fonts | 1 to 2 (+1 mono inside `code, pre, kbd, samp` or tabular data) | 3 | 4 or more |
| Weights per family | distinct computed `fontWeight` per family; also count `document.fonts` with status loaded | at most 4 | 5 | 6 or more static files per family |
| Script font misuse | map family to category with `google-fonts.csv` (Handwriting) plus a project list of script or decorative families; check text length, size, transform and element role | none | | script on text longer than 30 characters, below 24px, with `text-transform: uppercase` or inside `nav, button, a[role=button], label, input, select, textarea, [role=alert]` |
| Decorative display misuse | same mapping for Display category | headings of at most 6 words at 32px or more | | any paragraph or text below 20px |
| Justified text | `textAlign === 'justify'` on blocks of 2+ lines | none | with `hyphens: auto` and `lang` set | without hyphenation |
| Caps tracking | elements with `text-transform: uppercase` and font size under 20px | letter spacing 0.03em to 0.12em | 0 | negative |
| All caps length | uppercase text length | at most 25 characters | 26 to 40 | above 40 |
| Lowercase tracking | body paragraphs | letter spacing between -0.01em and 0.02em | up to 0.05em | above 0.05em |
| Italic paragraphs | `fontStyle === 'italic'` on blocks of 3+ lines | none | | any |
| Contrast | axe-core `color-contrast` rule | 0 violations | | any violation |
| Text spacing (WCAG 1.4.12) | inject `* { line-height:1.5 !important; letter-spacing:0.12em !important; word-spacing:0.16em !important } p { margin-bottom:2em !important }`, then look for elements whose `scrollHeight > clientHeight + 1` or `scrollWidth > clientWidth + 1` with `overflow: hidden` | none clipped | | any clipped text |
| Zoom | set root font size to 32px (simulating 200% text) and check for horizontal overflow at 1280px width | none | | overflow |
| Fluid scale sanity | evaluate each heading size at 360 and 1440; ratio max/min | at most 2.5 | | above 2.5 or size uses `vw` with no rem term |
| Heading wrap | `textWrap` or `textWrapStyle` on h1 to h3 | `balance` | not set | |
| Font CLS | PerformanceObserver `layout-shift` entries during font swap | total below 0.02 | 0.02 to 0.05 | above 0.05 |
| font-display | inspect `document.styleSheets` `@font-face` rules | `swap` or `optional` | `fallback` | `block` or missing |
| Fallback metrics | `@font-face` fallback with `size-adjust` or next/font `adjustFontFallback` on | present | | missing |
| Licence record | `fonts/LICENCES.md` lists every loaded family | complete | | missing family or a trial or Fontshare file committed to a public repo |
| Default-font tell | loaded families against the default list in Takeaway 2 | none, or a reason in DESIGN.md | one with a reason | display face from the list with no reason |

## Gaps

- Could not reopen the CHI 2016 eye-tracking study on web font size and comprehension; it is commonly cited for 18px+ improving comprehension (secondary, not verified).
- Velvetyne showed a strike page on 2026-12-18; per-font licences not re-read.
- No free tool or MCP was found that pairs fonts from a business brief with licence awareness; the method in section 1 has to live in the playbook itself.
- Wakamai Fondue and the Fontshare family names in the table were not opened this session.
