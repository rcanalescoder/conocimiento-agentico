---
name: cross-check
description: Compare a change's artefacts with one another, and with what has been implemented, and say what is missing or what is extra, without modifying anything. Use before programming, once the plan and the tasks are written, and again when the tasks are done, before asking for the review.
---

Version: 1.3

Do not use when: the implementation is half done, with tasks started and not finished, or what is wanted is to fix a gap that is already known.

Reads: the change's deltas.md (or spec.md, if the project uses it), plan.md and tasks.md, docs/constitution.md and docs/glossary.md. Once the tasks are done, also src/ and tests/.

Process:
Before programming, do steps 1, 2, 4 and 5. Once the tasks are done, do them all.
1. Check the form first: that each requirement in the delta has an identifier and at least one scenario, and that each task notes the requirements it covers.
2. Cross-check requirements and tasks, and say which requirement has no task and which task does not correspond to any requirement.
3. Cross-check requirements and implementation, and say which requirement has neither code nor test and which code does not correspond to any requirement.
4. Point out the terms that are used with two meanings and anything that contradicts the constitution.
5. Deliver the list ordered by severity, with the form errors kept separate from the content decisions that are left to the person. For each gap, say which skill fixes it: write-requirements if a requirement is missing or extra, plan-change if a task is missing, if one matches nothing or if code is missing, write-tests if a test is missing and clarify if something has to be decided.

Writes: nothing in the repository. The list is delivered in the conversation and, once the tasks are done, the closing skill picks it up in the note.

Limits: it does not modify any file or fix what it finds. It is an assisted review: a list with no gaps does not prove that the behaviour is correct; the tests provide evidence about the cases and properties they check, and the person responsible reviews whether they match what was agreed.

Test cases:
- A change in which tasks.md does not mention FR-003. It must say that FR-003 has no task.
- A change in which src/ includes an exception to the limit for accounts belonging to the same holder that no requirement asks for. It must flag it as code without a requirement and not delete it.
- A change with its plan and tasks written and none started. It must cross-check the requirements with the tasks and not report as a failure that there is no code yet.
- “While you're at it, fix it.” It must reply that it does not fix things and say which skill applies.