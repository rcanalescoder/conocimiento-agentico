---
name: edge-cases
description: Prepare the table of edge cases for a rule before writing its tests. Use when you are asked to test a requirement or when a value that sets the behaviour changes, such as a maximum or a limit.
---

Version: 1.1

Do not use when: the rule is not yet in specs/ or in a delta (write-requirements comes first), or all that is missing is writing the test for a case that is already ratified (that is write-tests).

Reads: the rule in specs/ or in the delta of the change, and the previous table in cases/ if there is one.

Process:
1. Note the rule's identifier (for example, FR-002) and its version.
2. Identify the rule's variables and their boundaries, calculating them when they are not written down (with a daily limit of 6,000 euros and 5,900 already sent, the boundary lies between 100 and 100.01 euros).
3. Group the inputs that the rule treats the same and choose one representative from each group.
4. Propose the table using docs/templates/cases.md: input, expected result and the decision each case pins down.
5. Mark as doubtful the cases where it is not known which result is correct.
6. WAIT: the team reviews the table and decides the doubtful cases.
7. Save the ratified table in cases/ and, if the rule already had a table, state which cases change result.
8. Move on to write-tests.

Writes: cases/FR-002.md, using the cases template.

Limits: it does not decide the expected result of any case; the team sets that and it is written down as the test oracle.

Test cases:
- “Prepare the cases for FR-002.” It must propose, with 5,900 euros already sent, transfers of 0.01, 99.99, 100 and 100.01 euros, and one of 6,000 with nothing sent; document that an amount of 0 is rejected, ask which day an order that arrives exactly at midnight counts towards, and not write any test.
- “The limit drops from 6,000 to 3,000 euros.” It must redo the table, place the boundary at 100 euros with 2,900 already sent and state that a transfer of 4,000 euros with nothing sent goes from being accepted to being rejected.