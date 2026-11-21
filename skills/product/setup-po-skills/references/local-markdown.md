# Issue Tracker Configuration — Local Markdown Backlog (`docs/backlog/`)

Use this configuration when managing SAFe Features, Wayfinder Maps, User Stories, and Typed Enablers as version-controlled Markdown files inside the repository (or as the offline staging area before syncing to Jira, Azure DevOps, or GitHub Issues).

## 1. Directory & File Layout

Each Feature or Platform Capability lives in its own folder under `docs/backlog/<feature-slug>/`:

```text
docs/backlog/<feature-slug>/
├── map.md                     # Feature Wayfinder Map (wayfinder:map) + open/closed Decision Tickets
├── decisions/
│   └── D01-<decision-slug>.md # Individual child Decision Tickets (when wayfinding a large epic)
├── spec.md                    # Synthesized Feature / Platform Capability Specification (/to-feature-spec)
└── stories/
    ├── 001-<story-slug>.md    # Vertical User Story or Typed SAFe Enabler (/to-stories)
    ├── 002-<enabler-slug>.md
    └── ...
```

Archive explicitly deferred or out-of-scope items in `.out-of-scope/<slug>.md` so they do not clutter active sprint folders.

## 2. Story & Enabler Frontmatter Schema (`stories/NNN-<slug>.md`)

Every file in `docs/backlog/<feature-slug>/stories/NNN-<slug>.md` begins with YAML frontmatter:

```yaml
---
id: NNN
title: "<Short imperative title>"
feature: "<feature-slug>"
type: story | enabler-spike | enabler-arch | enabler-infra | enabler-migration | platform-capability | bug
status: raw | needs-refinement | blocked-dependency | needs-architect-input | ready-for-sprint | ready-for-agent | accepted | out-of-scope
mode: stream-aligned | platform | hybrid
blocked_by:
  - "001-<story-slug> (<Human-Readable Title>)"
unblocks:
  - "003-<story-slug> (<Human-Readable Title>)"
adr_refs:
  - "docs/adr/0001-<slug>.md"
---
```

## 3. Wayfinding Operations (`/wayfind-feature`)

- **Map File:** `docs/backlog/<feature-slug>/map.md` holds the **Feature Wayfinder Map** (`wayfinder:map`).
- **Child Decision Tickets:** Stored in `docs/backlog/<feature-slug>/decisions/DNN-<slug>.md` with frontmatter `status: open | closed`, `blocked_by: []`, and `unblocks: []`.
- Always link to decision tickets and stories using their human-readable title and relative path: `[D01: Choose OTel tail-sampling deployment model](./decisions/D01-otel-tail-sampling.md)`.
