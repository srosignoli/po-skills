# Product Skills (`skills/product/`)

SAFe Product Owner, Technical Product Owner (TPO), and Platform Product Owner workflows and methodology references supporting both **`stream-aligned`** product teams and **`platform`** teams (Kubernetes, Observability, IaC, CI/CD, and upstream OSS tooling).

## User-invoked

- [`ask-po`](./ask-po/SKILL.md) — Interactive router over the `po-skills` catalog that inspects where your Epic, Feature, Platform Capability, or Story stands and recommends the exact skill to run next.
- [`setup-po-skills`](./setup-po-skills/SKILL.md) — One-time repository and backlog configuration wizard for Team Topology mode (`stream-aligned`, `platform`, `hybrid`), SAFe issue tracker hierarchy, DoR triage states, and `GLOSSARY.md` / `NFR.md` / `docs/adr/` layout.
- [`wayfind-feature`](./wayfind-feature/SKILL.md) — Upstream discovery planner for oversized SAFe Epics, PI Objectives, and Platform Initiatives using a live Feature Wayfinder Map (`wayfinder:map`), child Decision Tickets, Cross-Team ART Dependencies, and a ROAM Risk Register.
- [`grill-feature`](./grill-feature/SKILL.md) — Multi-lens feature, domain, and architecture interview orchestrator that composes `grilling`, `domain-modeling`, and `architecture-seams` while updating `GLOSSARY.md`, `NFR.md`, and `docs/adr/` inline.
- [`to-feature-spec`](./to-feature-spec/SKILL.md) — Synthesizes a grilled feature conversation into a canonical SAFe Feature or Platform Capability Specification with Verification & Acceptance Seams, Benefit Hypothesis, Architecture & OSS Decisions, and NFR Guardrails.
- [`to-stories`](./to-stories/SKILL.md) — Breaks a Feature Spec into a dependency-linked DAG of tracer-bullet Vertical User/Consumer Stories and Typed SAFe Enablers with deterministic BDD acceptance criteria and coding-agent seam briefs.
- [`triage-backlog`](./triage-backlog/SKILL.md) — Moves backlog items through the PO Definition of Ready (DoR) state machine with fresh-context verification, `AGENT-BRIEF.md` seam pointers, and `.out-of-scope/` permanent scope memory.
- [`accept-story`](./accept-story/SKILL.md) — Runs a parallel two-axis PO acceptance review (**Axis 1: Value, Acceptance Criteria & Scope Drift** vs. **Axis 2: Architecture, OSS & NFR Guardrails**) using two fresh-context sub-agents.

## Model-invoked

- [`domain-modeling`](./domain-modeling/SKILL.md) — Ubiquitous Language discovery and governance (`GLOSSARY.md` / `GLOSSARY-MAP.md`), concrete scenario edge-case probing, and Architecture Decision Record (`docs/adr/`) hygiene.
- [`architecture-seams`](./architecture-seams/SKILL.md) — Technical & Platform PO discipline for identifying highest stable seams, classifying One-Way vs. Two-Way Doors, guarding against Upstream OSS Fork Drift, sequencing Expand–Contract migrations, and enforcing `NFR.md`.
- [`vertical-slicing`](./vertical-slicing/SKILL.md) — SAFe Story vs. Typed Enabler slicing discipline (`[Enabler: Spike]`, `[Enabler: Architecture]`, `[Enabler: Infra/NFR]`, `[Enabler: Expand-Contract]`, `[Platform Capability]`) and dependency DAG rules.
- [`acceptance-criteria`](./acceptance-criteria/SKILL.md) — Deterministic verification discipline combining BDD `Given/When/Then` scenarios in `GLOSSARY.md` terms, NFR contract checks, Declarative Render Proof, Live Telemetry Proof, Day-2 Rollback Proof, and Highest-Seam Test Pointers.
- [`prototype`](./prototype/SKILL.md) — Throwaway product and platform prototyping discipline in `.scratch/` for comparing 2–3 concrete UI/workflow mocks or Helm/CRD/OTel declarative dry-run spikes before locking specs.
- [`research`](./research/SKILL.md) — Primary-source technical, domain, and upstream OSS research discipline executed in a fresh sub-agent context window with strict citation and fact-vs-inference separation.
- [`wizard`](./wizard/SKILL.md) — Single-step interactive operator runbook discipline for guiding humans through manual external setup, cloud IAM bootstrap, or Day-2 cutover and rollback steps.
