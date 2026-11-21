---
name: setup-po-skills
description: Interactive one-time repository and backlog configuration wizard for po-skills — configures Team Topology mode (stream-aligned, platform, hybrid), SAFe issue tracker hierarchy, Definition of Ready triage states, and domain/NFR documentation layout.
disable-model-invocation: true
---

# `/setup-po-skills` — Repository & Backlog Configuration Wizard

You are running `/setup-po-skills`, the prompt-driven configuration skill that prepares a repository to use `po-skills`. Run this once per repository (or whenever the team's issue tracker, SAFe work-item hierarchy, or Team Topology mode changes).

Follow the `grilling` and `writing-for-agents` conventions: inspect the repository first, never ask the user for facts already in git, and lead every section with your recommended configuration so a simple "yes" confirms the setup.

---

## Step 1: Explore the Repository

Dispatch a sub-agent **with a fresh context window** (or inspect directly if in a minimal repo) so prior conversation assumptions do not bias discovery. Check:

1. **Git & Project Identity:** `git remote -v`, root manifests (`package.json`, `go.mod`, `pyproject.toml`, `Chart.yaml`, `terragrunt.hcl`, etc.).
2. **Existing Agent & Domain Files:**
   - `AGENTS.md`, `CLAUDE.md`
   - `GLOSSARY.md`, `GLOSSARY-MAP.md`, `NFR.md`
   - `docs/adr/`, `docs/agents/`, `.scratch/`, `.out-of-scope/`, `docs/backlog/`
3. **Team Topology Signals:**
   - **`stream-aligned` signals:** Customer/internal application or domain API code (`src/`, `app/`, `services/`, OpenAPI/GraphQL/Protobuf schemas, UI components, database migrations).
   - **`platform` signals:** Infrastructure, Kubernetes, observability, CI/CD, or OSS platform packaging (`charts/`, `helm/`, `kustomize/`, `terraform/`, `crossplane/`, `otel`, `argocd`, `flux/`, `k8s/`, CRDs, Operator controllers, Backstage templates).
   - **`hybrid` signals:** Both application/product services and shared platform/infrastructure modules live in the same repository.
4. **Monorepo / Multi-Context Signals:**
   - Multiple workspaces or bounded contexts (`packages/*`, `services/*`, `apps/*`, `charts/*`, or multiple existing `GLOSSARY.md` files).

---

## Step 2: Present Findings & Confirm Sections (Lead with Recommended Answer)

Present your detected findings and walk the Product Owner through four confirmation sections using the `❓` / `➡️` frontier-question format. Group all four sections in a single initial round if the signals are clear.

### Section A: Team Topology Mode (`stream-aligned`, `platform`, or `hybrid`)

Explain briefly how the selected mode switches the lens of downstream skills:
- **`architecture-seams`:** Switches between API/event/DB contracts (`stream-aligned`) and Helm `values.yaml`, CRDs, Terraform modules, OTel pipelines, RBAC/NetworkPolicy, and Upstream OSS vs. Custom Fork Drift guardrails (`platform`).
- **`vertical-slicing`:** Balances customer/user value stories with typed SAFe Enablers (`enabler-spike`, `enabler-arch`, `enabler-infra`, `enabler-migration`) and `platform-capability` slices.
- **`acceptance-criteria`:** Pairs Gherkin/behavioral verification with operational verification (`helm template` / `kubeconform`, `terraform plan`, OTel telemetry proof, `helm rollback` safety, and standing `NFR.md` checks).

### Section B: Issue Tracker & SAFe Work-Item Hierarchy

Confirm the team's issue tracker and work-item hierarchy mapping (`Epic -> Feature -> Story / Enabler`):
- **Supported Trackers (with seed templates in `./references/`):**
  - **Jira** (`./references/jira.md`)
  - **Azure DevOps** (`./references/azure-devops.md`)
  - **GitHub Issues** (`./references/github-issues.md`)
  - **Local Markdown** under `docs/backlog/<feature>/` (`./references/local-markdown.md`)
  - **Custom tracker description** (or markdown-export fallback when CLI/MCP credentials are unavailable).

### Section C: Backlog Triage & Definition of Ready (DoR) State Vocabulary

Ask whether to keep the canonical `po-skills` category and state roles (defined in `./references/triage-states.md`) or map them to existing Jira, Azure DevOps, or GitHub labels/statuses:

- **Canonical Category Roles:**
  `story`, `enabler-spike`, `enabler-arch`, `enabler-infra`, `enabler-migration`, `platform-capability`, `bug`
- **Canonical State Roles:**
  `raw`, `needs-refinement`, `blocked-dependency`, `needs-architect-input`, `ready-for-sprint`, `ready-for-agent`, `accepted`, `out-of-scope`

### Section D: Domain & NFR Docs Layout

Confirm the documentation layout (referencing `./references/domain-and-nfr.md`):
- **Default (Single-Context):** `/GLOSSARY.md`, `/NFR.md`, and `/docs/adr/` at repository root (created lazily when the first term, guardrail, or decision settles, or seeded now if the PO prefers).
- **Multi-Context (when monorepo/multi-service signals exist):** `/GLOSSARY-MAP.md` at root routing each bounded context or platform domain to its local `GLOSSARY.md` and `docs/adr/`, plus root `/NFR.md` for standing guardrails.

---

## Step 3: Confirm & Write Configuration Files

Once the PO confirms the four sections:

1. **Write the `docs/agents/` configuration files** using the templates in `./references/`:
   - `docs/agents/team-context.md` — Recorded Team Topology mode (`stream-aligned`, `platform`, or `hybrid`), primary consumers/actors, and key architectural seams (seeded from `./references/domain-and-nfr.md`).
   - `docs/agents/issue-tracker.md` — Selected tracker template from `./references/jira.md`, `./references/azure-devops.md`, `./references/github-issues.md`, or `./references/local-markdown.md`, filled in with the repo's project keys, hierarchy mapping, dependency link types, and wayfinding operations.
   - `docs/agents/triage-states.md` — Canonical category roles, state roles, Definition of Ready (DoR) checklist, and tracker status/label mapping table (seeded from `./references/triage-states.md`).
   - `docs/agents/domain-and-nfr.md` — Consumer rules and file paths for `GLOSSARY.md` / `GLOSSARY-MAP.md`, `NFR.md`, `docs/adr/`, and `.out-of-scope/` (seeded from `./references/domain-and-nfr.md`).

2. **Update `CLAUDE.md` or `AGENTS.md`:**
   - Edit existing `CLAUDE.md` or `AGENTS.md` (if neither exists, ask which one to create — **never create both**) to add or update the `## Agent skills` section pointing to the four files:
     ```markdown
     ## Agent skills

     - Team topology & architectural seams: `docs/agents/team-context.md`
     - Issue tracker & SAFe hierarchy: `docs/agents/issue-tracker.md`
     - Backlog triage & Definition of Ready states: `docs/agents/triage-states.md`
     - Domain glossary, ADR & NFR conventions: `docs/agents/domain-and-nfr.md`
     ```

3. **Report completion** and point the PO to `/ask-po`, `/wayfind-feature`, or `/grill-feature` to begin discovery.
