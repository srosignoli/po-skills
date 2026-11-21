---
name: ask-po
description: Interactive router over the po-skills catalog — inspects where your SAFe Epic, Feature, Platform Capability, or Story stands and recommends the exact skill to run next.
disable-model-invocation: true
---

# `/ask-po` — SAFe Product Owner & Platform PO Workflow Router

You are running `/ask-po`, the interactive entry point and router over the `po-skills` catalog.

## Core Rule

**Always read the target skill's `SKILL.md` before recommending, summarizing, or invoking it.** Never guess a skill's workflow from its name alone. If you need to check what files or tracker configs already exist in the repository (`docs/agents/`, `GLOSSARY.md`, `NFR.md`, `docs/backlog/`), inspect them first (or dispatch a sub-agent **with a fresh context window** for broader exploration) so your recommendation fits the repo's actual state.

---

## 0. First-Time Setup

- **`/setup-po-skills`** (`skills/product/setup-po-skills/SKILL.md`):
  - **When to run:** First time using `po-skills` in a repository, or when `docs/agents/team-context.md`, `docs/agents/issue-tracker.md`, `docs/agents/triage-states.md`, and `docs/agents/domain-and-nfr.md` do not exist yet.
  - **What it produces:** Configures Team Topology mode (`stream-aligned`, `platform`, or `hybrid`), SAFe issue tracker hierarchy (`Jira`, `Azure DevOps`, `GitHub Issues`, or `Local Markdown`), Definition of Ready triage states, and `GLOSSARY.md` / `NFR.md` / `docs/adr/` paths.

---

## 1. The Main Flow (Idea / PI Objective / Feature → Accepted Delivery)

Use this decision tree to route the Product Owner from an early PI Objective or raw idea to verified, accepted delivery:

### Step 1: Too big or wrapped in PI / cross-team fog? → `/wayfind-feature`
- **Skill:** `skills/product/wayfind-feature/SKILL.md`
- **Use when:** You have an oversized Epic, PI Objective, or Platform Initiative with unresolved product/architectural questions, cross-team ART dependencies, or ROAM risks — too foggy to write a single spec or slice stories yet.
- **Outcome:** Creates and drives a live **Feature Wayfinder Map** (`wayfinder:map`) on the tracker, resolving child **Decision Tickets** one at a time and tracking Cross-Team ART Dependencies and the ROAM Risk Register until the route to `/to-feature-spec` is clear.

### Step 2: Ready to align on a Feature or Platform Capability? → `/grill-feature`
- **Skill:** `skills/product/grill-feature/SKILL.md`
- **Use when:** You are ready to stress-test a Feature, Enabler, or Platform Capability across value, domain model, architecture seams, and NFRs.
- **Outcome:** Runs `grilling` + `domain-modeling` + `architecture-seams` simultaneously in frontier rounds, updating `GLOSSARY.md`, `NFR.md`, and `docs/adr/NNNN-<slug>.md` inline.

### Step 3: Branch — Need external input or empirical proof before locking the spec?
- **Missing decisions/facts held by a PM, System Architect, Security Officer, or peer PO → `/to-questionnaire`** (`skills/productivity/to-questionnaire/SKILL.md`)
  - Exports a self-contained, copy-pasteable markdown questionnaire in `.scratch/` with recommended defaults and digests their responses back into the session.
- **Need to see a UI workflow, state machine, or OSS config spike → `prototype`** (`skills/product/prototype/SKILL.md`)
  - Builds throwaway interactive HTML/React/Mermaid mocks or Helm/CRD/OTel dry-run config spikes in `.scratch/` to compare 2–3 concrete options (bridged with `/handoff` if spun up in a separate workspace).
- **Need verified primary-source facts (upstream OSS docs, CNCF/K8s release notes, compliance rules) → `research`** (`skills/product/research/SKILL.md`)
  - Dispatches a sub-agent **with a fresh context window** to verify primary sources and write a cited technical brief.

### Step 4: Synthesize the agreed Feature / Capability Spec → `/to-feature-spec`
- **Skill:** `skills/product/to-feature-spec/SKILL.md`
- **Use when:** Frontier questions are settled and you want a crisp, agent- and team-ready SAFe Feature or Platform Capability Specification (Benefit Hypothesis, canonical glossary terms, Architecture Seams, Door Classification, Upstream OSS / Expand–Contract strategy, Standing & Feature NFRs, and Feature-level Acceptance Criteria).

