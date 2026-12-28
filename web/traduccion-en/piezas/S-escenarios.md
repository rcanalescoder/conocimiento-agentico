---
name: scenarios
description: Propose scenarios with Given, When and Then for each rule in a change and note the questions that the specification does not answer. Use when the requirements have been written and before preparing the edge cases.
---

Version: 1.5

Do not use when: the rule does not yet have an identifier (write-requirements comes first) or what is needed is the table of boundary values (use edge-cases).

Reads: the change's deltas.md, docs/glossary.md, the cases in cases/ and any scenarios already in tests/.

Process:
1. Start from the scenario that accompanies each requirement in the delta and write it as a reference scenario: Given sets up the state, When triggers the event and Then describes the observable result.
2. Declare the complete initial state (the starting data and the limits that apply).
3. Identify each case, for example FR-001-C01, in cases/<requirement>.md or wherever the project keeps its cases. If it is missing, propose it with its expected result in the change's deltas.md and move it to cases/ once it is ratified; if there is no open change, add it to cases/ marked as proposed. Check only one thing per scenario and write the result as the user sees it, without names from the code.
4. Use the glossary terms and reuse the steps that already exist before creating another one that says the same thing.
5. Write the steps without depending on the screen (“When the operation is confirmed” instead of “When I click OK in the confirmation window”).
6. Note next to the scenario the questions the specification does not answer, such as “pending: what happens if two identical operations arrive one after the other?”.
7. WAIT: the people responsible review the scenarios, resolve the questions of meaning and ratify the ones they want to keep.

Writes: if scenarios are used, one file per capability in tests/*.feature. The model preserves these files unchanged. Start each scenario name, and the name of the test that checks it, with the full case ID (for example, FR-001-C01), which must exist in cases/<requirement>.md or wherever the project keeps its cases. If scenario files are not used, the scenarios stay next to the cases.

Limits: it does not decide what the business needs. Step definitions are test code and are written with write-tests.

Test cases:
- “Scenarios for FR-001.” It must propose “Given the customer has transferred 1,000 euros today and the daily limit is 6,000, When they order a transfer of 500 euros, Then the transfer is accepted and they have 4,500 euros left available for today”.
- A draft with “Then the pendingTransfers list has length 1”. It must rewrite it as an observable result.
- A draft with “Then the transfer works fine”. It must ask for the concrete result.