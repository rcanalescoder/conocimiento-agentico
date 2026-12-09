# EQ-ADR-001 — Language and framework: Java with Spring Boot

## Context

An expense-receipt application was started by one person, who asked an agent for it without specifying anything. The agent chose plain JavaScript with no libraries, with the server in a single file. Several colleagues already use it and the company is adopting it. Architecture brings its standard.

## Decision

The company's services are written in Java with Spring Boot. The latest released version that the framework supports is used: today Java 27 and Spring Boot 4.2. They are built with Maven. The version is reviewed every six months.

## Why

A single language and a single framework that several teams know how to run and maintain. Security updates have a known path: upgrade the framework version.

## What was ruled out

- Staying with plain JavaScript with no libraries: each application ends up with its own way of doing things, and another team cannot maintain it.
- Another Java framework: it would work, but it forces Architecture and the teams to learn two.
- Pinning the version for ever: it leaves the application without security patches.

## What it requires

- 1.1 The application's code is in Java and the project declares Spring Boot as its framework.
- 1.2 The project is built with Maven: there is a `pom.xml` and the build finishes with no manual steps.
- 1.3 The Java version and the Spring Boot version are written in a single place in the project.
- 1.4 Those versions are no more than six months behind the latest released version that the framework supports.
- 1.5 Each six-monthly review leaves a note with the date and the outcome.

## Exceptions

An application that cannot comply with this standard declares it in a project ADR. That ADR states which company ADR it is an exception to, gives the reason and an expiry date, and is approved by whoever can approve company-level decisions. Once the date has passed, the exception is no longer valid.

## Origin

Decided by Roberto Canales Mora on 7 December 2026 for the expense-receipt example. The versions were checked that day. Versions current that day: Java 27 and Spring Boot 4.2.0.
