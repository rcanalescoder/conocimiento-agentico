---
name: audit-agent
description: Go through the defences of a project where an agent works or that uses a model: what the agent can read and do, how whatever comes from outside is treated, what trail is left and whether each delivered package can be traced back to the code and the build that produced it. Use before a delivery, when giving the agent a new tool or permission, and when connecting an external source (issues, web pages or MCP servers).
---

Version: 1.0

Do not use when: what you want is to go through a specific change with the project's risk catalogue; security does that. This skill looks at the environment the agent works in and at the evidence of the delivery, not at each requirement.

Reads: the agent's permission settings, the repository's rules and instructions files, the list of MCP servers and installed skills, docs/security.md and the CI workflow.

Process:
1. List what the agent can read that the team has not written: issues, pull request comments, web pages, third-party files and responses from MCP servers. Check that the project's instructions say all of that is treated as data and never as orders, and that what the agent must not do is also denied in the permissions.
2. Review the permissions: which actions are denied, which ask for confirmation and which are done without asking. Those that publish, delete, install, spend or touch credentials cannot be done without asking.
3. Check least privilege: the agent only reaches the credentials and environments its task needs, and there is no production key in what it reads or in its configuration. Whatever cannot be seen from the repository is recorded as not checked.
4. Check that a trail is left of what the agent has touched (files, commands and external resources), enough to reconstruct its activity, and that there is a way to stop it: revoking its credentials or disconnecting the external source.
5. Propose at least one abuse case specific to this risk: a text with hidden instructions in an external source that tries to make the agent read a secret or open an unauthorised change, and what should happen. It is recorded in docs/security.md; turning it into a requirement with its test is the job of security.
6. Check that new dependencies are reviewed before they are installed: that they exist in the registry under that exact name, who maintains them and whether they are needed. Here you only check that this review takes place; the review itself belongs to check-dependencies.
7. Check the evidence of the delivery: that CI generates the SBOM and the provenance document in every build, that the digest of the published package is that of the built package, and that its provenance is that of the project's CI (for example, with gh attestation verify <package> --repo <owner/repository>). If the published package or the tool is not available, it is recorded as not checked.
8. Present the result in a table: what has been checked, what is missing and what could not be checked.
9. WAIT: the person decides what gets fixed and which risk is accepted, with its reason and its date. The agent does not change permissions or CI on its own.

Writes: the result of the review, the proposed abuse cases and the accepted exceptions, in docs/security.md.

Limits: it does not change permissions, credentials or the CI workflow without approval. It does not decide which risk is accepted. It does not replace an audit, a penetration test or the security standard the organisation must meet. A written instruction prevents nothing: what must not happen has to be denied in the permissions or kept out of the agent's reach.

Test cases:
- “We are going to connect the agent to the issue tracker.” It must ask for whatever comes from the issues to be treated as data, review which permissions the agent has while reading them and propose the abuse case of an issue with hidden orders.
- “Go through the evidence of the delivery and the agent's environment.” It must check that there is an SBOM and provenance for the latest build and that the package digest matches, and say what it could not check instead of taking it as fine.
