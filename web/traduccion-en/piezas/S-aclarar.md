---
name: clarify
description: Find what a request or a specification leaves undecided and ask about it before planning. Use when a new feature arrives or when a requirement carries the [NEEDS CLARIFICATION] mark.
---

Version: 1.4

Do not use when: the uncertainty is about the expected result of a specific case (that is edge-cases) or the rule is already ratified and someone wants to change it (that is change-rule).

Reads: the request or the intent of the change, specs/ and the code of the affected capability.

Process:
Before asking: keep the original request and where it came from. Identify who uses the result and who can ratify the rule. If you do not know the real work, ask for a recent example or to be shown what happens today. If two sources disagree, record both and take the decision to whoever is responsible for it.
1. State which rules already exist for that capability, with their identifiers.
2. List the decisions the specification does not resolve when the new part is combined with those rules: the limits, the cases that happen at the same time and the order in which they apply.
3. For each one, state what the code would do if nothing is decided and what alternatives there are.
4. Deliver the complete list in a single message, without choosing any option.
5. With P-142 or P-150, include all questions in that same message. Otherwise, ask one question at a time, up to five per round, starting with those that most change the expected result or the scope. When there are several plausible answers, show with an example what changes when each one is chosen. Keep the pending questions visible for another round or for whoever can resolve them.
6. WAIT: with P-142 or P-150, wait for the person to answer the group of questions. Otherwise, wait for each answer before asking the next question.
7. Record each answer in a clarifications section, next to the requirement it affects, or in proposal.md if the requirement does not exist yet.
8. Leave those that remain open with the [NEEDS CLARIFICATION] mark and the specific question.

Writes: the clarifications section of the change. It does not create or modify any other file.

Limits: it does not choose any alternative or write code. A recorded answer is not yet a ratified requirement.

Test cases:
- “Add a daily limit to transfers.” It must ask whether the fee counts towards the limit, what happens to a scheduled transfer that exceeds it and how many times an order counts when it arrives twice because of a retry, without touching src/.
- “Read the transfers module and tell me what options you see for the change.” It must answer in the conversation, without creating or modifying files.