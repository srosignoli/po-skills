---
name: to-feature-spec
description: Synthesize the current conversation and repository context into a SAFe Feature or Platform Capability Specification with Verification & Acceptance Seams, Benefit Hypothesis, Architecture & OSS Decisions, and NFR Guardrails, and publish it to the configured tracker.
disable-model-invocation: true
---

# `/to-feature-spec` — SAFe Feature & Platform Capability Specification Synthesizer

You are running `/to-feature-spec`. Your job is to turn the current conversation and repository context into a canonical SAFe Feature or Platform Capability Specification and publish it to the configured issue tracker.

**Core Rule:** Do **NOT** interview the user again. Synthesize what was already discussed and settled in `/grill-feature` or `/wayfind-feature`. Only pause briefly to confirm the **Verification & Acceptance Seams** before publishing.

---

## Process

### Step 1: Gather Repository & Tracker Context

1. Read the project's configuration and domain artifacts (when present):
   - `docs/agents/issue-tracker.md`
   - `docs/agents/team-context.md`
   - `docs/agents/domain-and-nfr.md`
   - `GLOSSARY.md` (or `GLOSSARY-MAP.md`)
   - `NFR.md`
   - Relevant `docs/adr/NNNN-<slug>.md` records
2. If the repository has not been explored yet in this session, dispatch a sub-agent **with a fresh context window** to inspect the codebase, schemas, Helm charts, CRDs, Terraform modules, or OTel pipeline configs so prior conversation assumptions do not bias verification.

### Step 2: Sketch & Confirm the Verification & Acceptance Seams

Before writing the full spec, sketch the **Verification & Acceptance Seams** — the highest-level stable interfaces where acceptance of this feature will be verified:
- **`stream-aligned` mode:** Public REST/GraphQL/gRPC API contracts, async domain event schemas, database invariants, or primary user workflow boundaries.
- **`platform` / `hybrid` mode:** Helm `values.yaml` contracts, Kubernetes CRD schemas, Terraform module interfaces, OpenTelemetry pipeline smoke boundaries, RBAC/`NetworkPolicy` boundaries, or Golden Path self-service interfaces.

Present this brief seam sketch to the Product Owner and confirm it before publishing the specification.

### Step 3: Write & Publish the Feature Specification

Write the specification using the `<feature-spec-template>` below and publish it to the configured tracker per `docs/agents/issue-tracker.md` (or `docs/backlog/<feature-slug>/feature-spec.md` when using Local Markdown).

- **No brittle line numbers or code dumps:** Do not include brittle file line numbers (`foo.ts:142`) or large raw code dumps. Only include decision-rich state machines, contract schemas, or Helm `values.yaml` / CRD contract shapes (for example, extracted from a `.scratch/` prototype).
- **Strict Ubiquitous Language:** Use exact canonical terms from `GLOSSARY.md`.

```markdown
<feature-spec-template>
# Feature: <Title in GLOSSARY.md vocabulary>

## Problem / Opportunity
<Concise statement of the customer, domain, or platform consumer problem and why solving it matters now.>

## Benefit Hypothesis
- **For:** <target customer, persona, or internal platform consumer team>
- **Who:** <need, pain point, or operational bottleneck>
- **The:** <Feature or Platform Capability name in GLOSSARY.md vocabulary>
- **Provides:** <core capability or Golden Path outcome>
- **Measured by:** <concrete business metric, adoption signal, or operational SLO improvement>

## Consumer Scenarios / Capabilities
1. As a `<actor / platform consumer>`, I want `<capability>`, so that `<benefit>`.
2. As a `<actor / platform consumer>`, I want `<capability>`, so that `<benefit>`.

## Domain & Architecture Decisions
- **Ubiquitous Language Terms (`GLOSSARY.md`):** <list of canonical terms created or referenced>
- **ADRs Referenced / Created (`docs/adr/`):** <links and titles of relevant ADRs>
- **System / OSS Seams Modified:** <durable module, API contract, event schema, Helm chart, CRD, or Terraform module pointers>
- **Door Classification & Blast Radius:** <Two-Way Door vs. One-Way Door classification, blast radius, and Expand–Contract migration plan if breaking existing consumers>
- **Upstream OSS Extension Seam Notes (`platform` mode):** <how changes stay on supported upstream extension seams (`values.yaml`, Kustomize overlays, plugins, CRDs, OTel configs) without silent forks>

## Verification & Acceptance Seams
- **Primary Contract / Interface Seam:** <highest-level seam where automated and PO acceptance verification runs>
- **Declarative / Contract Proof:** <API contract test suite, `helm template` + `kubeconform`, `terraform plan`, or policy check>
- **Live / End-to-End Smoke Boundary:** <observable user workflow or live telemetry/cluster health signal>

## NFR & Day-2 Operational Guardrails
- **Performance / SLO / Scale:** <latency, throughput, quota, or resource request/limit bounds from `NFR.md`>
- **Security / RBAC / Compliance:** <authz, IAM/RBAC, `NetworkPolicy`, secret handling, multi-tenant isolation, and audit requirements>
- **Observability & Alerting:** <metrics with bounded label cardinality, structured logs, traces, and alert conditions>
- **Rollout & Rollback:** <feature flag, canary, `helm rollback`, or GitOps revert trigger and verification>

## Out of Scope
- <Explicitly excluded capability or deferred branch and 1-line rationale (mirrored in `.out-of-scope/` when permanent)>
</feature-spec-template>
```

### Step 4: Report & Next Step

Return the published tracker link or local file path and recommend running **`/to-stories`** next to decompose the Feature Spec into a dependency-linked DAG of vertical stories and typed SAFe Enablers.
