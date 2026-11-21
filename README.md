# po-skills: Agent Skills for SAFe Product Owners, Technical POs & Platform POs

`po-skills` is a collection of 21 composable agent skills for **SAFe Product Owners**, **Technical Product Owners (TPOs)**, and **Platform Product Owners**.

It focuses on **real product ownership and technical architecture alignment — not ceremonial Agile boilerplate**. Every skill is built around concrete repository truth (`GLOSSARY.md`, `NFR.md`, `docs/adr/`, `.out-of-scope/`), highest stable architectural seams, and verifiable acceptance proofs, inspired by and fully interoperable with [`mattpocock/skills`](https://github.com/mattpocock/skills).

---

## Installation & 30-Second Setup

### Step 1: Install or Link the Skills

Install via Claude Code plugin marketplace, `npx skills@latest`, or symlink locally across **Claude Code**, **Codex**, **GitHub Copilot**, and **Gemini CLI**:

```bash
# Option A: Install via skills CLI
npx skills@latest add simone/po-skills

# Option B: Clone and symlink into ~/.claude/skills, ~/.codex/skills, ~/.copilot/skills, ~/.gemini/skills
git clone https://github.com/simone/po-skills.git
cd po-skills
./scripts/link-skills.sh
```

### Step 2: Run `/setup-po-skills` in Your Repository

Open your project repository and run:

```text
/setup-po-skills
```

In 30 seconds, `/setup-po-skills` inspects your repository and binds:
1. **Team Topology Mode:** `stream-aligned`, `platform`, or `hybrid` (`docs/agents/team-context.md`)
2. **Issue Tracker & SAFe Hierarchy:** Jira, Azure DevOps, GitHub Issues, or Local Markdown (`docs/agents/issue-tracker.md`)
3. **Definition of Ready (DoR) Triage States:** Canonical category and state mappings (`docs/agents/triage-states.md`)
4. **Domain, ADR & NFR Layout:** `GLOSSARY.md` (or `GLOSSARY-MAP.md`), `NFR.md`, `docs/adr/`, and `.out-of-scope/` (`docs/agents/domain-and-nfr.md`)

Not sure which skill to run next? Run **`/ask-po`** at any point to route your current Epic, Feature, Platform Capability, or Story.

---

## Why These Skills Exist (The 4 PO / Technical PO Failure Modes)

| Failure Mode | What Goes Wrong in Practice | How `po-skills` Solves It |
|---|---|---|
| **#1: PI & Iteration Fog** | Epics arrive huge and underspecified; cross-team ART dependencies and ROAM risks explode mid-sprint because teams slice stories before resolving architectural decisions. | **[`/wayfind-feature`](./skills/product/wayfind-feature/SKILL.md)** & **[`/to-questionnaire`](./skills/productivity/to-questionnaire/SKILL.md)** maintain a live **Feature Wayfinder Map** (`wayfinder:map`) on your tracker, retiring child **Decision Tickets**, **Cross-Team ART Dependencies**, and the **ROAM Risk Register** one decision at a time. |
| **#2: Architecture vs. Product Disconnect** | Enablers, APIs, NFRs, and upstream OSS customizations drift away from user/consumer value; terms mean different things to Product, Devs, and Architects. | **[`/grill-feature`](./skills/product/grill-feature/SKILL.md)** composes **[`grilling`](./skills/productivity/grilling/SKILL.md)** + **[`domain-modeling`](./skills/product/domain-modeling/SKILL.md)** + **[`architecture-seams`](./skills/product/architecture-seams/SKILL.md)** in frontier rounds, updating `GLOSSARY.md`, `NFR.md`, and `docs/adr/` inline. |
| **#3: Value & Story Slicing Failure** | Features get chopped into horizontal layer tickets ("DB ticket", "API ticket", "UI ticket" or "Terraform ticket", "Helm ticket") with vague acceptance criteria that cannot be demoed or verified independently. | **[`/to-feature-spec`](./skills/product/to-feature-spec/SKILL.md)** & **[`/to-stories`](./skills/product/to-stories/SKILL.md)** apply **[`vertical-slicing`](./skills/product/vertical-slicing/SKILL.md)** + **[`acceptance-criteria`](./skills/product/acceptance-criteria/SKILL.md)** to produce a dependency-linked DAG of tracer-bullet vertical stories and explicitly typed SAFe Enablers. |
| **#4: Acceptance & Scope Drift** | Delivered PRs skip failure edge cases, smuggle in unrequested gold-plating, violate standing NFRs, or silently fork upstream OSS charts. | **[`/triage-backlog`](./skills/product/triage-backlog/SKILL.md)** gates the backlog with a 5-check Definition of Ready and `.out-of-scope/` memory, while **[`/accept-story`](./skills/product/accept-story/SKILL.md)** runs two parallel fresh-context sub-agents across **Axis 1 (Value, AC & Scope Drift)** and **Axis 2 (Architecture, OSS & NFR Guardrails)**. |

---

## First-Class Support for Both Stream-Aligned & Platform Teams

`po-skills` adapts its architectural lenses, slicing rules, and verification proofs based on the Team Topology mode configured in `docs/agents/team-context.md`:

| Dimension | `stream-aligned` Mode (Customer & Business Applications) | `platform` Mode (K8s, Observability, IaC, CI/CD & OSS Tooling) |
|---|---|---|
| **Primary Consumers** | End users, customer personas, partner APIs, internal business operations | Internal workload engineering squads on the ART, SREs, Golden Path consumers |
| **Highest Architectural Seams** | REST / GraphQL / gRPC endpoints, async domain events, database invariants, user workflow state machines | Helm `values.yaml`, Kubernetes CRDs, Kustomize overlays, Terraform modules, OpenTelemetry pipelines, RBAC / `NetworkPolicy` |
| **Vertical Slice Shape** | End-to-end user journey (schema → service/API → UI or consumer verification) | End-to-end platform signal or Golden Path capability (workload signal → collector/controller/chart → queryable backend & tenant verification) |
| **Architecture & OSS Guardrails** | Domain boundary integrity, One-Way Door ADRs, Expand–Contract API/schema migrations | **Upstream OSS vs. Custom Drift** (strictly prefer `values.yaml`, overlays, plugins, CRDs over brittle chart/code forks), Expand–Contract CRD/values upgrades |
| **Acceptance & Operational Proof** | BDD `Given/When/Then` scenarios, HTTP/domain error semantics, idempotency, SLO bounds | BDD scenarios **plus** **Declarative Render Proof** (`helm template`, `kubeconform`, `terraform plan`), **Live Telemetry Proof** (PromQL/LogQL/TraceQL), and **Day-2 Rollback Proof** (`helm rollback`) |

---

## Coexistence with `mattpocock/skills`

`po-skills` is designed to sit directly upstream and downstream of [`mattpocock/skills`](https://github.com/mattpocock/skills) in the same repository and agent environment:

- **Shared Repository Artifacts:** Both suites read and maintain root `GLOSSARY.md` (and `GLOSSARY-MAP.md`) and `docs/adr/NNNN-<slug>.md` without conflicting schemas.
- **Shared General Primitives:** `skills/productivity/` includes compatible [`grill-me`](./skills/productivity/grill-me/SKILL.md), [`to-questionnaire`](./skills/productivity/to-questionnaire/SKILL.md), [`wait-what`](./skills/productivity/wait-what/SKILL.md), [`handoff`](./skills/productivity/handoff/SKILL.md), [`grilling`](./skills/productivity/grilling/SKILL.md), and [`writing-for-agents`](./skills/productivity/writing-for-agents/SKILL.md).
- **Zero Product Slash-Command Collisions:** All SAFe PO orchestrators use distinct command names (`/ask-po`, `/setup-po-skills`, `/wayfind-feature`, `/grill-feature`, `/to-feature-spec`, `/to-stories`, `/triage-backlog`, `/accept-story`).
- **Clean `ready-for-agent` Handoff into `/implement` and `/tdd`:** When `/triage-backlog` marks a Story or Enabler `ready-for-agent`, its **Dev & Coding-Agent Seam Brief** (`AGENT-BRIEF.md`) gives coding skills the exact contract seam, canonical `GLOSSARY.md` / `NFR.md` / `docs/adr/` pointers, runnable verification commands, and slice boundaries they need to execute autonomously.

---

## Reference Catalog

Skills are divided into two invocation types:
- **User-invoked skills** (`disable-model-invocation: true`) are explicit slash-command orchestrators you run directly (e.g., `/grill-feature`, `/to-stories`, `/accept-story`).
- **Model-invoked skills** are underlying methodology disciplines and helpers loaded automatically by orchestrators or whenever the agent detects a matching task.

### Product (PO / Technical PO / Platform PO) — [`skills/product/`](./skills/product/README.md)

**User-invoked**
- [`/ask-po`](./skills/product/ask-po/SKILL.md) — Interactive router over the `po-skills` catalog that recommends the exact next skill for your Epic, Feature, Platform Capability, or Story.
- [`/setup-po-skills`](./skills/product/setup-po-skills/SKILL.md) — One-time repository and backlog configuration wizard for Team Topology mode, SAFe issue tracker, DoR triage states, and domain/NFR docs.
- [`/wayfind-feature`](./skills/product/wayfind-feature/SKILL.md) — Plan an oversized SAFe Epic, PI Objective, or Platform Initiative as a live Feature Wayfinder Map, retiring Decision Tickets, ART Dependencies, and ROAM Risks.
- [`/grill-feature`](./skills/product/grill-feature/SKILL.md) — Stress-test a Feature, Enabler, or Platform Capability in frontier rounds across value, domain model, architecture seams, and NFRs while updating `GLOSSARY.md`, `NFR.md`, and `docs/adr/` inline.
- [`/to-feature-spec`](./skills/product/to-feature-spec/SKILL.md) — Synthesize the grilled feature conversation into a canonical SAFe Feature or Platform Capability Specification and publish it to the tracker.
- [`/to-stories`](./skills/product/to-stories/SKILL.md) — Decompose a Feature Spec into a dependency-linked DAG of tracer-bullet Vertical Stories and Typed SAFe Enablers with BDD criteria and coding-agent seam briefs.
- [`/triage-backlog`](./skills/product/triage-backlog/SKILL.md) — Audit and move backlog items through the Definition of Ready (DoR) state machine with fresh-context verification, `AGENT-BRIEF.md`, and `.out-of-scope/`.
- [`/accept-story`](./skills/product/accept-story/SKILL.md) — Run a parallel two-axis PO acceptance review (Value/AC/Scope Drift vs. Architecture/OSS/NFR Guardrails) using two fresh-context sub-agents.

**Model-invoked**
- [`domain-modeling`](./skills/product/domain-modeling/SKILL.md) — Ubiquitous Language governance (`GLOSSARY.md` / `GLOSSARY-MAP.md`), edge-case scenario probing, and ADR (`docs/adr/`) discipline.
- [`architecture-seams`](./skills/product/architecture-seams/SKILL.md) — Highest stable seams, One-Way vs. Two-Way Doors, Upstream OSS vs. Custom Drift guardrails, Expand–Contract migrations, and `NFR.md` checks.
- [`vertical-slicing`](./skills/product/vertical-slicing/SKILL.md) — SAFe Story vs. Typed Enabler slicing discipline and dependency DAG rules for stream-aligned and platform teams.
- [`acceptance-criteria`](./skills/product/acceptance-criteria/SKILL.md) — Deterministic BDD `Given/When/Then` scenarios, NFR contract checks, Declarative Render Proof, Live Telemetry Proof, Day-2 Rollback Proof, and Highest-Seam Test Pointers.
- [`prototype`](./skills/product/prototype/SKILL.md) — Throwaway UI/workflow and declarative platform config prototyping in `.scratch/` to compare concrete options before locking specs.
- [`research`](./skills/product/research/SKILL.md) — Primary-source technical, domain, and upstream OSS research in a fresh sub-agent context window with strict citations.
- [`wizard`](./skills/product/wizard/SKILL.md) — Single-step interactive operator runbook discipline for human-only setup, provisioning, or Day-2 cutover steps.

### Productivity — [`skills/productivity/`](./skills/productivity/README.md)

**User-invoked**
- [`/grill-me`](./skills/productivity/grill-me/SKILL.md) — Relentlessly interview the user about any plan, idea, or decision in frontier rounds until every branch of the design tree is resolved.
- [`/to-questionnaire`](./skills/productivity/to-questionnaire/SKILL.md) — Turn unresolved decisions or facts into a targeted Markdown discovery questionnaire (`to-questionnaire-<slug>.md`) for a specific stakeholder or peer.
- [`/wait-what`](./skills/productivity/wait-what/SKILL.md) — Surface missing context or unstated assumptions when a message doesn't land and re-explain in plain English anchored in `GLOSSARY.md`.
- [`/handoff`](./skills/productivity/handoff/SKILL.md) — Compact the current conversation into a self-contained handoff document (`HANDOFF.md` or `handoff-<slug>.md`) for a fresh agent session or teammate.

**Model-invoked**
- [`grilling`](./skills/productivity/grilling/SKILL.md) — Core frontier-round design-tree interview discipline separating user decisions from agent environment fact-finding.
- [`writing-for-agents`](./skills/productivity/writing-for-agents/SKILL.md) — Authoring discipline for agent-consumed Markdown (`AGENTS.md`, `CLAUDE.md`, `GLOSSARY.md`, `NFR.md`, `SKILL.md`, ADRs, and specs).
