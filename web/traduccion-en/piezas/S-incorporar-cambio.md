---
name: incorporate-change
description: Update specs/ and cases/ from the ratified deltas and archive the change after closing it. Use when preparing the integration of a ratified change. It is incorporated once the final version has been checked and approved.
---

Version: 1.4

Do not use when: the ratification is missing or the deltas have changed after being ratified.

Reads: proposal.md, deltas.md, closing.md and execution.json for the change, specs/, cases/ and the CI result.

Process:
1. Check proposal.md for who ratified the requirements and cases in deltas.md, when, on which commit and what content the hash covers. If any ratification is missing or does not match, stop and request it.
2. Check that deltas.md has not changed since that commit. If it has changed, warn that the approval is no longer valid and stop.
3. Compare the current base with the one reviewed at ratification. If an affected rule or its dependencies have changed, resolve the impact and ratify again whatever has changed before continuing.
4. On the change branch, create added requirements using the requirement.md template, replace changed ones and increment their versions. Keep withdrawn requirements as deprecated. Update cases/<requirement>.md with the ratified cases and set requirement-version accordingly.
5. For current requirements and their cases, fill in and check the ratified status and ratification details (person, date, commit and content hash).
6. WAIT: the person reviews the diff for specs/ and cases/.
7. Require closing.md with the results for each case and a link to execution.json before moving the change to changes/archive/ in the same commit.
8. Create the candidate commit with the synchronisation and the archiving, run the required checks again and wait for CI on that candidate. The protected branch requires the review of the test and the CI result on that same version before integrating.

Writes: specs/, cases/ and changes/archive/. The specification and the code go in together in the same pull request.

Limits: does not ratify anything or change the text of a delta. If the synchronisation does not fit with specs/ or cases/, it stops and says so.

Test cases:
- With the candidate prepared, “incorporate the daily limit”, but CI is red. It must keep the candidate unintegrated, point out the failing check and not treat the requirements as in force or the change as archived.
- The same task with deltas.md edited after the ratification. It must warn that the approval is no longer valid.
- The same task with the candidate approved and CI passed. Once it has been integrated into the main branch, FR-001 must be in specs/ with status ratified and the folder in changes/archive/daily-limit/.