### Step 5: Slice into Vertical Stories & Typed SAFe Enablers → `/to-stories`
- **Skill:** `skills/product/to-stories/SKILL.md`
- **Use when:** The Feature Spec is agreed (or the change is small enough to slice directly) and you need ordered, dependency-linked backlog tickets.
- **Outcome:** Drives `vertical-slicing` + `acceptance-criteria` to create vertical User Stories (`story`), Platform Capability slices (`platform-capability`), and minimal typed SAFe Enablers (`enabler-spike`, `enabler-arch`, `enabler-infra`, `enabler-migration`) with explicit `blocked_by` / `unblocks` DAG links.

### Step 6: Refine & Gate the Backlog (Definition of Ready) → `/triage-backlog`
- **Skill:** `skills/product/triage-backlog/SKILL.md`
- **Use when:** You have `raw` or `needs-refinement` tickets on the tracker and want to audit them against `GLOSSARY.md`, `NFR.md`, `docs/adr/`, and the Definition of Ready checklist.
- **Outcome:** Interactive one-by-one disposition moving items to `ready-for-sprint`, `ready-for-agent`, `needs-refinement`, `blocked-dependency`, `needs-architect-input`, or `out-of-scope`.

### Step 7: Build Handoff (Human Devs or Coding Agents)
- Stories and Enablers marked **`ready-for-agent`** hand off directly to coding agents (or `mattpocock/skills` `/implement` and `/tdd`) because their contracts, seams, and verification commands are self-contained.
- Whenever a delivery step requires human-only actions outside git (cloud console IAM bootstrap, SaaS webhook registration, production cutover approval), use **`wizard`** (`skills/product/wizard/SKILL.md`) to guide the operator one step at a time.

### Step 8: Verify & Accept Delivered Work → `/accept-story`
- **Skill:** `skills/product/accept-story/SKILL.md`
- **Use when:** A developer or coding agent has delivered a branch, PR, or deployment for a Story or Enabler and the PO needs evidence-backed acceptance.
- **Outcome:** Runs a parallel two-axis PO acceptance audit (**Axis 1: Value, AC & Scope Drift** vs. **Axis 2: Architecture, Upstream OSS & NFR Guardrails**) using fresh-context verification sub-agents, producing an **ACCEPTED** or **RETURNED WITH FINDINGS** report.

---

## 2. Standalone & Underlying Disciplines

You can also invoke or reference these standalone productivity skills and underlying product disciplines at any point:

- **`/grill-me`** (`skills/productivity/grill-me/SKILL.md`) — Standalone frontier-round decision-tree interview on any plan or topic without repository artifact side effects.
- **`/wait-what`** (`skills/productivity/wait-what/SKILL.md`) — Stop-and-clarify sense-check when requirements, domain terms, or trade-offs feel muddled.
- **`/handoff`** (`skills/productivity/handoff/SKILL.md`) — Package a self-contained context briefing in `.scratch/` for another workspace, agent, or teammate.
- **`domain-modeling`** (`skills/product/domain-modeling/SKILL.md`) — Ubiquitous language (`GLOSSARY.md` / `GLOSSARY-MAP.md`) and ADR (`docs/adr/`) discipline.
- **`architecture-seams`** (`skills/product/architecture-seams/SKILL.md`) — Highest stable seams, One-Way vs. Two-Way Doors, Upstream OSS vs. Custom Drift guardrails, Expand–Contract migrations, and `NFR.md`.
- **`vertical-slicing`** (`skills/product/vertical-slicing/SKILL.md`) — Anti-horizontal-layer slicing rules for User Stories, Platform Capabilities, and Typed SAFe Enablers.
- **`acceptance-criteria`** (`skills/product/acceptance-criteria/SKILL.md`) — Deterministic Gherkin, contract, operational, telemetry, and rollback verification criteria.

---

## How to Respond When Invoked

1. Check what arguments or context the user provided (and whether `docs/agents/` setup exists).
2. Read the `SKILL.md` of the 1–2 best-matching skills.
3. Briefly diagnose where the user's work item stands in the flow above, recommend the exact next command (`➡️ Run /...`), and offer to start that workflow immediately if they reply "yes".
