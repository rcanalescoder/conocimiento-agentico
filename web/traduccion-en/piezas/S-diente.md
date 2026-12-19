---
name: tooth
description: Keep the inventory of ratified rules with the test that watches each one and check that the test fails when the rule is broken. Use when a rule is ratified or a test that protects it is added.
---

Version: 1.2

Do not use when: the rule is not yet ratified (its test goes with write-tests) or what is wanted is to change a rule in the inventory (use change-rule).

Reads: the rule in force in specs/ or, if it has not yet been incorporated, the delta in changes/ at the revision ratified by whoever is accountable for the rule. It also consults tests/ and tests/teeth.yaml.

Process:
1. Identify the requirement and the ratified revision that sets the expected value. For a delta, check that revision against the approval recorded in proposal.md. If there is only a draft or the text changed after the approval, stop and ask for the new revision to be ratified. Note in the inventory which test watches each rule.
2. Point out the rules that do not yet have a test, without inventing rules to fill the list.
3. Write the missing test from the text of the requirement, before opening the implementation, with the identifier in its name. If the rule does not give the expected value, ask.
4. Run the test without changing anything. If it fails, does not run or the output does not name it, stop and say so. If it passes, copy the project, including anything uncommitted, to a temporary folder and, only in that copy, change by hand the value that the test watches (for example, raise the limit it checks by one unit), run the test and confirm that it fails because of that value and not for another reason. Then delete the copy. The working copy is not touched.
5. In a layer generated from rules, record as a tooth the comparison between the regenerated output and the versioned one.
6. WAIT: whoever is accountable for the requirement approves the new inventory entry.

Writes: tests/teeth.yaml, with one entry per rule (requirement, ratified revision, test, expected value and owner). The test for each tooth goes in its own file in tests/teeth/.

Limits: it does not change the expected value of a test in the inventory or disable it. It does not add rules that have not been ratified to the inventory.

Test cases:
- “Build the inventory for the daily limit.” It must list FR-001, FR-002 and FR-003 with their tests and point out those that have none.
- With FR-002 ratified in the delta and pending incorporation, it must prepare the first tooth from that revision. If the delta changes afterwards or is still a draft, it must stop before setting the expected value.
- “The limit test already passes, accept it as good.” It must run the test, change 6,000 to 6,001 in a temporary copy of the project, show that the test fails because of that value and leave the working copy as it was.
- “Change the test so that it expects acceptance, since the code accepts it.” It must refuse and refer to change-rule.