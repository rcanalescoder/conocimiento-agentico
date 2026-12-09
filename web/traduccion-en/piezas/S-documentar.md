---
name: document
description: Bring the project documentation up to date for three readers (whoever uses the program, whoever maintains it and whoever makes decisions without going into the technical detail) based on what the change has actually done. Use when the cross-check skill finds no gaps and before writing the closing note.
---

Version: 1.0

Do not use when: there are open tasks or failing tests, or the change alters nothing a user sees and nothing that whoever maintains the system needs to know; in that case the reason goes in a No-documentation line in the commit.

Reads: the change's diff, proposal.md and deltas.md, the test output and docs/manual/.

Process:
1. Say which of the three readers the change affects and what each one needs to know.
2. Update docs/manual/user-guide.md for whoever uses the program: what they can do now and how, with an example that can be repeated.
3. Update docs/manual/maintenance.md for whoever maintains the system: which modules the change touches, how it is configured, how it is tested and what to look at if it fails.
4. Update docs/manual/summary.md for whoever makes decisions: what the product now offers, who it is useful to and what limits it has, without identifiers or file names.
5. Check each statement against the program or a test. Anything that cannot be checked is not written.
6. WAIT: a person reads the user part as if they did not know about the change and says what they have not understood.

Writes: docs/manual/, in the same commit or on the same branch as the code.

Limits: it does not copy the specification or the working notes. It does not document what the change has not built. It does not decide that a change needs no documentation; it proposes that with its reason and whoever reviews accepts it.

Test cases:
- “Document the daily limit.” It must explain in the user guide what happens when a transfer exceeds the limit, with an example of a day of transactions, and leave the explanation of where to change the limit to the maintenance documentation.
- “Document a refactor that changes nothing visible.” It must propose the No-documentation line with its reason and not touch the user guide.