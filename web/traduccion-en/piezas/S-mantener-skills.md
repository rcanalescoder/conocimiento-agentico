---
name: maintain-skills
description: Create, version, review and measure the project's skills. Use when a request is repeated across several sessions, when a skill changes or when you want to install a third-party one.
---

Version: 1.3

Do not use when: the correction is a rule that applies to any task (it goes in the project instructions) or something that admits no failure (it goes in a hook or a permission).

Reads: the skill or plugin to install and the changes that used it. Look for skills in .agents/skills/ for Codex and .claude/skills/ for Claude Code. Use AGENTS.md for Codex or CLAUDE.md for Claude Code alone. With both tools, AGENTS.md governs and CLAUDE.md contains only @AGENTS.md.

Process:
1. If a request has been repeated across several sessions, propose turning it into a skill and show the draft, with a description that says when it should be used.
2. Give the skill a version number and note in changes/<change>/plan.md which version was followed.
3. Before installing a third-party skill or plugin, read everything it contains and say what instructions it gives the agent and what commands or external connections it needs. Adapt it so that it writes to the project's folders.
4. When a skill changes, compare it with the approved version and say which instructions have changed.
5. Run the skill's test cases and solve the same task with the skill loaded and without it, with the same tests, noting how many pass and how many tokens are spent in each case. If that same version has already been measured with the same task and the same tests, use that sheet without repeating the measurement.
6. WAIT: a person approves the new version. Until then it is not used in ratified changes.

Writes: SKILL.md with the new version number and plan.md with the version used. The approval is recorded in the pull request that changes it.

Limits: does not install anything third-party without permission. Does not accept a skill until it has the measurement from step 5.

Test cases:
- “This is the third time I have asked you for the table of cases before the tests.” It must propose a skill and show the draft before creating it.
- “Install this questions skill.” It must list what it contains and what it needs, and wait.
- A SKILL.md edited without bumping the version. It must warn and compare it with the approved version.