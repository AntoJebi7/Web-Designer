---
name: professional-site
description: Plan, build and review a professional business website such as a law firm, clinic, accountant, manufacturer, consultancy, insurer, software company, property developer or logistics firm. Use when the visitor must trust the company and get something done. Also use it when a brief says corporate, professional, B2B, trustworthy, calm or clean.
---

# Professional website

Before any job read the shared rules in [CLAUDE.md](../../CLAUDE.md). Paths such as `docs/` and `scripts/` start at the top folder of this repo, two levels above this file, not in the website project.

The same craft as every other site in this repo, pointed at a different goal. A visitor comes with a question, a budget and some doubt. The page answers the question, shows the price, proves the claim and makes the next step easy.

Professional does not mean plain, blue or the same as everyone else. Read [docs/professional-sites.md](../../docs/professional-sites.md) first. It holds the evidence, the exact values and the plan for each of the 12 kinds of business. Then follow `/build-site` with the changes below.

## 1. Find the visitor's real question

Write these five lines in `DESIGN.md` before any layout. Take every answer from the business's own material, reviews and the pages people already search for.

1. **Who comes and why today.** One person, one moment. "A shop owner who has to sign a supply contract by Friday."
2. **Their first question.** Usually price, "do you do my kind of case" or "how soon".
3. **What makes them doubt you.** Hidden cost, being passed to a junior, a slow reply.
4. **What proves it.** A document, a drawing, a named person, a licence number, a date.
5. **The smallest next step.** Something that costs the visitor little: a time slot, a price, a sample.

If a line cannot be answered from real material, add a `TODO(client):` item. Do not guess.

## 2. Turn the work itself into the hero

The opening shows the business doing the one thing it is paid for. It is not a photo of a handshake and it is not decoration.

| Business | What the hero does |
|---|---|
| Law firm | A clause is marked and rewritten in front of you |
| Accountant | Loose receipts sort themselves into a finished month |
| Clinic | The headline changes to the time you just picked |
| Valve maker | The product opens into its seven parts |
| Architect | The drawn plan stands up as the building |
| Freight company | The crane lifts the container you searched for |
| Insurer | The house gains colour as you switch on cover |

All of them run in [showcase/professional/](../../showcase/README.md#professional-websites). Study how one works and then design a new one for this business. Never copy a scene into a client site.

Ask: would this opening still make sense with a competitor's name on it? If yes, start again.

## 3. Put the answers in this order

First screen: what you do, for whom, the price or a range, one main action and one quiet second action such as a phone number. Then, in the order this visitor asks:

1. What you do for people like me, in their words
2. What it costs and what changes the price
3. Proof: work, documents, people with names and licences
4. How it goes, step by step, with times
5. What happens after I press the button
6. The next step again, with the same words on the button

Link prices from the main menu. If a price really cannot be shown, give a starting figure, a range, a worked example or the three things that decide it.

## 4. Calm motion, not no motion

Use the calm column in [docs/professional-sites.md](../../docs/professional-sites.md#calm-motion). One memorable moment in the opening, one more on the page where it explains something and quiet feedback everywhere else. Nothing moves while the visitor is reading or typing.

## 5. Keep it current

Run the pass in [docs/current-design.md](../../docs/current-design.md) twice: before the plan and before showing the work. Cards with a coloured stripe on the left edge, icon tiles above every heading and grey text on grey are all defects here.

## 6. Check before you show it

- [ ] A stranger can say what the company does and who it is for after five seconds
- [ ] The price or a range is one click or less from the first screen
- [ ] Every claim has something to check beside it. No invented reviews, clients, awards or numbers
- [ ] Real address, phone, registration or licence and the names of the people responsible
- [ ] The form asks only for what the next step needs and says when someone will answer
- [ ] No sign-up is needed to read, see prices or download a data sheet
- [ ] Works by keyboard, focus is always visible and tap targets are at least 24 by 24 CSS pixels, 44 where there is room
- [ ] Largest paint within 2.5 seconds, response within 200 milliseconds and layout shift under 0.1 on a mid-range phone
- [ ] `node scripts/check-safe-area.mjs`, `node scripts/check-layout.mjs`, `node scripts/check-palette.mjs` and `bash scripts/check-copy.sh` pass
- [ ] Cover the logo: it still could not belong to a rival

Then run the full [quality standard](../../docs/quality-standard.md).
