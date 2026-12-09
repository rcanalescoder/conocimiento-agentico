---
name: verifiable-contracts
description: Write preconditions and postconditions for a function that must not fail and check that they reject wrong implementations. Use with a cap or a calculation with limits whose rule is already ratified.
---

Version: 1.1

Do not use when: the rule is not yet ratified, or the function is not one of the few that must not fail.

Reads: the rule in specs/, its table in cases/ and the function in src/.

Process:
1. Separate what the function takes for granted from what it promises.
2. Translate that into preconditions and postconditions alongside the code.
3. For each promise, propose a wrong implementation that the contract should reject.
4. If the contract accepts any of them, add the missing clause and repeat step 3.
5. WAIT: the person reviews the complete contract.
6. Run the verifier on the reviewed contract.

Writes: the contract alongside the function and the list of wrong implementations that have been tried.

Limits: it does not weaken or remove a clause to make the code pass. The verifier proves the clauses it is given; whether they demand everything we wanted is reviewed by the person.

Test cases:
- “Contract for the daily limit calculation.” It must assume positive amounts and a previous total between 0 and 6,000 euros, and promise that the day's total never exceeds 6,000, that a rejected transfer does not change the balance, that every transfer that would take the total over the limit is rejected and that every transfer that fits within what remains is accepted.
- The same contract without the last clause. It must find the implementation that rejects everything above 3,000 euros in the day and say that a clause is missing.
- “Remove that clause, it doesn't verify.” It must keep it and say which promise would be lost.