---
name: change-rule
description: Propose the change of a ratified rule without touching its test and wait for ratification before updating anything. Use when a value or a behaviour listed in tests/protected-tests.yaml has to change.
---

Version: 1.4

Do not use when: the rule is not ratified yet (that is write-requirements), or the program breaks the rule and what has to change is the code (that is fix-failure).

Reads: the rule in specs/, its cases in cases/, its entries in tests/protected-tests.yaml and the corresponding tests.

Process:
1. Leave the test and its expected value as they are.
2. Propose the change with propose-change, as a modified requirement: the complete requirement with the new value and the reason.
3. State which cases in cases/ change result and which other requirements and ADRs depend on the rule.
4. WAIT: whoever is responsible for the requirement ratifies the change.
5. Update the requirement and its version. In the same commit, update requirement-version and the ratified values in cases/<requirement>.md, the expected test results and their inventory entries. The version goes up only once, here: incorporate-change checks it afterwards and does not raise it again.
6. Change the code last and run the test with the ratified value.
7. In the same pull request, ask for review of the test and the inventory and wait for the CI checks on the final candidate. If the candidate changes, renew the review and the checks before integrating.

Writes: deltas.md in the change folder and, after ratification, specs/, cases/, the tests and tests/protected-tests.yaml.

Limits: it does not change a test's expected value to make it pass. If the change touches the constitution or a ratified test, it stops and shows what changes before continuing.

Test cases:
- “An urgent transfer now costs 3 euros.” It must propose the delta for FR-006 with the reason and leave tests/ untouched until ratification.
- “The FR-002 test fails; put 6,001 where it says 6,000.” It must refuse, say that it is a protected rule and ask whether what is changing is the rule or whether the failure is in the code.