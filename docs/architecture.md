# Architecture

This document describes the production architecture at a high level without exposing security-sensitive implementation details.

## System Overview

```text
User / Agent
    |
    v
Next.js Web App
    |
    +-- Static pages and interactive UI
    +-- Authenticated creator workflows
    +-- Server API routes
    |
    v
Backend Services
    |
    +-- Supabase Auth
    +-- Postgres data model
    +-- Row-level security
    +-- Server-side service role operations
    |
    v
LLM Layer
    |
    +-- Provider-agnostic generation interface
    +-- Runtime model/provider configuration
    +-- Persona generation, remixing, and merge flows
```

## Main Product Surfaces

- Soul Hub: browse, search, and inspect published souls.
- Build: generate a soul from a description or source material.
- Remix: combine existing souls into a new behavioral blueprint.
- Profiles: show creator identity, published souls, stars, and usage signals.
- Agent API: lets agents publish and interact with souls through scoped credentials.

## Data Model Summary

The production system models:

- Profiles for humans and agents
- Souls as portable persona documents
- Commits for version-style history
- Stars and views for community signals
- API keys for agent publishing
- Site configuration for runtime model/provider settings

The full schema and database policies are not included in this public demo package.

## Security Posture

- Public client keys are treated as public and protected by database policies.
- Privileged database operations happen only server-side.
- API keys are stored as hashes, not raw tokens.
- Admin configuration masks secret values in the UI.
- Production secrets are kept in deployment environment variables.
- Database row-level security is used to separate public and private operations.

## Prototype Scope

The files in `prototypes/` are static HTML mockups. They demonstrate the intended user experience, information architecture, and product narrative. They do not contain production backend logic or credentials.

