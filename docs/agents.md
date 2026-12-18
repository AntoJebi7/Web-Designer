# The agent team

A top studio does not have one person do everything in a row. It has specialists working at the same time, clear handoffs and reviewers who did not build the work. `/build-site` runs the same way.

The lead (the main Claude session) owns the plan, the shared code (layout, tokens, hero) and every decision. Specialists do one job each and hand back a file plus a short summary.

## The team

| Agent | Role | Writes | Runs |
|---|---|---|---|
| `business-researcher` | Content researcher | `research/brief.md` | First |
| `design-director` | Design director, brand, UX | `DESIGN.md` Direction | After research |
| `copywriter` | Content strategist and copywriter | `content/site.ts` | In parallel with the foundation build |
| `section-builder` | Front-end developer and motion designer, one per section | `components/sections/<Name>.tsx` | In parallel, after the hero |
| `visual-reviewer` | Independent design critic | `review/visual-<n>.md` | After the build and each fix round |
| `qa-auditor` | QA, performance, accessibility, SEO | `review/qa-<n>.md` | In parallel with the visual reviewer |

Definitions are in [`agents/`](../agents). Copy them to `.claude/agents/` in a project or `~/.claude/agents/` to use them everywhere. Other tools: give the agent file to a sub-agent as its instructions.

## The flow

```
business name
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
     +--> visual-reviewer ....... scores and fixes        } at the same time
     +--> qa-auditor ............ pass or fail             }
     |
lead fixes, then reviewers again until both pass
     |
handover
```

## Rules for using agents well

1. **Spawn for real work only.** A specialist is worth it when the job is big, independent or needs a fresh eye. A small fix, a lookup or one file edit: the lead does it.
2. **Parallel when independent.** Start agents that do not depend on each other in the same turn. Never make one wait for another without a reason.
3. **One job, one output file.** Each agent writes its own file. Two agents never edit the same file. Shared files (tokens, layout, `content/site.ts` after writing) belong to the lead.
4. **Brief like a peer.** Each agent starts knowing nothing. Give it the goal, the input files, the output file, the constraints and what is already decided. If you cannot write a clear brief, you are not ready to delegate.
5. **Reviewers get the work, not your opinion.** Do not tell the visual reviewer what you think is good. Its value is that it is not anchored on the builder's view.
6. **Read the output, then decide.** Agents hand back summaries. The lead checks the files that matter before moving on and owns the result.
7. **Section builders start after the hero.** The hero sets tokens, type and motion language. Building sections first makes them drift.
8. **Keep the team small.** Usually 6 to 10 agents for a whole site: one researcher, one director, one copywriter, 3 to 6 section builders, two reviewers per round. More agents mean more cost and more drift, not more quality.
9. **No agent invents facts.** The researcher's sourced brief is the only source of truth. Every gap stays `TODO(client):`.
10. **Deep, not wide.** When a step needs more depth (a competitor's site, a technique the reference lacks, a performance problem), send one focused agent with a narrow question rather than many with vague ones.
