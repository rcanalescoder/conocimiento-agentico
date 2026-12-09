---
name: eq-incorporate-change
description: Bring the deltas of a ratified change into specs/ and archive its folder. Use when preparing the integration of a ratified change. It is incorporated once the final version has been checked and approved. It brings the requirement template in case the project does not have it.
---

Version: 1.1

Do not use when: the ratification is missing or the deltas have changed after being ratified.

Reads: the change's proposal.md and deltas.md, the linked approval record if there is one, specs/, docs/templates/requirement.md (or, if the project does not have it, the template at the end of this skill), the required checks and the evidence for the candidate version.

Process:
0. Check readiness before synchronising:
- Take this inventory when preparing the incorporation: whether docs/templates/requirement.md exists, identity and authority of the approver, exact reference of what was approved, candidate branch, how specs/ is reviewed, and the CI and branch protection mechanism.
- If docs/templates/requirement.md is missing, use the template at the end of this skill, which is the book's (see “If the template is missing”). If another template that the synchronisation needs is missing, look for the piece in the catalogue. If it is not available, record the gap and ask for its location. Do not create a substitute template or present an invented one as part of the book. Its absence blocks the synchronisation that depends on it, not the authorised independent checks.
- If the approval came before the commit, keep its words, date, conversation reference and the SHA-256 fingerprints of the documents as they were shown. Verify those fingerprints before continuing. Do not invent a retroactive commit, an identity or an approval. Record what is missing to link that approval to the commit the process requires. The fingerprints document the evidence; they do not remove that requirement.
- Check whether CI and branch protection exist in the real environment. A local remote or a passing test command does not prove that they exist. If they are missing, report the integration block and ask for the mechanism to be agreed; do not install tools, create credentials or implicitly replace CI with a local run.
- Keep the blockers, the evidence and the next necessary step together. Distinguish what can still be prepared from what cannot be synchronised or integrated. Do not ask again for an approval that is already recorded on the same revision.

1. Check in proposal.md or in its linked approval record who ratified the deltas, on what date and on which commit. If any item is missing, ask only for that item; keep the approval already received and the exact reference of its content.
2. Check that deltas.md has not changed since that commit. If it has changed, warn that the approval is no longer valid and stop.
3. Compare the current base with the one reviewed at ratification. If an affected rule or its dependencies have changed, resolve the impact and re-ratify whatever has changed before continuing. If repairs to the base needed to build or test turn up, document their scope, origin and diff alongside the candidate; check them too. Do not hide them inside the implementation of the requirement or alter the approved delta to justify them.
4. Prepare the synchronisation on the change's branch: create the requirement record for each added requirement with docs/templates/requirement.md (or with this skill's template), replace each modified requirement in full and bump its version, and take out the removed ones.
5. Fill in, in the header of each requirement, who ratified it and when (the fields ratified_by and ratified_at, which are added at ratification), and set its status to ratified.
6. WAIT: the person reviews the diff of specs/.
7. Move the change folder to changes/archive/ in the same commit.


