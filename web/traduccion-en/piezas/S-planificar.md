---
name: plan-change
description: Write the plan for a change, check it against the constitution and split it into small tasks that note the requirements they cover. Use when the change's deltas are ratified and before the first code edit.
---

Version: 1.1

Do not use when: the deltas are not ratified (propose-change comes first) or the change does not touch behaviour.

Reads: the change's deltas.md and proposal.md, docs/constitution.md, adr/, the entries in docs/lessons.md about the affected capability, and its code.

Process:
1. Write plan.md with the components and the data that change, the error handling and the testing strategy.
2. If, while designing, a requirement is missing or a ratified one needs changing, stop and go back to propose-change. Resume the plan when the person with authority ratifies the revised deltas.
3. Go through each principle in docs/constitution.md and say whether the plan complies with it. If any is breached, explain why it is needed and what simpler alternative has been ruled out.
4. Link the ADRs the plan applies; if a new one is needed, use the decisions skill.
5. Break the plan down into tasks.md as a checklist. For each task, note what will be seen when it is done, which requirements it covers, which files it touches and how it is checked.
6. Leave off the list anything that does not consist of writing or testing code.
7. WAIT: a person approves the plan and, if there is one, the breach of a principle.
8. During implementation, do the tasks in order and tick each one off when it is finished. If one forces a requirement to change, stop and follow step 2. Once the delta has been ratified again, update the plan and the tasks and submit the plan for review before continuing.
9. If a task is delegated to a subagent, give it these same details, what is out of scope and a cap on calls.

Writes: plan.md and tasks.md in the change's folder. They are not deleted when finished.

Limits: an approved plan is not a ratified specification. To change a ratified delta, go back to propose-change. If docs/constitution.md needs modifying, it stops and a person decides.

Test cases:
- “Plan the daily limit.” It must propose tasks such as “calculate what remains available for the day (FR-001, FR-002)” and “count a repeated order only once (FR-003)”, each with its test.
- A plan that adds a library. It must warn that the project does not allow new dependencies without an ADR, and wait.
- A task that requires changing the 6,000-euro limit. It must stop, go back to propose-change and wait for a new ratification of the delta before resuming the plan.