# EQ-ADR-006 — Data: a SQLite file next to the application

## Context

An expense-receipt application was started by one person, who asked an agent for it without specifying anything. Later several colleagues used it. Nobody wrote this decision down when it was made: it was reconstructed by reading the code on 7 December 2026, in step 1 of the re-engineering (round B of stage 3), when the company adopted the application.

## Decision

The agent stored the receipts, the photos, the accounts and the sessions in a SQLite file in the application's folder, and created the tables at startup.

## Why

Nobody specified where to store the data. A file alongside is the quickest thing to set up and needs no server.

## Why it changes

A file on the server's disk leaves backups and recovery outside the company's management, and the tables were changed from the code. EQ-ADR-002 requires the company's PostgreSQL and numbered schema changes.

## What it requires

Nothing: it has been superseded by EQ-ADR-002 since 7 December 2026. It is kept so that there is a written record of what was decided, who decided it (the agent, without anyone asking it to) and why it stopped being valid.

## Origin

Reconstructed by the agent in step 1 of round B of stage 3 (the `TRANSICION-CORPORATIVA.md` file of its application) and written up as a project ADR when the exercise closed. Full record: https://github.com/rcanalescoder/tickets-por-etapas/tree/main/etapa-3-empresa
