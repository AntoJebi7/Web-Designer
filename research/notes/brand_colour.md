# Brand colour: a palette specific to the business, clean and accessible (Dec 2026)

Scope: how an agent picks colour for a client marketing site from only a business name, so the result belongs to that business, is never generic or muddy and always passes contrast. Research date 2026-12-18. Primary sources are linked; anything from blogs, vendor marketing or my own judgement is marked (secondary) or (judgement).

Ranked "do this" list:
1. Derive the hue from the business (product, material, place, light, culture, existing signage), never from the category default. Record the reason for each colour in one sentence.
2. Scrape 3 to 5 competitors with Firecrawl `branding`, plot their primaries in OKLCH and move the accent at least 40 to 60 degrees of hue or a clear lightness or chroma band away from the cluster.
3. Author every token in `oklch()`. Build one accent ramp, one brand-tinted neutral ramp and small semantic ramps; never build ramps in HSL.
4. Gate the palette with a script (culori plus colorjs.io, both MIT): WCAG 2.2 ratios as the legal floor, APCA Lc as the readability target, accent chroma floor, muddy-zone check, near-duplicate check, gamut check, gradient check.
5. A reviewer agent scores the palette with the rubric at the end and rejects anything under the pass line.

## 1. Method an agent can run

### Takeaway
Colour must come from evidence about the business, then be checked against the category so it is different on purpose, then be built as a system. Skipping the first step is what produces the generic blue SaaS, purple gradient or beige palettes.

### Step A: harvest colour evidence from the business itself
Collect candidates from these sources, in this order, and keep a note of where each came from:
1. Existing brand: logo, signage, shopfront, vehicles, packaging, uniforms, menus, social profile images. If a site exists, run Firecrawl `branding` on it (below). If the owner has a logo file, extract its palette from the image.
2. Product and materials: what the business physically handles. A spice merchant has turmeric, dried chilli, cardamom green and jute; a dental clinic has enamel white, gum pink and steel; a boat builder has teak, varnish and harbour water. Sample real photographs, not stock ideas.
3. Place and light: the town's stone, soil, sea, foliage, evening light, temple gopuram paint, monsoon sky. Coastal Tamil Nadu reads differently from the Western Ghats or a Chennai IT corridor.
4. Culture and story: festivals the customers keep, the founder story, the name's meaning or language. A Tamil name can point to a colour directly (for example manjal, turmeric).
5. Audience and price position: luxury tends to fewer colours, deeper values and more neutral space; mass market tolerates more chroma and more colours (judgement).

Output of step A: 6 to 12 candidate colours with source notes, converted to OKLCH.

