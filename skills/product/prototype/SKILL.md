---
name: prototype
description: Build a fast, throwaway prototype (interactive UI variation, state-machine/contract simulator, or OSS config spike) to settle an open product or platform decision during discovery or refinement.
---

# Prototype — Fast Decision-Settling Prototyping Discipline

Invoke this discipline during discovery (`/wayfind-feature`), grilling (`/grill-feature`), or spike execution (`[Enabler: Spike]`) when prose discussion cannot reliably settle a workflow, state machine, API contract, or upstream OSS configuration question.

## 1. Core Rule: Prototype to Decide, Not to Ship

- A prototype exists strictly to **compress uncertainty into a verified decision**.
- Keep all prototype artifacts isolated under `.scratch/prototypes/<slug>/` (or an explicit temporary spike directory) so throwaway code never pollutes production packages or charts.
- When you need facts about existing repo contracts, styles, or Helm charts before building the prototype, dispatch a sub-agent **with a fresh context window** to inspect the repo and return only the relevant contract or config snippets.

## 2. Three Prototyping Modes

Choose the lightest mode that directly answers the open frontier question:

### Mode A: Interactive HTML / UI Variation Prototype (`stream-aligned`)
- **When to use:** Stakeholders or POs are debating user workflows, information density, multi-step wizard vs. inline editing, or empty/error state UX.
- **How to build:** Create a single self-contained `.scratch/prototypes/<slug>/index.html` file (with inline CSS/JS and a top switcher bar) that renders **2–3 meaningfully different workflow or layout variations** side-by-side or via toggle tabs using realistic domain data from `GLOSSARY.md`.
- **Decision output:** User selects a variation (or hybrid), and you extract the winning interaction rules and state transitions into the Feature Spec and Acceptance Criteria.

### Mode B: State Machine / Contract / Payload Simulator (`stream-aligned` & `platform`)
- **When to use:** Complex lifecycle transitions, idempotency rules, partial failure compensation, async event ordering, or API/webhook payload schemas need concrete stress-testing.
- **How to build:** Create a minimal runnable script or schema test fixture in `.scratch/prototypes/<slug>/` that runs happy-path and adversarial edge-case inputs through the state machine or JSON Schema / OpenAPI / Protobuf contract and prints the state transition table.
- **Decision output:** Extract the verified state transition table, invariant rules, and canonical payload examples into `GLOSSARY.md`, `docs/adr/`, or the Feature Spec.

### Mode C: Platform / OSS Config Spike (`platform`)
- **When to use:** Verifying whether an upstream OSS extension point (Helm `values.yaml` override, Kustomize overlay, OpenTelemetry Collector processor rule, Prometheus relabeling rule, Kyverno/OPA policy, or CRD validation webhook) actually behaves as expected without custom forks.
- **How to build:** Create a minimal local manifest, Docker Compose, or `helm template` / `otelcol validate` fixture under `.scratch/prototypes/<slug>/` and execute the CLI validation or local container smoke test.
- **Decision output:** Extract the exact working `values.yaml` block, processor snippet, or policy rule into the Feature Spec or ADR in `docs/adr/NNNN-<slug>.md`, and clean up the scratch artifacts once recorded.
