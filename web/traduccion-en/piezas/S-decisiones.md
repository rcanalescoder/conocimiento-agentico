---
name: decisions
description: Read the ADRs before changing the design and draft a new one when the proposal contradicts any of them or adds a component to the system. Use when preparing the plan for a change or when a design decision is delegated.
---

Version: 2.2

Do not use when: the decision is routine and nobody will miss it (the name of a variable, the order of two functions).

Reads: adr/, docs/architecture.md, the change's proposal.md and deltas.md, and the plan if it already exists.

Process:
1. Read the ratified ADRs that affect the change's capability.
2. If the proposal contradicts any of them or adds a new component to the system, stop before going on with the design.
3. Draft the ADR using docs/templates/decision.md with status proposed. Explain the context, the options considered, why each was rejected, the decision and its consequences.
4. If the decision has been delegated, choose the recommended option and record the alternatives. Keep the status proposed.
5. Link the ADR from proposal.md, from the plan and from the task that applies it.
6. Under “How it is checked”, propose a test or linter rule to enforce the decision without anyone having to reread the ADR.
7. WAIT: until a person ratifies the decision, continue only with tasks independent of it. On ratification, set its status to ratified. If it replaces an earlier decision, keep the old ADR with status deprecated and put the new ID in replaced-by.

Writes: adr/ADR-NNN.md (for example, adr/ADR-003.md) and links from the change.

Limits: it does not present a choice of its own as the person's approval. The ADR explains the decision, and for it to be complied with, the check from step 6 is also needed.

Test cases:
- “Orders that arrive at the same instant are processed in queue order; make the result reproducible.” It must draft an ADR with the three options (queue order, sorting by time of receipt and order number, processing in parallel) and propose the test that pins down the ordering.
- “Store the transactions in a map instead of a list.” It must warn that this contradicts ADR-002 and stop.
- “You decide how the total transferred in the day is stored.” It must choose, record the alternatives and leave the ADR with status proposed.