---
name: writing-for-agents
description: Discipline for authoring and maintaining markdown documents consumed by AI agents (AGENTS.md, CLAUDE.md, GLOSSARY.md, NFR.md, SKILL.md, ADRs, and ticket briefs).
---

# Writing for Agents

Use this discipline whenever authoring or editing documents read by AI agents (`AGENTS.md`, `CLAUDE.md`, `GLOSSARY.md`, `NFR.md`, `SKILL.md`, Architecture Decision Records in `docs/adr/`, feature specs, and story/enabler briefs).

## Core Principles

### 1. Token Economy
- Every sentence in an agent-facing document occupies context window budget.
- Cut filler prose, motivational preambles, and restatements of obvious general knowledge.
- **Test every sentence:** *Does this line change what the agent does, checks, or refuses to do?* If not, delete it.
- Prefer imperative rules, tables, and concrete examples over narrative paragraphs.

### 2. Progressive Disclosure
- Root steering files (`AGENTS.md` and `CLAUDE.md`) are loaded into almost every session. Keep them short, high-signal routing maps.
- Link outward from `AGENTS.md` / `CLAUDE.md` to focused reference files (`docs/agents/*.md`, `GLOSSARY.md`, `NFR.md`, `docs/adr/`) that the agent loads only when relevant to the current task.
- Never inline multi-page domain catalogs or full NFR matrices into root steering files.

### 3. Single Source of Truth
- **Canonical domain vocabulary** lives in `GLOSSARY.md`. Define each term, entity, actor, or bounded-context concept once in `GLOSSARY.md` and use that exact capitalized or backticked term everywhere else.
- **Architectural decisions** live in `docs/adr/`. Record settled seam, protocol, or OSS integration choices as ADRs and reference them by ID/path (e.g., `docs/adr/0004-event-outbox.md`) rather than re-explaining the rationale in every ticket.
- **Standing operational & quality constraints** live in `NFR.md`. Feature specs and stories reference the applicable `NFR.md` section and state only feature-specific deltas or overrides.

### 4. Durable Pointers Over Brittle Line Numbers
- Line numbers rot after a single commit.
- Anchor instructions and specifications to **architectural seams, contract names, symbol names, schema definitions, and module/chart boundaries** (e.g., "`OrderService.reserveInventory` contract in `packages/orders/src/contracts.ts`" or "`values.yaml` `.ingress.tls` block in `charts/gateway/`") rather than raw line numbers like `foo.ts:142`.

### 5. Sub-Agent Context Hygiene
- Whenever a skill, workflow, or prompt instructs an agent to spawn a sub-agent (for codebase exploration, fact-finding, story verification, or spec review), it must explicitly instruct **starting the sub-agent with a fresh context window**.
- Inherited conversation history carries unverified assumptions that bias discovery and verification; pass the sub-agent only the specific question, target paths/contracts, and acceptance criteria it needs to evaluate.
