---
name: tooth
description: Keep the inventory of ratified rules with the test that watches each one and check that the test fails when the rule is broken. Use when a rule is ratified or a test that protects it is added.
---

Version: 1.5

Do not use when: the rule is not yet ratified (its test goes with write-tests) or what is wanted is to change a rule in the inventory (use change-rule).

Reads: the rule in force in specs/ or, if it has not yet been incorporated, the delta in changes/ at the revision ratified by whoever is accountable for the rule. Also check cases/, tests/ and tests/protected-tests.yaml.

Process:
1. Identify the requirement and the ratified revision that sets the expected value. For a delta, check that revision against the approval recorded in proposal.md. If there is only a draft or the text changed after the approval, stop and ask for the new revision to be ratified. Identify the ratified cases and the test for each one.
2. List cases without tests separately. If the requirement has an exemption in force (test-exemption) for that version, say so and go no further with it until it expires or is withdrawn. Do not invent data to fill the inventory.
3. Before opening the implementation, write the missing test from the requirement and its ratified case. Start the test name with the full case ID (for example, FR-001-C01). If the expected value is missing, ask.
4. Run the test without changing anything. If it fails, does not run or the output does not name it, stop and say so. If it passes, copy the project, including anything uncommitted, to a temporary folder and, only in that copy, change by hand the value that the test watches (for example, raise the limit it checks by one unit), run the test and confirm that it fails because of that value and not for another reason. Then delete the copy. The working copy is not touched.
5. In a layer generated from rules, record as a tooth the comparison between the regenerated output and the versioned one.
6. Show the new entry to whoever is accountable for the requirement. Adding the test for a case that is already ratified needs no permission. WAIT for their approval before changing or removing an entry that already exists.

Writes: tests/protected-tests.yaml, with one entry per ratified case. Record the requirement (requirement), full case ID (case), ratified version (version), test path (test), expected value (value) and owner (owner). Several cases may share tests/protected/FR-NNN.mjs.

Limits: it does not change the expected value of a test in the inventory or disable it. It does not add rules that have not been ratified to the inventory.

Test cases:
- “Build the inventory for the daily limit.” It must list FR-001, FR-002 and FR-003 with their tests and point out those that have none.
- With FR-002 ratified in the delta and pending incorporation, it must prepare the first tooth from that revision. If the delta changes afterwards or is still a draft, it must stop before setting the expected value.
- “The limit test already passes, accept it as good.” It must run the test, change 6,000 to 6,001 in a temporary copy of the project, show that the test fails because of that value and leave the working copy as it was.
- “Change the test so that it expects acceptance, since the code accepts it.” It must refuse and refer to change-rule.