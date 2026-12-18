# Every site is one of a kind

Two sites built with this playbook must never look or move alike. The same skills and patterns are the toolbox, not the design. If one site opens a section a certain way, the next site opens it a different way.

## The rule

- **No repeated fingerprint.** For every section of a new site, the combination of layout, entrance motion and key effect must differ from every earlier build. One shared ingredient is fine; the same recipe is not.
- **Random first, then fit.** Pick each section's direction by a random roll from the menus below, then check it fits this business. If it fits badly, roll again. Never start from "what worked last time".
- **Log it.** After a build, write each section's fingerprint into the private build ledger (`references/private/build-ledger.md`, git-ignored). Before the next build, read the ledger and strike out every used combination.

## Roll the dice

Run once per project and record the seed in `DESIGN.md`:

```bash
node scripts/roll-directions.mjs            # new random seed
node scripts/roll-directions.mjs --seed 42  # replay a roll
```

It prints one pick per menu and one entrance per section (no two sections share one until the menu runs out). Picks already in the ledger are skipped. To re-roll, run it again with a new seed and keep the lines you like. Name your own sections with `--sections hero,offer,proof`.

## Menus (extend them; never shrink them)

| Menu | Options |
|---|---|
| Opening sequence | loader becomes the hero · word mask reveals footage · subject passes in front of a giant word · cards deal into a rail · split screen slides apart · ink or liquid wipe · zoom out from a detail · type set letter by letter like a press · grid of tiles flips to one image · original idea of the same weight |
| Section entrance | rise and fade · clip-path wipe (any of 4 directions) · scale from a frame to full bleed · blinds or slats · horizontal pinned travel · stacked cards peel · counter or split-flap · line draws itself · blur to sharp · nothing moves, the content is the moment |
| Price or offer layout | cards on a moving rail · table with one highlighted row · stepped staircase · single large offer plus small extras · menu-style list with dotted leaders · comparison toggle · calculator |
| Proof or credentials | wall of names filling on scroll · ticker · logos in a grid · quote carousel · timeline · numbered ledger · stamped badges |
| Grid character | strict 12-column · broken asymmetric · bento · magazine spreads · single column with wide breakouts · full-bleed bands |
| Type pairing | grotesk + serif · condensed display + humanist · mono accents · one variable family only · slab + sans · script accent (sparingly) |
| Colour logic | one strong accent on neutral · duotone photos · dark site with one light section · colour per section · monochrome plus photography |
| Signature interaction | cursor-led reveal · drag to explore · magnetic buttons · hover sound off by default · scroll-scrubbed video · 3D object · none, pure editorial |

## Check before showing work

- Put the new site beside the last two builds at 1440 and 390. If a visitor could think they came from the same template, change the closest-matching sections.
- The hero opening and the first three sections carry the most identity. They must differ on at least two menus from every earlier build.
