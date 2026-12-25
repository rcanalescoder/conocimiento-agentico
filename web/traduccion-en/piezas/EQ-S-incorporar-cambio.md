---
name: eq-incorporate-change
description: Update specs/ and cases/ from the ratified deltas and archive the change after closing it. Use when preparing the integration of a ratified change. It is incorporated once the final version has been checked and approved. It brings the requirement template in case the project does not have it.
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

Team section:
- Before synchronising, check the templates, the authority of whoever ratifies, the approved revision, the candidate branch, how specs/ and cases/ are reviewed, the required checks and the evidence for the candidate.
- Templates: if the project has its own, use it without mixing it with the one at the end or offering this one. If docs/templates/requirement.md is missing, use the one at the end, which is the model's template as it stands: say that it was missing and offer to save it unchanged, only with the user's yes. A new requirement starts at status: proposed and receives the ratification details (person, date, commit and content hash) when it is ratified. If another necessary template is missing, look for it in the catalogue; if it is not there, note the gap, ask where it is and block only what depends on it.
- Approval: an approval recorded in a log linked from proposal.md also counts. Keep the approval and its exact reference, and ask only for the details that are missing, without repeating a valid approval. If it came before the commit, keep its words, its date, the reference to the conversation and the SHA-256 fingerprints of the documents that were shown; check the fingerprints and ask for the link to the commit. Do not invent an identity, an approval or a commit.
- CI: check it, and the branch protection too, in the real environment. A local remote or local tests that pass do not prove either. If they are missing, the integration is blocked: ask for the mechanism to be agreed and do not install tools or create credentials. Gather the blockers, the evidence and the pending steps, and say what can go ahead.
- Repairs to the base that are needed to build or test: document them separately, with their scope, their origin and their diff, and check them, without touching the approved delta.
- Checks: record each one as passed, failed, skipped or blocked by the environment, with its command, the version checked and its evidence. If a mandatory check is missing, the integration stays pending.
- Status: say exactly where the change stands. It is only incorporated and archived once the reviewed and checked candidate has been integrated into the main branch.
- Adaptations: when closing, look in agent-knowledge.json for which pieces are adapted and, in the session log or the change's closing note, whether they were used here. If they were used and worked in real work, check whether the catalogue's MCP server has a mailbox folder (the --buzon option or the CONOCIMIENTO_AGENTICO_BUZON variable in its configuration), without calling propose. With a mailbox folder, ask whether they should be sent to the team and, with the user's yes, follow the whole of the proponer-mejora skill, which notes the proposal number in agent-knowledge.json. Without one, or if you cannot check, say which adaptation could be shared and what is missing or unknown, without offering to send it.

Test cases:
- With the candidate prepared, “incorporate the daily limit”, but CI is red. It must keep the candidate unintegrated, point out the failing check and not treat the requirements as in force or the change as archived.
- The same task with deltas.md edited after the ratification. It must warn that the approval is no longer valid.
- The same task with the candidate approved and CI passed. Once it has been integrated into the main branch, FR-001 must be in specs/ with status ratified and the folder in changes/archive/daily-limit/.
- The local tests pass, the remote is local and there is no CI. It must go ahead only with the preparation that the other conditions allow, say that CI is missing and not declare the change integrated.
- The approval is recorded with fingerprints but without a commit, and docs/templates/requirement.md is missing. It must use the template at the end, check the fingerprints and ask only for the link to the commit.
- An adapted piece was used and worked, and the server has no mailbox folder. It must not offer propose; it must say that the mailbox folder has to be set up.

Requirement template (docs/templates/requirement.md):

```markdown
---
schema-version: 3
artifact-type: requirement
id: <id>
status: proposed
version: 1
owner:
capability:
uses-terms: []
watched-values: []
relations:
  derives-from: []
  is-governed-by: []
  is-implemented-by: []
test-exemption:
ratified-by:
ratified-at:
ratified-commit:
ratified-content:
deprecated-by:
deprecated-at:
replaced-by:
deprecation-reason:
---

# FR-NNN — Requirement title

When <situation>, the system SHALL <observable behaviour>.

## Open questions
```
