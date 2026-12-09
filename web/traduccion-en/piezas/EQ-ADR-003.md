# EQ-ADR-003 — Identity: access with corporate credentials

## Context

The receipt application has its own accounts and passwords, and its own user registration. The agent put them there. The company gives each project a client in its identity provider, which is the service that knows who each person is.

## Decision

Sign-in is through OpenID Connect against the company's identity provider (today Keycloak 26.8.2). OpenID Connect is a standard: the application sends the person to the provider, the provider checks who they are and returns a token to the application, a signed proof containing their details. No application stores passwords or has its own account registration. What each person can do comes from the roles the provider assigns. In the example they arrive in the token's `roles` claim, with values such as `all-expenses` (sees everyone's expenses) and `own-expenses`.

## Why

One account per person, and a single removal when someone leaves. No application has passwords to protect.

## What was ruled out

- Keeping the application's own accounts: each removal has to be repeated in every application, and each one stores passwords.
- A user file with shared passwords: it does not tell people apart.
- Signing in with a personal account from another service: the company does not control account creation or removal.

## What it requires

- 3.1 The application has no table or file of passwords.
- 3.2 The application has no screen or route for creating accounts.
- 3.3 Sign-in redirects to the company's identity provider and validates the token that comes back.
- 3.4 Permissions come from the token's roles and not from the application's own list of users.
- 3.5 A request from someone who has not signed in is rejected, and each role has a test that shows what it can and cannot do.

## Exceptions

An application that cannot comply with this standard declares it in a project ADR. That ADR states which company ADR it is an exception to, gives the reason and an expiry date, and is approved by whoever can approve company-level decisions. Once the date has passed, the exception is no longer valid.

## Origin

Decided by Roberto Canales Mora on 7 December 2026 for the expense-receipt example. The versions were checked that day. Version current that day: Keycloak 26.8.2 as the identity provider.

Version 1.1 (7 December 2026): only the title changes, previously “Identity: sign in with the corporate account”, so that it says what the standard is about and not just the first step. Obligations 3.1 to 3.5 do not change.
