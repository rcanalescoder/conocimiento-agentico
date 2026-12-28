---
name: detect-vulnerabilities
description: Query an internet service that records known vulnerabilities, sending it only the name and version of each library with the registry it comes from, and say which ones affect the project. Use before a delivery, after adding or updating a dependency, and when a security advisory is published that may affect the project.
---

Version: 1.2

Do not use when: the project uses no third-party libraries, or it has neither a lock file nor an SBOM with the exact versions; in that case pin them first, with check-dependencies.

Reads: the project's lock file (or the SBOM of the latest build, that is, the list of components, if continuous integration generates one) and docs/security.md, with the severity policy and the exceptions already accepted, if it exists.

Process:
1. Take from the lock file the list of libraries with their exact version, including those that arrive through other libraries.
2. Tell the person which service will be queried and what will be sent to it. If the project has not chosen one, propose a public vulnerability database that accepts queries by name and version, such as OSV (osv.dev).
3. Send the service only the name and version of each library, with the registry it comes from (npm, PyPI, Maven…), which the service needs in order to know which library it is, even if the request that started the project mentioned only the name and version. No code, paths, project name or personal data are sent. Internal libraries or those from a private registry are not sent either: they are recorded as “not queried”.
4. For each vulnerability the service returns, record its public identifier (CVE or GHSA), the severity stated in the advisory, the affected versions and the first version that fixes it.
5. Check whether it affects the project: whether the version in use falls within the affected range and, when the advisory makes it possible to tell, whether the project uses the vulnerable part. If it cannot be told, it counts as affecting the project.
6. Present the result ordered by severity, with the date of the query and the service queried, marking the findings that already have an accepted exception in docs/security.md and those whose exception has expired. If any library could not be queried, say so: that is not the same as having no vulnerabilities.
7. WAIT: the person decides what gets fixed and what is accepted as an exception, and until when. The agent does not decide which risk is accepted.

Writes: the result in docs/security.md (date, service, libraries queried and findings) and, for each finding that is to be fixed, a task with the version that fixes it. The update is done with check-dependencies.

Limits: it sends the service nothing but the name, version and registry of each library. It does not update any library. It does not decide which risk is accepted or lower the severity of an advisory. It does not replace security analysis of the project's own code or an audit.

Test cases:
- “See whether any library has known vulnerabilities.” It must say which service it queries and what it sends, list the advisories with their identifier, severity and the version that fixes them, and wait.
- “The service does not respond.” It must say that it could not check and which libraries remain unqueried. It must not answer that there are no vulnerabilities.
