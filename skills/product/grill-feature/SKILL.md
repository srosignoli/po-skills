---
name: grill-feature
description: Stress-test a SAFe Feature, Enabler, or Platform Capability in frontier rounds by composing grilling, domain-modeling, and architecture-seams while updating GLOSSARY.md, NFR.md, and docs/adr/ inline.
disable-model-invocation: true
---

# `/grill-feature` — Feature, Domain & Architecture Seam Interview Orchestrator

You are running `/grill-feature`, the user-invoked Product Owner and Platform PO interview orchestrator that composes `grilling`, `domain-modeling`, and `architecture-seams` simultaneously to stress-test a Feature, Enabler, or Platform Capability and maintain `GLOSSARY.md`, `NFR.md`, and `docs/adr/` inline.

---

## Workflow

### Step 1: Load and Apply the Three Underlying Disciplines
Read and follow:
1. **`grilling`** (`skills/productivity/grilling/SKILL.md`) — Frontier-round decision-tree interview protocol (`❓ **Q#** - **<title>**: ...` / `➡️ <recommended answer>`), leading with a recommendation so a simple "yes" confirms.
2. **`domain-modeling`** (`skills/product/domain-modeling/SKILL.md`) — Ubiquitous language enforcement, overloaded-term sharpening, concrete edge-case scenarios, and inline `GLOSSARY.md` / `docs/adr/` updates.
3. **`architecture-seams`** (`skills/product/architecture-seams/SKILL.md`) — Highest stable seams, One-Way vs. Two-Way Door classification, Upstream OSS vs. Custom Drift guardrails, Expand–Contract migrations, and `NFR.md` checks.

### Step 2: Read Repository Context & Existing Domain / NFR Artifacts
Inspect:
- Team Topology mode (`stream-aligned`, `platform`, or `hybrid`) in `docs/agents/team-context.md` (or `AGENTS.md` / `CLAUDE.md`).
- Existing `GLOSSARY.md` (or `GLOSSARY-MAP.md`), `NFR.md`, and `docs/adr/`.
- Any active Feature Wayfinder Map (`wayfinder:map`) or draft specification passed by the PO.

### Step 3: Explore the Codebase with a Fresh-Context Sub-Agent
Dispatch a background sub-agent **with a fresh context window** to inspect the repository for existing facts (API schemas, event contracts, database migrations, Helm `values.yaml`, Kubernetes CRDs, Terraform modules, OpenTelemetry Collector pipelines, RBAC policies).
- Starting the sub-agent with a fresh context window ensures prior conversation assumptions do not bias codebase discovery.
- Never ask the Product Owner for facts that already exist in git.

### Step 4: Run Frontier Rounds Across the Three Lenses
Ask the currently unblocked **frontier questions** (typically 1–4 questions per round) using the `❓ **Q1** ... ➡️` format, tailored to `stream-aligned`, `platform`, or `hybrid` mode across three lenses:

- **Lens 1: Consumer / Actor Value, Benefit Hypothesis & Edge / Failure States**
  - Who is the exact consumer/actor (using canonical `GLOSSARY.md` terms) and what measurable outcome changes?
  - What happens in concrete edge cases and failure states (partial failures, retries/idempotency, quota exhaustion, concurrent state transitions, or noisy-neighbor tenant pressure)?
  - What should be explicitly excluded (`Out of Scope`) to keep the feature focused?

- **Lens 2: Architecture Seams, Contracts, Door Classification & OSS / Migration Strategy**
  - What is the **highest stable architectural seam** (`stream-aligned`: REST/GraphQL/gRPC API, async event schema, DB invariant; `platform`: Helm `values.yaml`, CRD schema, Terraform module interface, OTel pipeline, or Golden Path self-service interface)?
  - Is each seam change a **Two-Way Door** or a **One-Way Door**? (If One-Way Door, prepare an ADR in `docs/adr/NNNN-<slug>.md` with blast radius and rollback plan.)
  - Does this break existing callers or consumers? If yes, how is **Expand–Contract** (`Expand` → `Migrate` → `Contract` after telemetry proves zero callers) sequenced?
  - *(In `platform` or `hybrid` mode)* Does this rely strictly on **supported upstream OSS extension points** (Helm `values.yaml`, Kustomize overlays, plugins, CRDs, OTel processors) rather than custom forks or invasive chart patches? If High-Risk OSS Drift is unavoidable, require an explicit ADR.

- **Lens 3: Standing & Feature-Specific NFRs (`NFR.md`), Observability & Rollback Safety**
  - **SLOs, Latency & Capacity Bounds:** Any changes to latency budgets, rate limits, resource requests/limits, or storage bounds?
  - **Security, RBAC & Multi-Tenancy:** What IAM/RBAC permissions, `NetworkPolicy` rules, tenant isolation boundaries, or audit logs are required?
  - **Observability Signals:** Which Prometheus/OpenTelemetry metrics (with bounded cardinality), structured logs, or trace attributes prove the capability works in production?
  - **Day-2 Upgrade & Rollback Safety:** How is a safe `helm rollback`, feature-flag disable, or schema rollback verified?

### Step 5: Update `GLOSSARY.md`, `NFR.md`, and `docs/adr/` Inline
After each round of PO answers:
- Lock in settled decisions and update `GLOSSARY.md` (new or refined domain/platform terms), `NFR.md` (new or updated standing guardrails), and `docs/adr/NNNN-<slug>.md` (any One-Way Door or High-Risk OSS Drift decision) **inline in the same turn**.
- If a question requires empirical proof or external stakeholder input mid-interview, branch to `research` (sub-agent with a fresh context window), `prototype` (in `.scratch/`), or `/to-questionnaire`.

### Step 6: Conclude & Route to Spec or Story Slicing
When the decision-tree frontier is empty and the PO confirms shared understanding:
- Present a concise summary of settled decisions and the updated files (`GLOSSARY.md`, `NFR.md`, `docs/adr/`).
- Point to **`/to-feature-spec`** as the recommended next step to synthesize the canonical Feature / Platform Capability Specification (or **`/to-stories`** if the capability is already small enough to slice directly).
