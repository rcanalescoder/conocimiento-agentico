---
name: record-intent
description: Write down who is requesting a change, in what words, where the request comes from and what problem it aims to solve, before proposing anything. Use when a new request, an incident, a support complaint or a usage data point arrives that could end up as a change.
---

Version: 1.1

Do not use when: the request already has its file in intentions/ (continue with propose-change), it clarifies a change that is already open (record it in the ‘Clarifications’ section of its proposal.md) or it is a question that will not change the product.

Reads: the request as it arrived (the message, the incident, the support complaint or the usage measurement), intentions/ and the open changes in changes/.

Process:
1. Copy the request in the words of the person who made it, first removing keys and any data that identifies someone, and mark where it has been cut. Note which role or department is requesting it, when and through which channel it arrived. If it comes from what is observed in real use (a failure in production, a metric, a support request), note the data point, its date and where it can be consulted.
2. Write in one or two sentences what problem the person wants to solve and how they would know it is solved. If it cannot be deduced from their words, ask instead of assuming it.
3. Search intentions/ and changes/ for anything similar already requested and link to it.
4. State which door it comes in through: propose-change if it is new behaviour, change-rule if it touches an already ratified rule, or fix-failure if the program breaches a written rule.
5. WAIT: the person confirms that the text says what they meant to request.
6. Save the file in intentions/ with the identifier that corresponds to it.

Writes: intentions/INT-<number>.md.

Limits: does not propose solutions or draft requirements. Does not correct the words of the person requesting. Does not decide whether the change is made.

Test cases:
- “The risk department is asking for a daily limit on transfers.” It must ask who is requesting it and what problem it aims to solve, and not describe how the limit will work.
- “There are three complaints that transfers above the daily limit were accepted.” It must note the three complaints with their dates and send the case to fix-failure if a rule already set that limit, or to propose-change if none exists.