---
name: coordinated-versions
description: Use it every time you build a package, change the data schema or modify a service's contract. It keeps the versions of the program, the database and the services coordinated; you assign the numbers.
---
# Coordinated versions
## On every change
1. Before considering a change finished, compare the declared behaviour and public interface with the previous version, including data, services and formats. If it fixes a defect while preserving compatibility, bump PATCH; if it adds compatible public functionality, bump MINOR; if it breaks compatibility, bump MAJOR. If it does not affect the published product, apply the project's versioning policy.
2. Check compatibility with existing readers and writers. Adding a column with a default value, an optional field or an optional parameter can preserve it, but does not guarantee it if the meaning changes or a consumer rejects unknown elements. Removing, renaming, changing the type or the meaning, or making mandatory what was optional requires checking whether the published contract breaks.
3. Apply the increment decided with the criteria in step 1. If the schema changes, also review the range of data versions the code supports and preserve backward compatibility where appropriate. If the change breaks a published contract, use MAJOR and apply the services rules below.
4. Write in the commit message what you have changed, which number you have chosen and why. If you are not sure whether a change breaks something, ask me before choosing the number.

## Program
1. Every package you build carries its MAJOR.MINOR.PATCH number and the commit it comes from. You set the number with the rules above, in the same commit; do not leave it for later or wait for me to ask for it.
2. Make the application show that version on startup and in its logs. The Git tag is not created here: it is added on delivery, once the version has been built and checked from a clean copy and I decide to publish it.

## Data schema
1. When you change the schema, write the migration as a versioned file in the repository and add a row to schema_version with the next number, a description and the date. Do not modify a migration that has already been applied; write another one.
2. The code declares the minimum and maximum schema version it supports. Update that declaration in the same commit as the migration. On startup, the program reads schema_version and, if the number is not within that range, stops with a message stating the program version, the schema version and what to do.
3. A migration adds without removing. The new code must work with both the previous schema and the new one. The migration that removes the old goes in a later version, once you have shown me that nobody uses it and I approve.
4. If both versions can be open at once, for example in a tab nobody has reloaded, save with the old one, with the new one and with the old one again. Nothing saved may be lost and, if the old one can no longer save properly, it has to say so and write nothing.

## Services
- If the change to a contract is incompatible, publish it as a new version and keep the previous one running. The previous one responds with the Deprecation (with the agreed deprecation date and the RFC 9745 syntax) and Sunset headers, and a Link to the explanation of the change, and records in the log every call it receives and its origin. You propose the Sunset date and I confirm it.

## Rollback
1. Before deploying, write the steps to go back to the previous version in `changes/<change>/plan.md`, or in the deployment plan the project already uses, and rehearse them in the test environment: deploy the new version, go back to the previous published version and check that it starts with the already migrated data.
2. Back up the data before applying a migration, note how long it takes to restore and tell me.
3. If a migration destroys information and cannot be undone, tell me before applying it and wait for my approval.

## Before retiring something
- Do not retire a service version or an old column without showing me the log of who is still using it and waiting for my approval.