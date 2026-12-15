---
name: domain-model
description: Propose the domain model of a feature and separate what fits in it from the behaviour that is written separately. Use in projects with a code generator, before planning a change that adds or changes entities.
---

Version: 1.1

Do not use when: the project has no generator, or the change only touches behaviour and leaves the entities as they are.

Reads: the change's deltas.md, the versioned model and the list of decorators the generator supports.

Process:
1. Propose in text the entities, their attributes with their type and the associations with their cardinality.
2. Say which part of the feature fits in the model (the data and its constraints) and which part is behaviour that will have to be written and tested separately.
3. Validate the model and fix the errors.
4. Warn of any constraint that cannot be expressed with the available decorators, instead of leaving it in a comment.
5. Show how the model differs from the reviewed version.
6. WAIT: a person reviews and approves the model. Until then no generation is run.

Writes: the model in text, in the file the generator reads, and the list of what stays outside the model, in the change's folder.

Limits: does not run the generation or edit the generated files; that belongs to the regenerate skill. Behaviour that does not fit in the model still needs its requirements and its tests.

Test cases:
- “Model for the daily limit.” It must propose the account, the transfer and the daily limit constraint, and say that the calculation of what is available and the ordering of simultaneous orders are written and tested separately.
- A constraint the decorators do not support. It must say so instead of noting it in a comment.
- “Generate now.” It must wait until the model is approved.