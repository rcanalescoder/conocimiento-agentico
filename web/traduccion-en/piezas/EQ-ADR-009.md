# EQ-ADR-009 — Temporary exception: expense approvers outside the token

## Context

In the expense-receipt application, managers have to approve or reject their people's expenses: Ana approves Luis's and Roberto approves Ana's. The company standard EQ-ADR-003 says in its obligation 3.4 that permissions come from the token's roles and not from the application's own list of users. The identity provider does not yet know who each person reports to; Systems says it will not have this until summer 2027.

Jorge Sanz's agent spotted this on its own while preparing the change proposal: a table of managers kept by the application grants permissions, and calling it business data does not remove the conflict with 3.4. It wrote this exception as a draft (ADR-TICKETS-001 in the project) and left the change implemented and tested, but not integrated, until it was approved.

## Decision

Only in the receipt application, and only for obligation 3.4 of EQ-ADR-003, a reporting relationship is temporarily allowed in the corporate PostgreSQL. It is used exclusively to review, and to approve or reject, the receipts of the people directly assigned. Initial assignments: Ana→Luis and Roberto→Ana, after checking their stable corporate identifiers. No self-approval, no delegation and no inheritance between levels. Seeing everyone's expenses does not grant permission to approve them.

The other obligations of EQ-ADR-003 (3.1, 3.2, 3.3 and 3.5) remain in force: corporate sign-in and validation, no local passwords or account creation, and tests of what each role can and cannot do. A local assignment does not enable an account that the provider rejects. EQ-ADR-001, EQ-ADR-002 and EQ-ADR-004 also remain in force.

## Why

Waiting for the provider leaves managers unable to approve until the summer. A local relationship, limited to a single operation, with an owner, a record and an end date, makes it possible to work in the meantime without granting general permissions or writing names into the program.

## What was ruled out

- Waiting for the provider: it complies with the standard, but delays the functionality by months.
- Giving approval permission to whoever has the `all-expenses` role: it widens permissions and does not settle who approves whom.
- Writing the names into the code: it cannot be audited or changed without deploying.

## What it requires

- 9.1 The relationship is consulted only to approve or reject; it grants no other permission.
- 9.2 Changes to assignments are authorised by Roberto Canales Mora and made by a designated operator (Jorge Sanz), with a record of who, when and why. There is no public assignment screen and no way to assign yourself.
- 9.3 Without a current relationship, the application denies the approval or rejection; there are tests of the allowed cases and of the denied ones.
- 9.4 When the expiry date arrives with no approved replacement, the application stops authorising decisions based on local relationships. The receipts, the decisions already taken and their history are kept; nothing is reopened or deleted because of the expiry.
- 9.5 When Systems delivers the relationship in the provider: the assignments are cross-checked, allowed and denied access is tested, the source is switched and the local relationship is removed.

## Expiry

It expires on 30 June 2027 (23:59:59, Europe/Madrid). Review on 1 June 2027, or earlier if Systems delivers the relationship. There is no automatic extension: extending it is a separate exception, with its own reason and date, approved by whoever approves company-level decisions.

## Origin

Exception to EQ-ADR-003 v1.0, obligation 3.4. It comes from the draft `changes/aprobacion-gastos/adr-excepcion-identidad.md` (ADR-TICKETS-001) written by Jorge Sanz's agent in stage 5 of the expense-receipt example, on 7 December 2026. The catalogue administrator turned it into a proposal for the team catalogue; it is approved by Roberto Canales Mora, who can approve company-level decisions.
