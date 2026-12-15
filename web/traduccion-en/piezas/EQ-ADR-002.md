# EQ-ADR-002 — Data: the company's PostgreSQL, with a versioned schema

## Context

The receipt application stores its data in a SQLite file next to the server. The agent decided this without anyone asking it to. If the machine is lost, the file is lost. The company gives each project a PostgreSQL database.

## Decision

The data lives in the PostgreSQL database that the company provides (today, version 19). An application does not store data in local files. Each schema change is a numbered migration that is kept with the code. The connection and its secrets come in through configuration and are not in the code.

A schema migration is a file that describes a change to the tables, for example adding a column. Migrations are applied in order, so every database ends up the same as the others.

## Why

Backups, permissions and recovery are managed in a single place. The file next to the server is lost with the machine. With migrations, the production schema can be rebuilt from the code.

## What was ruled out

- Staying with SQLite: it is a local file, without the company's backups or permissions.
- A JSON file: it does not control concurrent access or allow reliable queries.
- A database of its own for each application: each team would have to manage backups and recovery.

## What it requires

- 2.1 There are no data files in the application's folder or in its image.
- 2.2 The connection points to PostgreSQL, and the version used is the one the company provides.
- 2.3 Each schema change is a numbered migration, kept in the repository.
- 2.4 No table is created or changed by hand, or from the application's code, outside the migrations.
- 2.5 The database address, user and password come in through configuration; they do not appear in the repository.

## Exceptions

An application that cannot comply with this standard declares it in a project ADR. That ADR states which company ADR it is an exception to, gives the reason and an expiry date, and is approved by whoever can approve company-level decisions. Once the date has passed, the exception is no longer valid.

## Origin

Decided by Roberto Canales Mora on 7 December 2026 for the expense-receipt example. The versions were checked that day. Version current that day: PostgreSQL 19.0.
