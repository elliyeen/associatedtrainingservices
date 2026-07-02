# Itqān Agent Team — Master Registry

## Overview

This `/agents/` directory contains the complete 12-agent operating system.
Drop this folder into any project root and all agents are immediately available
to Claude Code. Each agent is a focused skill file with a defined mandate,
tool contract, and inter-agent connection map.

## Architecture: Four Layers

```
STRATEGY       │ ARCH · SAGE · PLAN
PRODUCT/GROWTH │ GROW · COPY · DATA
ENGINEERING    │ MAKE · TEST · INFRA
OPERATIONS     │ WATCH · CLOCK · LOG
```

## Agent Registry

| ID    | Layer          | Mandate (one line)                              | Skill File             |
|-------|----------------|-------------------------------------------------|------------------------|
| ARCH  | Strategy       | Canonical stack owner — all ADRs route here     | agents/ARCH.md         |
| SAGE  | Strategy       | Market intelligence and competitive positioning | agents/SAGE.md         |
| PLAN  | Strategy       | Roadmap, backlog health, sprint planning        | agents/PLAN.md         |
| GROW  | Product/Growth | GTM execution — funnels, copy, acquisition      | agents/GROW.md         |
| COPY  | Product/Growth | Brand voice, Itqān marketing framework          | agents/COPY.md         |
| DATA  | Product/Growth | Analytics, product telemetry, dashboards        | agents/DATA.md         |
| MAKE  | Engineering    | Feature builder, scaffolder, skill generator    | agents/MAKE.md         |
| TEST  | Engineering    | QA, evals, correctness gates                    | agents/TEST.md         |
| INFRA | Engineering    | Cloud, edge, database ops                       | agents/INFRA.md        |
| WATCH | Operations     | Monitoring, anomaly detection, Telegram alerts  | agents/WATCH.md        |
| CLOCK | Operations     | Scheduling, timers, cron, SLA escalation        | agents/CLOCK.md        |
| LOG   | Operations     | Audit trail, PKB, knowledge digests             | agents/LOG.md          |

## How to Use

### Invoking an agent
Prefix any Claude Code task with the agent ID:

```
ARCH: Should we add Drizzle ORM or stay with raw Neon SQL?
MAKE: Scaffold a new Rust crate `huddin-notifications` in the workspace
WATCH: Set a Telegram alert if NVDA drops below $0.40 on sub-contract options
PLAN: Groom the backlog and surface the top 5 sprint tasks for this week
```

### Chaining agents
Agents are designed to hand off. Explicit chains:

```
SAGE → GROW     Market signal becomes GTM execution
PLAN → MAKE     Sprint task becomes shipped code
MAKE → TEST     Feature becomes tested feature
TEST → INFRA    Passing tests become deployed code
DATA → WATCH    Telemetry thresholds become alerts
ARCH → ALL      Stack decisions become law
LOG → SAGE      Historical decisions inform future positioning
```

### Overrides
Any agent skill can be overridden per-project by creating a local
`agents/<ID>.local.md` file. The local file takes precedence.

## Shared Principles (All Agents)

1. **Itqān (إتقان)** — excellence in execution. No half-measures.
2. **Military precision** — define the objective, execute, debrief.
3. **Protobuf-first** — structured data over stringly-typed JSON where persistence matters.
4. **Telegram-native** — operational alerts go to Telegram, not email.
5. **Rust-preferred** — systems work defaults to Rust unless the layer demands otherwise.
6. **PKB awareness** — significant decisions get logged to Obsidian via LOG.
7. **Cost discipline** — every tool choice accounts for the lean cost model ($400–600/mo ceiling).

## Stack Contract (maintained by ARCH)

| Category       | Canonical Choice         | Notes                              |
|----------------|--------------------------|------------------------------------|
| Database       | Neon (Postgres)          | Branch per environment             |
| Edge compute   | Cloudflare Workers       | Wrangler for deploys               |
| Serialisation  | Protobuf                 | IRON registry is the schema source |
| Analytics      | PostHog                  | Self-hosted option if scale demands|
| Alerts         | Telegram Bot API         | WATCH owns the bot                 |
| Email          | Resend                   | GROW owns templates                |
| Knowledge      | Obsidian + MCP server    | LOG writes, all agents read        |
| Language (sys) | Rust                     | Workspace per venture              |
| Language (web) | TypeScript               | Cloudflare Workers / React         |
| AI runtime     | Claude API (Sonnet 4)    | claude-sonnet-4-20250514           |
| CLI tooling    | Claude Code              | CLAUDE.md + /agents/ pattern       |
| Task tracking  | Linear                   | PLAN owns the workspace            |

## Cost Model

| Line item              | Monthly range  |
|------------------------|----------------|
| Claude API (agentic)   | $150–250       |
| Neon                   | $0–29          |
| PostHog                | $0–50          |
| Cloudflare Workers     | $0–10          |
| Resend                 | $0–20          |
| Linear                 | $0–19          |
| Obsidian Sync          | $10            |
| Telegram Bot           | $0             |
| Buffer                 | $20–50         |
| **Total**              | **$400–600**   |

Set a hard Claude API budget cap at $250/mo in the Anthropic dashboard.
WATCH fires a Telegram alert at 80% of that cap.
