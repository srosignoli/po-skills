# Issue Tracker Configuration — GitHub Issues (SAFe Hierarchy)

Use this configuration for managing SAFe Features, Wayfinder Maps, User Stories, and Typed Enablers in GitHub Issues via the `gh` CLI.

## 1. Repository & SAFe Work-Item Hierarchy

- **Repository:** `<owner>/<repo>`
- **Hierarchy Mapping:**
  - **Epic / PI Initiative:** Milestone or parent Issue labeled `type:epic`
  - **Feature / Platform Capability:** Parent Issue labeled `type:feature` (or `type:platform-capability`)
  - **User Story:** Child Issue (via GitHub Sub-issues or parent tasklist `- [ ] #N`) labeled `type:story`
  - **SAFe Enabler:** Child Issue labeled `type:enabler-spike`, `type:enabler-arch`, `type:enabler-infra`, `type:enabler-migration`, or `type:platform-capability`
  - **Bug:** Issue labeled `type:bug`

## 2. Dependency Conventions

- Use native GitHub issue blocking relationships where enabled, and always mirror explicit dependency lines at the top of the issue body:
  - `Blocked by: #12 (<Human-Readable Title of #12>)`
  - `Unblocks: #15 (<Human-Readable Title of #15>)`
- Always include the issue's human-readable title next to `#N` — never write bare `#N` references.

## 3. Recommended Label Setup

Run once to seed canonical labels if missing:

```bash
# Category role labels
for l in "type:feature" "type:story" "type:enabler-spike" "type:enabler-arch" "type:enabler-infra" "type:enabler-migration" "type:platform-capability" "type:bug" "wayfinder:map" "wayfinder:decision"; do
  gh label create "$l" --force
done

# Triage & Definition of Ready state labels
for s in "state:raw" "state:needs-refinement" "state:blocked-dependency" "state:needs-architect-input" "state:ready-for-sprint" "state:ready-for-agent" "state:accepted" "state:out-of-scope"; do
  gh label create "$s" --force
done
```

## 4. Common `gh issue` Operations

- **Create issue:** `gh issue create --title "<Title>" --label "<labels>" --body-file <file>`
- **View issue with comments:** `gh issue view <N> --comments`
- **Edit issue body/labels:** `gh issue edit <N> --body-file <file> --add-label "<label>" --remove-label "<old-label>"`
- **List open decision tickets for a map:** `gh issue list --label "wayfinder:decision" --state open`

## 5. Wayfinding Operations (`/wayfind-feature`)

- **Feature Wayfinder Map (`wayfinder:map`):**
  - A parent GitHub Issue labeled `wayfinder:map` and `type:feature`.
- **Child Decision Tickets (`wayfinder:decision`):**
  - Open child issues labeled `wayfinder:decision` linked from the parent map's `## Fog of War` or tasklist.
  - When a decision is settled, close the decision issue (`gh issue close <N> --comment "<Decision summary>"`) and update `## Decisions So Far` on the parent `wayfinder:map` issue.
