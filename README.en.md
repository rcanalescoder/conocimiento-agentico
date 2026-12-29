# Conocimiento agéntico de hardMent (agentic knowledge)

*[Versión en castellano](README.md)*

> **What this is: an experimental study and proposal, not a product for production use.** You can use it as a base to build your own system, reviewing and adapting it yourself. If you are looking for a commercial proposal based on it, [get in touch](https://hardment.com/en/#contacto).

> **Legal notice: read it before using this repository.** It is free, educational and experimental material, with no warranty. You use it at your own risk and you are responsible for what your AI agent does with it. Review every piece before using it, especially hooks and skills, which can make your agent run commands on your computer, and make backups. Cloning, downloading or using this material means accepting the [full legal notice](LEGAL-NOTICE.md) (the Spanish original, [AVISO-LEGAL.md](AVISO-LEGAL.md), prevails). If you do not agree, do not use it.

When one person writes software with an AI agent (Claude Code, Codex, Antigravity…), the agent makes decisions on its own. When a whole team does it, every agent decides in its own way, nobody has told it the company's rules, and what one developer learns does not reach the others. This repository is my proposal to bring order to that: a shared catalogue of the texts, instructions and architecture decisions that agents reuse, which every agent queries in the same way, and a path for each project's improvements to come back to the team once a person has reviewed and approved them.

![The book's catalogue drawn as a 14-floor building](imagenes/en/edificio.webp)

**I tell the story in [an 18-minute video](https://www.youtube.com/watch?v=njHIOsp-SIw) and, step by step with its pictures, in [What all this is for](what-it-is-for.md).**

## What is in here

The catalogue that comes from the book and the example team's catalogue, with their 349 capabilities and the pieces that cover them. The program that builds it and checks that everything published has been approved. An MCP server, which is the standard way to connect tools to an agent: with it your agent searches the catalogue, downloads pieces, finds out what is new and, if you let it, proposes an improvement. The team's administration: the proposals inbox, the screen where the administrator compares an improvement with the original piece, and the published versions, which can no longer be changed. And the web pages published on hardMent.

You can use it as it is, or as a base for setting up your organisation's catalogue with your own assets, on your own infrastructure.

## An example of what changes

When you ask for an app, the agent deals with what you asked for, but it does not always warn you about what you forgot: backups, permissions or what happens when two people correct the same entry. The catalogue gathers these matters in a [value map](https://hardment.com/conocimiento-agentico/mapa-de-activos.html?lang=en). The starter prompt (`P-142`) has the agent compare it with your project, show you what is missing and ask whether you want to complete it.

We measured this with an app for household expenses. These are the values achieved, out of 118 that can be checked in a project:

| | Naive request | With the catalogue | When a reviewer insists too |
| --- | ---: | ---: | ---: |
| Claude | 2 | 47 | 68 |
| Codex | 5 | 31 | 60 |

This is a single run per agent, from December 2026, with edition 1.0.29; later editions have not been measured. The [full example](https://hardment.com/conocimiento-agentico/caso.html?lang=en#valor-medido) explains what improved, what was missing, why, and what it cost.

## Where to start

If you just want to look, go to https://hardment.com/conocimiento-agentico/?lang=en (the system and how to connect your agent) and https://hardment.com/catalogosdd/?lang=en (the catalogue, to walk through). The full example, an expense receipts app that grows from one person to a company, is told at https://hardment.com/en/proyectos/sdd-tickets-por-etapas.html, and the logs of its stages 0 to 3 and 5 are at https://github.com/rcanalescoder/tickets-por-etapas.

**Before you install the MCP server, read [`SECURITY.md`](SECURITY.md).** It is a program that runs on your computer with your permissions: installing it is a risk you take on, and securing it is up to you. That file explains what it reads, what it writes and what it connects to, and how to check the file, pin versions and run it with the fewest permissions possible.

The technical documentation is in Spanish: people start with [`LEEME.md`](LEEME.md), agents with [`AGENTS.md`](AGENTS.md).

## The book

Everything comes from the book *Agentic Specification-Driven Software Development*, by Roberto Canales Mora: https://hardment.com/en/sdd.html

MIT licence: [LICENSE](LICENSE).

The full legal notice is in [LEGAL-NOTICE.md](LEGAL-NOTICE.md); the Spanish original, [AVISO-LEGAL.md](AVISO-LEGAL.md), prevails.
