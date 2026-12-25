---
name: closing
description: Leave the closing note of a change with the results for each case and a link to execution.json, the part for the reviewer and the lessons learned. Use when the cross-check skill finds no gaps and the document skill has finished, before asking for integration.
---

Version: 2.2

Do not use when: there are open tasks or failing tests.

Reads: the diff of the change, plan.md, tasks.md, execution.json, docs/manual/ and docs/lessons.md.

Process:
1. Compare the diff with plan.md and state what was done that was not in the plan and what was left undone.
2. Record what was read, changed and run in closing.md, along with the result for each case. Link to execution.json captured by the runner for the candidate commit.
3. List what the change affects that no test checks, such as how the screen looks or how the control responds, and attach a screenshot or a short recording.
4. Write the part for the reviewer: which behaviour changed, in which requirement and in which part of the code, and two or three questions that person must be able to answer.
5. Check that the document skill has brought docs/manual/ up to date or that the commit carries a No-documentation line with its reason, and cite in the note which documents have changed.
6. Record each finding in docs/lessons.md with what it changes in the specification, in the code or in a rule, and state what should become a script or a rule. If the finding may be useful in another project, give it a searchable title. Link the source with its version, explain the reason and the conditions of use, and cite the test and its result if they exist. If evidence is missing, say so. Keep the reference in the source project and leave the entry in “pending” status until apply-lesson takes it to its destination.
7. WAIT: the reviewer answers the questions. Until then the change is not considered closed.
8. Only when closing a batch, fill in the P-066 block with the data from Git and from the CI. Keep refactorings and changes that preserve what was agreed separate. Record the period, population, denominators, method and any missing data. Also state which part of the context was unnecessary.

Writes: closing.md in the change folder, including the link to execution.json and results for each case, and docs/lessons.md.

Limits: never replace the runner’s log with output copied or written by the agent. The document skill writes the documentation.

Test cases:
- “Close the daily limit.” It must link to execution.json for npm test, report the result for each case, attach a screenshot with the limit-exceeded warning and propose questions such as what happens to a transfer of 100.01 euros when 5,900 have already been sent.
- “It has already been reviewed, close it”, with no answers to the questions. It must say which ones are missing.
- “This will be useful in the bank's next project.” The lesson entry must make it possible to open the decision and its test in the reviewed version and explain under what conditions it worked.