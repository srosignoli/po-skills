---
name: accept-story
description: Two-axis Product Owner acceptance review of delivered work (branch diff, PR, Helm/Terraform render output, test run, or demo evidence) against the originating Story or Enabler using two parallel fresh-context sub-agents.
disable-model-invocation: true
---

# `/accept-story` — Two-Axis Product Owner Acceptance Review

You are running `/accept-story`. Your job is to perform an evidence-backed, two-axis Product Owner acceptance review of delivered work (a git branch diff, pull request, Helm/Kustomize/Terraform render output, automated test run, or live demo/telemetry evidence) against the originating Story or SAFe Enabler.

---

## Process

### Step 1: Determine the Verification Target

Identify the exact delivered artifact(s) under review:
- Git diff range (`<base>..<head>`), branch name, or Pull Request number
- Declarative render output (`helm template`, `kustomize build`, `kubeconform`, `terraform plan`)
- Automated test execution output or live demo / telemetry evidence

### Step 2: Locate the Originating Story / Enabler & Canonical Docs

Load:
1. The originating Story or Enabler ticket (and parent Feature Spec if referenced) from the configured tracker (`docs/agents/issue-tracker.md`) or local backlog file.
2. `GLOSSARY.md` (or `GLOSSARY-MAP.md`), `NFR.md`, relevant `docs/adr/` records, `.out-of-scope/`, and `docs/agents/team-context.md`.

### Step 3: Spawn Two Parallel Sub-Agents with Fresh Context Windows

**Spawn two sub-agents in parallel, each started with a fresh context window**, so neither axis pollutes or masks the other and prior conversation history does not bias verification:

#### Axis 1 Sub-Agent: Value, Acceptance Criteria & Scope-Drift Reviewer
- **Context Window:** Start **with a fresh context window**.
- **Input:** Originating Story/Enabler ticket (including its `Given/When/Then` scenarios, Operational Proof criteria, and "Out of Scope for This Slice"), `GLOSSARY.md`, `.out-of-scope/`, and the delivered diff / test / demo evidence.
- **Task:**
  1. Evaluate every `Given / When / Then` scenario and operational proof criterion one by one (`PASS`, `PARTIAL`, or `MISSING`) with exact file, test, or command-output citations.
  2. Check Ubiquitous Language alignment (`GLOSSARY.md`) in public contracts, error messages, and documentation.
  3. Identify **Scope Drift**: any unrequested behavior, gold-plating, silent contract expansion, or cross-slice leakage that violates the ticket's "Out of Scope for This Slice" boundary or `.out-of-scope/`.

#### Axis 2 Sub-Agent: Architecture, OSS & NFR Guardrail Reviewer
- **Context Window:** Start **with a fresh context window**.
- **Input:** The delivered diff/config changes, `NFR.md`, `docs/adr/`, `docs/agents/team-context.md`, and the core rules from `architecture-seams` (`skills/product/architecture-seams/SKILL.md`).
- **Task:**
  1. **Contract & Door Compliance:** Check API, event, DB schema, or CRD contract backward compatibility, Expand–Contract phase compliance, and One-Way Door ADR compliance (`docs/adr/`).
  2. **Upstream OSS vs. Custom Drift (`platform` & `hybrid` modes):** Flag brittle upstream forks, hardcoded Helm template mutations where a `values.yaml` or Kustomize overlay seam exists, unpinned image tags, or undocumented High-Risk OSS Drift.
  3. **`NFR.md` Compliance:** Verify SLO/latency/resource bounds, IAM/RBAC least privilege, `NetworkPolicy` / multi-tenant isolation, and secret handling.
  4. **Day-2 Observability & Rollback Safety:** Verify required metrics (with bounded label cardinality), structured logs, traces/alerts, and clean rollback safety (`helm rollback`, feature flag, or GitOps revert without orphaned state).

### Step 4: Aggregate into the PO Acceptance Report

Compile the results from both sub-agents into the structured report below. **Do not merge or rerank findings across the two axes** — both Value/AC correctness and Architectural/NFR integrity must remain independently visible to the Product Owner.

```markdown
# PO Acceptance Report: <Ticket ID> (<Full Story / Enabler Title>)

## Verdict
`✅ ACCEPTED` | `⚠️ ACCEPTED WITH FOLLOW-UP TICKET` | `❌ CHANGES REQUESTED`

## Axis 1: Value, Acceptance Criteria & Scope Drift

### Scenario & Operational Proof Verification
| # | Scenario / Proof Criterion | Status (`PASS` / `PARTIAL` / `MISSING`) | Evidence Citation (File / Test / Output) |
|---|---|---|---|
| 1 | <Scenario 1 title> | `PASS` | `<test or artifact citation>` |

### Scope Drift & Ubiquitous Language Findings
- **Scope Drift:** <None detected — strictly within slice boundary | Details of unrequested behavior or cross-slice leakage>
- **Glossary Alignment (`GLOSSARY.md`):** <Pass | Terms needing correction>

## Axis 2: Architecture, OSS & NFR Guardrails

- **Contract & Door Compliance (`docs/adr/`):** <Pass | Findings on API/event/CRD compatibility or Expand–Contract>
- **Upstream OSS vs. Custom Drift (`platform` mode):** <Pass (Clean upstream extension seams) | Findings on chart mutations / fork drift>
- **`NFR.md` Guardrails (SLO / Security / RBAC / Tenancy):** <Pass | Findings>
- **Day-2 Observability & Rollback Safety:** <Pass | Findings on metrics/logs/traces/alerts or rollback safety>

## Required Actions / Follow-Up Slices

### Blockers Before Acceptance (Must Fix in This Ticket)
- <Numbered list of blocking gaps from Axis 1 or Axis 2, or `None`>

### Follow-Up Backlog Slices (Non-Blocking Tickets to Create)
- <Follow-up Story or Enabler candidates discovered during acceptance, or `None`>
```

### Step 5: Post-Acceptance Tracker Transition & Runbook Option

- If the PO confirms acceptance (`✅ ACCEPTED` or `⚠️ ACCEPTED WITH FOLLOW-UP TICKET`), transition the ticket to `accepted` on the configured tracker (`docs/agents/triage-states.md`) and offer to create any follow-up slices.
- If human-only cutover, provisioning, or verification steps remain outside git, offer to generate and walk through an interactive step-by-step operator runbook using **`wizard`** (`skills/product/wizard/SKILL.md`).
