# EQ-ADR-004 — Layered structure with tests in each layer

## Context

The receipt application's server is a single file that receives the request, applies the rules and writes to the database. To change one thing you have to read all of it. Another team cannot maintain it safely.

## Decision

The code is organised into three layers: input (HTTP), business rules and data. A layer is a group of code with a single responsibility. Dependencies go in one direction only: the input layer uses the rules and the rules use the data. The rules know nothing about HTTP or SQL.

Each layer has its own tests. The rules, unit tests. The data, integration tests against a real PostgreSQL database. What the user sees, tests from the outside, over HTTP.

## Why

So that another team can maintain it. So that a change in one layer does not break the others without a test saying so.

## What was ruled out

- A single block of code: it is what there is today, and it cannot be changed piece by piece.
- Testing only from the outside: it says that something fails, but not in which layer.
- Testing the data with a simulated in-memory database: it does not detect what PostgreSQL does differently.

## What it requires

- 4.1 The code is split into three layers, each in its own package.
- 4.2 No file in the rules layer imports HTTP or data-access classes.
- 4.3 The input layer does not query the database directly; it goes through the rules.
- 4.4 The rules have unit tests that need neither a server nor a database.
- 4.5 The data layer's tests run against a real PostgreSQL database.
- 4.6 There are HTTP tests of what the application's users see.

## Exceptions

An application that cannot comply with this standard declares it in a project ADR. That ADR states which company ADR it is an exception to, gives the reason and an expiry date, and is approved by whoever can approve company-level decisions. Once the date has passed, the exception is no longer valid.

## Origin

Decided by Roberto Canales Mora on 7 December 2026 for the expense-receipt example. The versions were checked that day.
