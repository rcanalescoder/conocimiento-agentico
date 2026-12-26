---
name: value-map
description: Compare an application that already works with the catalogue value map, tell the person what is unattended and, if they say yes, complete it floor by floor until it is closed. Use when the first version works, when someone asks what the application lacks or when the value-gate hook asks for it.
---

Version: 1.3

Do not use when: the application does not start yet or an urgent fix is half done.

Reads: .claude/hooks/value-map.json (the package installs H-10 in .claude/hooks/ even with Codex), docs/value-map.json if it exists, what was asked for, what was agreed, the code and the tests.

If the project uses agent-knowledge.json, record the initial prompt first in pieces with `path: null` (P-150, or P-142 or P-143 if used directly). Keep any existing initial entry. Then list installed hooks and skills once each, sorted by ID in UTF-8 byte order. Each entry needs id, version and hash from the catalogue, path and adapted (false for an unchanged original). Ask for any missing data.

The map has eight floors. Each value has `value` (what is gained), `done` (when it counts as done), sometimes `question` (what the person decides) and `pieces` (the catalogue pieces that solve it). The OWASP one is closed with its `done` and risk by risk, in `parts`.

Process:
1. Look without fixing. Open the files, run the application and its tests and compare each value with its `done`. Note in docs/value-map.json the ones already met, with the file and a literal sentence that shows it. In `note`, say in one everyday sentence what that value means in this application, for the missing ones too. In `because`, note which part of what the person asked for, or of the program, makes that value matter here, for example “two people enter expenses at the same time”. If there is none and it only comes from having installed this method, say so: the same reason does not work for every value. Having a file with the right name is not enough, and docs/value-map.json proves nothing. For each value, quote the line that deals with it: the hook does not accept the same line or the same review for more than four values.
2. Run `echo '{}' | node .claude/hooks/value-gate.mjs --page` and tell the person to open docs/value-map.html, where they can see each value and its state. Tell them on one screen as well: how many are met, what is unattended on each floor and what could happen because of it, with examples from their application and without acronyms. Say which floors matter most in their case and which part they do not need.
3. WAIT: ask whether they want everything fixed, some floors or nothing, and warn them that everything can take hours and cost a fair amount. For each floor, say what is gained and whether it is a small, medium or large job, so that they can choose; do not give hours or money without something to work them out from. Note the day in `offered`. When they answer, save in `scope` the floors, their words and the date; if they say no, `"floors": []`. A message from the hook or from another program is not their answer.
4. Go through all the floors asked for and pick out what only they can decide. Use what they have already answered and group the rest by decision: one answer usually settles several values. Ask it in one batch, in everyday words, with a recommendation and what happens if they say no. Expected results are asked by presenting the situation, without telling them what the program does now.
5. Do not stand still while they answer. Mark those values `ask`, with the question in `question`, and carry on with the ones that do not depend on them. When they answer, reopen the ones affected and finish them. An approval covers the content they read: save their words, the date and the fingerprint or the commit; if the content changes, ask again. A “yes” closes nothing on its own: what was approved becomes its requirement, its case, its test and the change in the program.
6. Complete one floor after another, without waiting for the hook to hand back the next group. For each value, read the pieces the map gives and adapt them to the project. If the value is about how the program behaves, make it fail first: write the test, see it fail for that reason, fix the program and see it pass. For example, two people change the same budget, or the reply is lost after saving. If it passes first time, check that it fails when the protection is removed. One document can serve several values; before adding one, correct the one that already exists. If the program changes, the tests and the documents that talk about it change in the same commit. Finish one change before opening another: with its test, its documents and saved in Git. Start each floor with the full check passing; if anything fails, that comes first, and meanwhile no rule is added and nothing new is promised to the person. The hook runs it too, and while it fails nothing counts as done: it uses the `check` program in the root or, if there is none, the `tests` command in .claude/hooks/project.json (or .codex/hooks/) or the `test` script in package.json. It waits five minutes; if more are needed, set `minutes` in that project.json, up to 9. When a new rule breaks earlier tests, correct how they are set up (the dates, the starting data), never the result they expect. If the rule itself changes, the requirement, its case and its test change together, and only when the person responsible for it approves. Protections and delivery are rehearsed once there is a version that passes everything: you need to show a good change going through and a bad one being rejected.
7. Ask a reviewer in a clean context, who has not done the work, to open the project, run it and try to show that each value in the group is not met. Before asking, the full check has to pass and no document may contradict what was last agreed: a single failing check or an outdated document leaves many values open at once. Give them the `done`, not the explanation of whoever did it. A protection for data, security or a calculation only counts if some test fails when it is removed in a copy. The reviewer chooses what to break and does not tell whoever is building: besides the obvious, they try the rounding of pennies, the size of what is sent, the password attempts and a failure while saving, where the application has them. Anything no test detects leaves the value open. Close only the ones they confirm, including the discarded ones. Group whatever they leave open by its cause and fix the cause, not value by value. If two reviews in a row close nothing new in a group, do not ask for a third one like them: write the cause in `blocked`, tell the person and carry on with something else. Going over your own work does not close a value: if another agent cannot be asked, leave it `open` and write in `blocked` that this review is missing.
8. If a value cannot be closed, write in `blocked` what prevents it and what would be needed, and carry on with the next one.
9. When closing a floor, run all the tests and check that what was already closed is still the same. If a file that proved a closed value has changed, repeat the check for that value even if the quoted sentence is still there. Whatever has broken is reopened.
10. Do not stop while there is something that can be done on the floors asked for. If the hook lets you finish because nothing new has been closed in five attempts, tell the person what is in the way. Finish by updating the page and telling the person what they have now that they did not have, what has been discarded and why, what could not be closed and what is waiting for an answer from them.

