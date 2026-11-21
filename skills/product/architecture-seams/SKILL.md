---
name: architecture-seams
description: Technical PO and Platform PO discipline for identifying integration seams, contract boundaries, door classification, upstream OSS drift guardrails, expand-contract sequencing, and NFR.md maintenance.
---

# Architecture Seams — Contracts, OSS Guardrails & Migration Discipline

Use this discipline during wayfinding, feature grilling, specification authoring, story slicing, and acceptance review to anchor every product or platform change to explicit architectural boundaries and operational guardrails.

## 1. Identify the Highest Seam (Stream-Aligned vs. Platform Mode)

Always anchor requirements, contracts, and verification to the **highest stable architectural seam** rather than internal implementation details or fragile file line numbers.

- **`stream-aligned` Seams:**
  - Public REST / GraphQL / gRPC API contracts (OpenAPI, Protobuf, GraphQL SDL).
  - Asynchronous domain events and message schemas (AsyncAPI, Avro, JSON Schema, outbox topics).
  - Database schemas, persistence invariants, and state-transition boundaries.
  - External 3rd-party provider adapters and webhook boundary contracts.
  - UI / API client contract boundaries and permission enforcement gates.
- **`platform` Seams:**
  - Helm `values.yaml` schemas and Kustomize overlay interfaces consumed by workload teams.
  - Kubernetes Custom Resource Definitions (CRDs), Operator reconciliation loops, and validating/mutating admission webhooks.
  - Terraform / Pulumi / Crossplane module input variables, output contracts, and state boundaries.
  - OpenTelemetry Collector pipeline receivers, processors, routing connectors, and exporters.
  - IAM roles, Kubernetes RBAC, `NetworkPolicy`, and `PodSecurity` isolation boundaries.
  - Golden Path consumer interfaces (CI/CD reusable workflows, Backstage templates, self-service portal contracts).

When exploring existing seams in the repository, dispatch a sub-agent **with a fresh context window** to inspect the codebase, schemas, charts, CRDs, or IaC modules and report the exact contract names, symbols, and paths. Starting the sub-agent with a fresh context window ensures prior conversation assumptions do not bias discovery.

## 2. Door Classification & Blast Radius (One-Way Door vs. Two-Way Door)

Classify every architectural or contract change before slicing stories:

- **Two-Way Door (Reversible):**
  - Isolated behind an existing interface, feature flag, or default-off Helm `values.yaml` toggle.
  - Can be rolled back within minutes without coordinated consumer changes or data loss.
- **One-Way Door (High-Blast-Radius / Hard to Reverse):**
  - Breaking public API or async event schema change.
  - Destructive database schema migration or state model rewrite.
  - Cluster-wide CRD API version removal, foundational CNI/ingress/storage swap, or cross-ART dependency lock-in.
  - **Mandatory Requirement:** Every **One-Way Door** requires an explicit Architecture Decision Record in `docs/adr/NNNN-<slug>.md`, an explicit blast-radius inventory of affected consumers/teams, and a tested rollout/rollback plan.

## 3. Upstream OSS vs. Custom Drift (The Platform PO Guardrail)

When configuring, extending, or operating open-source platform software (Kubernetes, Prometheus, Grafana, Loki, Tempo, OpenTelemetry, ArgoCD, Flux, Backstage, Keycloak, Cert-Manager, Envoy, etc.):

1. **Prefer Supported Upstream Extension Points:** Always design around official upstream seams — Helm `values.yaml` overrides, Kustomize patches on documented extension points, official plugin APIs, admission webhooks, OpenTelemetry Collector processors/connectors, sidecars, and Custom Resources.
2. **Forbid Silent Forking & Invasive Patching:** Never default to forking upstream source code, building custom-patched container images, or mutating vendored upstream Helm charts directly when an upstream extension point or composition pattern can solve the problem.
3. **Flag High-Risk OSS Drift:** If a proposed requirement cannot be met without patching upstream internals or blocking clean upstream minor/major version upgrades, flag it immediately as a **High-Risk OSS Drift** finding. Require an explicit ADR in `docs/adr/` that documents the upgrade-tax cost, security patching liability, and exit strategy to return to upstream parity.

## 4. Expand–Contract Sequencing for Breaking Changes

Whenever a seam change has a wide blast radius across multiple services, asynchronous consumers, or ART teams (renaming/removing an API field, changing an event payload, migrating a CRD version or Helm `values.yaml` contract, altering a shared database column):

- **Forbid Big-Bang Cuts:** Never ship a single ticket that simultaneously breaks existing callers and requires lockstep cross-team deployment.
- **Enforce Expand–Contract Sequencing:**
  1. **Expand:** Add the new contract, field, endpoint, CRD version, or Helm chart input alongside the legacy interface. Maintain dual-read / dual-write or translation shims so all existing consumers continue working unmodified.
  2. **Migrate:** Switch consumers, workloads, or ART teams over in independent, verifiable batches.
  3. **Contract:** Remove the deprecated contract, legacy field, or compatibility shim only after live telemetry (metrics, logs, or audit queries) proves **zero active callers** over an agreed observation window.

## 5. Standing Non-Functional Guardrails (`NFR.md`)

Check and maintain `/NFR.md` inline whenever non-functional constraints are established or updated. Ensure every feature spec and enabler checks the four standing pillars:

1. **SLOs, Latency & Capacity Bounds:** Availability targets, p95/p99 latency budgets, throughput/rate limits, resource requests/limits, and quota exhaustion behavior.
2. **Security, RBAC & Multi-Tenancy:** Authentication/authorization boundaries, least-privilege IAM/RBAC, tenant isolation (`NetworkPolicy`, namespace boundaries, data partitioning), secret handling, and audit logging.
3. **Observability Signals:** Required Prometheus/OpenTelemetry metrics (with bounded label cardinality), structured log fields, distributed trace propagation, and actionable alert/runbook thresholds.
4. **Day-2 Upgrade & Rollback Safety:** Zero-downtime deployment strategy, backward compatibility window, `helm rollback` / migration reversal safety, and automated smoke verification.
