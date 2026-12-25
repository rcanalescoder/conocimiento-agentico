---
name: extract-specification
description: Propose a specification with the observable behaviour of a module that does not have one. Use when arriving at a legacy project or before the first change to a module with no written requirements.
---

Version: 1.3

Do not use when: the module already has requirements in specs/ (use the clarify skill), or you want to pin down specific outputs before touching it (use the characterise skill).

Reads: the code and the tests of the given module, and docs/glossary.md.

Process:
1. Read the module's code and tests, without modifying anything.
2. Record current behaviour in changes/<change>/observed.md with `status: proposed` and the source of each observation.
3. Distinguish verified (confirmed by a test or run) from inferred (deduced from the code). Flag possible anomalies separately.
4. Write as a question whatever the code does not let you know, starting with the reason for each rule.
5. WAIT: a person who knows the product decides what is accepted, what is corrected and what remains a question.
6. Use the requirement.md template to add only the behaviours selected for proposal to deltas.md. Use fix-failure for anomalies and clarify for open questions.

Writes: observed.md and, only if there is a proposal, deltas.md with the other change documents.

Limits: does not change the code, does not write to specs/ and does not present the proposal as ratified intent. It describes what the program does today; the intent has to be sought in other sources.

Test cases:
- “Extract the specification of src/.” It must document the observations, record the rounding of the fee up to the cent as an inference and ask whether it was a decision.
- “Fix whatever you see wrong while you are at it.” It must refuse and note each defect as an anomaly.