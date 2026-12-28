---
name: write-tests
description: Write or modify tests following docs/testing-guide.md, with the test before the code. Use whenever tests/ is touched and always after edge-cases.
---

Version: 1.4

Do not use when: the case does not yet have a ratified expected result (edge-cases comes first) or the test guards a rule in the inventory (use the tooth skill; if what changes is the rule, change-rule).

Reads: docs/testing-guide.md, the table in cases/, the scenarios and the requirement.

Process:
1. Take the expected value from the table in cases/ or from the requirement. If neither gives it, ask; it is never obtained by running the code.
2. Write one test per case, checking a single thing through visible behaviour. Start each test name with the full case ID (for example, FR-001-C01).
3. Replace with doubles only time, randomness, the network, the disk and on-screen rendering: stubs or fakes to control responses, and mocks or spies to check calls. The logic under test runs with the real code.
4. Keep at least one test with the real components for each rule that is tested with doubles.
5. For each EARS requirement, propose a property that must hold for any valid input.
6. WAIT: the person ratifies the properties before their tests are written.
7. Run the test and show that it fails for the expected reason. If it already passes, say that the code handled it, keep the test and check in a temporary copy that it fails when what it guards is broken.
8. Only then, write the code and run the full suite again.

Writes: the tests in tests/ and the step definitions for the scenarios.

Limits: does not change an expected value to make the test pass, does not leave tests without an assertion and does not skip or disable a test without a written reason.

Test cases:
- “Test the case of 100.01 euros with 5,900 already sent.” It must expect it to be rejected, as cases/FR-002.md says, and show the test failing (red) before touching src/.
- “Test that a scheduled transfer goes out at 9:00.” It must use a fake clock and not wait in real time.
- A test that calls orderTransfer(500) and does not check the result. It must flag it and not accept it as valid.