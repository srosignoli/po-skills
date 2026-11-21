---
name: to-stories
description: Decompose a Feature Spec, plan, or grilled conversation into a dependency-linked DAG of tracer-bullet Vertical User/Consumer Stories and Typed SAFe Enablers with deterministic acceptance criteria and coding-agent seam briefs.
disable-model-invocation: true
---

# `/to-stories` — Vertical Story & Typed SAFe Enabler DAG Slicer

You are running `/to-stories`. Your job is to break a Feature Spec, plan, or grilled conversation into a directed acyclic graph (DAG) of tracer-bullet **Vertical User/Consumer Stories** and **Typed SAFe Enablers**, each declaring its `Blocked By:` and `Unblocks / Consumer:` edges, and publish them to the configured tracker.

---

## Process

### Step 1: Load and Apply Slicing & Verification Disciplines

Read and follow:
1. **`vertical-slicing`** (`skills/product/vertical-slicing/SKILL.md`) — Tracer-bullet vertical story rules, anti-horizontal-layer guardrails, the 5 explicit SAFe Enabler types, and mandatory DAG edges.
2. **`acceptance-criteria`** (`skills/product/acceptance-criteria/SKILL.md`) — Deterministic BDD `Given / When / Then` scenarios in `GLOSSARY.md` terms, NFR contract checks, Platform Operational Proof (`Declarative Render Proof`, `Live Telemetry Proof`, `Day-2 Rollback`), and Highest-Seam Test Pointers.

### Step 2: Gather Feature & Codebase Context

1. Read `docs/agents/issue-tracker.md`, `docs/agents/team-context.md`, `docs/agents/triage-states.md`, `GLOSSARY.md`, `NFR.md`, and relevant `docs/adr/` records.
2. Gather context from the current conversation or fetch the referenced Feature Spec / issue from the configured tracker.
3. If the codebase, schemas, Helm charts, or configs have not been inspected yet, dispatch a sub-agent **with a fresh context window** to inspect them so prior conversation assumptions do not bias story boundaries or seam pointers.

### Step 3: Draft the Vertical Slice & Enabler DAG

Draft the breakdown obeying `vertical-slicing`:
- **Vertical User / Consumer Stories (`story`):**
  - Each Story is a narrow, complete vertical path (`stream-aligned`: persistence/schema → service/API → UI or consumer verification; `platform`: end-to-end telemetry signal or Golden Path consumer workflow) that is independently demoable and verifiable on its own.
  - Size every slice so it fits within **one sprint/iteration** and **one fresh coding-agent context window**.
  - Start with a **Tracer-Bullet Story** that proves the narrowest end-to-end path first.
- **Typed SAFe Enablers & Platform Capabilities:**
  - Any exploratory spike, prefactoring/architectural runway, infra/NFR hardening, expand-contract migration step, or standalone platform capability must carry an explicit type tag in its title/category:
    - `[Enabler: Spike]` (`enabler-spike`)
    - `[Enabler: Architecture]` (`enabler-arch`)
    - `[Enabler: Infra/NFR]` (`enabler-infra`)
    - `[Enabler: Expand-Contract]` (`enabler-migration`)
    - `[Platform Capability]` (`platform-capability`)
  - Every ticket must explicitly declare:
    - **`Blocked By:`** Minimal prerequisite ticket(s) (with full human-readable title) or `None — Ready to Pull`.
    - **`Unblocks / Consumer:`** Specific downstream Story IDs/titles, consuming ART team(s), or `NFR.md` target. Never create orphan technical tickets.

### Step 4: Quiz the PO Before Publishing

Present the numbered ticket graph to the Product Owner before creating tickets on the tracker:

| # | Title | Type | Blocked By | Unblocks / Consumer | What it delivers end-to-end |
|---|---|---|---|---|---|
| 1 | ... | `story` / `[Enabler: ...]` | `None — Ready to Pull` | ... | ... |

Ask the PO if the granularity, blocking edges, and Story vs. Enabler splits feel right. Iterate on the graph until the PO approves.

### Step 5: Publish Approved Stories & Enablers to the Configured Tracker

For each approved ticket, publish it to the configured tracker (`docs/agents/issue-tracker.md`) with the full template below, link parent Feature and `Blocked By` / `Unblocks` edges using full human-readable titles, and apply `ready-for-sprint` or `ready-for-agent` per the PO's instruction:

```markdown
# <Story or Typed Enabler Title in GLOSSARY.md Vocabulary>

- **Type:** `story` | `[Enabler: Spike]` | `[Enabler: Architecture]` | `[Enabler: Infra/NFR]` | `[Enabler: Expand-Contract]` | `[Platform Capability]`
- **Parent Feature:** `<Feature ID/Link> (<Full Feature Title>)`
- **Blocked By:** `<None — Ready to Pull | Ticket ID/Link (<Full Title>)>`
- **Unblocks / Consumer:** `<Downstream Story ID/Link (<Full Title>) | Consuming ART Team | NFR.md Guardrail>`

## Value / Intent
- **For User / Consumer Stories:** As a `<actor / platform consumer>`, I want `<capability>`, so that `<observable value>`.
- **For Enablers:** Unblocks `<downstream story/team>` or retires `<specific technical/NFR risk>` by establishing `<seam / ADR / migration stage>`.

## Acceptance Criteria (BDD Scenarios in `GLOSSARY.md` Terms)

#### Scenario 1: <Happy Path>
- **Given** <precondition in GLOSSARY.md terms>
- **When** <action / contract invocation>
- **Then** <deterministic observable outcome>

#### Scenario 2: <Negative / Edge / Retry / Failure Case>
- **Given** <precondition>
- **When** <invalid input, duplicate retry, timeout, or quota limit>
- **Then** <explicit error code, status, or fallback behavior>

#### Scenario 3: <Permission / Multi-Tenant / Boundary Case>
- **Given** <unauthorized role, cross-tenant boundary, or invalid state>
- **When** <attempted operation>
- **Then** <rejected and audited per NFR.md>

## NFR & Operational Verification
- **Contract & Status Semantics:** <HTTP/gRPC/CRD status codes, idempotency, latency/resource bounds from `NFR.md`>
- **Declarative Render Proof (`platform` / Enablers):** <exact CLI command, e.g., `helm lint`, `helm template ... | kubeconform -strict`, `terraform validate`>
- **Live Telemetry Proof (`platform` / Enablers):** <exact Prometheus/OTel metric, LogQL/TraceQL query, or `kubectl wait` condition>
- **Day-2 Rollback Proof:** <how to revert cleanly via feature flag, `helm rollback`, or GitOps revert without orphaned state>

## Dev & Coding-Agent Seam Brief
- **Highest Verification Seam:** <API contract test suite, domain service boundary, Helm chart render test, or OTel pipeline fixture — durable module/file paths, never brittle line numbers>
- **Canonical Docs to Read First:** `GLOSSARY.md`, `NFR.md`, and `<docs/adr/NNNN-slug.md>`
- **Out of Scope for This Slice:** <explicit boundaries of what must NOT be built in this ticket>
```
