# Writing Durable Dev & Coding-Agent Seam Briefs (`AGENT-BRIEF.md`)

When `/triage-backlog` or `/to-stories` prepares a Story or SAFe Enabler for `ready-for-sprint` or `ready-for-agent`, attach a **Dev & Coding-Agent Seam Brief** to the ticket. This brief is designed for **dual human and AI coding-agent consumption** so an engineer or an autonomous coding agent (such as `/implement` or `/tdd`) starting **with a fresh context window** can execute and verify the slice without hidden tribal knowledge.

---

## 1. The 5 Required Elements of an Agent Seam Brief

Every `ready-for-sprint` and `ready-for-agent` ticket must include a `## Dev & Coding-Agent Seam Brief` section containing:

### 1. Highest Architectural & Verification Seam
Name the highest stable boundary where the slice is implemented and tested:
- **`stream-aligned` mode:** Public API route/controller contract, domain service interface, async event publisher/consumer schema, or end-to-end integration test fixture.
- **`platform` mode:** Helm chart `values.yaml` schema, Kubernetes CRD spec/status contract, Kustomize overlay, Terraform module input/output boundary, OpenTelemetry Collector pipeline config, or Kyverno/OPA policy test suite.

### 2. Pointers to Canonical Repository Truth (`GLOSSARY.md`, `NFR.md`, `docs/adr/`)
Point explicitly to the repository's single sources of truth rather than copy-pasting paragraphs that will drift:
- **Domain Terms:** `GLOSSARY.md` (or the bounded-context glossary routed by `GLOSSARY-MAP.md`) — list the 2–5 canonical term names used by this ticket.
- **Standing Guardrails:** `NFR.md` — cite the specific section headings (e.g., `## Latency & Throughput SLOs`, `## Multi-Tenant Isolation & RBAC`, `## Upstream OSS Extension Guardrails`).
- **Architecture Decisions:** `docs/adr/NNNN-<slug>.md` — link any governing ADR (mandatory for One-Way Doors and High-Risk OSS Drift exceptions).

### 3. Deterministic Verification Checklist (`Given/When/Then` + Runnable Commands)
Summarize the exact commands or test targets that prove the ticket's `Given / When / Then` scenarios and operational proofs pass:
- **Automated Test Target:** e.g., `npm test`, `pytest tests/contracts/test_checkout.py`, `go test ./internal/billing/...`
- **Declarative Render / Schema Proof (`platform` & Enablers):** e.g., `helm lint charts/observability && helm template obs charts/observability -f charts/observability/ci/golden-values.yaml | kubeconform -strict`
- **Live Telemetry / Smoke Check (`platform` & Enablers):** Exact metric name, LogQL/TraceQL query, or `kubectl wait` condition.

### 4. Explicit Out-of-Scope Boundaries for This Slice
State clearly what the developer or coding agent **must NOT build or touch** while implementing this ticket:
- Downstream vertical slices (and their ticket IDs + full titles) that handle adjacent workflows.
- Permanent exclusions recorded in `.out-of-scope/`.
- Unrelated refactors or upstream OSS chart mutations outside the declared seam.

### 5. Durable Symbol & Path Pointers (Never Brittle Line Numbers)
- **DO:** Reference file paths, exported symbol/function/type names, CRD kinds, Helm value keys (`values.otelCollector.tailSampling.enabled`), or test suite names.
- **DO NOT:** Hardcode brittle file line numbers (`src/orders/service.ts:142` or `charts/loki/templates/statefulset.yaml:88`) that go stale as soon as a single commit lands.

---

## 2. Template (`## Dev & Coding-Agent Seam Brief`)

```markdown
## Dev & Coding-Agent Seam Brief
- **Target Readiness:** `ready-for-sprint` | `ready-for-agent`
- **Highest Implementation & Verification Seam:**
  - **Contract / Interface Boundary:** `<module path + exported symbol, API route, event schema, or Helm values.yaml key / CRD kind>`
  - **Verification Entry Point:** `<test file path or declarative CLI verification command>`
- **Canonical Context to Read First:**
  - **Ubiquitous Language:** `GLOSSARY.md` (terms: `<Term A>`, `<Term B>`)
  - **NFR Guardrails:** `NFR.md` (sections: `<Section 1>`, `<Section 2>`)
  - **Governing ADRs:** `<docs/adr/NNNN-title.md or None (Two-Way Door)>`
- **Runnable Verification Commands:**
  1. `<unit / contract test command>`
  2. `<declarative render / lint command (helm template, kubeconform, terraform validate)>`
  3. `<smoke / telemetry check>`
- **Out of Scope for This Slice (Do Not Implement):**
  - `<Adjacent capability handled in #ID (Full Ticket Title)>`
  - `<Permanent exclusion from .out-of-scope/<slug>.md>`
```
