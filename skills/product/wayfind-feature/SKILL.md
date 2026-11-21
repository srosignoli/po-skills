---
name: wayfind-feature
description: Plan an oversized SAFe Epic, PI Objective, or Platform Initiative as a live Feature Wayfinder Map on the tracker, resolving Decision Tickets, Cross-Team ART Dependencies, and ROAM Risks one at a time until ready for /to-feature-spec.
disable-model-invocation: true
---

# `/wayfind-feature` — Feature Wayfinder Map, ART Dependency & ROAM Risk Planner

You are running `/wayfind-feature`, the upstream discovery planner for oversized SAFe Epics, PI Objectives, and Platform Initiatives that are still wrapped in product, architectural, or cross-team fog.

## 1. Core Principles

1. **Plan decisions & dependencies, don't slice stories prematurely:**
   - Wayfinding resolves open product, domain, architectural, and upstream OSS decisions and surfaces cross-team ART dependencies and ROAM risks *before* story slicing (`/to-stories`) begins.
2. **Refer by name, never bare IDs:**
   - Always wrap ticket, issue, or ADR references in their full human-readable title (e.g., `#14 (Choose OTel tail-sampling deployment model)` or `[D01: Choose OTel tail-sampling deployment model](./decisions/D01-otel-tail-sampling.md)`). Never write bare `#14` or `PROJ-104`.
3. **Keep the tracker map as the single source of truth:**
   - Read `docs/agents/issue-tracker.md` and `docs/agents/team-context.md` (or fall back to `docs/backlog/<feature-slug>/map.md` if no tracker is configured yet) so the **Feature Wayfinder Map** (`wayfinder:map`) and its child **Decision Tickets** (`wayfinder:decision`) live on the configured tracker.

---

## 2. The Feature Wayfinder Map (`wayfinder:map`) Template

Maintain the parent `wayfinder:map` issue/file using this exact structure:

```markdown
# Feature Wayfinder Map: <Feature / Initiative Title>

## Destination & Benefit Hypothesis
- **For:** <Target customer persona, business unit, or internal workload engineering squad>
- **Who needs:** <Core capability or problem solved>
- **The:** <Feature or Platform Capability name>
- **Provides:** <Measurable outcome / business or operational value>
- **We will know we have arrived when:** <2–4 concrete arrival signals / leading indicators>

## Team Topology & Notes
- **Mode:** `stream-aligned` | `platform` | `hybrid`
- **Canonical Docs:** `GLOSSARY.md` (or `GLOSSARY-MAP.md`), `NFR.md`, `docs/adr/`
- **Primary Seams Involved:** <High-level APIs, events, CRDs, Helm charts, Terraform modules, or OTel pipelines>

## Decisions So Far
<!-- One-line gist per closed decision ticket + link with full human-readable title -->
- [x] `<Ticket ID/Link> (<Full Human-Readable Title>)` — <1-line decision summary + link to ADR if One-Way Door>

## Cross-Team / ART Dependencies
- **[Upstream / Blocking]** `<Dependency Name>` — **Owner:** `<Team/ART>` | **Target Iteration:** `<PI-N / Iter-M>` | **Seam / Contract:** `<API / Event / CRD / Helm values contract>` | **Status:** `<Open | Agreed | Delivered>`
- **[Downstream / Consumer]** `<Consumer Impact>` — **Owner:** `<Team/ART>` | **Target Iteration:** `<PI-N / Iter-M>` | **Seam / Contract:** `<Expand-Contract or Golden Path interface>` | **Status:** `<Notified | Migrating | Complete>`

## ROAM Risk Register
- **[Resolved]** `<Risk>` — <How it was retired + link to Decision Ticket / ADR>
- **[Owned]** `<Risk>` — **Owner:** `<Person/Team>` | **Target Resolution:** `<Iteration/Date>` | **Action:** <Next concrete step>
- **[Accepted]** `<Risk>` — **Rationale & Blast Radius:** <Why we accept this residual risk and how we monitor it>
- **[Mitigated]** `<Risk>` — **Mitigation Plan & Rollback Trigger:** <Fallback, feature flag, or expand-contract safeguard>

## Fog of War (Not Yet Specified)
<!-- Open frontier Decision Tickets and unmapped territory not yet ready to ticket -->
- [ ] `<Ticket ID/Link> (<Full Human-Readable Title>)` — *Frontier / Unblocked* (or *Blocked by: `<Ticket ID> (<Title>)`*)
- **Unmapped Territory:** <Bullets for downstream areas purposefully deferred until current frontier decisions settle>

## Out of Scope
<!-- Items explicitly cut to protect PI / Feature focus (also mirrored in .out-of-scope/ if needed) -->
- `<Excluded capability>` — <1-line rationale>
```

