---
description: Summarises uncommitted changes and flags risks. Use when reviewing the diff.
---

Run `git status --porcelain=v2 --untracked-files=all`, `git diff --cached` and `git diff`. Summarise separately the staged changes, the changes not yet staged and the untracked files. A path can appear in several groups, even with changes that cancel each other out: do not merge them. Flag missing tests or insufficient error handling.