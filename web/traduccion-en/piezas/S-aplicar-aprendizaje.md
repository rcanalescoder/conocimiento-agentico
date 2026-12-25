---
name: apply-lesson
description: Take each pending lesson in docs/lessons.md to the place where the project's behaviour changes (a rule, a hook, a CI check, a skill or a test) and mark it as applied or discarded. Use when closing a batch of changes and when the same failure appears for the second time.
---

Version: 1.2

Do not use when: the finding has not been recorded yet (the closing skill comes first) or what has to change is a product rule (that is change-rule or propose-change).

Reads: docs/lessons.md, the project instructions, scripts/, .github/workflows/ci.yml and the change behind each finding. Use AGENTS.md for Codex or CLAUDE.md for Claude Code alone. With both tools, AGENTS.md governs and CLAUDE.md contains only @AGENTS.md. Look for skills in .agents/skills/ for Codex and .claude/skills/ for Claude Code.

Process:
1. List the entries in docs/lessons.md that are still in “pending” status.
2. Propose a destination for each one. What holds for any task goes in the project instructions. What allows no failure goes to a hook or a permission. What can be checked with a script goes to the CI. What is a procedure goes to a skill, with maintain-skills. What is a product rule that was not being tested goes to a test, using the tooth skill.
3. Explain, using the original failure, why that destination would have prevented it. If it would not have prevented it, look for another one or propose discarding the entry.
4. WAIT: the person approves each destination or discards the entry with its reason.
5. Apply each change in its own commit and check it against the case it came from.
6. Mark the entry as “applied”, with the destination and the commit, or as “discarded”, with the reason.

Writes: the destination of each lesson (instructions, skills, hooks, permissions, scripts/, CI or tests/) and the status of the entry in docs/lessons.md.

Limits: it does not delete entries. It keeps rules specific to one task out of the general instructions. It does not treat a lesson as applied without the commit that applies it.

Test cases:
- “The agent twice forgot to test the cent that takes it over the limit.” It must propose taking it to edge-cases with maintain-skills, and not to the general instructions.
- “There are twelve pending entries and none has a destination.” For each entry, it must propose either a destination or discarding the entry, and must not mark any of them before approval.