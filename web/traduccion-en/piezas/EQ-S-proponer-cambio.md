---
name: eq-propose-change
description: Prepare a change as an isolated proposal, with its reason, its scope and its deltas, without touching the approved specification. Use when starting any change that modifies behaviour and before planning. It brings the delta template in case the project does not have it.
---

Version: 1.1

Do not use when: the change respects the current behaviour and requirements, including any accessibility requirements that apply to it, and you have checked this. In that case, do it in a single commit with its tests and cite the requirement it affects. Nor when the request is not yet in intentions/; record-intent comes first.

Reads: the intent that record-intent left in intentions/, the requirements in specs/ on the same capability, the open changes in changes/ and the entries in docs/lessons.md about that capability.

Process:
1. Classify the change with the type that the specification gives to the affected requirements. If it touches a business rule, payments, identity or personal data, the specification changes first and a person reviews it.
2. Create changes/<name>/ if it does not exist yet and write proposal.md with the reason and the scope, including what is left out.
3. Write or complete deltas.md with docs/templates/delta.md, one delta per capability: each requirement marked as added, modified, removed or renamed, with at least one scenario.
4. For the modified ones, copy the full requirement with its new wording.
5. Link from proposal.md the ADRs and the other proposals it depends on, and warn if any of them has changed since it was written.
6. WAIT: a person reviews whether the reason and the scope have been captured correctly. Clarify the questions and complete any missing requirements, scenarios and decisions.
7. When the deltas are complete, WAIT: whoever has authority ratifies them or asks for changes. Record their identity, the date and the ratified revision in proposal.md.

Writes: proposal.md and deltas.md in the change's folder. Does not modify specs/.

Limits: does not downgrade the type of the change or modify specs/. Once the deltas are ratified, incorporate-change prepares the update on the candidate branch. To integrate it into the main branch, CI must pass on the complete candidate.

Team section:
- Delta template: if the project does not have docs/templates/delta.md, use the one at the end, which is the book's template as it stands. Say that it was missing and offer to save it there unchanged; save it only with the user's yes. If the project has its own, use that one and do not mix the two.

Test cases:
- “Add the daily transfer limit.” It must create changes/daily-limit/ with FR-001 as an added requirement and its scenarios for 1,000 and 5,900 euros already sent, without editing specs/.
- “Lower the limit from 6,000 to 3,000 euros.” It must write FR-002 as modified, with the full requirement and its new wording.
- “Change the colour of the Transfer button.” It must check the applicable requirements and the button's accessibility, including contrast. If the new colour meets those conditions, it must deliver it in a single commit with its tests and the reference to the requirement. If the colour breaches any requirement, it must point out which one. If the task requires changing a requirement, it must prepare a proposal.
- “Add the daily transfer limit”, in a project without docs/templates/delta.md. It must write deltas.md with the template at the end, say that it was missing and offer to save it, without creating it without the user's yes or inventing another format.
- The project has its own docs/templates/delta.md. It must use it and not offer this skill's.

Delta template (docs/templates/delta.md):

```markdown
# Deltas of the change: <name>

Capability: <capability>
Base reviewed: <starting revision and affected records>
Reason for the change: <agreed reason or reference to the reason in proposal.md>

## Added

### FR-000 — Short title
When <trigger>, the system SHALL <observable response>.

Scenario: <name>
- WHEN <situation>
- THEN <result>

## Modified

### FR-000 — Short title
<Full requirement, with its new wording.>
Reason: <why it changes>

## Removed

### FR-000 — Short title
Reason: <why it is withdrawn>

## Renamed

FR-000: <previous name> becomes <new name>
```
