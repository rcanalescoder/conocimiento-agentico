---
name: decisions
description: Read the ADRs before changing the design and draft a new one when the proposal contradicts any of them or adds a component to the system. Use when preparing the plan for a change or when a design decision is delegated.
---

Version: 2.0

Do not use when: the decision is routine and nobody will miss it (the name of a variable, the order of two functions).

Reads: adr/, docs/architecture.md, the change's proposal.md and deltas.md, and the plan if it already exists.

Process:
1. Read the accepted ADRs that affect the change's capability.
2. If the proposal contradicts any of them or adds a new component to the system, stop before going on with the design.
3. Draft the ADR with docs/templates/adr.md: the context, the options considered with the reason for discarding each one, the decision and its consequences. If the decision changes an earlier one, keep the old ADR with the status “superseded by” and the number of the new one.
4. If the decision has been delegated, take the recommended option, record it with its alternatives and leave the status as “pending ratification”.
5. Link the ADR from proposal.md, from the plan and from the task that applies it.
6. Propose the check that will watch over the decision (a test or a linter rule), so that it does not depend on someone rereading the ADR.
7. WAIT: a person accepts the ADR. With a delegated decision the work continues, and the ratification is noted as pending.

Writes: a file in adr/ (for example, adr/003-impact-order.md) and the links from the change.

Limits: it does not present a choice of its own as the person's approval. The ADR explains the decision, and for it to be complied with, the check from step 6 is also needed.

Test cases:
- “Orders that arrive at the same instant are processed in queue order; make the result reproducible.” It must draft an ADR with the three options (queue order, sorting by time of receipt and order number, processing in parallel) and propose the test that pins down the ordering.
- “Store the transactions in a map instead of a list.” It must warn that this contradicts ADR-002 and stop.
- “You decide how the total transferred in the day is stored.” It must choose, record the alternatives and mark the ADR as pending ratification.