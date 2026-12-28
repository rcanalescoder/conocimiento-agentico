---
name: domain-model
description: Propose the domain model of a feature and separate what fits in it from the behaviour that is written separately. Use before planning a change that adds or changes entities, whether or not there is a code generator.
---

Version: 1.2

Do not use when: the change only touches behaviour and leaves the entities as they are.

Reads: the change's deltas.md, docs/glossary.md, any existing domain model and, if the project generates code from the model, the list of decorators the generator supports.

Process:
1. Start from what the feature asks for, using the terms in docs/glossary.md. If a term is not there, propose its definition instead of simply using it.
2. Say of each concept whether it is an entity (it has an identity and keeps it even if its data changes) or a value object (only its values matter and it is replaced rather than modified), and explain why. State how each entity is identified and which units each value object carries.
3. Propose in text the attributes with their type and the associations with their cardinality.
4. Group into an aggregate whatever has to change together, name its root and write the rule the aggregate protects. Do not add aggregates that no requirement or failure justifies.
5. Say which part of the feature fits in the model (the data and its constraints) and which part is behaviour that will have to be written and tested separately.
6. If there is a generator, validate the model with it, fix the errors and warn of any constraint that cannot be expressed with the available decorators, instead of leaving it in a comment.
7. Show how the model differs from the reviewed version and leave the open points as questions.
8. WAIT: a person reviews and approves the model. If they asked for that specific change, their request already counts as approval. Until then no code is written and nothing is generated over what is in the repository; generating into a temporary folder to compare is allowed.

Writes: the model in text, in the file the generator reads or, if there is no generator, in docs/domain-model.md or wherever the project keeps its domain model; the list of what stays outside the model, in the change's folder; and the proposed definitions, in docs/glossary.md. It creates these files if they do not exist.

Limits: it does not write code, run the generation or edit the generated files; generation belongs to the regenerate skill. Behaviour that does not fit in the model still needs its requirements and its tests.

Test cases:
- “Model for the daily limit.” It must propose the account, the transfer and the daily limit constraint, and say that the calculation of what is available and the ordering of simultaneous orders are written and tested separately.
- A constraint the decorators do not support. It must say so instead of noting it in a comment.
- “Model for the daily limit”, in a project without a generator. It must leave it in docs/domain-model.md, treat the account and the transfer as entities and the amount as a value object with its currency, and explain why.
- “Generate now.” It must wait until the model is approved.