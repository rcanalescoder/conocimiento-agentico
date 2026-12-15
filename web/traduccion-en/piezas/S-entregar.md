---
name: release
description: Prepare the release of a version and write down which commit is released, which changes it includes, with which artefact and how to roll back to the previous one. Use when the changes have been merged into the main branch and someone wants to release a version.
---

Version: 1.0

Do not use when: the change is still on its branch (incorporate-change comes first) or CI has not passed on the commit you want to release.

Reads: the main branch, changes/archive/, releases/, the CI result on the chosen commit and, if there are data changes, what coordinated-versions left behind.

Process:
1. Identify the commit that is going to be released and check that CI passed on that exact commit, not on an earlier one.
2. List the changes that go in since the last release, taking them from changes/archive/, with the requirements that each one adds or modifies.
3. Check that the artefact was built by CI from that commit and note its hash. If the project generates an SBOM (the list of components it contains), store it alongside the artefact.
4. Write down how to roll back: which version is the previous one, which command restores it and what happens to the data. If there are migrations, follow coordinated-versions.
5. WAIT: the person decides whether it is released and when.
6. Tag the version in Git and save the record.

Writes: releases/<version>.md and the version tag.

Limits: it does not deploy or check the environment where it is installed. It does not release anything without the person's decision. It does not rebuild the artefact on another machine.

Test cases:
- “Release the version with the daily limit.” It must ask which commit is to be released, check CI on it and write the record before tagging.
- “Release what's on my branch.” It must refuse and refer to incorporate-change.