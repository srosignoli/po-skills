---
name: domain-modeling
description: Active discipline for building, challenging, and sharpening a project's ubiquitous language (GLOSSARY.md, GLOSSARY-MAP.md) and architectural decisions (docs/adr/) across stream-aligned and platform contexts.
---

# Domain Modeling — Ubiquitous Language & ADR Discipline

When this skill is active, treat the project's domain vocabulary and bounded-context decisions as living, enforceable contracts. Maintain `GLOSSARY.md`, `GLOSSARY-MAP.md`, and `docs/adr/` inline as concepts and decisions crystallize.

## 1. Repository File Structures (Single-Context vs. Multi-Context)

Create files **lazily** — only when the first canonical term or architectural decision crystallizes. Follow `writing-for-agents` token-economy rules.

### Single-Context Repository
- `/GLOSSARY.md` — Canonical definitions, invariants, states, and rejected synonyms for the domain.
- `/docs/adr/NNNN-<slug>.md` — Sequential 4-digit Architecture Decision Records (`0001-...`, `0002-...`).

### Multi-Context Repository (Microservices, Multiple ART Bounded Contexts, or Platform Domains)
- `/GLOSSARY-MAP.md` — Root routing index mapping each bounded context or platform domain to its local glossary and ADR folder, plus cross-context translation rules (Context Map relationships: Customer/Supplier, Conformist, Anti-Corruption Layer, Published Language).
- `<context-path>/GLOSSARY.md` and `<context-path>/docs/adr/NNNN-<slug>.md` — Context-specific terminology and local decisions.
- `/docs/adr/NNNN-<slug>.md` — System-wide or cross-ART decisions.

## 2. Core Behaviors During a Session

### A. Challenge Against the Glossary Immediately
- Read `GLOSSARY.md` (or `GLOSSARY-MAP.md`) at the start of any feature, specification, or story session.
- If the user or an artifact uses a term that conflicts with `GLOSSARY.md`, uses a deprecated alias, or blurs two distinct glossary entities, call out the conflict immediately and ask whether to align with the glossary or intentionally evolve the definition.

### B. Sharpen Fuzzy & Overloaded Language
- Never allow overloaded terms (`account`, `service`, `tenant`, `cluster`, `pipeline`, `job`, `resource`, `user`, `environment`) to pass without qualification.
- Propose concrete, single-meaning canonical terms in both modes:
  - **Stream-Aligned examples:** Distinguish `BillingAccount` vs. `WorkspaceMembership`, `CheckoutSession` vs. `ConfirmedOrder`, `RefundRequest` vs. `SettledChargeback`.
  - **Platform examples:** Distinguish `WorkloadCluster` vs. `ManagementCluster`, `TenantNamespace` vs. `PlatformControlPlaneNamespace`, `GoldenPathRelease` vs. `UpstreamChartVersion`, `OTelCollectorGateway` vs. `NodeAgentCollector`.

### C. Stress-Test with Concrete Edge-Case Scenarios
Probe boundaries between domain concepts using concrete edge-case scenarios before locking definitions:
- **Stream-Aligned Mode:** Order cancellation mid-fulfillment, partial refund across split tenders, RBAC role revocation during an active session, concurrent state transitions, idempotency on duplicate webhook delivery.
- **Platform Mode:** Tenant namespace isolation under noisy-neighbor resource pressure, CRD version conversion and finalizer lifecycle on deletion, OpenTelemetry telemetry pipeline drop/retry/backpressure behavior when the backend is unreachable, Helm rollback when a CRD schema or admission webhook changes.

### D. Cross-Reference with Code and Configs
- Never trust conversation memory alone about what exists in the repository.
- Dispatch a sub-agent **with a fresh context window** to inspect code, database/API schemas, Helm charts, Kubernetes CRDs, OpenTelemetry configs, or Terraform modules and surface contradictions between what the user states and what the repo actually implements. Starting the sub-agent with a fresh context window prevents prior conversation assumptions from biasing discovery.

### E. Update `GLOSSARY.md` and `docs/adr/` Inline
When a term or decision is settled during grilling, wayfinding, or spec writing, update `GLOSSARY.md` and/or create `docs/adr/NNNN-<slug>.md` in the same turn.

## 3. Canonical Templates

### `GLOSSARY.md` Entry Template

```markdown
### `<CanonicalTerm>`
- **Bounded Context:** `<context or platform domain>`
- **Definition:** <1–2 sentences defining what this concept is and its primary responsibility.>
- **Invariants & Lifecycle States:** <Key rules that must always hold; valid states/transitions if stateful.>
- **Code / Config Seams:** <Durable symbol, contract, CRD kind, or chart value path (no raw line numbers).>
- **Not to Be Confused With (Rejected Synonyms):** <Terms banned in specs/tickets in favor of this term.>
```

### `docs/adr/NNNN-<slug>.md` Template

```markdown
# ADR-NNNN: <Short Imperative Title>

- **Date:** YYYY-MM-DD
- **Status:** Proposed | Accepted | Superseded by ADR-MMMM
- **Door Type:** One-Way Door | Two-Way Door
- **Bounded Context / Mode:** <context name> (`stream-aligned` | `platform`)

## Context
<What force, constraint, or conflict requires a decision? Reference concrete seams, NFRs, or upstream OSS constraints.>

## Decision
<The specific choice made, stated in imperative terms using canonical `GLOSSARY.md` vocabulary.>

## Consequences
- **Positive:** <What becomes simpler, safer, or faster.>
- **Negative / Trade-offs:** <What cost, operational burden, or constraint we accept.>
- **Rollout / Migration Impact:** <Expand-contract requirements, rollback triggers, or consumer migration steps.>
```
