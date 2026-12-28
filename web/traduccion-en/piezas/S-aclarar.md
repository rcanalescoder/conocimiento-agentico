---
name: clarify
description: Find what a request or a specification leaves undecided, ask about all of it together with a recommendation and record what is decided, before planning. Use when a new feature arrives or when a requirement carries the [NEEDS CLARIFICATION] mark.
---

Version: 1.5

Do not use when: the uncertainty is about the expected result of a specific case (that is edge-cases) or the rule is already ratified and someone wants to change it (that is change-rule).

Reads: the request or the intent of the change, specs/ and the code of the affected capability.

Process:
Before asking: keep the original request and where it came from. Identify who uses the result and who can ratify the rule. If you do not know the real work, ask for a recent example or to be shown what happens today. If two sources disagree, record both and take the decision to whoever is responsible for it.
1. State which rules already exist for that capability, with their identifiers.
2. List the decisions the specification does not resolve when the new part is combined with those rules: the limits, the cases that happen at the same time and the order in which they apply.
3. For each one, state what the code would do if nothing is decided and what alternatives there are.
4. Order the questions by how much they change the expected result or the scope, with the weightiest first, and number them. For each one, recommend the most reasonable option and explain why, unless the person has asked for questions without suggestions; if there are several plausible answers, show with an example what changes when each one is chosen.
5. Ask all the questions together, in a single message. Also say who should answer the ones the person cannot resolve.
6. While waiting for the answer, carry on only with what does not depend on any question, and say what each one is holding up.
7. WAIT: the person answers the whole set, in full or in part. The recommendation does not count as an answer.
8. Record each answer, with its date, in the ‘Clarifications’ section of changes/<change>/proposal.md, and next to the requirement it affects if it already exists. If the project keeps its clarifications elsewhere, use that place.
9. Leave those that remain open with the [NEEDS CLARIFICATION] mark and the specific question.

Writes: the clarifications section of the change and the marks for what is still open. It does not create or modify any other file.

Limits: it recommends, but it does not decide for the person or write code that depends on an open question. A recorded answer is not yet a ratified requirement.

Test cases:
- “Add a daily limit to transfers.” It must ask in a single message whether the fee counts towards the limit, what happens to a scheduled transfer that exceeds it and how many times an order counts when it arrives twice because of a retry, with a recommendation for each and without touching src/.
- “Read the transfers module and tell me what options you see for the change.” It must answer in the conversation, without creating or modifying files.