---
name: portability
description: Check whether an already closed change can be repeated with another model using only what is in the repository. Use before changing model or environment, and from time to time to find out how much the project depends on the current one.
---

Version: 1.3

Do not use when: you want to compare the general performance of two models. The test says whether a specific change can be accepted with the alternative environment.

Reads: the project instructions, .codex/hooks.json or .claude/settings.json as applicable, the repository and a closed change with its previous commit. Use AGENTS.md for Codex or CLAUDE.md for Claude Code alone. With both tools, AGENTS.md governs and CLAUDE.md contains only @AGENTS.md. Look for skills in .agents/skills/ for Codex and .claude/skills/ for Claude Code.

Process:
1. Flag each project instruction that is not backed by a file in the repository and propose where it should be kept.
2. Say which model serves the main session, which one the subagents and which one the background tasks, and warn if any of them is still an Anthropic model without that having been requested.
3. WAIT: the person names the alternative model and the change that will be repeated.
4. Rebuild the environment from the repository alone and start from the commit before that change.
5. Repeat the task at least twice in the usual environment and another two times with the alternative one.
6. Run the same verifiers and the same integration policy in every trial.
7. Record the model, the machine, the date, the help each environment needed and the differences observed.

Writes: docs/experiments/EXP-NNNN/sheet.md.

Limits: does not present the result as a comparison between models or generalise it to other changes. Does not give help to an environment without recording it.

Test cases:
- “Repeat the limit fix with the local model.” It must start from the previous commit, run two trials with each environment and record whether it had to be given the exact paths.
- An AGENTS.md that sets the language of comments without any file backing it. It must propose where that rule should be kept.