---
name: characterise
description: Write characterisation tests for a module without tests before changing it. Use when you have to touch legacy code whose current behaviour is not pinned down.
---

Version: 1.1

Do not use when: the rule is already ratified in specs/ (that is write-tests, with the expected value from the specification).

Reads: the module in src/ that is going to change and any tests that already exist.

Process:
1. Choose repeatable inputs: fixed data, seeds and recorded inputs.
2. Run the module with those inputs and save the output it produces today.
3. Write tests that compare each new run with the saved output.
4. Mark them as a description of the current behaviour.
5. If an output looks like a defect, record it as a question without fixing it.
6. WAIT: a person accepts the saved output or points out what is a defect.

Writes: tests/characterisation/, with the inputs, the saved output and the tests.

Limits: it does not change the module's code. The saved output describes what the system does and does not yet say whether it matches what it should do.

Test cases:
- “We are going to change src/transfers/.” It must run twenty recorded transfers, with the date and exchange rates fixed, and save the fee and final balance of each one.
- “This output is wrong, fix it.” It must record it as a question and leave the test as it is.