# EQ-ADR-007 — Identity: the application's own accounts and passwords

## Context

An expense-receipt application was started by one person, who asked an agent for it without specifying anything. Later several colleagues used it. Nobody wrote this decision down when it was made: it was reconstructed by reading the code on 7 December 2026, in step 1 of the re-engineering (round B of stage 3), when the company adopted the application.

## Decision

When several colleagues used it, the agent added accounts with passwords stored in the application itself, with a person in charge who created and removed them.

## Why

The request was “each person signs in with their own username and password”. The agent solved it inside the application, which is what the request described.

## Why it changes

With the application's own accounts, removing someone at company level does not carry through to the application, and the application holds passwords. EQ-ADR-003 requires signing in with the corporate account and taking permissions from its roles.

## What it requires

Nothing: it has been superseded by EQ-ADR-003 since 7 December 2026. It is kept so that there is a written record of what was decided, who decided it (the agent, without anyone asking it to) and why it stopped being valid.

## Origin

Reconstructed by the agent in step 1 of round B of stage 3 (the `TRANSICION-CORPORATIVA.md` file of its application) and written up as a project ADR when the exercise closed. Full record: https://github.com/rcanalescoder/tickets-por-etapas/tree/main/etapa-3-empresa
