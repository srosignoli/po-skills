# Issue Tracker Configuration — Azure DevOps Boards (SAFe Hierarchy)

Use this configuration for reading, creating, linking, and triaging SAFe backlog items in Azure DevOps Boards.

## 1. Organization, Project & Hierarchy Mapping

- **Organization / Project:** `https://dev.azure.com/<ORG>/<PROJECT>`
- **Area Path / Iteration Path:** `<PROJECT>\<TeamArea>` / `<PROJECT>\PI-<N>\Iteration-<M>`
- **SAFe Work-Item Hierarchy:**
  - **Epic:** Work Item Type `Epic`
  - **Feature / Platform Capability:** Work Item Type `Feature` (Parent: `Epic` via `System.LinkTypes.Hierarchy-Reverse`)
  - **User Story:** Work Item Type `User Story` (Parent: `Feature` via `System.LinkTypes.Hierarchy-Reverse`)
  - **SAFe Enabler (`enabler-spike`, `enabler-arch`, `enabler-infra`, `enabler-migration`, `platform-capability`):** Work Item Type `Enabler` or `User Story` / `Task` tagged with `type:<category-role>`
  - **Bug:** Work Item Type `Bug`

## 2. Dependency Link Types

- **Predecessor (Blocked By):** `System.LinkTypes.Dependency-Reverse` (`Predecessor`)
- **Successor (Blocks / Unblocks):** `System.LinkTypes.Dependency-Forward` (`Successor`)
- **Parent / Child Hierarchy:** `System.LinkTypes.Hierarchy-Reverse` / `System.LinkTypes.Hierarchy-Forward`

## 3. CLI & MCP Operations

- **Azure CLI (`az boards`):**
  - Query work items: `az boards query --wiql "<WIQL>"`
  - Show work item: `az boards work-item show --id <ID>`
  - Create work item: `az boards work-item create --type "<Type>" --title "<Title>" --description "<Markdown/HTML>" --area "<Area>" --iteration "<Iteration>"`
  - Add parent/dependency link: `az boards work-item relation add --id <ID> --relation-type <parent|predecessor|successor> --target-id <TARGET_ID>`
- **Fallback (No Live Credentials):** Stage work items as markdown files in `docs/backlog/<feature-slug>/` ready for bulk import or copy-paste.

## 4. Wayfinding Operations (`/wayfind-feature`)

- **Feature Wayfinder Map (`wayfinder:map`):**
  - Stored in the `Feature` work item description and tagged `wayfinder:map`.
- **Child Decision Tickets:**
  - Created as child work items under the `Feature` tagged `wayfinder:decision`.
  - Ordering and dependencies between decision tickets use `Predecessor` / `Successor` links.
  - When a decision is settled, close the child ticket and append a one-line summary (with full human-readable title + ID) under `## Decisions So Far` on the parent Feature work item.
