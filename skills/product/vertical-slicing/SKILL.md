---
name: vertical-slicing
description: SAFe Story vs. Enabler slicing discipline that decomposes features into tracer-bullet vertical slices and typed Enablers for both stream-aligned and platform teams.
---

# Vertical Slicing — Stories, Typed Enablers & Dependency DAG Discipline

Use this discipline whenever decomposing a Feature Spec or initiative into sprint-sized backlog items (`/to-stories`, `/triage-backlog`). Every slice must deliver a narrow, end-to-end verifiable increment or an explicitly typed, value-linked SAFe Enabler.

## 1. The Anti-Pattern: Horizontal Layer Slicing

Never slice a feature into horizontal component layers where individual tickets cannot be verified end-to-end and value only appears after the final ticket merges.

| Mode | ❌ Bad: Horizontal Layer Slicing | ✅ Good: Tracer-Bullet Vertical Slicing |
|---|---|---|
| **`stream-aligned`** | **Ticket 1:** Create DB table & migration<br>**Ticket 2:** Build backend REST API endpoint<br>**Ticket 3:** Build frontend UI form & wire validation | **Story 1 (Tracer Bullet):** Narrowest happy-path end-to-end flow (minimal DB columns → API endpoint → basic UI submit & confirmation)<br>**Story 2:** Cancellation & partial refund flow end-to-end<br>**Story 3:** Role-based override & audit trail end-to-end |
| **`platform`** | **Ticket 1:** Provision S3 bucket in Terraform<br>**Ticket 2:** Deploy Loki Helm chart<br>**Ticket 3:** Configure Promtail/OTel DaemonSet<br>**Ticket 4:** Add Grafana datasource & dashboard | **Story 1 / Platform Capability (Tracer Bullet):** Single reference namespace logs flow through OTel Collector → Loki → queryable in Grafana with tenant label verified<br>**Enabler 2 (`[Enabler: Infra/NFR]`):** S3 long-term retention, compaction, & per-tenant rate limits<br>**Story 3:** Self-service Golden Path Helm toggle for workload teams to onboard |

## 2. Vertical User / Consumer Story Rules

Every vertical User Story (or Platform Consumer Story) must obey three rules:

1. **Cuts Through Every Required Layer:**
   - In **`stream-aligned`** mode: persistence/schema → domain/service contract → API/event boundary → UI or API consumer verification.
   - In **`platform`** mode: workload/source signal or Golden Path input → pipeline/controller/chart transformation → backend/cluster state → Golden Path consumer verification.
2. **Independently Demoable and Verifiable:** Can be deployed, demonstrated to a stakeholder or consuming ART team, and accepted on its own without waiting for downstream tickets.
3. **Sized for One Iteration & One Agent Context Window:** Scoped small enough that a human developer or an AI coding agent **starting with a fresh context window** can implement and verify the entire slice in a single session (and within a single sprint/iteration).

## 3. Typed SAFe Enablers (When and How to Use Them)

Create an **Enabler** *only* when work is a genuine prerequisite foundation, a time-boxed discovery spike, an NFR hardening increment, an expand-contract migration step, or a standalone Platform capability. Every Enabler title and header MUST carry one of these five explicit types:

1. **`[Enabler: Spike]`**
   - Time-boxed technical or product exploration/prototype answering a specific open decision question.
   - **Deliverable:** A recorded decision in `docs/adr/NNNN-<slug>.md`, research brief, or throwaway prototype — **never** unreviewed production code.
2. **`[Enabler: Architecture]`**
   - Architectural runway or seam scaffolding (e.g., new async event outbox contract, shared Kubernetes CRD schema definition, authentication gateway boundary) that unblocks multiple downstream stories.
3. **`[Enabler: Infra/NFR]`**
   - Production hardening, multi-tenant retention/quotas, Kubernetes RBAC / `NetworkPolicy` enforcement, load/chaos testing, SLO alerting & runbooks, or regulatory compliance controls referenced in `NFR.md`.
4. **`[Enabler: Expand-Contract]`**
   - Explicit **`Expand`** (dual-contract/shim addition), **`Migrate Batch`** (consumer cutover batch), or **`Contract`** (legacy removal after zero-caller telemetry proof) ticket for breaking changes across teams or call sites.
5. **`[Platform Capability]`**
   - First-class platform deliverable providing an internal Golden Path, supported upstream OSS upgrade, or self-service capability directly to consuming ART teams.

## 4. Mandatory Blocking Edges & Value Linkage (No Orphan Tickets)

Every ticket in a story breakdown — especially Enablers — must explicitly declare its edges in the dependency DAG:

- **`Blocked By:`** List only the minimal prerequisite ticket IDs that genuinely gate starting or verifying this ticket (or `None — Ready to Pull`). Avoid artificial linear chains when stories can run in parallel after the tracer bullet.
- **`Unblocks / Consumer:`** Name the specific downstream User Story IDs, consuming ART team(s), or measurable `NFR.md` target that this ticket serves.
- **No Orphan Technical Tickets:** If an Enabler cannot name a concrete downstream Story, consuming team, or `NFR.md` requirement in `Unblocks / Consumer:`, either merge it into the vertical story that needs it or delete it as speculative gold-plating (YAGNI).
