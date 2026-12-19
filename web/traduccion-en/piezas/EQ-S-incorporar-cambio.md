---
name: eq-incorporate-change
description: Bring the deltas of a ratified change into specs/ and archive its folder. Use when preparing the integration of a ratified change. It is incorporated once the final version has been checked and approved. It brings the requirement template in case the project does not have it.
---

Version: 1.2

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

Team section:
- Before synchronising, check the templates, the authority of whoever ratifies, the approved revision, the candidate branch, how specs/ is reviewed, the required checks and the evidence for the candidate.
- Templates: if the project has its own, use it without mixing it with the one at the end or offering this one. If docs/templates/requirement.md is missing, use the one at the end, which is the book's template as it stands: say that it was missing and offer to save it unchanged, only with the user's yes. A new requirement starts at status: proposed and receives ratified_by and ratified_at when it is ratified. If another necessary template is missing, look for it in the catalogue; if it is not there, note the gap, ask where it is and block only what depends on it.
- Approval: an approval recorded in a log linked from proposal.md also counts. Keep the approval and its exact reference, and ask only for the details that are missing, without repeating a valid approval. If it came before the commit, keep its words, its date, the reference to the conversation and the SHA-256 fingerprints of the documents that were shown; check the fingerprints and ask for the link to the commit. Do not invent an identity, an approval or a commit.
- CI: check it, and the branch protection too, in the real environment. A local remote or local tests that pass do not prove either. If they are missing, the integration is blocked: ask for the mechanism to be agreed and do not install tools or create credentials. Gather the blockers, the evidence and the pending steps, and say what can go ahead.
- Repairs to the base that are needed to build or test: document them separately, with their scope, their origin and their diff, and check them, without touching the approved delta.
- Checks: record each one as passed, failed, skipped or blocked by the environment, with its command, the version checked and its evidence. If a mandatory check is missing, the integration stays pending.
- Status: say exactly where the change stands. It is only incorporated and archived once the reviewed and checked candidate has been integrated into the main branch.
- Adaptations: when closing, look in conocimiento-agentico.json for which pieces are adapted and, in the session log or the change's closing note, whether they were used here. If they were used and worked in real work, check whether the catalogue's MCP server has a mailbox folder (the --buzon option or the CONOCIMIENTO_AGENTICO_BUZON variable in its configuration), without calling propose. With a mailbox folder, ask whether they should be sent to the team and, with the user's yes, follow the whole of the proponer-mejora skill, which notes the proposal number in conocimiento-agentico.json. Without one, or if you cannot check, say which adaptation could be shared and what is missing or unknown, without offering to send it.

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
schema_version: 1
id: FR-000
status: proposed
version: 1
owner:
capability:
relations:
  derives_from: []
  decided_by: []
  verified_by: []
  cases: []
artifact_type: requirement
---

# FR-000 — Short title

When <trigger>, the system SHALL <observable response>.

Cases: `cases/FR-000.md`
Open questions:
-
```
