---
name: write-requirements
description: Draft the requirements for a feature with an identifier, an EARS template and the glossary terms, without choosing technology. Use after running the clarify skill and before any design.
---

Version: 1.3

Do not use when: there are still open decisions that would change the design (the clarify skill comes first) or the requirement is already ratified (it goes through change-rule).

Reads: intentions/, the change's clarifications, docs/glossary.md and the requirements in specs/ on the same capability.

Process:
1. List who uses the system or interacts with it (types of user, administration, support, other systems) and check that each one has its stories.
2. Draft each requirement as an added delta: a new identifier and an EARS sentence (WHEN…, THE SYSTEM SHALL…), including errors and unwanted cases.
3. Use the names in docs/glossary.md and warn if a synonym or an undefined term appears.
4. Give a name and a place in the specification to each value that changes behaviour, such as a maximum or a limit.
5. Propose a figure for each word without a measure, such as fast or adequate.
6. Describe behaviour and leave out libraries, tables and file names, which belong in the ADR or the code, except those that are part of the agreement or of an external contract (for example, the exact name of the file another system collects).
7. Mark anything unclear with [NEEDS CLARIFICATION] and the specific question, instead of assuming the answer.
8. WAIT: ask the person to confirm that the wording captures their answers. The deltas remain pending ratification together with the cases that clarify their meaning. Design of the change to be delivered starts after that ratification, except in the first version of a new application, where the requirements are shown and work continues without waiting.

Writes: deltas.md in the change folder and the new terms in docs/glossary.md.

Limits: does not ratify any requirement; a person does that. Does not choose language, libraries or architecture.

Test cases:
- “Write the requirement for the daily limit.” The result must be “WHEN a customer orders a transfer, THE SYSTEM SHALL reject it if, with it, the amount transferred that day, excluding fees, exceeds DAILY_LIMIT”, with DAILY_LIMIT defined separately.
- “The transactions query has to be fast.” It must propose a figure or mark it with [NEEDS CLARIFICATION].
- A draft that says “remittance”. It must warn that the glossary says “transfer”.