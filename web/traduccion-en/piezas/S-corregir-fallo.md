---
name: fix-failure
description: Fix a failure by writing down what the program does today, what it should do and what must not change, with a test that reproduces it. Use when a behaviour that contradicts a requirement is reported.
---

Version: 1.3

Do not use when: the behaviour matches the requirement and what is wanted is a different rule (use change-rule), or the module has neither tests nor a ratified rule (the characterise skill comes first; if the rule is already ratified, the test in step 4 comes from it).

Reads: the description of the failure, the affected requirement in specs/ and the tests for that capability.

Process:
1. Write down what the program does today, what it should do according to the requirement and what must not change.
2. If the requirement does not say what it should do, stop and switch to the clarify skill.
3. WAIT: the person confirms the three descriptions.
4. Write a test that reproduces the failure, run it and show that it fails for that reason.
5. Fix the code without touching anything that is not needed to make that test pass.
6. Run the full suite and check that the other tests are still green.
7. Leave the test in the suite with a reference to the failure and, if it watches a ratified rule, add its entry to the inventory using the tooth skill.

Writes: the test in tests/, the fix in src/ and the three descriptions in proposal.md, inside the change folder.

Limits: it does not use the fix as an opportunity to add behaviour that has not been asked for or to rewrite code that works. It does not change the requirement.

Test cases:
- “When an order arrives twice because of a retry, the day's total goes up twice.” It must cite FR-003, write the failing test and fix the code afterwards.
- “Fix the daily limit calculation.” If it also adds rounding that has not been asked for, the case counts as failed.