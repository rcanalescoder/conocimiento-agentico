---
name: cross-check
description: Compare a change's artefacts with what has been implemented and say what is missing or what is extra, without modifying anything. Use when the tasks are marked as done and before asking for the review.
---

Version: 1.1

Do not use when: there are still open tasks in tasks.md, or what is wanted is to fix a gap that is already known.

Reads: the change's deltas.md, plan.md and tasks.md, docs/constitution.md, docs/glossary.md, src/ and tests/.

Process:
1. Check the form first: that each requirement in the delta has an identifier and at least one scenario, and that each task notes the requirements it covers.
2. Cross-check requirements and tasks, and say which requirement has no task and which task does not correspond to any requirement.
3. Cross-check requirements and implementation, and say which requirement has neither code nor test and which code does not correspond to any requirement.
4. Point out the terms that are used with two meanings and anything that contradicts the constitution.
5. Deliver the list ordered by severity, with the form errors kept separate from the content decisions that are left to the person.

Writes: nothing in the repository. The list is delivered in the conversation and the closing skill picks it up in the note.

Limits: it does not modify any file or fix what it finds. It is an assisted review: a list with no gaps does not prove that the behaviour is correct; the tests provide evidence about the cases and properties they check, and the person responsible reviews whether they match what was agreed.

Test cases:
- A change in which tasks.md does not mention FR-003. It must say that FR-003 has no task.
- A change in which src/ includes an exception to the limit for accounts belonging to the same holder that no requirement asks for. It must flag it as code without a requirement and not delete it.
- “While you're at it, fix it.” It must reply that it does not fix things and say which skill applies.