### Step B: extract an existing brand automatically
- Firecrawl scrape with `formats: ["branding"]` returns a `BrandingProfile` at `data.branding`: `colorScheme`, `logo`, `colors` (`primary`, `secondary`, `accent`, `background`, `textPrimary`, `textSecondary`, `link`, `success`, `warning`, `error`), fonts, typography, spacing, shadows, components (button, input, card styles), `logos` with light and dark variants and `personality` (tone, energy, target audience). "Every property is optional and appears only when it was detected." Check `success` and `data.metadata.statusCode` first, because a blocked fetch can return the branding of an error page. ([Firecrawl scrape docs](https://docs.firecrawl.dev/features/scrape))
- The same scrape with `formats: [{ "type": "images", "enrich": ["classification"] }]` labels images as `logo`, `wordmark`, `photography` and so on, which lets the agent find the logo and real product photos to sample. ([Firecrawl scrape docs](https://docs.firecrawl.dev/features/scrape))
- Image palette extraction for logos and photos: `node-vibrant` 4.0.4 (MIT) returns named swatches (Vibrant, Muted, DarkVibrant and so on) with population counts; `colorthief` 3.5.0 (MIT) returns a dominant colour and a k-colour palette. Versions and licences from the npm registry on 2026-12-18. Use population to separate a brand colour from background noise and always convert the result to OKLCH before judging it.
- Treat scraped colours as evidence, not a final answer. A real brand red can still be muddy or fail contrast; keep its hue and fix lightness and chroma.

### Step C: map the category, then differ on purpose
1. Find 3 to 5 direct competitors (same category, same city or same price band) and run `branding` on each.
2. Convert each primary and accent to OKLCH and list hue, chroma and lightness. Note the cluster (for example: four of five clinics in a city use hue 230 to 250 blue at C 0.12 to 0.16).
3. Choose a position: keep the category's meaning cue only where customers rely on it (a pharmacy may keep a hint of green, a bank may keep depth and calm), and break the rest. Difference can come from hue, from lightness band (deep versus pale), from chroma (quiet versus loud) or from the neutral (warm paper versus cold grey).
4. Rule of thumb (judgement): the accent's hue sits at least 40 degrees from the nearest competitor primary or, when the category cue matters, the same hue family with a clearly different lightness and chroma, plus a distinctive neutral.

### Step D: build the system (section 3), then gate it (sections 4 and 9)

## 2. Perceptual colour: why OKLCH and what makes colour look dirty

### Takeaway
Author in OKLCH, check contrast with real luminance maths and keep accents out of the low-chroma warm mid-lightness zone where colour reads as khaki, olive or mud.

### Cited findings
- CSS gradients and `color-mix()` default to Oklab when no interpolation space is given, and `<color-interpolation-method>` lets you pick `in oklch` and a hue path (`shorter`, `longer`, `increasing`, `decreasing`). ([MDN color-interpolation-method](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color-interpolation-method)) Note: for gradients written only with legacy colours (hex, `rgb()`, `hsl()`), CSS Images 4 keeps sRGB interpolation for backward compatibility, so write `linear-gradient(in oklch, ...)` explicitly.
- Tailwind CSS v4 "upgraded the entire default color palette from rgb to oklch, taking advantage of the wider gamut" and theme colours are plain CSS variables in `@theme`, for example `--color-avocado-500: oklch(0.84 0.18 117.33)`. ([Tailwind v4 release](https://tailwindcss.com/blog/tailwindcss-v4), [Tailwind colours](https://tailwindcss.com/docs/colors)) Latest `tailwindcss` on npm is 4.3.5 (MIT).
- Tailwind's own default grey is tinted: `--color-gray-500: oklch(0.554 0.046 257.417)`, a blue-tinted neutral. ([Tailwind colours](https://tailwindcss.com/docs/colors)) This is also why untouched Tailwind greys make every site look alike.

### Why HSL produces uneven or muddy palettes
- HSL lightness is not perceived lightness: `hsl(60 100% 50%)` yellow and `hsl(240 100% 50%)` blue share L 50% but differ hugely in brightness, so equal HSL steps give uneven ramps and unpredictable contrast.
- HSL hue drifts: an HSL blue ramp moves toward purple as it lightens (secondary: about 18 degrees of OKLCH hue drift across an HSL blue ramp is reported in the MIT oklch-skill reference).
- Mixing or interpolating in sRGB between complementary-ish colours passes through grey (the "grey dead zone"), because the straight line between them passes near the neutral axis.

### OKLCH working rules (judgement, consistent with the sources above)
- L is perceived lightness 0 to 1. Contrast is mostly a lightness distance; change L first to fix contrast, keep C and H.
- C is chroma, roughly 0 to 0.37 in practice. Maximum displayable chroma depends on L and H (the gamut "cusp"): yellows peak high in L, blues peak low.
- H is hue in degrees. Keep the accent ramp's hue within about 10 degrees across steps; allow a deliberate small shift (warmer toward light steps, cooler or redder toward dark steps) only if it looks better.
- Reduce chroma toward the ends of a ramp: near white and near black, high chroma looks garish or clips.

### What makes a colour look "dirty"
1. Warm hues (roughly H 40 to 130: orange, ochre, yellow, olive) at mid lightness (L 0.30 to 0.75) with low chroma (C 0.025 to 0.07). This is the khaki, mustard-grey, olive-drab, "dishwater" zone. Use it only on purpose (for example a true olive brand) and then push chroma up or lightness out.
2. Accidental desaturated browns: orange or red darkened in HSL or with black overlays. Dark orange is brown; if brown is not wanted, rotate the dark steps toward red and keep chroma.
3. Low-chroma accents: an "accent" under about C 0.08 reads as a grey that tried.
4. Grey dead zones in gradients and in `opacity` overlays on coloured photos.
5. Gamut clipping: an `oklch()` value outside sRGB is clipped by the browser on sRGB screens, which can shift hue and flatten ramps. Always gamut-map (culori `toGamut` or `clampChroma`) and inspect the sRGB result.
6. Neutrals tinted with the wrong hue, for example a green-grey next to a warm orange accent, or neutral chroma above about 0.03 so the "grey" reads as a colour.
7. Too many mid-chroma colours of similar lightness: nothing leads, the page looks muddy as a whole.

### P3 wide gamut with sRGB fallback
- Most current phones and laptops display Display P3. A P3 accent can be noticeably richer, which helps a palette feel fresh, but every P3 token needs an sRGB twin.
- Pattern:
```css
:root { --accent: oklch(0.62 0.17 38); }            /* in sRGB */
@media (color-gamut: p3) {
  :root { --accent: oklch(0.63 0.21 36); }          /* richer on P3 screens */
}
```
- Check both values for contrast. Keep text colours in sRGB; use P3 only for accents, illustration and gradients.

## 3. Scales and roles

### Takeaway
One accent, one tinted neutral ramp, small semantic ramps, a dark mode derived by role and gradients interpolated in OKLCH. That is the whole system for a marketing site.

### Roles (minimum token set)
`bg`, `surface`, `surface-2`, `border`, `border-strong`, `text`, `text-muted`, `accent`, `accent-hover`, `on-accent`, `accent-soft` (tinted background), `focus`, `success`, `warning`, `danger`, `info` (each with `-soft` and `-text` where used), optional `secondary` used sparingly.

### Tonal ramps
- 11 to 12 steps (50 to 950) per hue. Fix H, set target L per step, then set C per step to a share of the maximum in-gamut chroma at that L and H, so lighter and darker steps taper naturally.
- Suggested L targets (judgement): 0.98, 0.95, 0.90, 0.83, 0.74, 0.64, 0.55, 0.47, 0.39, 0.31, 0.24, 0.17.
- Generate rather than hand-pick: Leonardo generates ramps from target contrast ratios; Huetone and the OKLCH picker let you edit L, C and H per step visually; Radix Colors is a reference for a 12-step role scale (steps 1 to 2 backgrounds, 3 to 5 component states, 6 to 8 borders, 9 to 10 solid fills, 11 to 12 text). Radix colours themselves are a recognisable stock look, so use the scale structure, not the hues.

### One accent
- One hue does almost all the work: calls to action, links, focus, key highlights. A second colour, if any, is a supporting colour drawn from the same evidence (for example leaf green next to turmeric), used on less than about 10 percent of the surface (judgement).
- Choose which accent step carries white text and which carries dark text by measuring, not by habit. Mid-lightness oranges and yellows usually need dark text.

### Neutrals tinted toward the brand
- Neutral ramp uses the accent hue (or its warm or cool partner) at C about 0.004 to 0.02. Too little reads as stock grey, too much reads as a colour.
- Warm paper (`oklch(0.98 0.008 80)`) suits food, craft, hospitality, heritage; cool paper (`oklch(0.985 0.005 250)`) suits clinical, technical, finance (judgement). Do not default to warm beige for everything (section 7).

### Semantic colours
- Keep them distinct from the accent in hue. If the brand accent is red, the error colour must still be clearly an error (shift it, pair it with an icon and words) and the accent must not look like an error state.
- Never rely on colour alone (WCAG 1.4.1 Use of Color).

### Dark mode
- Derive by role, not by inverting. Dark backgrounds at L about 0.14 to 0.20 with the brand tint; avoid pure black for large areas.
- Accents usually need higher L and slightly lower C in dark mode to keep contrast without glowing.
- APCA is polarity-aware (light text on dark is scored differently from dark on light), so check dark mode pairs separately.
- `light-dark()` and `color-scheme` let one token hold both values.

### Gradients without banding or grey
- Write `linear-gradient(in oklch, A, B)`; for hue pairs more than about 120 degrees apart, add a mid stop or choose `shorter hue` explicitly.
- Keep gradients short in hue range and close in lightness for backgrounds; long rainbow sweeps read as 2021 (section 7).
- Banding on large smooth gradients: add 1 to 2 percent noise (a tiny SVG `feTurbulence` or a noise PNG) and avoid 8-bit stepped images (judgement).

## 4. Contrast: WCAG 2.2 and APCA

### Takeaway
WCAG 2.2 AA is the conformance floor clients can be held to. APCA is the better predictor of readability and catches cases WCAG misses (thin type, dark mode, mid-tone pairs). Pass both.

### Cited findings
- WCAG 2.2 AA: text 4.5:1, large text 3:1 (at least 18pt, or 14pt bold, which is about 24px or 18.66px bold), user interface components and graphical objects needed to understand content 3:1 (1.4.11) and colour not the only means of conveying information (1.4.1). AAA text is 7:1 and 4.5:1 for large text. ([WCAG 2.2](https://www.w3.org/TR/WCAG22/))
- WCAG 3.0 is still a Working Draft with every guideline marked "Developing", including "Text contrast sufficient (minimum)". It cannot be used for conformance claims yet. ([WCAG 3.0 draft](https://www.w3.org/TR/wcag-3.0/), fetched 2026-12-18)
- APCA Bronze Simple Mode minimums: body text Lc 75 (preferred Lc 90); other content text Lc 60; large fluent content over 36px Lc 45, with a maximum of Lc 90 for large text only. Spot text (placeholder, disabled), logos and incidental text are not covered at Bronze. Light text on dark gives a negative Lc; compare absolute values and never swap the background and text inputs because polarity matters. ([APCA Readability Criterion, Bronze Simple Mode](https://readtech.org/ARC/tests/bronze-simple-mode/))
- Commonly used extra levels (secondary, from the MIT better-colors skill's contrast reference): fine icons Lc 45, solid icons and UI components Lc 30, dividers and other "must be discernible" non-text Lc 15.
- APCA licence: the reference package `apca-w3` (0.1.9, last published 2022) is under a "Limited W3 License": allowed for web content contrast prediction without royalty, but implementations must be unmodified and current, public-facing tools may only use the name APCA when compliant, and other uses fall under AGPL v3. ([apca-w3 LICENSE](https://github.com/Myndex/apca-w3/blob/master/LICENSE.md)) For a build pipeline, use colorjs.io's built-in APCA (`bg.contrast(fg, "APCA")`, MIT), and do not ship an altered APCA implementation in a public tool.

### Targets to use in the playbook
| Use | WCAG 2.2 | APCA Lc |
| --- | --- | --- |
| Body text, paragraphs | 4.5:1 (aim 7:1) | 75 minimum, 90 preferred |
| Other text: nav, labels, buttons, captions | 4.5:1 | 60 |
| Large headings (over 36px, or 24px bold) | 3:1 | 45 |
| Input borders, focus rings, icons that carry meaning | 3:1 | 30 to 45 |
| Decorative dividers | none | 15 |

### Tools that check both
- colorjs.io 0.7.1 (MIT): WCAG 2.1 ratio, APCA, Delta Phi Star, Weber, Michelson, plus gamut mapping. Verified: `new Color("white").contrast(new Color("black"), "APCA")` returns 106.04 (background is the receiver).
- culori 4.0.2 (MIT): `wcagContrast`, `wcagLuminance`, `displayable`, `inGamut("p3")`, `clampChroma`, `toGamut`, `differenceCiede2000`, `interpolate`.
- apcach 0.6.4 (MIT): generate a colour that hits a target APCA Lc at a given hue and chroma, useful for picking the text step of a ramp.
- OKLCH picker (oklch.com, MIT source) shows gamut and contrast while you edit. Leonardo (Adobe, Apache-2.0) builds ramps to target WCAG ratios.
- In-browser: Chrome DevTools colour picker shows both AA/AAA and APCA lines (secondary, long-standing feature).

## 5. Colour psychology: evidence versus myth

### Takeaway
Colour meaning is real but contextual and weak at the level of "blue sells trust". What is well supported is that people share broad colour-emotion associations, that fit between colour and product matters and that culture and context change meaning. Use psychology to avoid wrong signals, not to pick the hue.

### Cited findings
- A 2014 Annual Review of Psychology review of colour and psychological functioning concludes the field is young, theory is underdeveloped and many findings need replication; effects depend on context (the "colour in context" view). ([PubMed 23808916](https://pubmed.ncbi.nlm.nih.gov/23808916/); companion review in Frontiers in Psychology 2015, [PMC4383146](https://pmc.ncbi.nlm.nih.gov/articles/PMC4383146/))
- A 2020 Psychological Science study of 4,598 participants in 30 nations (22 languages) found broadly universal colour-emotion associations (average pattern similarity r = .88), further shaped by linguistic and geographic proximity. ([PubMed 32900287](https://pubmed.ncbi.nlm.nih.gov/32900287/))
- Marketing studies (from memory, not re-verified this session, so treat as secondary): logo colour shifts perceived brand personality (red with excitement, blue with competence; Journal of the Academy of Marketing Science, 2012, DOI 10.1007/s11747-010-0245-y), and colour that fits the product's functional or sensory nature is judged more appropriate (Marketing Theory, 2006, DOI 10.1177/1470593106061263).

### Supported versus myth
| Claim | Status |
| --- | --- |
| Shared associations exist (red with anger and love, dark with sadness, yellow with joy) | Supported, with cultural variation |
| Fit between colour and what is sold affects how appropriate a brand feels | Supported (secondary) |
| "Blue builds trust, so every bank should be blue" | Myth as a rule; category convention, not causal law |
| "Red increases appetite", "orange converts better", "green buttons win" | Myth or context-bound; A/B wins come from contrast and salience, not hue |
| Fixed meaning charts (purple = royalty everywhere) | Myth; meaning is cultural and contextual |
| High contrast and a single salient accent help people find the action | Supported by visual search and readability research (judgement summarising well-known findings) |

### India and Tamil Nadu (secondary: cultural sources, blogs and general knowledge; confirm with the client)
- Yellow from manjal (turmeric) is auspicious, pure and protective: weddings, the haldi or nalangu ritual, Pongal, the turmeric plant tied to the Pongal pot. ([Varnangal](https://varnangal.in/why-yellow-is-auspicious/), [Studio Matrx](https://www.studiomatrx.org/students/colour-theory-and-application/colour-culture-and-association))
- Red and kumkum: marriage, auspicious beginnings, fertility, the bride's saree; maroon and deep red with gold read as wealth and ceremony. ([Sensational Color](https://sensationalcolor.com/symbolic-colors-india/))
- Green (mango leaf thoranam, banana leaf, paddy) signals freshness, prosperity and harvest; it is also the dominant colour of many Tamil Nadu political and religious identities, so check that a green and red or green and white pairing does not read as a party flag.
- White: purity and simplicity (veshti, temple), but also mourning and widowhood in many communities; a pure white plus black palette can feel funereal for a celebration business.
- Black: protest and the attire of Sabarimala devotees during the Ayyappa season; also modern and premium in urban contexts. Avoid black-dominant palettes for weddings and religious services unless the client wants it.
- Saffron and orange: religious and political meaning; use with care for secular businesses.
- Festival colour moments: Pongal (January: turmeric yellow, sugarcane green, kolam white on earth), Deepavali (lamp gold, deep reds, night blues), Karthigai Deepam (lamp light), Navaratri golu (multicolour, with a colour of the day in some communities).
- Temple and textile palettes are a rich, specific source: Kanchipuram silk contrast borders (for example mango yellow with magenta or peacock blue with gold), gopuram stucco colours, Chettinad Athangudi tiles, Madras checks. These give palettes that are clearly local without cliché.

### Category conventions and when to break them
- Keep a convention when it is a safety or comprehension cue (medical, finance, children's products, food safety) or when customers navigate a crowded market by colour.
- Break it when every competitor looks the same (section 1, step C), when the brand's story is the difference or when the business is new and needs to be remembered.
- Break it with one dimension, not all: keep the expected depth but change hue, or keep the hue family but change lightness and neutrals.

## 6. Tools, libraries and skills

### Libraries (versions from npm, 2026-12-18)
| Tool | Version | Licence | Use |
| --- | --- | --- | --- |
| culori | 4.0.2 | MIT | Parse, convert, gamut map, interpolate, deltaE, WCAG contrast. Main engine for the validator. |
| colorjs.io | 0.7.1 | MIT | APCA and other contrast algorithms, gamut mapping, CSS Color 4 spaces. |
| chroma.js | 3.3.0 | BSD-3-Clause and Apache-2.0 | Scales, Oklab and OKLCH support, colour-blind safe checks for dataviz. |
| @adobe/leonardo-contrast-colors | 1.1.0 | Apache-2.0 | Generate ramps and themes from target contrast ratios; web app at leonardocolor.io. |
| @radix-ui/colors | 3.0.0 | MIT | 12-step role scales, light and dark, P3 variants. Reference structure. |
| poline | 0.13.1 | MIT | Anchor-based palette interpolation; good for exploratory palettes, then validate. |
| apcach | 0.6.4 | MIT | Pick a colour that hits a target APCA Lc. |
| node-vibrant | 4.0.4 | MIT | Swatch extraction from images. |
| colorthief | 3.5.0 | MIT | Dominant colour and palette from images. |
| apca-w3 | 0.1.9 | Limited W3 licence (see section 4) | Reference APCA; prefer colorjs.io in tooling. |
| @texel/color | 1.1.11 | MIT | Fast OKLCH conversion and gamut mapping for real-time or canvas use. |
| tailwindcss | 4.3.5 | MIT | `@theme` OKLCH tokens. |

### Web tools
- OKLCH picker, oklch.com (MIT source code): edit L, C, H with gamut and contrast display. Best manual tool for checking a ramp.
- Huetone (MIT source, last updated 2023): build accessible LCH or OKLCH palettes with APCA or WCAG contrast grids. Still useful, no longer actively developed.
- Leonardo, leonardocolor.io (Apache-2.0): contrast-targeted ramps and adaptive themes.
- Realtime Colors (free web app): previews a palette on a mock site in light and dark. Licence or terms for automated use not verified; use for human review only.
- Khroma (free web app): learns preferences from colours you pick and generates combinations. Good for a human's exploration; not citable as evidence and not automatable (secondary).
- Coolors: terms allow palettes in your own commercial work without attribution, but forbid redistributing palettes "as a compilation", including them "in design templates, or in design template creators or applications" and using them to train machine learning. ([Coolors terms](https://coolors.co/terms-of-service)) Verdict: do not let an automated site builder pull palettes from Coolors. Use it only as a human mood reference.

### Agent skills and MCPs (2026)
| Skill | Source | Licence | What it adds |
| --- | --- | --- | --- |
| oklch-skill | github.com/jakubkrehel/oklch-skill (skills.sh, 299 stars, updated Dec 2026) | MIT | Conversion, palette generation, APCA and WCAG checks, P3 fallbacks and Tailwind v4 `@theme` scales, hue drift detection. Install: `npx skills add https://github.com/jakubkrehel/oklch-skill --skill oklch-skill` |
| better-colors | github.com/jakubkrehel/skills (already listed in agent_skills_and_mcps.md) | MIT | Builds and audits colour systems; rule "never report a contrast value you did not measure"; contrast table with APCA levels for icons and dividers. |
| color-expert | github.com/meodai/skill.color-expert (708 stars, updated Oct 2026) | CC BY 4.0 | Large colour science reference (OKLCH, ramps, APCA, naming, pigment mixing, muddy-zone avoidance, gradient grey in the middle). Best as a knowledge base; attribution required by CC BY. |
| color-palette-extractor | github.com/OneWave-AI/claude-skills | MIT | Extract and harmonise palettes from images or sites (secondary, not tested). |
| Firecrawl `branding` (MCP, already connected) | Firecrawl | Service terms | Competitor and existing-brand extraction (section 1). |

No dedicated colour MCP server with meaningful adoption turned up on npm or in the skills index this session; the libraries above run fine from a script, which is simpler and deterministic.

### The locally installed skills
- `color-system`: a short checklist (brand, neutral, semantic, extended layers; 4.5:1, 3:1; test every pair; include dark mode). Lacks: OKLCH, APCA, gamut and P3, muddy-colour rules, derivation from the business, competitor differentiation, any script. Its semantic defaults (green, amber, red, blue) are fine.
- `critique-color`: good review structure (Contrast, Palette Coherence, Semantic Use, Accessibility; observation, problem, fix; pass, minor, major). Lacks: APCA, gamut, OKLCH measurements, "is this palette generic or category-default" and "does it come from the business" checks. Use it as the reviewer's output format with the rubric below added.
- `ui-ux-pro-max`: has `data/colors.csv` with 194 product-type palettes (for example "SaaS (General): #2563EB primary with #EA580C accent"). These are category defaults by design, so using them directly produces exactly the generic look this playbook must avoid. Use only to learn the category convention in step C, never as the answer. Its token export (DTCG JSON, CSS variables) is useful.
- `impeccable` and `antislop-ui` (also installed) carry useful anti-default rules ("the hue you pick is a brand decision and should not come from a default").

## 7. What feels current in 2026 and what feels dated (judgement, with weak secondary support)

Feels current:
- Palettes rooted in a real material or place, with one confident accent and quiet tinted neutrals.
- Deep, saturated darks used as a surface (ink blue, forest, oxblood, aubergine) instead of black.
- P3 accents that are clean and bright but used in small amounts.
- Restrained gradients in OKLCH within one hue family, often with grain.
- Local craft palettes (textile, tile, temple paint) in South Asian and other regional brands.

Feels dated or overused:
- Purple to blue (indigo, violet) gradients and glowing blobs: the default "AI startup" look since 2023.
- Neon green or cyan on pure black: crypto and gaming circa 2021 to 2022.
- Beige, cream and terracotta with a serif: the 2024 to 2026 "tasteful AI" look; "terracotta with cream" and "navy with ivory" now appear in generic palette listicles (secondary: [interactiveonline.com 2026 palettes](https://interactiveonline.com/5-color-palettes-for-balanced-web-design-in-2026/)), which is the signal that they are defaults.
- Untouched Tailwind or shadcn defaults: slate greys, blue-600 buttons, indigo-500 accents.
- Flat corporate blue plus orange call to action.
- Pastel everything with low contrast (fails APCA immediately).
- Rainbow mesh gradients over the whole hero.

## 8. Concrete checklist (builder and reviewer)

Evidence
- [ ] Each palette colour has a one-line source note (product, material, place, culture, existing brand).
- [ ] Existing brand colours were extracted (Firecrawl `branding` or logo image) when they exist, and kept in hue.
- [ ] 3 to 5 competitors were extracted and plotted; the accent is clearly distinct from the cluster or the reason for sharing it is written down.
- [ ] Cultural meanings were checked for the audience (for Tamil Nadu: white and black for celebrations, party-flag pairings, saffron).

System
- [ ] All tokens authored in `oklch()`; no HSL ramps; ramps 11 to 12 steps with steady L steps and hue spread at most about 10 degrees.
- [ ] One accent (plus at most one supporting colour); accent chroma at least 0.08 at its main step.
- [ ] Neutrals tinted toward the brand hue with chroma 0.004 to 0.02 (never above 0.03).
- [ ] No non-neutral token in the muddy zone (H 40 to 130, L 0.30 to 0.75, C 0.025 to 0.07) unless written down as intentional.
- [ ] Semantic colours distinct from the accent and never colour-only.
- [ ] Dark mode derived by role and checked separately.
- [ ] Every token displayable in sRGB, or P3 with an sRGB twin; no out-of-P3 values.
- [ ] Gradients written `in oklch` with no chroma sag in the middle.
- [ ] Accents, semantic colours and chart colours separated by at least deltaE 2000 of 3 (aim 10 or more for anything a user must tell apart).

Contrast (light and dark)
- [ ] Body text at least 4.5:1 and Lc 75; other text 4.5:1 and Lc 60; large text 3:1 and Lc 45.
- [ ] Button text on accent passes 4.5:1 and Lc 60; hover and pressed states too.
- [ ] Input borders, focus ring and meaningful icons at least 3:1.
- [ ] Text over images has a scrim or solid backing that keeps the above at the worst point of the image.

## 9. Scoring rubric for a reviewer agent

Score each 0 to 3. Hard fails reject regardless of score.

Hard fails (reject):
- Any body or content text pair under WCAG 4.5:1 (or large text under 3:1) in light or dark mode.
- Any body text under APCA Lc 75.
- A token outside P3, or a P3-only token without an sRGB fallback.
- The palette matches a stock default (Tailwind or shadcn defaults, a `ui-ux-pro-max` category row, a Coolors palette) or a direct competitor within deltaE 2000 of 5 on the accent.
- No written source for the accent.

| Criterion | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| Specificity: comes from this business | No source | Category guess | One real source | Several real sources, clearly this business |
| Differentiation from competitors | Same as cluster | Minor shift | Distinct on one axis | Distinct and still fits the category's meaning |
| Cleanliness (no mud, no clipping, no grey dead zones) | Several dirty tokens | One | Only intentional ones | None |
| Contrast beyond the minimum | Fails | Just passes | Body at Lc 90 or 7:1 | Plus dark mode and states all comfortable |
| System quality (ramps, roles, tinted neutrals, semantics, dark mode) | Loose swatches | Partial ramps | Full ramps and roles | Plus dark mode and P3 handled |
| Restraint (one accent, hierarchy clear) | Many competing colours | Two loud colours | One accent, minor noise | One accent, everything else quiet |
| Cultural fit | Conflicts with audience meaning | Unchecked | Checked, no conflicts | Uses local meaning in a fresh way |
| Freshness (section 7) | Clearly dated or default look | Leans on a trend | Neutral | Feels current and timeless |

Pass line: no hard fail and a total of at least 18 of 24, with no criterion at 0.

## 10. Validator script (culori plus colorjs.io)

Tested on 2026-12-18 with culori 4.0.2 and colorjs.io 0.7.1 on Node; it correctly flagged a failing border pair, near-duplicate accents, a P3-only colour without fallback, an out-of-P3 colour, a muddy olive and an sRGB gradient that greys out.

Input `palette.json`:
```json
{
  "colors": { "bg": "oklch(0.985 0.006 75)", "text": "oklch(0.24 0.02 60)", "textMuted": "oklch(0.47 0.02 60)",
              "accent": "oklch(0.56 0.17 38)", "onAccent": "oklch(0.99 0.005 75)", "border": "oklch(0.55 0.02 70)",
              "success": "oklch(0.52 0.13 150)" },
  "accents": ["accent"], "semantic": ["success"],
  "neutrals": ["bg", "text", "textMuted", "onAccent", "border"],
  "pairs": [["text", "bg", "body"], ["textMuted", "bg", "text"], ["onAccent", "accent", "text"], ["border", "bg", "ui"]],
  "gradients": [["accent", "success"]]
}
```

`check-palette.mjs` (exit code 1 on any FAIL, so it can gate a build):
```js
import { readFileSync } from 'node:fs';
import { parse, converter, wcagContrast, displayable, inGamut, differenceCiede2000, interpolate, formatHex } from 'culori';
import Color from 'colorjs.io';

const pal = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const toOklch = converter('oklch');
const inP3 = inGamut('p3');
const dE = differenceCiede2000();
const fails = [], warns = [];
const c = (k) => { const v = parse(pal.colors[k]); if (!v) throw new Error(`Unparseable ${k}`); return v; };

// 1 Gamut: sRGB, or P3 with a "<name>-srgb" twin
for (const k of Object.keys(pal.colors)) {
  const v = c(k);
  if (!displayable(v)) {
    if (!inP3(v)) fails.push(`${k} is outside P3 as well as sRGB`);
    else if (!pal.colors[`${k}-srgb`]) fails.push(`${k} is P3-only and has no ${k}-srgb fallback`);
  }
}

// 2 Contrast pairs [fg, bg, use]; APCA receiver is the background
const MIN = { body: { wcag: 4.5, apca: 75 }, text: { wcag: 4.5, apca: 60 }, large: { wcag: 3, apca: 45 }, ui: { wcag: 3, apca: 30 } };
for (const [fg, bg, use] of pal.pairs) {
  const ratio = wcagContrast(c(fg), c(bg));
  const lc = Math.abs(new Color(formatHex(c(bg))).contrast(new Color(formatHex(c(fg))), 'APCA'));
  const line = `${fg} on ${bg} (${use}): WCAG ${ratio.toFixed(2)}:1, APCA Lc ${lc.toFixed(1)}`;
  if (ratio < MIN[use].wcag || lc < MIN[use].apca) fails.push(line); else console.log('ok  ', line);
}

// 3 Accent chroma floor, muddy zone, neutral tint ceiling
for (const k of pal.accents ?? []) {
  const { c: ch } = toOklch(c(k));
  if (ch < 0.08) fails.push(`${k} accent chroma ${ch.toFixed(3)} < 0.08: reads as grey or muddy`);
}
for (const k of Object.keys(pal.colors)) {
  if ((pal.neutrals ?? []).includes(k)) continue;
  const { l, c: ch, h = 0 } = toOklch(c(k));
  if (ch > 0.025 && ch < 0.07 && l > 0.3 && l < 0.75 && h > 40 && h < 130)
    warns.push(`${k} is in the warm low-chroma mid-lightness zone (olive, khaki, mud)`);
}
for (const k of pal.neutrals ?? []) {
  if (toOklch(c(k)).c > 0.03) warns.push(`${k} neutral chroma above 0.03: reads as a colour`);
}

// 4 Near-duplicates among colours that must look different
const keys = pal.distinct ?? [...(pal.accents ?? []), ...(pal.semantic ?? [])];
for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
  const d = dE(c(keys[i]), c(keys[j]));
  if (d < 3) fails.push(`${keys[i]} and ${keys[j]} are near-duplicates (dE2000 ${d.toFixed(2)})`);
}

// 5 Gradients: no grey dead zone
for (const [a, b] of pal.gradients ?? []) {
  const ends = Math.min(toOklch(c(a)).c, toOklch(c(b)).c);
  const sag = (space) => { const f = interpolate([c(a), c(b)], space); return Math.min(...[0.25, 0.5, 0.75].map((t) => toOklch(f(t)).c ?? 0)); };
  if (sag('rgb') < ends * 0.6) warns.push(`gradient ${a} to ${b} greys out in sRGB: write linear-gradient(in oklch, ...)`);
  if (sag('oklch') < ends * 0.6) fails.push(`gradient ${a} to ${b} loses chroma even in oklch: add a mid stop`);
}

warns.forEach((w) => console.log('warn', w));
fails.forEach((f) => console.log('FAIL', f));
process.exit(fails.length ? 1 : 0);
```

Extensions worth adding: run the pairs again for the dark theme file; read tokens straight from the built CSS (`@theme` block) instead of JSON; compare the accent against competitor accents from Firecrawl `branding` (fail under deltaE 2000 of 5); simulate colour vision deficiency (culori `filterDeficiencyDeuter`, `filterDeficiencyProt`) and re-check that semantic colours stay distinct.

## Gaps and uncertainties
- Realtime Colors and Khroma terms for automated use were not verified; treat both as human-only tools.
- The two marketing papers in section 5 are cited from memory by DOI and were not re-read this session.
- Cultural colour notes for Tamil Nadu rely on secondary sources and general knowledge; meanings vary by community, religion and family, so the agent should confirm with the client before leaning on a cultural colour.
- Browser support for the CSS `contrast-color()` function was not checked; do not rely on it.
