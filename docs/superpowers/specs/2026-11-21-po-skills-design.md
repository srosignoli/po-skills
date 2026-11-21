# `po-skills`: Skillset Architecture & Specification for SAFe Product Owners & Technical Product Owners

**Date:** 2026-11-21  
**Baseline Reference:** [`mattpocock/skills`](https://github.com/mattpocock/skills)  
**Target Repository:** `/home/simone/projects/po-skills`  
**Target Roles:** SAFe Product Owner (PO), Technical Product Owner (TPO), Architect-background PO, and Platform Team PO (K8s, Observability, IaC, OSS Customization, Internal Developer Platforms).

---

## 1. Executive Analysis: Why `mattpocock/skills` Works & What Changes for a PO / TPO

### 1.1 The 4 Design Laws Behind `mattpocock/skills`
An analysis of `mattpocock/skills` shows that its effectiveness comes from four strict architectural principles rather than rigid process templates:

1. **Failure-Mode Driven, Not Process-Owned:** Every skill exists to counteract a concrete, recurring failure mode (Misalignment, Verbosity/Jargon Drift, Broken Code, Architectural Entropy) without hijacking the human's control.
2. **Two-Tier Invocation Axis:**
   - **User-invoked (`/command`):** Top-level workflow orchestrators (`disable-model-invocation: true`) that move work from one state to the next along an idea-to-ship spine. A user-invoked skill may invoke model-invoked skills, never another user-invoked skill.
   - **Model-invoked (disciplines):** Reusable thinking primitives (`grilling`, `domain-modeling`, `codebase-design`, `tdd`) that hold the core rigor and can be composed by orchestrators or invoked autonomously when the context fits.
3. **Codebase + Persistent Memory Grounding:** The agent does not interview the user in a vacuum. It dispatches background sub-agents to inspect the repository for facts, cross-references `GLOSSARY.md` and `docs/adr/`, and challenges contradictions between spoken assumptions and actual system state.
4. **Tracker-Agnostic State Machine:** A single setup skill binds the abstract workflow to whatever issue tracker the team uses (Jira, Azure DevOps, GitHub Issues, GitLab, or Local Markdown files).

### 1.2 The 4 Failure Modes of a SAFe PO / Technical PO / Platform PO
While `mattpocock/skills` optimizes for an **individual engineer** moving from idea to code, a **SAFe PO / Technical PO** operates across business stakeholders, System Architects, Agile Release Train (ART) dependencies, human Scrum teams, and AI coding agents. `po-skills` is engineered around four primary PO/TPO failure modes:

| # | Failure Mode | What Goes Wrong in Practice | The `po-skills` Countermeasure |
| :- | :--- | :--- | :--- |
| **1** | **PI / Iteration Fog & Dependency Bottlenecks** | Epics, PI Objectives, and Platform Initiatives arrive oversized and under-specified; cross-team ART dependencies, ROAM risks, and open stakeholder/architect questions are discovered mid-sprint. | **`/wayfind-feature`** (Decision & Dependency Map + ROAM register) + **`/to-questionnaire`** (async discovery for PMs, Architects, SMEs). |
| **2** | **Architecture vs. Product Disconnect** | Technical Enablers, API/event contracts, NFRs, and OSS customization boundaries (e.g., Helm/K8s/OTel seams vs. upstream drift) are disconnected from user or platform-consumer value. Ubiquitous language drifts across teams. | **`/grill-feature`** composing **`grilling`** + **`domain-modeling`** (`GLOSSARY.md`, `docs/adr/`) + **`architecture-seams`** (`NFR.md`, 1-way/2-way doors, OSS seams). |
| **3** | **Value & Story Slicing Failure** | Features are split horizontally by technical layer ("DB ticket, API ticket, UI ticket" or "Terraform ticket, Helm ticket, Grafana ticket") or lack deterministic BDD and operational acceptance criteria for devs and coding agents. | **`/to-feature-spec`** + **`/to-stories`** powered by **`vertical-slicing`** (Tracer-Bullet User Stories + Typed SAFe Enablers with blocking edges) and **`acceptance-criteria`**. |
| **4** | **Acceptance & Scope Drift** | Delivered increments or PRs silently skip edge cases, violate NFRs, introduce unrequested scope ("gold-plating"), or break upstream OSS upgrade paths; verifying stories takes excessive manual back-and-forth. | **`/triage-backlog`** (Definition of Ready state machine) + **`/accept-story`** (parallel two-axis PO acceptance: Value/AC fit vs. Architecture/OSS/NFR guardrails). |

---

## 2. Team Topology Modes: Stream-Aligned vs. Platform Teams

A standard Agile skillset fails when applied to a **Platform Team** (configuring and customizing OSS tools like Kubernetes, OpenTelemetry, Prometheus/Grafana, ArgoCD, Terraform, Backstage) because the consumer is an internal developer, SRE, or workload rather than an end-customer, and **Technical Enablers / Platform Capabilities are first-class products**.

`/setup-po-skills` configures a `TEAM-CONTEXT.md` (or section in `AGENTS.md`) with one of three **Team Topology Modes** (`stream-aligned`, `platform`, or `hybrid`), which adapts the lens of every skill:

| Dimension | `stream-aligned` Mode (End-User Product / API) | `platform` Mode (K8s, Observability, IaC, OSS Tooling) |
| :--- | :--- | :--- |
| **Primary Consumer / Actor** | End-user, Customer Admin, External API Integrator. | Internal Developer, Consuming ART Team, SRE, Workload/Pipeline. |
| **Primary Seams Inspected** | REST/GraphQL/gRPC contracts, Domain Events, DB Schemas, UI state machines. | Helm `values.yaml` / Kustomize overlays, K8s CRDs/Operators, Terraform module inputs/outputs, OTel collector pipelines, Network/IAM policies. |
| **Architecture & Risk Focus** | Bounded context coupling, breaking API changes, expand-contract schema migrations. | **Upstream OSS vs. Custom Drift** (using supported extension points vs. brittle forks), cluster blast radius, tenant isolation, zero-downtime upgrade & rollback. |
| **Vertical Slice Definition** | Narrow end-to-end path across DB → API → UI delivering observable user value. | Narrow end-to-end **Signal or Capability Path** (e.g., one workload emitting telemetry through collector to queryable storage + Golden Path consumer interface). |
| **Enabler Linkage** | Must declare which User Story it unblocks (`Blocked by:` edge). | First-class deliverable: links either to an **Unblocked ART Consumer Team**, a **Platform Capability**, or a measurable **Operational/NFR Outcome** (SLO, CVE, cost, upgrade parity). |
| **Acceptance Proof** | BDD (`Given/When/Then`) + integration/E2E test seam + UI/API evidence. | BDD (`Given/When/Then`) + **Declarative Render Proof** (`helm template`, `terraform plan`, `kubeconform`) + **Live Telemetry/Smoke Proof** & **Day-2 Rollback/Runbook check**. |

---

## 3. End-to-End Spine & Comparative Mapping

### 3.1 Workflow Spine

```mermaid
flowchart LR
    subgraph Setup["0. Repo & Tracker Binding"]
        SP["/setup-po-skills"]
        AP["/ask-po"]
    end
    subgraph Upstream["1. PI & Feature Fog"]
        WF["/wayfind-feature"]
        TQ["/to-questionnaire"]
    end
    subgraph Alignment["2. Product + Arch Alignment"]
        GF["/grill-feature"]
        PR["prototype (model)"]
        RS["research (model)"]
    end
    subgraph Specification["3. Spec & Slicing"]
        FS["/to-feature-spec"]
        TS["/to-stories"]
    end
    subgraph Execution["4. Backlog & Acceptance"]
        TB["/triage-backlog"]
        AS["/accept-story"]
        WZ["wizard (model)"]
    end

    WF --> GF
    GF -. "async stakeholder/arch gap" .-> TQ
    GF -. "UI / state / contract check" .-> PR
    GF -. "OSS / regulatory lookup" .-> RS
    GF --> FS
    FS --> TS
    TS --> TB
    TB --> AS
    AS -. "human-only cutover / ops steps" .-> WZ
```

### 3.2 Complete Catalog Mapping (`mattpocock/skills` → `po-skills`)

| Bucket | Skill Name | Invocation | Origin vs. `mattpocock/skills` | Core Responsibility |
| :--- | :--- | :--- | :--- | :--- |
| `product` | **`ask-po`** | User | Adapted from `ask-matt` | Routes the PO's current situation to the exact skill or sequence of skills. |
| `product` | **`setup-po-skills`** | User | Adapted from `setup-matt-pocock-skills` | Configures Team Topology mode (`stream-aligned`, `platform`, `hybrid`), issue tracker (Jira, ADO, GitHub, Local MD), SAFe hierarchy, DoR triage labels, and doc paths (`GLOSSARY.md`, `NFR.md`, `docs/adr/`). |
| `product` | **`wayfind-feature`** | User | Adapted from `wayfinder` | Plans an oversized Epic, PI Objective, or Platform Initiative as a shared map of **Decision Tickets**, **Cross-Team ART Dependencies**, and **ROAM Risks**, resolving decisions one at a time. |
| `product` | **`grill-feature`** | User | Adapted from `grill-with-docs` | Orchestrates `grilling` + `domain-modeling` + `architecture-seams`. Interviews the PO across value, system contracts/OSS seams, and NFRs while updating `GLOSSARY.md`, `NFR.md`, and `docs/adr/` inline. |
| `product` | **`to-feature-spec`** | User | Adapted from `to-spec` | Synthesizes a grilled feature into a SAFe Feature / Platform Capability Spec (Benefit Hypothesis, Scope, Domain/ADR Decisions, Contract/OSS Seams, NFR & Day-2 Checklist) and publishes it to the tracker. |
| `product` | **`to-stories`** | User | Adapted from `to-tickets` | Breaks a Feature Spec into **Vertical User Stories** and **Typed SAFe Enablers** with explicit `Blocked by:` edges, BDD + Operational Acceptance Criteria, and dual human/agent readiness. |
| `product` | **`triage-backlog`** | User | Adapted from `triage` | Moves backlog items through the PO Definition of Ready (DoR) state machine (`raw`, `needs-refinement`, `blocked-dependency`, `needs-architect-input`, `ready-for-sprint`, `ready-for-agent`, `out-of-scope`). |
| `product` | **`accept-story`** | User | Adapted from `code-review` | Runs two parallel sub-agents to evaluate delivered work (PR, config diff, test output, or demo evidence): (1) **Acceptance Criteria & Scope-Drift Check** and (2) **Architecture, OSS & NFR Guardrail Check**. |
| `product` | **`domain-modeling`** | Model | Kept & expanded | Challenges fuzzy terms against `GLOSSARY.md` (and `GLOSSARY-MAP.md`), stress-tests domain/platform rules with concrete edge scenarios, cross-references code/configs, and writes `GLOSSARY.md` and `docs/adr/` inline. |
| `product` | **`architecture-seams`** | Model | Replaces `codebase-design` | Evaluates system integration seams (APIs, events, schemas, Helm/CRD/Terraform/OTel contracts), 1-way vs. 2-way doors, upstream OSS drift, expand-contract sequencing, and `NFR.md` constraints. |
| `product` | **`vertical-slicing`** | Model | New core discipline | Enforces tracer-bullet vertical slicing (for both user features and platform signal paths) and strict typing/linkage for SAFe Enablers (`Spike`, `Architecture/Runway`, `Infra/NFR`, `Expand-Contract`, `Platform Capability`). |
| `product` | **`acceptance-criteria`** | Model | New core discipline | Drafts deterministic **Given/When/Then** scenarios in `GLOSSARY.md` terms, NFR/error contract assertions, Day-2 operational/telemetry proof (for Platform work), and highest-level test seam pointers. |
| `product` | **`prototype`** | Model | Kept & adapted | Builds throwaway HTML/state/contract prototypes to resolve workflow, UI, or payload design questions during refinement. |
| `product` | **`research`** | Model | Kept & adapted | Investigates primary sources (upstream OSS docs, K8s/CNCF specs, compliance/regulatory docs, internal repo history) in a background sub-agent and saves a cited Markdown brief. |
| `product` | **`wizard`** | Model | Kept 1:1 | Generates an interactive bash wizard guiding a human through manual steps (cloud IAM provisioning, 3rd-party dashboards, cluster cutovers). |
| `productivity` | **`grill-me`** | User | Kept 1:1 | General-purpose relentless interview for non-repo/non-feature decisions. |
| `productivity` | **`to-questionnaire`** | User | Kept 1:1 | Turns decisions the PO cannot answer alone into a targeted async Markdown questionnaire for a PM, System Architect, Security Officer, or peer PO ("grills the send, not the subject"). |
| `productivity` | **`wait-what`** | User | Kept 1:1 | Re-pitches an unclear technical or domain message in plain English using `GLOSSARY.md` vocabulary. |
| `productivity` | **`handoff`** | User | Kept 1:1 | Compacts the current session into a handoff document for another agent, developer, or architect. |
| `productivity` | **`grilling`** | Model | Kept & adapted | The reusable frontier-based decision-tree interview engine (`❓ Q1 ... ➡️ Recommended answer`), delegating fact-finding to background sub-agents and leaving only decisions to the human. |
| `productivity` | **`writing-for-agents`** | Model | Kept 1:1 | Discipline for writing terse, low-token documents (`AGENTS.md`, `GLOSSARY.md`, `NFR.md`, specs, and skills). |

---

## 4. Detailed Specification of Core Skills & Templates

### 4.1 `/setup-po-skills` & Persistent Repo Memory
When invoked in a repository, `/setup-po-skills` inspects existing files and asks the PO (in a single frontier round) to confirm:
1. **Team Topology Mode:** `stream-aligned`, `platform`, or `hybrid`.
2. **Issue Tracker & Hierarchy:**
   - Supported built-in reference adapters: **Jira**, **Azure DevOps**, **GitHub Issues**, **Local Markdown (`docs/backlog/`)**, or custom tracker instructions.
   - Hierarchy mapping: e.g., `Epic → Feature → Story / Enabler`.
3. **Triage & Definition of Ready (DoR) State Mapping:**
   - **Category Roles:** `story` (User/Consumer Value Story), `enabler-spike`, `enabler-arch`, `enabler-infra`, `enabler-migration`, `platform-capability`, `bug`.
   - **State Roles:** `raw` (unrefined), `needs-refinement` (in PO/team refinement), `blocked-dependency` (waiting on another ART team/external system), `needs-architect-input` (waiting on System Architect/PM questionnaire), `ready-for-sprint` (passes DoR for human team), `ready-for-agent` (passes DoR with full agent seam brief), `accepted`, `out-of-scope`.
4. **Persistent Memory Paths:**
   - `GLOSSARY.md` (or `GLOSSARY-MAP.md` for multi-context/multi-service repos)
   - `NFR.md` (standing Non-Functional Requirements, SLOs, security/compliance, and platform constraints)
   - `docs/adr/` (Architectural & Product-Architecture Decision Records)
   - `.out-of-scope/` (recorded rejections so the team and agents never re-litigate closed scope decisions)

The configuration is persisted into `AGENTS.md` (and `CLAUDE.md` if present).

---

### 4.2 `/wayfind-feature` (Decision, Dependency & ROAM Map)
Adapted from `wayfinder`, `/wayfind-feature` prevents premature story slicing when an Epic or large Feature arrives in fog. It creates a canonical tracker issue/file labelled `wayfinder:map` with the following low-resolution index structure:

```markdown
## Destination & Benefit Hypothesis
<1-2 lines: For [consumer], who [need], this feature/capability delivers [outcome], verified by [signal/metric].>

## Team Topology & Notes
<stream-aligned | platform | hybrid; links to GLOSSARY.md, NFR.md, and standing constraints.>

## Decisions So Far
- [<Closed Decision Ticket Title>](link): <one-line gist of the decision and ADR/Glossary link>

## Cross-Team / ART Dependencies
- **[Upstream / Blocking]** [<Dependency Name>](link) — Owner: <Team/System> | Target Iteration: <PI.Iter> | Seam/Contract: <API/CRD/Event>
- **[Downstream / Consumer]** [<Consumer Team>](link) — Waiting on: <Capability/Seam>

## ROAM Risk Register
- **[Owned]** <Risk description> — Owner: <Name/Role>
- **[Mitigated]** <Risk description> — Mitigation plan: <Fallback/Feature Flag/Expand-Contract>
- **[Accepted]** <Risk description> — Rationale: <Why acceptable>
- **[Resolved]** <Risk description> — Resolution: <Link to decision ticket>

## Fog of War (Not Yet Specified)
<In-scope areas that cannot be sliced into stories until current frontier decision tickets resolve.>

## Out of Scope
<Work explicitly ruled beyond the destination; recorded in .out-of-scope/ if recurring.>
```

Each child **Decision Ticket** asks one self-contained question sized to a single session and resolves via `grilling`, `research`, `prototype`, or `/to-questionnaire`.

---

### 4.3 `/grill-feature` (`grilling` + `domain-modeling` + `architecture-seams`)
`/grill-feature` is a thin composition file that invokes `grilling`, `domain-modeling`, and `architecture-seams` simultaneously:
- **Fact-Finding Rule:** Before asking the PO anything, if a question depends on what currently exists in the repo (existing API routes, DB schemas, Helm `values.yaml`, Terraform variables, OTel collectors, or ADRs), the agent dispatches a read-only background sub-agent to inspect the repo.
- **Frontier Rounds:** Presents only currently unblocked decision questions (`❓ Q1`, `❓ Q2`), each with a concrete `➡️` recommended answer grounded in the codebase and `GLOSSARY.md`.
- **Three-Lens Coverage:**
  1. *Consumer Value & Edge Behavior:* Happy path, failure modes, permissions, cancellation/rollback, multi-tenancy.
  2. *Seams, Contracts & OSS Boundaries:* Which module/API/event/CRD interface changes? Is it a 1-way or 2-way door? If configuring an OSS tool, does it use supported upstream extension points without creating upgrade lock-in?
  3. *NFRs & Day-2 Operations:* Telemetry (metrics/logs/traces), SLO impact, feature flagging, migration sequencing (Expand–Contract).
- **Inline Memory Updates:** Creates or updates `GLOSSARY.md`, `NFR.md`, and `docs/adr/NNNN-<slug>.md` as terms and architectural decisions settle.

---

### 4.4 `/to-feature-spec` (SAFe Feature / Platform Capability Spec)
Synthesizes the current conversation and repo context into a structured Feature Spec without re-interviewing the PO:

```markdown
# Feature: <Title in GLOSSARY.md vocabulary>

## Problem / Opportunity
<The problem or operational gap from the user's or platform consumer's perspective.>

## Benefit Hypothesis
- **For:** <target actor / consuming ART team / workload>
- **Who:** <statement of need or friction>
- **The:** <feature / platform capability>
- **Provides:** <concrete capability or outcome>
- **Measured by:** <leading indicator, telemetry signal, or business metric>

## Consumer Scenarios / Capabilities
1. As a <actor / platform consumer>, I want <capability>, so that <benefit>.
...

## Domain & Architecture Decisions
- **Ubiquitous Language:** <Key terms used from GLOSSARY.md>
- **ADRs Referenced / Created:** <Links to docs/adr/>
- **System / OSS Seams Modified:** <Interfaces, APIs, events, Helm charts, CRDs, Terraform modules>
- **Door Classification & Blast Radius:** <Two-Way vs. One-Way Door; tenant/service blast radius; Expand–Contract plan if breaking>

## Verification & Acceptance Seams
<The highest-level interfaces, contracts, or cluster smoke-test boundaries where acceptance will be proved.>

## NFR & Day-2 Operational Guardrails
- **Performance / SLO / Scale:** <from NFR.md + feature specifics>
- **Security / RBAC / Compliance:** <permissions, secrets, policy checks>
- **Observability & Alerting:** <metrics, logs, traces, health signals>
- **Rollout & Rollback:** <feature flag, canary namespace, helm rollback / migration reversal>

## Out of Scope
<Explicit exclusions.>
```

---

### 4.5 `/to-stories` (`vertical-slicing` + `acceptance-criteria`)
Breaks a Feature Spec (or grilled session) into vertical slices with explicit blocking edges:

1. **Slicing Rules (`vertical-slicing`):**
   - **Vertical User / Consumer Story:** Cuts a narrow, end-to-end verifiable slice through all required layers (or end-to-end platform signal path). Sized to fit in one sprint and one fresh agent context window.
   - **Typed SAFe Enabler:** Created *only* when work is a prerequisite foundation, exploratory spike, NFR/compliance hardening, expand-contract migration step, or standalone platform capability. Every Enabler carries an explicit type tag (`[Enabler: Spike]`, `[Enabler: Architecture]`, `[Enabler: Infra/NFR]`, `[Enabler: Expand-Contract]`, `[Platform Capability]`) and declares either the downstream stories it unblocks or the consuming ART team / NFR outcome it serves.
2. **Interactive Breakdown Quiz:** Presents the numbered ticket graph (`Title`, `Type`, `Blocked by`, `What it delivers end-to-end`) and asks the PO to confirm granularity and blocking edges before publishing.
3. **Story / Enabler Template (`acceptance-criteria`):**

```markdown
# <Story or [Enabler: Type] Title>

**Parent Feature:** <Link/Name>  
**Type:** <Story | Enabler: Spike | Enabler: Architecture | Enabler: Infra/NFR | Enabler: Expand-Contract | Platform Capability>  
**Blocked By:** <None | Ticket links>  
**Unblocks / Consumer:** <Downstream tickets or ART Consumer Team>

## Value / Intent
<For a Story: As a <actor>, I want <slice>, so that <value>.>
<For an Enabler: What technical/operational capability or decision this establishes and why it is sequenced here.>

## Acceptance Criteria (BDD)
1. **Scenario: <Happy path name>**
   - **Given** <precondition in GLOSSARY.md terms>
   - **When** <action or trigger at seam>
   - **Then** <observable outcome / contract response / state change>
2. **Scenario: <Edge / Failure / Permission boundary>**
   - **Given** ...
   - **When** ...
   - **Then** ...

## NFR & Operational Verification
- **Contract / Seam Check:** <API schema, event payload, or `helm template` / `terraform plan` / CRD validation>
- **Observability / Smoke Proof:** <Expected metric, log, trace, or health check>
- **Rollback / Blast Radius Note:** <Safe rollback or feature flag toggle>

## Dev & Coding-Agent Seam Brief
- **Primary Seam to Modify/Test:** <High-level module, contract, or chart boundary—no brittle line numbers>
- **Relevant Glossary & ADRs:** <Pointers to GLOSSARY.md and docs/adr/>
- **Out of Scope for this Slice:** <What belongs to later tickets in the graph>
```

---

### 4.6 `/triage-backlog` (Backlog Hygiene & DoR State Machine)
Evaluates backlog items and moves them across the configured state roles:
- **Three-Bucket Triage View:**
  1. *Unrefined / Incoming (`raw`)*
  2. *In Refinement or Waiting (`needs-refinement`, `blocked-dependency`, `needs-architect-input`)*
  3. *Ready Queue (`ready-for-sprint`, `ready-for-agent`)*
- **Definition of Ready (DoR) Gate:** Before an item can transition to `ready-for-sprint` or `ready-for-agent`, `/triage-backlog` verifies:
  1. Uses canonical `GLOSSARY.md` terms (no ambiguous synonyms).
  2. Is a vertical slice or properly typed/linked Enabler (not an orphan horizontal layer task).
  3. Has deterministic `Given/When/Then` criteria + NFR/Operational verification checks.
  4. Names the verification seam and has all blocking edges (`Blocked By`) declared.
  5. Does not collide with `.out-of-scope/`.

---

### 4.7 `/accept-story` (Parallel Two-Axis PO Acceptance)
When a Story or Enabler is delivered (via PR, branch diff, cluster config diff, or test/demo output), `/accept-story` dispatches **two isolated sub-agents in parallel** so neither pollutes the other:

1. **Sub-Agent A — Value, Acceptance Criteria & Scope-Drift Reviewer:**
   - Reads only the originating Story/Enabler ticket, `GLOSSARY.md`, and the verification evidence (tests, diff, demo output).
   - Verifies each `Given/When/Then` scenario one by one (`PASS`, `MISSING`, `PARTIAL`).
   - Checks for **Scope Drift**: flags unrequested features/refactoring that increase blast radius or violate "Out of Scope for this Slice."
2. **Sub-Agent B — Architecture, OSS & NFR Guardrail Reviewer:**
   - Reads the diff/config changes against `NFR.md`, `docs/adr/`, and `architecture-seams` rules.
   - Verifies contract backwards compatibility, absence of brittle upstream OSS forks/hardcoding, telemetry/alert presence, and rollback safety.

The main agent synthesizes both reports into a structured **PO Acceptance Report**:
- **Verdict:** `✅ ACCEPTED` | `⚠️ ACCEPTED WITH FOLLOW-UP TICKET` | `❌ CHANGES REQUESTED`
- **Scenario Matrix:** Table mapping each AC and NFR item to concrete evidence (`file:line`, test name, or command output).
- **Scope Drift & Risk Findings:** Categorized as `Blocker (Must fix before acceptance)`, `Follow-up Ticket (Slice into backlog)`, or `Note`.

---

## 5. Repository Layout & Interoperability with `mattpocock/skills`

### 5.1 File Tree in `/home/simone/projects/po-skills`

```text
po-skills/
├── .claude-plugin/
│   └── plugin.json                            # Plugin manifest for Claude Code / compatible harnesses
├── .out-of-scope/                             # Governance memory for rejected skill concepts
│   └── ceremonial-bloat.md
├── docs/
│   └── superpowers/
│       └── specs/
│           └── 2026-11-21-po-skills-design.md # This specification
├── skills/
│   ├── product/
│   │   ├── ask-po/SKILL.md
│   │   ├── setup-po-skills/
│   │   │   ├── SKILL.md
│   │   │   └── references/
│   │   │       ├── jira.md
│   │   │       ├── azure-devops.md
│   │   │       ├── github-issues.md
│   │   │       └── local-markdown.md
│   │   ├── wayfind-feature/SKILL.md
│   │   ├── grill-feature/SKILL.md
│   │   ├── to-feature-spec/SKILL.md
│   │   ├── to-stories/SKILL.md
│   │   ├── triage-backlog/
│   │   │   ├── SKILL.md
│   │   │   ├── AGENT-BRIEF.md
│   │   │   └── OUT-OF-SCOPE.md
│   │   ├── accept-story/SKILL.md
│   │   ├── domain-modeling/SKILL.md
│   │   ├── architecture-seams/SKILL.md
│   │   ├── vertical-slicing/SKILL.md
│   │   ├── acceptance-criteria/SKILL.md
│   │   ├── prototype/SKILL.md
│   │   ├── research/SKILL.md
│   │   └── wizard/SKILL.md
│   └── productivity/
│       ├── grill-me/SKILL.md
│       ├── to-questionnaire/SKILL.md
│       ├── wait-what/SKILL.md
│       ├── handoff/SKILL.md
│       ├── grilling/SKILL.md
│       └── writing-for-agents/SKILL.md
├── AGENTS.md
├── README.md
├── SCOPE.md
└── package.json
```

### 5.2 Coexistence with `mattpocock/skills`
- **Zero Command Collisions in `product/`:** All PO orchestrators use distinct names (`setup-po-skills`, `ask-po`, `wayfind-feature`, `grill-feature`, `to-feature-spec`, `to-stories`, `triage-backlog`, `accept-story`) so a Technical PO or Tech Lead can install `skills/product` alongside `mattpocock/skills`'s `skills/engineering` without shadowing `/implement`, `/tdd`, `/code-review`, or `/diagnosing-bugs`.
- **Shared Repo Artifacts:** Both skill packs read and update `GLOSSARY.md`, `GLOSSARY-MAP.md`, `docs/adr/`, and `.out-of-scope/`. `po-skills` adds `NFR.md` and `TEAM-CONTEXT.md` (or sections in `AGENTS.md`).
- **Direct Handoff Seam:** A Story or Enabler marked `ready-for-agent` by `/to-stories` or `/triage-backlog` includes the exact seam pointers and BDD scenarios required by `/implement` and `/tdd`.
