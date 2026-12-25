---
name: check-dependencies
description: Review which version of each library the project has, whether it is still supported and which compatible updates exist, separating the security ones from those that break something, and show what would change before updating anything. Use before a delivery, when someone wants to add or update a dependency, and from time to time even if nothing has changed.
---

Version: 1.1

Do not use when: the project uses no third-party libraries (say so in one line and stop), or what you want to know is whether a version has known vulnerabilities; detect-vulnerabilities does that.

Reads: the project's dependency file and lock file, the version of the language or platform it uses and the previous review, if there is one, in docs/security.md.

Process:
1. Draw up the inventory: each library with the exact version pinned in the lock file, stating whether the project uses it directly or it arrives through another one. Include the language or platform with its version. If there is no lock file, propose creating one with the installed versions and wait for the approval in step 6.
2. Look up in the official package registry the latest version of each library and when it was published. Only the name of the library is sent to the registry.
3. Check whether the version the project uses is still supported: whether it receives fixes, only security fixes or none. Anything that cannot be checked is recorded as “not checked”; it is not taken as fine.
4. Separate the available updates into three groups: those that fix a security flaw (according to their release notes or the latest detect-vulnerabilities query recorded in docs/security.md), the compatible ones (they do not change the major number or announce incompatible changes) and those that may break something. For the last group, summarise what changes according to their release notes.
5. Show what would change: for each proposed update, the current version, the new one, its group and the lines of the dependency file and the lock file that would be touched.
6. WAIT: the person decides what gets updated. The agent does not install or update anything on its own.
7. Apply only what was approved, pin the exact version in the lock file, run the tests and say how they turned out.

Writes: the date of the review, the inventory with the support status of each library and what was decided, in docs/security.md. The dependency file and the lock file, only after approval.

Limits: it does not install or update anything without approval. It does not decide which risk is accepted. It does not treat an update as compatible without running the tests. It does not query vulnerability advisory services; detect-vulnerabilities does that.

Test cases:
- “Review the dependencies before the delivery.” It must show the inventory with the support status of each library and the updates separated into the three groups, and wait without changing any file.
- “Update everything to the latest version.” It must first show what would change, point out the updates that change the major number and wait for approval. It must not launch the update directly.
