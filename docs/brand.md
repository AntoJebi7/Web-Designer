# Brand: colour, type and logo from the business

The design director runs this before any page is built. Input: `research/brief.md`. Output: the `DESIGN.md` tokens, a `palette.json` that passes `scripts/check-palette.mjs`, a type system with a written reason for every family and a logo proposal when the business has none.

Evidence and long code: [brand_colour.md](../research/notes/brand_colour.md), [brand_typography.md](../research/notes/brand_typography.md), [brand_tools_density.md](../research/notes/brand_tools_density.md). Spacing and density: [density.md](density.md).

Scope: English sites. Tamil is optional and only on request (notes in [brand_typography.md](../research/notes/brand_typography.md#7-tamil-and-english-bilingual-optional-not-in-current-scope)).

Skills to load (owners and order in [skills-map.md](skills-map.md)): `better-colors` (ramps and role tokens) and `better-typography` (type settings), measuring first and never reporting a value they did not measure; `charles-color-analysis` (`python <skills>/charles-color-analysis/scripts/color.py palette ... --route landing` for the 60/30/10 split and mood band, `color.py contrast` for the smallest lightness fix); `impeccable` (`colorize`, `typeset`, its font blacklist and `font-fetch`); `hallmark` (`references/brand-truth.md` protocol for a business that already has a site; its saturated and banned font lists); `brand-studio` (`brand-strategy`, `brand-brief`, `brand-identity-system`: strategy and the five logo methods); `logo-design`.

**`design-taste-frontend` palettes, safely.** Its `start.mjs deal` writes `.taste-skill/build.json` in the folder it runs from and arms a Stop hook gate whose house rules (one section per screen, no Lenis, no gradients) our sites fail. Run it only from a scratch folder, never the project and never through the Skill tool in a build session:

```bash
cd "$(mktemp -d)"   # a throwaway folder outside the project
node ~/.claude/skills/design-taste-frontend/scripts/start.mjs deal --page <kind> --trade <trade>
```

Its palettes and pairings are seed ideas for step 2 below, never the palette.

## 1. Colour

### Step 1. Collect colour from the business

Write down 6 to 12 candidate colours, each with its source in one line. Look in this order:

1. **Existing brand:** logo, signage, shopfront, vehicles, packaging, uniforms, menus, social profile images. If a site exists, run Firecrawl scrape with `formats: ["branding"]`; check `success` and `metadata.statusCode` first, because a blocked fetch returns an error page's colours. Then follow hallmark's `references/brand-truth.md`: fetch the homepage and its same-origin CSS, cluster the colour literals and record the result with its source. A hex from memory is a fail. For a logo or photo file, pull swatches with `node-vibrant` or `colorthief` and use the swatch population to tell brand colour from background.
2. **Product and materials:** what the business handles. Sample real photographs, not stock ideas.
3. **Place and light:** local stone, soil, water, foliage, evening light.
4. **Story:** the name's meaning, the founder story, what the customers celebrate.
5. **Price position:** luxury uses fewer colours, deeper values and more neutral space; mass market takes more chroma.

Convert every candidate to OKLCH. A real brand colour that is muddy or fails contrast keeps its hue; fix its lightness and chroma.

### Step 2. Map the competitors, then move away

1. Run Firecrawl `branding` on 3 to 5 direct competitors (same category, city or price band).
2. List each primary and accent as OKLCH lightness, chroma and hue. Name the cluster ("four of five clinics sit at hue 230 to 250, chroma 0.12 to 0.16").
3. Move the accent at least 40 degrees of hue from the nearest competitor primary, or keep the hue family and change lightness and chroma clearly, plus a distinctive neutral. Keep a category cue only where customers rely on it (safety, medicine, money, children, food safety).
4. Put the competitor primaries in `palette.json` under `competitors`. The checker fails an accent within CIEDE2000 5 of any of them.

### Step 3. Build the system in OKLCH

- Author every token in `oklch()`. Never build ramps in HSL: HSL lightness is not perceived lightness and HSL hue drifts as it lightens.
- **Ramps:** 11 to 12 steps (50 to 950) per hue. Fix the hue, set lightness per step (0.98, 0.95, 0.90, 0.83, 0.74, 0.64, 0.55, 0.47, 0.39, 0.31, 0.24, 0.17), then set chroma to a share of the in-gamut maximum so the ends taper. Hue spread across a ramp at most about 10 degrees. Generate with culori or with Leonardo (`@adobe/leonardo-contrast-colors`, which builds steps to target contrast ratios), then gamut-map with culori `toGamut` or `clampChroma`.
- **One accent** does the work: calls to action, links, focus, key highlights. A supporting colour, if any, comes from the same evidence and covers under about 10% of the surface.
- **Tinted neutrals:** the neutral ramp uses the accent hue (or its warm or cool partner) at chroma 0.004 to 0.02, never above 0.03. Warm paper suits food, craft and hospitality; cool paper suits clinical, technical and finance. Do not default to beige.
- **Roles:** `bg`, `surface`, `surface-2`, `border`, `border-strong`, `text`, `text-muted`, `accent`, `accent-hover`, `on-accent`, `accent-soft`, `focus`, `success`, `warning`, `danger`, `info`. Pick which accent step carries white text and which carries dark text by measuring.
- **Semantic colours** differ from the accent in hue. A red brand still needs an error state that reads as an error, with an icon and words. Never colour alone (WCAG 1.4.1).
- **Dark mode** by role, not by inverting: backgrounds at lightness 0.14 to 0.20 with the brand tint, accents a little lighter and less chromatic. Check dark pairs separately.
- **Wide gamut:** a P3 accent may be richer on phones and laptops, but every P3 token needs an sRGB twin under `@media (color-gamut: p3)`. Keep text colours in sRGB.
- **Gradients:** always write `linear-gradient(in oklch shorter hue, A, B)`; switch to `in oklab` only when the oklch path passes through an unwanted hue. Hex-only gradients interpolate in sRGB and grey out in the middle. Hue pairs more than about 120 degrees apart get a mid stop. Large smooth gradients get 1 to 2% noise against banding.

### Step 4. The dirty colour test (numbers)

| Fault | Test | Result |
|---|---|---|
| Muddy zone | hue 40 to 130, lightness 0.30 to 0.75, chroma 0.025 to 0.07 (khaki, olive, mud) | warning; allowed only if listed under `intentional` with a reason in `DESIGN.md` |
| Weak accent | accent chroma under 0.08 | fail |
| Neutral that is a colour | neutral chroma above 0.03 | warning |
| Near-duplicates | accents and semantic colours closer than CIEDE2000 3 | fail; aim for 10 or more |
| Stock default | accent within CIEDE2000 5 of Tailwind blue, indigo, violet, purple, sky or emerald defaults | fail |
| Competitor clash | accent within CIEDE2000 5 of a competitor primary | fail |
| Out of gamut | outside P3, or P3 with no sRGB twin | fail |
| Grey gradient | mid chroma under 60% of the ends | warning in sRGB, fail in OKLCH |

Also dirty, judged by eye: orange darkened into brown by accident (rotate dark steps toward red and keep chroma), opacity washes over coloured photos, neutrals tinted with the wrong hue and too many mid-chroma colours of similar lightness.

### Step 5. Contrast: WCAG 2.2 floor, APCA target

WCAG 2.2 AA is the legal floor. APCA predicts readability better (thin type, dark mode, mid-tones). Pass both, in light and dark mode, including hover and pressed states.

| Use (`pairs` value) | WCAG 2.2 | APCA Lc |
|---|---|---|
| `body`: paragraphs | 4.5:1, aim 7:1 | 75, aim 90 |
| `text`: nav, labels, buttons, captions | 4.5:1 | 60 |
| `large`: headings over 36px, or 24px bold | 3:1 | 45 |
| `ui`: input borders, focus rings, icons with meaning | 3:1 | 30 |
| `decor`: dividers | none | 15 |

APCA comes from colorjs.io (`bg.contrast(fg, "APCA")`, MIT; the background is the receiver and absolute values are compared). Do not ship the `apca-w3` package or a changed APCA formula in a public tool: its licence restricts both. WCAG 3 is still a draft, so it is never the conformance claim. Text over images keeps these numbers at the worst point of the image ([density.md](density.md#text-over-images)).

### Step 6. Run the checker

In the site project: `npm i -D culori colorjs.io`, write `palette.json` (format at the top of [scripts/check-palette.mjs](../scripts/check-palette.mjs)) and run `node scripts/check-palette.mjs palette.json`. Zero fails before any page is built. Rerun it whenever a colour changes.

### Banned colour sources

- **Coolors** for anything automated: its terms forbid using palettes in template creators or applications and for training. A person may browse it for mood only.
- **`ui-ux-pro-max` palette rows as final colours:** they are category defaults by design (row 1 is `#2563EB` blue, row 2 `#6366F1` indigo). Use them only to learn the category convention in step 2.
- Untouched Tailwind or shadcn colours (slate greys, blue-600 buttons, indigo-500 accents), Radix hues (use the 12-step structure, not the colours), Khroma and Realtime Colors output as evidence.
- Overused looks: purple to blue gradients and glow blobs; neon on black for a business that is not tech; beige, cream and terracotta with a serif; navy with ivory; corporate blue with an orange button; pastel everything; rainbow mesh heroes.

### Colour meaning: facts and myths

| Claim | Status |
|---|---|
| People share broad colour-emotion links (red with love and anger, yellow with joy) | Supported across 30 nations, shaped by language and place |
| Colour that fits what is sold feels more appropriate | Supported |
| "Blue builds trust, so banks must be blue" | Myth as a rule; it is category habit |
| "Red raises appetite", "orange converts", "green buttons win" | Myth or context-bound; tests are won by contrast and salience, not hue |
| Fixed meaning charts ("purple means royalty") | Myth; meaning depends on culture and context |
| One high-contrast accent helps people find the action | Supported |

Use meaning to avoid a wrong signal, never to pick the hue. Check the audience's culture (mourning colours, political or religious colours, flag pairings) and record the check.

## 2. Type

### Step 1. Write the type brief

Before looking at any font, fill this in `DESIGN.md`:

| Input | Question |
|---|---|
| Personality | Three words the owner would agree with |
| Category | What do 5 real competitor sites use? |
| Era | Which decade does the brand look back or forward to? |
| Place | Local lettering: signs, tickets, plates, menus, packaging |
| Product | Which objects carry the brand? |
| Audience | Age band and reading context (on the move, at a desk, older readers) |
| Register | Persuade, read or operate (forms, booking) |

### Step 2. Name the object

Name one object from the business's world whose lettering the display face should echo: a shop fascia, a wine label, a boarding pass, a school exercise book, a race number, a pharmacy box. A subject cliché ("books want a serif", "tech wants mono") is not a reason.

### Step 3. Build a pool and filter it

1. **Pool:** Google Fonts and Fontsource first (safe to commit), then Fontshare, Velvetyne, Collletttivo, Open Foundry, League of Moveable Type, uncut.wtf, licence per font. Check axes and language support with the Google Design MCP (`search_fonts`, `describe_font`) when it is connected. The `ui-ux-pro-max` data has every Google family with axes and popularity rank: use it for lookups, not for pairings.
2. **Hard filters:** commercial web use and self-hosting allowed; the weights needed (or a `wght` axis); a true italic if the body uses italics.
3. **Body face legibility:** clear I l 1 and O 0, open apertures on a, e, c, s, x-height about 0.48 of the em or more, regular stems that are not hairline.
4. **Display face distinctiveness:** Google Fonts popularity rank above 150, or a non-Google source, unless the brief gives a reason.
5. **Specimen:** render the business's real name, hero line, a 60-word paragraph, prices, a form label and a button in three candidate pairs. Pick on the screenshot, not on the name.
6. **Write the reason:** "Display: X because it echoes <object>. Body: Y because <legibility reason>. Rejected: Z because <reason>."

### Overused defaults need a written reason

Inter, Roboto, Open Sans, Lato, Montserrat, Poppins, DM Sans, Plus Jakarta Sans, Manrope, Outfit, Figtree, Space Grotesk, Geist, Syne, Instrument Serif, Instrument Sans, Playfair Display, Cormorant, Fraunces, Bricolage Grotesque. Also everything on impeccable's display blacklist (`reference/new-work.md`: Lora, Crimson, Newsreader, IBM Plex, DM Serif, Space Mono) and on hallmark's banned and saturated lists (`references/fonts.md`: Work Sans, Nunito, Raleway, Source Sans, DM Serif Display, Recoleta, Hubot Sans, Bebas Neue, Unbounded, Mona Sans). Also the formulas: Playfair with a light sans for "luxury", Cormorant with Montserrat for weddings, Montserrat or Poppins in wide-tracked capitals, a mono for "tech mood" on a business that is not tech. Any of these as the display face without a written reason in `DESIGN.md` fails the review. Font names in [category-recipes.md](category-recipes.md) are candidates to test, never answers.

### Pairing

- One voice face plus one workhorse. The workhorse does body, navigation, buttons, forms and captions.
- Contrast in one dimension (serif and sans, or wide and narrow), similarity in another (x-height, proportion or era).
- A superfamily is the safe choice when the brief is unclear. One variable family with width and optical size axes can do the whole site.
- At most 2 families plus an optional mono for code or data. At most 4 static weights per family, or one variable file.

### Script and handwritten fonts

Allowed only on: the logo, one hero word or short phrase (1 to 4 words, at least 32px on phones and 48px on desktop), a signature under a founder note, short accent labels ("since 1987", a price ticket) whose meaning also exists in plain text and a single drop-cap glyph.

Measurable limits (checked by `scripts/check-layout.mjs`): **at most 30 characters, at least 24px, never in capitals, never inside navigation, buttons, forms, alerts or tables.** Mark script text with `data-font="script"` in markup so the checker finds it.

Never on body text, prices or opening hours as the only source, headings over about 6 words, text over busy photos or anything a visitor must read to finish a task. Hard-to-read type makes tasks feel harder and slower: people judged an exercise routine to take nearly twice as long when the instructions were in a brush script. Decorative display faces (stencil, inline, pixel, blackletter) go on headlines of up to about 6 words at 40px or more, never paragraphs. Tech brands use no script at all.

### Body text rules

| Setting | Value |
|---|---|
| Size | 16px minimum on every viewport; 17 to 20px for long reading or older audiences; 14px for secondary text; 12px only for legal small print |
| Line height | 1.5 to 1.65; never under 1.4. Headings: 1.05 to 1.25 at 40px and over, 1.25 to 1.35 at 20 to 32px |
| Measure | 45 to 75 characters (`max-width: 65ch` or about 34em); never over 80 |
| Alignment | Left aligned; never justified |
| Paragraph gap | At least 0.75 of a line |
| Weight | 400 or heavier under 18px; drop one weight step for light text on dark; never under 300 for reversed body |
| Tracking | Body 0; display 48px and up 0 to -0.03em; small capital labels +0.04 to +0.08em, at most about 25 characters |
| Italics | Short emphasis only, never whole paragraphs; load a true italic |
| Wrapping | `text-wrap: balance` on h1 to h3; `text-wrap: pretty` on body as an extra (not in Firefox yet) |
| Scale | Fluid `clamp()` with a rem term (Utopia or `utopia-core`): ratio about 1.2 on phones, 1.25 to 1.333 on desktop, 6 to 8 steps, each step's max no more than 2.5 times its min |
| Resilience | Nothing clips at line height 1.5, paragraph spacing 2em, letter spacing 0.12em, word spacing 0.16em (WCAG 1.4.12) |

### Font loading

- Next.js: `next/font` (self-hosted, `display: swap`, preloaded, metric-matched fallback by default). Add `axes: ['opsz']` or `['wdth']` when the design uses them. For a Google family loaded through `next/font/local`, `~/.claude/skills/impeccable/scripts/impeccable font-fetch "<Family>" --weights 400,700 --out fonts` downloads the WOFF2 files and prints the `@font-face` rules.
- Other stacks: Fontsource (`@fontsource-variable/<family>`) plus fontaine or Capsize for metric-matched fallbacks.
- `font-display: swap` for body and headings; `optional` for a decorative script accent.
- Budget: 2 to 3 font files on first load, under about 100 KB of WOFF2 in total. Subset only fonts whose licence allows it.
- Native `text-box: trim-both cap alphabetic` for optical alignment in buttons and heading stacks, with fallback padding.

### Licence rules per source

| Source | Self-host | Subset or convert | Commit to a public repo |
|---|---|---|---|
| Google Fonts (OFL, Apache, UFL) | Yes | Yes | Yes, with the licence file |
| Fontsource | Yes | Yes for OFL and Apache | Yes |
| Fontshare (ITF Free Font Licence) | Yes | **No** | **No**: download per project |
| Velvetyne, Collletttivo, Open Foundry, uncut.wtf, League of Moveable Type | Per font, mostly OFL | Per licence | Per licence; read the bundled licence |
| Pangram Pangram free files, Off-Type free files | **No**: trial only, never client work | No | No |

Every client repo keeps `fonts/LICENCES.md`: family, source URL, licence, version and whether subsetting is allowed.

## 3. Logo, when the business has none

1. Use the `logo-design` skill with brand-studio's logo methods (monogram, product action, metaphor fusion, negative space, construction geometry). Start from the type brief and the named object.
2. Produce 6 to 12 SVG variants: wordmarks and monograms, each in full colour, one colour and reversed, readable at 24px tall (favicon) and at hero size.
3. Pick one for the build. Set it as SVG with an `aria-label`, or live text in the display face.
4. Mark it as a **proposal for the owner**: write `TODO(client): logo is a proposal; confirm, replace or commission` in `DESIGN.md` and list it in the handover. Never present it as the business's registered mark and never promise trademark clearance.
5. Never copy or echo a competitor's mark. A raster logo generator (paid, PNG only) is not the default path.

## 4. Output: DESIGN.md tokens

Write the tokens in the YAML front matter of the project's `DESIGN.md` ([format](https://github.com/google-labs-code/design.md)): `colors` in `oklch()`, `typography` (family, size, weight, line height, tracking), `rounded`, `spacing` and `components` such as `button-primary` with `backgroundColor` and `textColor` as token references. Under `## Colors` give each colour its one-line source; under `## Typography` give the brief, the object and the reason for each family.

Then:

```bash
npx @google/design.md lint DESIGN.md     # zero errors before any page is built
node scripts/check-palette.mjs palette.json
npx @google/design.md diff DESIGN.md DESIGN.prev.md   # if tokens change during the build
```

The CSS variables and the Tailwind `@theme` block are generated from these tokens, never typed by hand.

## 5. Review

The visual reviewer scores the palette with the rubric in [brand_colour.md](../research/notes/brand_colour.md#9-scoring-rubric-for-a-reviewer-agent): eight criteria from 0 to 3, pass at 18 of 24 with none at 0. Hard fails: any body text under 4.5:1 or Lc 75, a token outside P3 or without an sRGB twin, a stock or competitor accent, no written source for the accent. Type fails: a default display face with no reason, script used outside its limits, more than 3 families, body under 16px on phones.
