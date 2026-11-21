# Backlog Triage & Definition of Ready (DoR) State Vocabulary

This file defines the canonical work-item categories, triage lifecycle states, and Definition of Ready (DoR) gates used by `/to-stories`, `/triage-backlog`, and `/accept-story`.

## 1. Canonical Category Roles (`type`)

| Canonical Role | SAFe Work-Item Role | Primary Purpose |
|---|---|---|
| `story` | User Story | Vertical slice delivering observable business/user value through an architectural seam. |
| `enabler-spike` | Exploration Enabler (Spike) | Time-boxed research, prototype, or operational benchmark to retire a specific technical/product question and produce an ADR or decision. |
| `enabler-arch` | Architectural Enabler | Seam contract, schema, interface boundary, or expand-stage foundation required before consumer stories can execute. |
| `enabler-infra` | Infrastructure Enabler | Runtime infrastructure, IAM/RBAC, Terraform module, network policy, or observability pipeline provisioning. |
| `enabler-migration` | Migration Enabler | Stateful data backfill, dual-write/dual-read shim, workload cutover batch, or contract-stage cleanup in an Expand–Contract sequence. |
| `platform-capability` | Platform Capability Slice | Self-service Golden Path interface, Helm chart / CRD capability, or developer platform workflow consumed by internal teams. |
| `bug` | Defect / Bug | Correction of a regression, contract violation, or NFR breach. |

## 2. Canonical Triage State Roles (`status`)

| Canonical State Role | Meaning & Allowed Transitions |
|---|---|
| `raw` | Newly captured idea, story stub, or unrefined ticket. Must pass `/triage-backlog` before sprint commitment. |
| `needs-refinement` | Missing canonical `GLOSSARY.md` terms, clear architectural seam, deterministic AC, or small enough slicing. Needs PO refinement (`/grill-feature` or `/to-stories`). |
| `blocked-dependency` | Cannot execute until an upstream story, enabler, or cross-ART dependency closes. Blockers must be linked explicitly. |
| `needs-architect-input` | Touches an unresolved One-Way Door, High-Risk OSS Drift decision, or cross-ART contract requiring System/Platform Architect sign-off (`docs/adr/`). |
| `ready-for-sprint` | Passes the Definition of Ready (DoR) for a human engineering squad. |
| `ready-for-agent` | Passes the full `ready-for-sprint` DoR **plus** self-contained agent-execution checks (explicit contract/seam pointers, runnable verification commands, zero ambiguous hidden context). |
| `accepted` | Verified and accepted by the PO via `/accept-story` across both Value/AC and Architecture/NFR axes. |
| `out-of-scope` | Explicitly descoped or deferred; archived in `.out-of-scope/` or closed on the tracker with rationale. |

## 3. Definition of Ready (DoR) Checklist

A work item can transition to `ready-for-sprint` (and `ready-for-agent`) only when all applicable checks pass:

1. **Ubiquitous Language:** Uses canonical terms from `GLOSSARY.md` (zero banned synonyms or ambiguous overloaded terms).
2. **Value or Unblocking Statement:** States a clear consumer/business value statement (`story` / `platform-capability`) or explicitly links the downstream stories it unblocks (`enabler-*`).
3. **Architectural Seam & Door Type:** Names the highest stable seam (API/event/DB contract or Helm `values.yaml`/CRD/Terraform/OTel seam) and classifies **Two-Way Door** vs. **One-Way Door** (with linked `docs/adr/NNNN-<slug>.md` if One-Way Door).
4. **Upstream OSS & Expand–Contract Guardrails:** Confirms no silent upstream OSS forking (`platform` mode) and follows Expand–Contract sequencing if breaking an existing contract.
5. **Deterministic Acceptance Criteria & Verification:** Includes positive, negative/edge, and NFR/operational checks (`acceptance-criteria`), plus concrete verification commands for `ready-for-agent`.
6. **Dependencies Explicit:** All `blocked_by` and `unblocks` links are recorded with human-readable titles.

## 4. Tracker Label / Status Mapping Table

Customize this table in `docs/agents/triage-states.md` if your tracker uses existing workflow statuses or labels:

| Canonical Role / State | Jira Status / Issue Type / Label | Azure DevOps State / Type / Tag | GitHub Label |
|---|---|---|---|
| `story` | Issue Type: `Story` | Type: `User Story` | `type:story` |
| `enabler-*` | Issue Type: `Enabler` + `type:<role>` | Type: `Enabler` + `type:<role>` | `type:<role>` |
| `platform-capability` | Issue Type: `Story`/`Feature` + `type:platform-capability` | Tag: `type:platform-capability` | `type:platform-capability` |
| `raw` | Status: `Funnel` / `To Do` (`state:raw`) | State: `New` (`state:raw`) | `state:raw` |
| `needs-refinement` | Status: `Refinement` (`state:needs-refinement`) | State: `New` (`state:needs-refinement`) | `state:needs-refinement` |
| `blocked-dependency` | Status: `Blocked` (`state:blocked-dependency`) | Tag: `state:blocked-dependency` | `state:blocked-dependency` |
| `needs-architect-input` | Label: `state:needs-architect-input` | Tag: `state:needs-architect-input` | `state:needs-architect-input` |
| `ready-for-sprint` | Status: `Ready` (`state:ready-for-sprint`) | State: `Approved` (`state:ready-for-sprint`) | `state:ready-for-sprint` |
| `ready-for-agent` | Label: `state:ready-for-agent` | Tag: `state:ready-for-agent` | `state:ready-for-agent` |
| `accepted` | Status: `Done` / `Accepted` | State: `Closed` / `Resolved` | `state:accepted` (closed) |
| `out-of-scope` | Status: `Won't Do` (`state:out-of-scope`) | State: `Removed` | `state:out-of-scope` (closed) |
