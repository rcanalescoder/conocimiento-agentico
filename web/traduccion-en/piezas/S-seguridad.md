---
name: security
description: Go through a change with the security risk catalogue the project has chosen and turn each risk that applies into a requirement with its test. Use when the change's requirements have been drafted and whenever the change touches personal data, input that comes from outside, permissions or dependencies.
---

Version: 1.1

Do not use when: the project has not yet chosen a catalogue (it is decided first and recorded in docs/security.md) or the change touches neither behaviour nor dependencies.

Reads: the change's deltas.md, docs/security.md, docs/constitution.md and the code of the affected capability.

Process:
1. Open docs/security.md and check which catalogue the project follows: OWASP Top 10 or an ASVS level, with its edition.
2. Go through the categories one by one and check which ones apply to the change. Note the specific reason for each one ruled out. If information is missing to decide on a category, leave it pending and state what remains to be checked.
3. For each category that applies, describe an abuse case: what someone who wants to do harm would try, with what input, and what should happen.
4. Turn each abuse case into a requirement with an identifier and into a case with its expected result, like the other requirements of the change.
5. Check that the CI runs static analysis with security rules, dependency review and secret scanning. If any of them is missing, note it as a task of the change.
6. Review the open findings from those tools against the policy in docs/security.md: which ones block, which ones are accepted as an exception, with date and owner, and which ones are false positives already reviewed.
7. WAIT: the person decides which exceptions they accept. The agent does not accept any on its own.

Writes: the security requirements in deltas.md, their cases in cases/ and the change's row in docs/security.md.

Limits: does not replace an audit or a penetration test. Does not treat a category as covered without a requirement and a test. Does not change the severity policy.

Test cases:
- “The transfer form stores the reference the customer types.” It must propose the case of a reference that contains HTML markup and require it to be displayed as text.
- “The daily limit calculation does not read external data or add dependencies.” It must review the catalogue category by category and justify each one ruled out. If it detects an applicable risk, it must turn it into a requirement with its test. If it lacks data to decide, it must state what remains to be checked.