# Guide: set up, start a build, watch it live, go live

This guide is for the developer who runs the playbook. Read it once from top to bottom. Every step links to the doc with the detail.

## 1. Set up once per machine

1. **Install the tools.** Node 22 or later, Git, Python 3 (call it `python`), Google Chrome and Claude Code.
2. **Get the playbook.** Clone this repo. Copy `skills/*` to `~/.claude/skills/` and `agents/*` to `~/.claude/agents/`, so every project can use them.
3. **Install the third-party skills.** The full list with install commands is in [docs/resources.md](docs/resources.md) and [docs/skills-map.md](docs/skills-map.md#skills-by-area). Install all of them: the build expects each one.
4. **Finish their setup.** Follow the table in [docs/skills-map.md](docs/skills-map.md#setup-once-per-machine): `npm install` in three skill script folders, antislop mode `during`, genjutsu modules, `CHROME_PATH`, `puppeteer-core`, text-to-cad. A skill that is installed but not set up will stall a build or skip a check.
5. **Check it.** Run `node --check scripts/check-layout.mjs` and `bash scripts/check-copy.sh README.md`. Both must finish without errors.
6. **Private references.** Saved free prompts and references go in `references/private/`. Git ignores that folder. Never put client data, keys or private links anywhere else in this repo.

## 2. Start a build

Make an empty folder for the client project and open Claude Code in it with auto mode on:

```bash
claude --permission-mode auto
```

Then give the business name plus anything you have (city, current website, photos, logo):

```
/build-site "Business name, City" current site: https://example.com
```

What happens next, on its own:
1. **One intake message.** It asks once for facts and files the client may already have: details, photos, logo, videos, the Clarity code, account access. It never asks about design or paid tools and it never waits for the answer.
2. **Research, direction, copy.** Agents research the business and competitors, set an original direction with a signature idea, then write the copy from real facts only.
3. **Build.** The hero first with its opening sequence, then every section in parallel.
4. **Review.** At least three rounds of screenshots, scores, a QA pass and the 13-size layout check, fixed until every gate passes.
5. **Handover.** Scores, screenshots, open client items and the real phone check list.

The full steps are in [skills/build-site/SKILL.md](skills/build-site/SKILL.md).

## 3. Watch a build live

The build starts the site at **http://localhost:3000** in its first minute and says so. Keep that tab open: each part appears as it is built and the page refreshes by itself.

Where to look while it runs:

| Where | What you see |
|---|---|
| http://localhost:3000 | The site itself. Check it on a laptop and on your phone ([docs/browsers.md](docs/browsers.md#open-the-dev-site-on-a-phone)) |
| Chat updates | One or two lines at every step: done, running, next, minutes left |
| `NEEDS.md` | What is still missing from the client and where it plugs in |
| `DESIGN.md` | The direction, colours, fonts, signature idea and section plan |
| `research/brief.md` | Every fact about the business, with its source |
| `review/` | Screenshots and scores of every review round |
| `media/CREDITS.md` | Every image with its source and status (`final`, `stand-in`, `DRAFT-REPLACE`) |

If something on the live site looks wrong, say so in the chat in plain words. The build takes it in and keeps going.

## 4. Answer the client items

The build never stops for a missing fact. It marks it `TODO(client):` in the code and adds a row to `NEEDS.md`. When the client sends something (a phone number, a logo, photos), paste it or put the file in the project and say what it is. The build puts it in and updates the row.

## 5. Run it to the end without watching

To make a build keep going until the site really passes, start it under `/goal`:

```
/goal Run /build-site for "Business name, City". Done when review/PASS exists and the last review shows visual average 8 or more, QA 0 failures and layout check 0 problems, after at least three review rounds. Or stop after 300 turns.
```

- `/goal` with no text shows progress. `/goal clear` stops it.
- The turn cap is the cost limit. Keep it in the condition.
- For a hard stop gate, add the Stop hook from [docs/autonomy.md](docs/autonomy.md#3-stop-hook-optional-hard-gate).

## 6. Use context well

- **One project per session.** Start a fresh Claude Code session for each client.
- **Let agents read.** The lead hands research, direction, copy, sections and review to agents in `agents/`. Their file dumps stay out of the main conversation, so it lasts longer.
- **Point, do not paste.** Give links and file paths, not long pasted text. The build reads them itself.
- **Long builds survive compaction.** Every decision is written to `DESIGN.md`, `NEEDS.md` and `review/`, so a summarised session picks up where it left off.
- **Spend tokens with care.** Run one heavy build agent at a time unless the work is truly independent. Resume a stopped agent instead of starting a new one. No critic agents inside builder agents: critique inline. Two screenshot sizes per review round (1440x900 and 390x844), the full 13-size check only at the gate. Agents report in under 15 lines. Optional variants wait until the main build passes.
- **Load skills by step.** The build loads only the skills mapped to the current step ([docs/skills-map.md](docs/skills-map.md#order-of-use-in-a-build)) and uses each one fully.

## 7. Review the result

The build hands over scores and screenshots. Then check yourself:
1. Open the site on a laptop and on a real iPhone and a cheap Android.
2. Walk the 15-step phone check from [docs/browsers.md](docs/browsers.md#handover-item-the-15-step-real-device-check).
3. Read every section against the "Seen it before" gate ([docs/quality-standard.md](docs/quality-standard.md#seen-it-before-gate)). If any part looks like a template, say which and the build redesigns it.

## 8. Go live

1. **Swap draft images.** Every `DRAFT-REPLACE` image in `media/CREDITS.md` must become the client's own or a licensed image. The QA launch gate blocks going live until none remain.
2. **Accounts.** Only now does the build ask for production accounts: domain, hosting (Cloudflare Pages), Search Console, Clarity, email for the forms. The list is in [docs/onboarding.md](docs/onboarding.md).
3. **Deploy and check.** Deploy, then run the layout check and the QA pass against the live URL.

## 9. Add a new skill or reference

A new skill is only useful when it is wired in deeply:
1. Install it and read its whole `SKILL.md`, references and scripts.
2. Note what it is best at, how to run it without it stopping to ask plus any licence limits.
3. Add it to [docs/skills-map.md](docs/skills-map.md) at the exact build step with the commands. Add it to each category recipe where it fits ([docs/category-recipes.md](docs/category-recipes.md)).
4. Free prompts or examples that pass our bar go in `references/private/`. Anything below our bar is dropped.

## 9b. Share a prompt you like

Paste any animation or section prompt into the chat. The build does two things with it: it saves the original privately in `references/private/prompts/` and adds our own template to [docs/prompts/](docs/prompts/README.md), then it adapts the idea into the site being built, changed enough to be ours.

## 10. Troubleshooting

| Problem | Fix |
|---|---|
| A skill asks a question and waits | Use its bypass words from [docs/skills-map.md](docs/skills-map.md#ask-and-wait-bypass-list) |
| `python3` opens the Microsoft Store | Use `python` |
| A charles script cannot find Chrome | Set `CHROME_PATH` ([docs/skills-map.md](docs/skills-map.md#setup-once-per-machine)) |
| Port 3000 is busy | Stop the old dev server, or run on 3001 and say so in the chat |
| The phone cannot open the dev site | Use the tunnel steps in [docs/browsers.md](docs/browsers.md#open-the-dev-site-on-a-phone) |
| The build stopped early | Restart it under `/goal`; it reads `DESIGN.md`, `NEEDS.md` and `review/` and continues |
