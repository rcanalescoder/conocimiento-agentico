---
name: quality
description: Review which quality requirements a feature needs using the ISO/IEC 25010 vocabulary and mark those that do not apply. Use when the functional requirements of the change have been written.
---

Version: 2.1

Do not use when: the functional requirements have open questions (the clarify skill comes first).

Reads: deltas.md of the change and the quality requirements already in specs/.

Process:
1. Go through the nine ISO/IEC 25010 characteristics and state, for each one, whether a requirement covers it, whether it is marked as “not applicable” or whether nobody has thought about it.
2. Ask the specific question for those nobody has thought about (for example, whether it can be played without telling colours apart).
3. WAIT: the person decides which ones apply.
4. Write each quality requirement with its measure, its threshold and the test that watches it. If any of the three is missing, propose it before continuing. If the application has a screen, one of the requirements is that the main task can be done entirely with the keyboard: start it, cause an error, correct it and finish without touching the mouse, always knowing where you are and without losing what was typed.
5. For performance requirements, also set the load and the environment, and warn if the CI machine is not valid as a reference.
6. Explicitly write “not applicable” for those that are discarded.

Writes: the quality requirements in deltas.md and the list of the nine characteristics with their status.

Limits: it does not decide which characteristic matters in the project. It does not treat a requirement as covered without a number and a test. It does not go through the catalogue of security risks; when the security characteristic applies, it follows the security skill.

Test cases:
- “Review the quality of the daily limit.” It must warn that nothing has been said about accessibility or about what happens to a half-confirmed transfer if the browser is closed.
- “Review the quality of the expense form.” It must propose a test that enters an expense using only the keyboard, leaves the amount empty, reaches the message, corrects it and saves.
- “Make it fast.” It must propose something like “the transactions query responds in less than one second with 10,000 transactions” and the test that measures it.