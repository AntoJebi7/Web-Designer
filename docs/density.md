# Density and spacing

How many words a section carries and how much space sits around them. People scan: most read at most a quarter of the words on a page and look at the first two paragraphs far more than the fourth. Fewer words with clear headings and clear gaps is what makes a page read well.

Evidence: [brand_tools_density.md](../research/notes/brand_tools_density.md#b-content-density-white-space-and-comprehension). Numbers marked "playbook" are our calibration, not a published standard. "Checked" means `scripts/check-layout.mjs` reports it (problem or warning); the rest is checked by the visual reviewer and by `gate.mjs` from `design-taste-frontend`.

## Words

| Rule | Number | Checked |
|---|---|---|
| Words in the first section (hero) | under 40 | warning |
| Words in any other top-level section | under 100; over 150 is too dense | warning |
| Words in one screen height | under 80 on desktop, under 60 on a phone (playbook, from `gate.mjs` "60 to 80 words a screen") | reviewer |
| Paragraph length | 1 to 3 sentences, under 60 words; never over 100 | reviewer |
| Sentence length | 15 to 20 words on average; none over 30 | reviewer |
| Body text without a heading or list | never more than 150 words in a row | reviewer |
| Most important points | in the first two paragraphs of a page | reviewer |
| Reading level | about 8th grade for consumers (6th on the home page), up to 12th for professional B2B. Score only prose blocks of 100 words or more: formulas break on short text | reviewer, warning only |

Cutting words is the first fix for a dense section. Cutting half the words measured 58% better usability in testing.

## Line length and line spacing

| Rule | Number | Checked |
|---|---|---|
| Body line length | 45 to 75 characters (`max-width: 65ch`); warning above 75, problem above 80 | yes |
| Body line height | 1.5 to 1.65; warning under 1.5, problem under 1.4 | yes |
| Body size | 16px or more; problem under 16px on phones | yes |
| Paragraph gap | at least 0.75 of the font size, aim 1 or more | reviewer |
| Justified text | never | reviewer |
| Text spacing stress test | no clipping or overlap at line height 1.5, paragraph spacing 2em, letter spacing 0.12em, word spacing 0.16em (WCAG 1.4.12) | QA |

## Gaps: closer means related

Space groups things. Items close together read as one group; more space around an element gives it more attention.

| Rule | Number | Checked |
|---|---|---|
| Heading spacing | the gap above a heading is larger than the gap below it, aim for twice as large. A short eyebrow label right above a heading counts as part of the heading | yes (problem when above is not larger than below) |
| Text blocks | never touching and never overlapping unless the design means it; mark intended overlaps with `data-overlay` | yes (overlap is a problem, touching a warning) |
| Unrelated text blocks | gap at least 1 times the larger font size; inside a card or group 0.25 times is fine (playbook) | reviewer |
| Card padding | at least 12px, 16px at 1280px and wider (playbook) | reviewer |
| Button padding | vertical at least 0.5 of the font size, horizontal at least 1 times (playbook) | reviewer |
| Section padding | at least 48px at 1280px wide and 32px at 390px; desktop default 128 to 176px from [craft.md](craft.md#composition). Not every section the same value: vary it on purpose (playbook) | reviewer |
| Spacing scale | every margin, padding and gap comes from the `DESIGN.md` spacing tokens (4 or 8 based, or Utopia `clamp()` steps); under 10% of values off the scale (playbook) | reviewer |
| Interactive things | text at least 4px from another tap target; targets at least 24 by 24px (WCAG 2.5.8), 44 by 44px on phones | tap targets checked |

Measure gaps from what the eye sees: trim the space above capitals and below the baseline with `text-box: trim-both cap alphabetic` (or Capsize on older stacks).

## Hierarchy on one screen

| Rule | Number |
|---|---|
| Heading sizes in one viewport | at most 3 |
| Elements at the largest size | at most 2 |
| Distinct units in one viewport (text blocks, images, buttons, cards, icons) | about 12 on desktop, 8 on a phone (playbook) |
| Group size | 3 to 6 items in a list or grid row |

## Text over images

Text over a photo, video, canvas or gradient keeps full contrast at the worst point behind the letters: 4.5:1 for body (3:1 for large text), measured against the lightest 5% of pixels under dark text or the darkest 5% under light text (WCAG F83; the percentile is playbook).

- Put the text in the calm area of the image first. Move the image (`object-position`, oversize 110 to 120%) before shrinking the text.
- Then use a scrim: a gradient from the background colour toward the text side, or a solid backing. Never a flat 50% black wash over the whole image.
- A busy image behind text is a failure even when the average contrast passes.
- Mark the block `data-overlay` so the overlap check skips it, then check its contrast on the screenshot.

## Do not cite

The claim that white space raises comprehension by 20% does not come from a study of white space. Justify spacing with the rules above.
