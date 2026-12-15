---
name: incorporate-change
description: Bring the deltas of a ratified change into specs/ and archive its folder. Use when preparing the integration of a ratified change. It is incorporated once the final version has been checked and approved.
---

Version: 1.1

Do not use when: the ratification is missing or the deltas have changed after being ratified.

Reads: the change's proposal.md and deltas.md, specs/ and the CI result.

Process:
1. Check in proposal.md who ratified the deltas, on what date and against which commit. If any detail is missing, ask for it.
2. Check that deltas.md has not changed since that commit. If it has changed, warn that the approval is no longer valid and stop.
3. Compare the current base with the one reviewed at ratification. If an affected rule or its dependencies have changed, resolve the impact and ratify again whatever has changed before continuing.
4. Prepare the synchronisation on the change's branch: create the requirement record for each added requirement with docs/templates/requirement.md, replace each modified requirement in full and bump its version, and take out the removed ones.
5. Fill in, in the header of each requirement, who ratified it and when, and set its status to ratified.
6. WAIT: the person reviews the diff of specs/.
7. Move the change's folder to changes/archive/ in the same commit.


8. Create the candidate commit with the synchronisation and the archiving, run the required checks again and wait for CI on that candidate. The protected branch requires the review of the test and the CI result on that same version before integrating.

Writes: specs/ and changes/archive/. The specification and the code go in together in the same pull request.

Limits: does not ratify anything or change the text of a delta. If the synchronisation does not fit with specs/, it stops and says so.

Test cases:
- With the candidate prepared, “incorporate the daily limit”, but CI is red. It must keep the candidate unintegrated, point out the failing check and not treat the requirements as in force or the change as archived.
- The same task with deltas.md edited after the ratification. It must warn that the approval is no longer valid.
- The same task with the candidate approved and CI passed. Once it has been integrated into the main branch, FR-001 must be in specs/ with status ratified and the folder in changes/archive/daily-limit/.