# Agents

These rules are for any AI tool: Claude, Codex, Cursor, Copilot, Gemini, Windsurf or another.

1. Read [CLAUDE.md](CLAUDE.md) first. The name says Claude, but the rules are for every tool.
2. Pick the skill that fits the job. Each one is a plain text guide in `skills/<name>/SKILL.md`. If your tool cannot load skills, open the file and follow its steps.
3. Paths in the guides start at this folder or at the skill's own folder. Client files stay in the user's project, never in this repo.

| Skill | Use it for |
|---|---|
| [build-site](skills/build-site/SKILL.md) | Fully automatic website builder. |
| [geo-audit](skills/geo-audit/SKILL.md) | Audit how Google, Google AI Overviews and other AI engines see a business website, score it out of 100 and write the fixes. |
| [intent-pages](skills/intent-pages/SKILL.md) | Find high-intent comparison, alternative and pricing searches in Google Search Console and add the sections those searchers want to the pages that already rank. |
| [professional-site](skills/professional-site/SKILL.md) | Plan, build and review a professional business website such as a law firm, clinic, accountant, manufacturer, consultancy, insurer, software company, property developer or logistics firm. |


## If something is missing

- **No skill support:** read the files directly. Everything is plain text and scripts.
- **No sub-agents:** the specialist roles are in `agents/<name>.md`. Do each job yourself in the order of [docs/agents.md](docs/agents.md).
- **No browser to look at the page:** run the check scripts and ask the user to open the page on a phone and a computer.
- **No terminal:** write the files, then give the user the commands to run.
- **A named tool or connector is missing:** follow the same rule by hand and say what was not checked.
