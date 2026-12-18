# Running it unattended

The goal: type a business name, walk away, come back to a finished site. Three layers make the agent keep working until the site really passes.

## 1. `/build-site` itself

It sends the user one intake message at the start (facts and assets that may exist, the Clarity code, domain and account access; never design, never paid tools), then starts at once without waiting for the answer. It keeps `NEEDS.md` (item, why, status, where it plugs in), fills items in whenever the user replies and never stops or idles because something is missing: it builds everything else and leaves `TODO(client):` markers. It runs at least three review rounds. When every gate passes in the same round it writes `review/PASS` with the final scores. Nothing else writes that file. Whatever is still missing goes into the handover as "not done because not provided".

Skills never stall the run: each one gets a concrete task and is told to decide. Any skill flow that waits for a person (a picker, a direction to approve, "select findings") is used for its knowledge and scripts only ([skills-map.md](skills-map.md)).

## 2. `/goal` (built into Claude Code)

`/goal` sets a finish condition. After every turn a small model checks the conversation against it; if the condition is not met, Claude keeps going. Pair it with auto mode so tool calls do not wait for approval.

In a session (start Claude Code with `claude --permission-mode auto`):

```
/goal Run /build-site for "<business name>, <city>". Done when review/PASS exists and the last review shows visual average 8 or more, QA 0 failures and layout check 0 problems, after at least three review rounds. Or stop after 300 turns.
```

Headless, for example on a spare machine:

```bash
claude -p '/goal Run /build-site for "<business name>, <city>". Done when review/PASS exists ... Or stop after 300 turns.' \
  --permission-mode auto --output-format stream-json --verbose
```

- Check progress: `/goal` with no text. Stop it: `/goal clear`.
- The checker cannot run tools; it reads what Claude reported. That is why `/build-site` prints the scores and the PASS line at the end of each round.
- Put a turn cap in the condition. It is the cost limit.

Docs: code.claude.com/docs/en/goal.

## 3. Stop hook (optional hard gate)

`hooks/require-pass.mjs` blocks Claude from stopping while a project has a `DESIGN.md` but no `review/PASS` and tells it what to do next. It gives up after 40 blocked stops so it can never loop forever. Add to the project's `.claude/settings.json`:

```json
{
  "hooks": {
    "Stop": [
      { "hooks": [ { "type": "command", "command": "node \"$CLAUDE_PROJECT_DIR/hooks/require-pass.mjs\"" } ] }
    ]
  }
}
```

Copy `hooks/require-pass.mjs` into the project's `hooks/` folder first.

## Safety

- Use auto mode, not `--dangerously-skip-permissions`. Bypass mode is only for throwaway containers with no internet.
- Run each site in its own folder or git branch so every change can be reviewed or undone.
- Keep the turn cap. A site build is long but not infinite.
- Hooks do not run with `--bare`, so do not use it with the Stop hook.

Also available: the `ralph-loop` plugin from Anthropic's official plugin marketplace re-runs one prompt until a completion phrase appears (`/ralph-loop "<prompt>" --completion-promise "DONE" --max-iterations 20`, cancel with `/cancel-ralph`). `/goal` does the same job with a smarter check, so prefer it.
