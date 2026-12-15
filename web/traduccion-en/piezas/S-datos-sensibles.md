---
name: sensitive-data
description: Mark in the model and in the glossary which data is sensitive and check that whatever is generated or written (code, logs, traces, test data and what is left written for the agent) respects that mark. Use when a change adds or touches personal data, secrets or data the organisation regards as restricted, and after each regeneration.
---

Version: 1.0

Do not use when: the change does not add, read, store or display any personal data, any secret or any data already marked as sensitive; say so in one line and stop.

Reads: docs/glossary.md, docs/domain-model.md (or the model the code is generated from), docs/security.md and the diff of the change.

Process:
1. List the data the change adds or touches and say of each item whether it is sensitive: personal data, secrets (keys, passwords, tokens) and whatever docs/security.md declares restricted. If there is doubt about any item, record it as a doubt and ask in step 7; it is not assumed to be non-sensitive.
2. Check that each sensitive item carries its mark where it is defined: in the model or, if there is no model, in the glossary, with the reason and with what may be done with it (shown in full, masked or never).
3. Follow each sensitive item from where it enters to where it is stored, displayed or leaves the system, and note where it passes through: screens, API, database, logs, traces, exports and calls to outside services.
4. Check at each of those points that the mark is respected: the item does not appear in logs or traces, or appears masked; it does not travel to an outside service that does not need it; it is not in the test data with real values; and it does not appear in the context files, the notes or the logbook of the repository.
5. If the code comes out of a generator, check that the regenerated output applies the model's mark and that nobody has replaced it with a manual fix in the generated code.
6. Turn each breach into a requirement with its case and its test: a test that fails if the item appears where it should not.
7. WAIT: the person decides what counts as sensitive when there is doubt and which exceptions are accepted, with their reason and their date. The agent does not remove or weaken any mark on its own.

Writes: the marks in the model or in docs/glossary.md; the path of each sensitive item and the accepted exceptions in docs/security.md; the requirements in deltas.md and their cases in cases/.

Limits: it does not decide which data is sensitive for the organisation or which standard it has to meet. It does not replace a data protection assessment or an audit. It does not use real personal data for testing. It does not treat an item as protected without a test that checks it.

Test cases:
- “Add the account holder's tax ID to the account record.” It must mark the tax ID as sensitive in the model, follow where it passes through and require a test showing that it does not appear in full in the logs.
- “Regenerate the code after changing the model.” It must check that the regenerated output still masks the marked fields and warn if any field has lost its mark.