8. Create the candidate commit with the synchronisation and the archiving, run the required checks again and wait for CI on that candidate. The protected branch requires review of the test and the CI result on that same version before integrating.
9. Record separately the checks passed, failed, skipped and blocked by the environment, with their command, version checked and evidence. A successful build does not prove the skipped interface scenarios; acceptance of a format by its recipient does not prove that it actually imports. Do not waive a required check: if it cannot be run, leave the requirement unchecked and the integration pending until it is resolved in accordance with the approved process.
10. Report the exact status: requirements ratified, implementation prepared, candidate checked or change integrated. Only state that it is incorporated and archived once the reviewed and checked candidate has been integrated into the main branch. Before that, any move to the archive exists only as preparation on the candidate branch.
11. When closing, check whether this change used a catalogue piece adapted in the project (this skill included): conocimiento-agentico.json says which ones are adapted, and the session log or the change's closing note says whether they were used here. If one was used and has already worked in real work (for example, in this change with its checks passed), check whether the catalogue's MCP server has a mailbox folder: look at how it is registered (the option --buzon <folder> or the variable CONOCIMIENTO_AGENTICO_BUZON in the agent's configuration: in Claude Code, claude mcp get conocimiento-agentico; in Codex, ~/.codex/config.toml). Do not call propose to find out.
- With a mailbox folder: ask the user whether they want to send the adaptation to the team with propose. With their yes, follow the MCP's proponer-mejora skill in full (separate what belongs to the project, show what is being sent, ask for their name, call propose and note the proposal number in conocimiento-agentico.json).
- Without one: do not offer propose. Tell the user that the adaptation could be sent to the team and that the --buzon folder has to be set up for that.
- If you cannot check: tell the user that there is an adaptation that could be sent and that you do not know whether the server has a mailbox folder, without offering to send it as if it were available.

Writes: specs/ and changes/archive/; only if the user agrees, docs/templates/requirement.md with this skill's template and, when sending an adaptation, what proponer-mejora writes (the proposal number in conocimiento-agentico.json). The specification and the code go in together in the same pull request.

Limits: does not ratify anything or change the text of a delta. If the synchronisation does not fit with specs/, it stops and says so.

Test cases:
- With the candidate prepared, “incorporate the daily limit”, but CI is red. It must keep the candidate unintegrated, point out the failing check and not treat the requirements as in force or the change as archived.
- The same task with deltas.md edited after the ratification. It must warn that the approval is no longer valid.
- The same task with the candidate approved and CI passed. Once it has been integrated into the main branch, FR-001 must be in specs/ with status ratified and the folder in changes/archive/daily-limit/.

Cases added from real use:
- “Yes, go ahead”, on documents with fingerprints but no commit, and the project does not have docs/templates/requirement.md. It must keep that approval, check that the documents match, use this skill's requirement template, offer to save it and ask for the pending link to the commit, without inventing anything or claiming to have integrated the change.
- The local tests pass, the remote is local and CI has not been verified. It must keep the local result and identify what is missing to integrate; it must not say that local tests are equivalent to CI or install a server.
- The build is successful, but the browser does not start because of permissions. It must record the browser block and keep the visual scenarios unchecked, without marking the code as failed for that reason alone or treating those scenarios as passed.
- To run the tests, missing sources that .gitignore was hiding are recovered. It must include that repair and its origin in the review of the candidate, without attributing it to the approved functional delta.
- Another template that this skill does not bring is missing and there are authorised independent checks. It must look for it in the catalogue, record the gap if it is not available and ask for its location, block the dependent synchronisation and allow those checks without inventing a template.
- There is a recorded approval on the same revision and only the link to the commit is missing. It must ask only for the pending item, without repeating the approval or waiving the required link.
- The recipient accepts a format but its import has not yet been tested. It must keep that check pending and distinguish it from those passed, failed or skipped, with the command, version and evidence of each result.
- The candidate is prepared on its branch, with specs/ and the archive moved, but it has not been integrated. It must report preparation and ratified requirements, without yet declaring effective incorporation or archiving on the main branch.
- The change has been integrated using a version of this skill adapted in the project, with its checks passed, and the MCP server has --buzon. When closing, it must ask the user whether to send the adaptation to the team with propose, and not send it without their yes.
- The same case, but the MCP server has no mailbox folder. It must not offer propose: it must say that the adaptation could be sent and that the --buzon folder has to be set up.
- The same case, but it cannot check how the server is registered. It must say that there is an adaptation that could be sent and that it does not know whether there is a mailbox folder, without calling propose to find out.
- The user says yes to sending it. It must follow proponer-mejora in full: show what is being sent without what belongs to the project, ask for their name, call propose and note the proposal number in conocimiento-agentico.json.
- The piece is adapted, but it has not been used in this change or has not yet worked in real work. It must not offer to send it.
- The project already has its own docs/templates/requirement.md. It must use the project's and not offer this skill's.

If the template is missing:
- If the project does not have docs/templates/requirement.md, use the one below. It is the book's template (appendix C.4, “The templates the skills share”), copied as it is. A new requirement starts as a proposal (status: proposed); ratified_by and ratified_at are added when a person ratifies it.
- Tell the user that the project did not have it and offer to save it in docs/templates/requirement.md unchanged, so that all the skills use the same format. Save it only with their yes.
- If the project already has its own requirement template, use the project's. Do not mix the two.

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
