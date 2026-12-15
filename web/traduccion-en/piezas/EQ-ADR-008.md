# EQ-ADR-008 — Structure: the whole server in one file

## Context

An expense-receipt application was started by one person, who asked an agent for it without specifying anything. Later several colleagues used it. Nobody wrote this decision down when it was made: it was reconstructed by reading the code on 7 December 2026, in step 1 of the re-engineering (round B of stage 3), when the company adopted the application.

## Decision

The agent wrote the server in a single file: HTTP routes, permissions, rules and database queries, all together.

## Why

Nobody asked for a structure. For a small application, one file can be read in full and it works.

## Why it changes

With everything together, no part can be changed or tested without touching the others. EQ-ADR-004 requires three layers (input, rules and data) with tests in each one.

## What it requires

Nothing: it has been superseded by EQ-ADR-004 since 7 December 2026. It is kept so that there is a written record of what was decided, who decided it (the agent, without anyone asking it to) and why it stopped being valid.

## Origin

Reconstructed by the agent in step 1 of round B of stage 3 (the `TRANSICION-CORPORATIVA.md` file of its application) and written up as a project ADR when the exercise closed. Full record: https://github.com/rcanalescoder/tickets-por-etapas/tree/main/etapa-3-empresa
