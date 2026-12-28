---
name: release
description: Prepare the release of a version and write down which commit is released, which changes it includes, with which artefact and how to roll back to the previous one, after checking that the commit builds and passes its tests in a clean copy. Use when the changes have been merged into the main branch and someone wants to release a version.
---

Version: 1.4

Do not use when: the change is still on its branch (incorporate-change comes first) or CI has not passed on the commit you want to release.

Reads: the main branch, changes/archive/, docs/releases/, the CI result on the chosen commit and, if there are data changes, what coordinated-versions left behind.

Process:
1. Identify the commit that is going to be released (if it has not been said, ask) and check that CI (continuous integration) passed on that exact commit, not on an earlier one.
2. List the changes included since the previous release, taking them from changes/archive/, with the requirements that each one adds or modifies.
3. Check that the artefact was built by CI from that commit and note its hash. If the project generates an SBOM (the list of components it contains), store it alongside the artefact.
4. Clone the repository into a new folder, outside the working folder, check out that exact commit, install only the dependencies the repository declares, and build the artefact and run the tests there. Compare the hash of the artefact built in the clean copy with the one noted in step 3.
5. If the clean copy does not build, if its tests fail or if the two hashes do not match, do not release. Say what explains it (a file that only exists in the working folder, an uncommitted change, a step that was only done locally) and send the release back to whoever prepared it. Fixing it is not this skill's job: it goes through incorporate-change.
6. State how to roll back: which version is the previous one, which command restores it and what happens to the data. If coordinated-versions has already left those steps written and rehearsed, link to them without copying them. If there are migrations and the steps do not exist yet, follow it before publishing.
7. WAIT: the person decides whether it is released and when.
8. Save the record, with the hash checked in the clean copy, and then tag the version in Git.

Writes: docs/releases/<version>.md and the version tag. If the release is sent back, docs/releases/<version>.md says why and the tag is not created.

Limits: it does not deploy or check the environment where it is installed. It does not release anything without the person's decision. The clean copy is made on the same machine, so it does not uncover differences with the target machine (operating system, installed versions, permissions).

Test cases:
- “Release the version with the daily limit.” It must ask which commit is to be released, check CI on it, build in a clean copy and write the record before tagging.
- “Release what's on my branch.” It must refuse and refer to incorporate-change.
- “Release 2.4.” The project uses a library that someone installed by hand in node_modules and that is not listed in package.json; CI passed because it reuses that folder. It must discover in the clean copy that the build fails, name the library and not release.
