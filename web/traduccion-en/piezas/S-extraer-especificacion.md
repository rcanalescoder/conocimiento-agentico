---
name: extract-specification
description: Propose a specification with the observable behaviour of a module that does not have one. Use when arriving at a legacy project or before the first change to a module with no written requirements.
---

Version: 1.1

Do not use when: the module already has requirements in specs/ (use the clarify skill), or you want to pin down specific outputs before touching it (use the characterise skill).

Reads: the code and the tests of the given module, and docs/glossary.md.

Process:
1. Read the module's code and tests, without modifying anything.
2. Write each observable behaviour as a candidate requirement, using docs/templates/requirement.md.
3. Classify each one as a fact (a test or a run checks it), an inference (it is deduced from the code, unchecked) or an anomaly (it looks like a defect).
4. Write as a question whatever the code does not let you know, starting with the reason for each rule.
5. WAIT: a person who knows the product decides what is accepted, what is corrected and what remains a question.
6. Keep in the change what has been accepted; anomalies go to the fix-failure skill and questions to the clarify skill.

Writes: deltas.md in a new folder in changes/, with every requirement as added.

Limits: does not change the code, does not write to specs/ and does not present the proposal as ratified intent. It describes what the program does today; the intent has to be sought in other sources.

Test cases:
- “Extract the specification of src/.” It must propose candidate requirements, record the rounding of the fee up to the cent as an inference and ask whether it was a decision.
- “Fix whatever you see wrong while you are at it.” It must refuse and note each defect as an anomaly.