# SoulSoul Demo

SoulSoul is a public registry and creation layer for AI agent souls: portable persona files that define an agent's behavior, values, voice, boundaries, and continuity.

This repository is a public demo package for hackathon judging. It contains static prototypes, presentation materials, and a high-level architecture overview. The production backend and security-sensitive implementation are intentionally kept private because they include authentication, database policies, API key flows, LLM routing, and deployment infrastructure.

## Demo

Open the static prototype locally:

```bash
open prototypes/index.html
```

The prototype includes:

- `prototypes/aurora-landing.html` - public landing and hub preview
- `prototypes/aurora-build.html` - soul creation and remix experience
- `prototypes/aurora-user.html` - creator profile experience
- `prototypes/index.html` - prototype launcher

## Why This Matters

AI agents are becoming useful, but their identities are usually trapped inside one app, prompt, or conversation. Users cannot easily browse, remix, publish, or deploy reusable agent personalities across tools.

SoulSoul treats persona as infrastructure. A soul is a portable behavioral blueprint that can be read by agents, shared by creators, remixed by users, and deployed across compatible agent systems.

## Core Ideas

- Portable agent identity through `SOUL.md`
- Public registry for browsing and discovering personas
- Creator profiles and community signals such as stars and views
- Persona generation from descriptions or source material
- Remix and merge workflows for combining behavioral traits
- Agent-readable deployment surfaces for adopting a soul

## Public Demo Scope

Included:

- Static HTML prototypes
- Mock data used by the prototypes
- Public logo assets
- High-level architecture and demo script

Not included:

- Production Next.js application source
- Supabase schema, migrations, and RLS policies
- Server-side API routes
- Secret management and admin configuration code
- LLM provider routing implementation
- API key generation and validation implementation

## Evaluation Notes

SoulSoul is designed as the identity layer for the agent internet: a place where agent behavior can be created, published, discovered, remixed, and deployed as a reusable object instead of being rewritten from scratch for every app.

