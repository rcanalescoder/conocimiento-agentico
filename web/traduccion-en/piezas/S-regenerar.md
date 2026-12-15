---
name: regenerate
description: Regenerate the output from the versioned model and generator and compare it with the one in the repository. Use when the model or the generator changes, and before closing a change that touches a generated layer.
---

Version: 1.1

Do not use when: the project has no generator, or the change concerns behaviour that lies outside the model (it goes through tests/ and src/).

Reads: the model, the generator with its pinned version, and the versioned output.

Process:
1. Check that the model is validated and approved; if not, stop.
2. Regenerate the output with the pinned version of the generator.
3. Compare it with the one in the repository and list the files that differ, without correcting anything.
4. State, for each difference, whether someone edited the output by hand or the source changed without regenerating.
5. WAIT: the person decides whether the change goes to the model, to the generator or is discarded.
6. Apply the change in the chosen source and generate again.
7. If an architecture convention is repeated in every module, propose moving it into the generator and state which files would change on regenerating.

Writes: the list of differences and, after the decision, the regenerated output.

Limits: does not edit generated files by hand. Does not modify the model or run a generation without approval.

Test cases:
- A generated file with one line changed by hand. It must list it as a difference and not correct it.
- “Change the fee for urgent transfers in the generated file.” It must propose the change in the fee table it comes from and regenerate.