# The agent team

A top studio does not have one person do everything in a row. It has specialists working at the same time, clear handoffs and reviewers who did not build the work. `/build-site` runs the same way.

The lead (the main Claude session) owns the plan, the shared code (layout, tokens, hero) and every decision. Specialists do one job each and hand back a file plus a short summary.

## The team

| Agent | Role | Writes | Runs |
|---|---|---|---|
| lead | Intake message, `NEEDS.md`, plan, shared code, decisions | `NEEDS.md`, layout, tokens, hero | Throughout |
| `business-researcher` | Content researcher | `research/brief.md` | First |
| `design-director` | Design director, brand, UX | `DESIGN.md` Direction and tokens, `palette.json` ([brand.md](brand.md)) | After research |
| `copywriter` | Content strategist and copywriter | `content/site.ts` | In parallel with the foundation build |
| `section-builder` | Front-end developer and motion designer, one per section | `components/sections/<Name>.tsx` | In parallel, after the hero |
| `visual-reviewer` | Independent design critic | `review/visual-<n>.md` | After the build and each fix round |
| `qa-auditor` | QA, performance, accessibility, SEO | `review/qa-<n>.md` | In parallel with the visual reviewer |
| `growth-strategist` | Growth strategist: measurement, consent, search and AI visibility, lead delivery, legal pages | Growth files, `review/growth.md` | In parallel with the first review round, before handover |

Definitions are in [`agents/`](../agents). Copy them to `.claude/agents/` in a project or `~/.claude/agents/` to use them everywhere. Other tools: give the agent file to a sub-agent as its instructions.

## The flow

```
business name
     |
lead: one intake message, NEEDS.md, start at once (no waiting)
     |
business-researcher ............ facts with sources
     |
design-director ................ direction, reference, tokens, originality answers
     |
     +--> copywriter ............ all the words          } at the same time
     +--> lead builds foundation: tokens, layout, hero    }
     |
section-builder x N ............ one per section, at the same time
     |
lead assembles, wires form, SEO files, tracking
     |
lead runs charles-unslop then charles-polish (before every round)
     |
     +--> visual-reviewer ....... scores and fixes        } at the same time
     +--> qa-auditor ............ pass or fail             }
     +--> growth-strategist ..... tracking, consent, leads } (first round)
     |
lead fixes, then reviewers again until both pass
     |
handover: open NEEDS.md items, DRAFT-REPLACE images, 15-step phone check,
owner onboarding list (docs/onboarding.md)
```

The user may answer the intake at any time. The lead puts each answer into the build when it arrives and updates `NEEDS.md`; no agent ever waits for it.

The growth strategist never asks the user. It wires what needs no account, marks the rest `TODO(client):` and lists it in `review/growth.md`. After handover the lead sends the owner the open items from [onboarding.md](onboarding.md) in one message. Its method is [strategy.md](strategy.md).

## Rules for using agents well

1. **Spawn for real work only.** A specialist is worth it when the job is big, independent or needs a fresh eye. A small fix, a lookup or one file edit: the lead does it.
2. **Parallel when independent.** Start agents that do not depend on each other in the same turn. Never make one wait for another without a reason.
3. **One job, one output file.** Each agent writes its own file. Two agents never edit the same file. Shared files (tokens, layout, `content/site.ts` after writing) belong to the lead. One exception: during the first review round, when nobody else edits, the growth strategist makes small edits to the layout and form action to mount its pieces and lists each one in `review/growth.md`.
4. **Brief like a peer.** Each agent starts knowing nothing. Give it the goal, the input files, the output file, the constraints and what is already decided. If you cannot write a clear brief, you are not ready to delegate.
5. **Reviewers get the work, not your opinion.** Do not tell the visual reviewer what you think is good. Its value is that it is not anchored on the builder's view.
6. **Read the output, then decide.** Agents hand back summaries. The lead checks the files that matter before moving on and owns the result.
7. **Section builders start after the hero.** The hero sets tokens, type and motion language. Building sections first makes them drift.
8. **Keep the team small.** Usually 6 to 10 agents for a whole site: one researcher, one director, one copywriter, 3 to 6 section builders, one growth strategist, two reviewers per round. More agents mean more cost and more drift, not more quality.
9. **No agent invents facts.** The researcher's sourced brief is the only source of truth. Every gap stays `TODO(client):`.
10. **Skills in full.** Each agent loads the skills [skills-map.md](skills-map.md) gives its step and uses all of each that fits: the whole `SKILL.md`, its references, its scripts and checkers, its data. A name in a report is not use; a run with its output is. A skill that stops to ask about design is used for its knowledge only.
11. **Never blocked.** A missing fact, asset or account becomes a `TODO(client):` marker and a `NEEDS.md` row; the agent finishes everything else.
12. **Deep, not wide.** When a step needs more depth (a competitor's site, a technique the reference lacks, a performance problem), send one focused agent with a narrow question rather than many with vague ones.
