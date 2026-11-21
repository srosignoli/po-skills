---
name: acceptance-criteria
description: Discipline for writing deterministic, verifiable acceptance criteria using BDD Given/When/Then scenarios, NFR contract checks, declarative infrastructure & live telemetry proofs, and highest-seam test pointers.
---

# Acceptance Criteria — Deterministic Verification Discipline

Use this discipline whenever authoring or reviewing acceptance criteria for Feature Specs, User Stories, or SAFe Enablers. Acceptance criteria must be deterministic enough that both human engineers and an AI verification sub-agent **started with a fresh context window** can prove pass/fail without guessing intent.

## 1. BDD Scenarios in Ubiquitous Language (`Given / When / Then`)

Write behavioral acceptance criteria as concrete `Given / When / Then` scenarios:

- **Strict Glossary Alignment:** Every actor, entity, action, state, and event must use exact canonical terms from `GLOSSARY.md`. Never introduce ad-hoc synonyms in scenarios.
- **Required Scenario Coverage:**
  1. **Primary Happy Path:** The core value or consumer flow succeeds end-to-end with observable state/output confirmation.
  2. **Negative, Validation & Failure Edge Cases:** Invalid payloads, duplicate/idempotent retries, upstream timeout/degradation, quota exhaustion, or conflicting state transitions fail gracefully with explicit error semantics.
  3. **Permission, Multi-Tenant & State Boundary Cases:** Unauthorized roles, cross-tenant access attempts, or out-of-order lifecycle transitions are rejected and audited.
- **Atomic Scenarios:** Keep each scenario focused on **one behavior**. Avoid chaining multiple `When / Then / When / Then` journeys into a single mega-scenario.

```markdown
#### Scenario 1: <Concise Behavioral Title>
- **Given** <explicit precondition using GLOSSARY.md terms and initial state>
- **When** <actor or system triggers specific contract/command/input>
- **Then** <deterministic observable outcome, state change, emitted event, or response>
```

## 2. NFR & Contract Verification Checks

Every story or enabler must list explicit non-functional and contract verification checks tied to `NFR.md`:

- **Error & Status Semantics:** Exact HTTP status codes, gRPC status codes, domain error codes, or Kubernetes admission status reasons returned on failure.
- **Idempotency & Concurrency:** Expected behavior when the same command, webhook, or reconciliation loop executes twice concurrently or sequentially.
- **Rate, Latency & Resource Bounds:** Applicable SLO latency budget, pagination/payload ceiling, or CPU/memory request/limit bounds from `NFR.md`.
- **Schema & Backward Compatibility:** Confirmation that existing API consumers, event subscribers, or Helm `values.yaml` consumers remain unbroken (or follow the active `Expand-Contract` phase).

## 3. Platform & Declarative Infrastructure Operational Proof (Platform Mode & Enablers)

For `platform` mode capabilities and infrastructure/architecture Enablers, behavioral prose alone is insufficient. Include a three-part **Operational Proof** block:

### A. Declarative Render & Schema Proof
Specify the exact deterministic CLI check that must succeed in CI/local verification before cluster apply:
- Helm / Kustomize: `helm lint`, `helm template <release> <chart> -f <values>`, `kustomize build <overlay>`
- Schema & Policy Validation: `kubeconform -strict`, `opa test` / `kyverno apply`, `promtool check rules`, `otelcol validate`
- Infrastructure as Code: `terraform validate`, `terraform plan` expected resource diff summary

### B. Live Telemetry & Smoke Proof
Specify the exact observable signal that proves the capability works in a live environment or ephemeral test cluster:
- **Metrics:** Exact Prometheus/OTel metric name and required labels (e.g., `otelcol_exporter_sent_spans_total{exporter="otlp/tempo"} > 0`).
- **Logs / Traces:** Exact LogQL/TraceQL query, structured log field, or trace span attribute.
- **Kubernetes / Runtime State:** Expected CRD status condition (`kubectl wait --for=condition=Ready`), endpoint health probe (`GET /healthz -> 200`), or workload isolation test (e.g., cross-namespace traffic blocked by `NetworkPolicy`).

### C. Day-2 Rollback & Upgrade Proof
Specify how the change is safely reversed if production degradation occurs:
- Rollback mechanism (`helm rollback <release> <rev>`, feature-flag disable in `values.yaml`, or GitOps revert commit).
- Verification that rollback leaves zero orphaned finalizers, broken webhooks, or corrupted state, plus the alert or runbook section that triggers rollback.

## 4. Highest-Seam Test Pointer for Devs & Coding Agents

End every story or enabler's acceptance criteria with a **Highest-Seam Test Pointer**:
- Name the highest architectural seam (API contract test suite, domain service boundary, Helm chart render test, OTel pipeline test fixture) where automated tests should assert the acceptance criteria.
- Reference durable module paths, contract symbols, or chart files — **never** brittle file line numbers (`foo.ts:142`) that rot across commits.
