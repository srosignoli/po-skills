# Domain Glossary, ADR & NFR Documentation Layout

This reference defines the repository layout and consumer rules for `docs/agents/team-context.md`, `GLOSSARY.md` (or `GLOSSARY-MAP.md`), `NFR.md`, `docs/adr/`, and `.out-of-scope/`.

## 1. `docs/agents/team-context.md` Seed Template

```markdown
# Team Context & Architectural Lens

- **Team Name / ART:** <Team or Agile Release Train name>
- **Team Topology Mode:** `stream-aligned` | `platform` | `hybrid`
- **Primary Consumers / Actors:** <External customers, internal business personas, or workload engineering squads>
- **Primary Architectural Seams:**
  - <e.g., OpenAPI v3 `/api/v1/*`, AsyncAPI Kafka events, PostgreSQL schema>
  - <e.g., Helm `charts/*/values.yaml`, Kubernetes CRDs, Terraform modules, OpenTelemetry Collector pipelines>
- **Upstream OSS Components (Platform / Hybrid):** <e.g., Kubernetes, Prometheus, Grafana, OpenTelemetry, ArgoCD, Backstage>
```

## 2. Domain Glossary & ADR Layout (`domain-modeling`)

Create domain and ADR files **lazily** (when the first canonical term or architectural decision settles) and keep them concise in accordance with `writing-for-agents`:

- **Single-Context Layout (Default):**
  - `/GLOSSARY.md` — Canonical domain and platform terms, lifecycle invariants, code/config seams, and rejected synonyms.
  - `/docs/adr/NNNN-<slug>.md` — Sequential 4-digit Architecture Decision Records (`0001-...`, `0002-...`), recording door type (`One-Way Door` vs. `Two-Way Door`), context, decision, and rollout/migration impact.
- **Multi-Context Layout (Monorepos / Multiple Bounded Contexts):**
  - `/GLOSSARY-MAP.md` — Root routing index mapping each bounded context or platform domain to its local `<context>/GLOSSARY.md` and `<context>/docs/adr/`, plus cross-context translation rules.
  - `/docs/adr/NNNN-<slug>.md` — Cross-context or system-wide ADRs.

## 3. Standing Non-Functional Guardrails (`/NFR.md`)

`/NFR.md` holds the repository's standing operational and quality guardrails across four pillars (`architecture-seams`):

1. **SLOs, Latency & Capacity Bounds** (availability, p95/p99 latency, throughput, resource requests/limits, quota exhaustion behavior).
2. **Security, RBAC & Multi-Tenancy** (authentication/authorization, least-privilege IAM/RBAC, `NetworkPolicy`/namespace isolation, secret handling, audit logs).
3. **Observability Signals** (Prometheus/OpenTelemetry metric names and cardinality bounds, structured logs, trace propagation, alert thresholds).
4. **Day-2 Upgrade & Rollback Safety** (zero-downtime rollout, `helm rollback` / schema backward compatibility window, smoke verification).

## 4. Consumer Rules for All `po-skills`

- **Every skill** (`wayfind-feature`, `grill-feature`, `to-feature-spec`, `to-stories`, `triage-backlog`, `accept-story`) must read `docs/agents/team-context.md`, `GLOSSARY.md` (or `GLOSSARY-MAP.md`), and `NFR.md` before interviewing the PO, writing specs/stories, or accepting delivered work.
- **Inline updates:** Whenever a new canonical term, standing NFR, or One-Way Door decision is agreed with the PO, update `GLOSSARY.md`, `NFR.md`, or `docs/adr/NNNN-<slug>.md` in the same turn.
- **Out-of-Scope Archive (`.out-of-scope/`):** When an item or requirement is explicitly cut during wayfinding, grilling, or triage, record it in `.out-of-scope/<slug>.md` (or the feature's `## Out of Scope` section) with a 1-line rationale so future agents do not re-introduce it as scope creep.
