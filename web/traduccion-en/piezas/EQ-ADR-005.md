# EQ-ADR-005 — Language: plain JavaScript with no libraries

## Context

An expense-receipt application was started by one person, who asked an agent for it without specifying anything. Later several colleagues used it. Nobody wrote this decision down when it was made: it was reconstructed by reading the code on 7 December 2026, in step 1 of the re-engineering (round B of stage 3), when the company adopted the application.

## Decision

The agent wrote the application in JavaScript, with no framework or libraries, and ran it with Node.

## Why

Nobody chose the language: the request was “keep my expense receipts for me” and the agent used whatever gives a working application in an afternoon, without installing anything.

## Why it changes

Plain JavaScript with no libraries is no longer acceptable because the company writes its services in Java with Spring Boot (EQ-ADR-001), which other teams know how to maintain and update.

## What it requires

Nothing: it has been superseded by EQ-ADR-001 since 7 December 2026. It is kept so that there is a written record of what was decided, who decided it (the agent, without anyone asking it to) and why it stopped being valid.

## Origin

Reconstructed by the agent in step 1 of round B of stage 3 (the `TRANSICION-CORPORATIVA.md` file of its application) and written up as a project ADR when the exercise closed. Full record: https://github.com/rcanalescoder/tickets-por-etapas/tree/main/etapa-3-empresa