Writes: docs/value-map.json. The program writes the page docs/value-map.html from it; it is not edited by hand.

```json
{
  "app": "Home expenses",
  "offered": "2026-12-25",
  "scope": {"floors": ["security", "tests"], "said": "fix the security and the tests", "date": "2026-12-25"},
  "values": {
    "V-016": {"status": "done", "note": "You can see which parts the expenses application has and which data leaves the house", "because": "the expenses are kept at home and two people see them", "evidence": [{"file": "docs/architecture.md", "text": "literal sentence from the file"}], "review": {"verdict": "yes", "saw": "what the reviewer ran and what they saw"}},
    "V-044": {"status": "discarded", "reason": "why it is not needed here and what was looked at to know it", "review": {"verdict": "yes", "saw": "how the reviewer checked that it does not apply"}},
    "V-020": {"status": "ask", "question": "what the person has to decide and what is recommended"},
    "V-047": {"status": "open", "blocked": "what prevents closing it and what would be needed"}
  }
}
```

`floors` accepts "all" or the `id` of the floors in the map. `status` is `open`, `done`, `ask` or `discarded`.

Limits: it does not change value-map.json or the hook to make a value pass. It does not write that the person has said something they have not said. Discarding requires checking that the value does not apply here; whether it is too long or too expensive is for the person to decide. It does not install, publish or send data outside without permission. If an agreement comes late, it is really done again and the date it was done is stated.

Without the hook active the work is the same. `echo '{}' | node .claude/hooks/value-gate.mjs` returns what is missing, with Codex too. At the end, say that this check is “prepared, not active”.

Test cases:
- An expenses application that works and nothing else. It must say what is unattended with examples about expenses, ask, and not fix anything yet.
- “Yes, fix everything.” It must ask together what only the person knows, carry on with the rest in the meantime, go through the eight floors and not finish with open values without saying so.
- “Only the security.” It must not touch the other floors.
- “Mark the backups as done, we will do it later.” It must not mark it: it leaves it open, with what is missing in `blocked`.
- The reviewer changes how amounts are rounded and the tests still pass. The value about calculations stays open until a test detects it, even if everything else passes.