---

## 3. Child Decision Tickets (`wayfinder:decision`)

Each child Decision Ticket represents **one concrete product, domain, architectural, or OSS decision** sized to resolve in a single focused session:

```markdown
# Decision: <Clear Question Title?>

- **Parent Map:** `<Map ID/Link> (<Map Title>)`
- **Blocked By:** `<None or Ticket ID/Link (<Full Title>)>`
- **Unblocks:** `<Downstream Decision Tickets or Feature Spec sections>`

## Question
<The specific decision that must be made, stated clearly using canonical `GLOSSARY.md` terms.>

## Why This Matters / What It Unblocks
<Why we cannot lock the Feature Spec or slice stories until this is answered; whether it is a One-Way Door or Two-Way Door.>

## Context & Pointers
- **Code / Config Seams:** <Relevant schemas, APIs, Helm `values.yaml`, CRDs, or Terraform modules>
- **Candidate Options / Initial Recommendation:** <2–3 viable choices and trade-offs>
```

---

## 4. Session Loop

Each time `/wayfind-feature` is invoked:

1. **Load or Initialize the Map:**
   - Read `docs/agents/team-context.md`, `docs/agents/issue-tracker.md`, `GLOSSARY.md`, `NFR.md`, and `docs/adr/`.
   - If a `wayfinder:map` issue/file already exists for the feature, load it and query all open child `wayfinder:decision` tickets.
   - If none exists yet, dispatch a sub-agent **with a fresh context window** to inspect existing repository seams, draft the initial **Feature Wayfinder Map** and the first 2–4 frontier **Decision Tickets**, confirm with the PO, and create them on the tracker.
2. **Pick an Unblocked Frontier Decision Ticket with the PO:**
   - Present the currently unblocked `wayfinder:decision` tickets and recommend which one to tackle right now (`➡️`).
3. **Resolve the Decision Ticket:**
   - Drive the decision to closure using the appropriate tool:
     - **`grilling` + `domain-modeling` + `architecture-seams`:** Frontier-round interview with the PO.
     - **`research`:** Dispatch a sub-agent **with a fresh context window** to verify primary sources (upstream OSS docs, CNCF/K8s release notes, codebase schemas) when empirical facts are missing.
     - **`prototype`:** Build a quick UI/flow mock or Helm/CRD/OTel config spike in `.scratch/` to compare options concretely.
     - **`/to-questionnaire`:** Export an async stakeholder questionnaire if the decision belongs to a PM, System Architect, or Security Officer.
4. **Record Outcomes Inline:**
   - Update `GLOSSARY.md`, `NFR.md`, and (for any **One-Way Door** or **High-Risk OSS Drift** decision) create/update `docs/adr/NNNN-<slug>.md`.
5. **Close the Decision Ticket & Update the Map:**
   - Close the resolved child Decision Ticket with the final decision summary.
   - Add its one-line gist (with full human-readable title + link) to `## Decisions So Far` on the parent `wayfinder:map`.
   - Update `## Cross-Team / ART Dependencies` and `## ROAM Risk Register` (`[Resolved]`, `[Owned]`, `[Accepted]`, `[Mitigated]`).
   - Graduate any newly unlocked questions from `## Fog of War (Not Yet Specified)` into new child Decision Tickets.
6. **Check Arrival:**
   - When `## Fog of War` has no remaining blocking Decision Tickets and the destination is clear, tell the PO the map is complete and recommend running `/to-feature-spec` to synthesize the canonical Feature Specification.
