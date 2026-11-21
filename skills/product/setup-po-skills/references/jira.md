# Issue Tracker Configuration — Jira (SAFe Hierarchy)

Use this configuration for reading, creating, linking, and triaging SAFe backlog items in Jira.

## 1. Project & Hierarchy Mapping

- **Jira Instance / Project Key:** `<JIRA_BASE_URL>` / `<PROJECT_KEY>`
- **SAFe Work-Item Hierarchy:**
  - **Portfolio / ART Epic:** Jira Issue Type `Epic` (or `Initiative` / `Portfolio Epic` if configured)
  - **SAFe Feature / Platform Capability:** Jira Issue Type `Feature` (or `Epic` in standard 3-tier Jira projects) — linked via `Parent`
  - **User Story:** Jira Issue Type `Story` — linked to its parent Feature via `Parent` or `Epic Link`
  - **SAFe Enabler (`enabler-spike`, `enabler-arch`, `enabler-infra`, `enabler-migration`, `platform-capability`):** Jira Issue Type `Enabler` (or `Task` / `Story` with category label `type:<category-role>`)
  - **Bug:** Jira Issue Type `Bug`

## 2. Dependency Link Types

- **Blocking link:** `Blocks` (outbound: this item unblocks the target)
- **Blocked-by link:** `is blocked by` (inbound: this item cannot complete until the blocker closes)
- **Cross-Team / ART Dependency label:** `art-dependency` (with target team/ART and target iteration in the ticket body)

## 3. Access Method & Markdown-Export Fallback

- **Primary Access:** Jira MCP server tools or `acli` / `jira` CLI / REST API v3 (`/rest/api/3/issue`).
- **Fallback (No Live Credentials):** Mirror drafts under `docs/backlog/<feature-slug>/` using the Local Markdown conventions (`spec.md`, `map.md`, `stories/NNN-<slug>.md`) so the PO can import or paste directly into Jira.

## 4. Wayfinding Operations (`/wayfind-feature`)

- **Feature Wayfinder Map (`wayfinder:map`):**
  - Represented by the parent `Feature` issue (or a dedicated tracker issue) labeled `wayfinder:map`.
  - The issue description holds the live **Feature Wayfinder Map** (`## Destination & Benefit Hypothesis`, `## Team Topology & Notes`, `## Decisions So Far`, `## Cross-Team / ART Dependencies`, `## ROAM Risk Register`, `## Fog of War (Not Yet Specified)`, `## Out of Scope`).
- **Child Decision Tickets:**
  - Created as child issues (or linked via `relates to` / `is blocked by`) labeled `wayfinder:decision`.
  - When a decision ticket is resolved, record the 1-line decision summary under `## Decisions So Far` on the parent `wayfinder:map` issue (referencing the ticket by its full human-readable title + key, never bare key alone) and transition the decision ticket to `Done` / `Closed`.
