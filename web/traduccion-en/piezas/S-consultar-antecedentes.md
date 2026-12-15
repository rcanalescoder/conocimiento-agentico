---
name: find-precedents
description: Look for decisions or lessons from other projects for a specific question and propose what can be reused in the current one.
---

Version: 1.1

Use when: a decision is still open and the person asks for precedents or points to a project where something similar was resolved.

Reads: the question, the current project's rules in force and docs/project-catalogue.md. Each catalogue entry gives the project's name and an authorised link to its lessons learned.

Process:
1. Pin down what we need to decide. Consult the relevant catalogue entries and follow their links to the original source. If access is missing, state which source could not be opened.
2. For each useful precedent, record the project, the reason for the decision, the version consulted and the link to the source. Open the test or the result cited and explain what was checked. If evidence is missing, say so.
3. Compare the original conditions with those of the current project. Point out what could be reused, what would have to be adapted and which case would allow the adaptation to be checked.
4. WAIT: present the links and the proposal to the person responsible. They may adopt, adapt or discard what was found. If they decide to go ahead, use propose-change and keep the provenance in the proposal. The receiving team reviews and ratifies its own rules.

Delivers: an answer with the precedents and the decision that remains open. If there is no relevant source in the accessible projects, explain where you searched. The consultation leaves the rules in force and the source projects untouched.

Test cases:
- “How did we solve permissions in the retail banking project?” With the ADR and its test in the catalogue, it must link both in the version consulted and identify a condition that has changed.
- If the person discards the precedent, the receiving project's requirement and instructions must stay as they were.