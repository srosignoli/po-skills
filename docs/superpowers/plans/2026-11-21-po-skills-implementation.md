# `po-skills` Repository Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete `po-skills` repository (21 skills across `skills/product/` and `skills/productivity/`, automated frontmatter/manifest verification scripts, plugin manifests, and documentation) implementing the SAFe PO, Technical PO, and Platform PO equivalent to `mattpocock/skills`.

**Architecture:** The repository mirrors `mattpocock/skills`'s two-tier modular skill architecture: User-invoked workflow orchestrators (`disable-model-invocation: true`) compose Model-invoked reusable disciplines (`grilling`, `domain-modeling`, `architecture-seams`, `vertical-slicing`, `acceptance-criteria`). A Node.js validation suite (`scripts/check-repo.mjs`) parses every `SKILL.md` YAML frontmatter block, verifies all 21 skills are registered in `.claude-plugin/plugin.json` and `README.md`, and checks required supporting template files.

**Architecture Diagram:**

```mermaid
graph TD
    subgraph Validation_and_Manifests["Repo Scaffolding & Verification"]
        PKG["package.json + scripts/check-repo.mjs"]
        PLG[".claude-plugin/plugin.json & marketplace.json"]
        DOC["README.md + SCOPE.md + AGENTS.md"]
    end

    subgraph Productivity_Bucket["skills/productivity/"]
        GR["grilling (Model)"]
        WFA["writing-for-agents (Model)"]
        GM["grill-me (User)"]
        TQ["to-questionnaire (User)"]
        WW["wait-what (User)"]
        HO["handoff (User)"]
    end

    subgraph Product_Disciplines["skills/product/ (Model-Invoked)"]
        DM["domain-modeling"]
        AS["architecture-seams"]
        VS["vertical-slicing"]
        AC["acceptance-criteria"]
        PR["prototype"]
        RS["research"]
        WZ["wizard"]
    end

    subgraph Product_Orchestrators["skills/product/ (User-Invoked)"]
        SETUP["setup-po-skills + tracker templates"]
        ASK["ask-po"]
        WF["wayfind-feature"]
        GF["grill-feature"]
        TFS["to-feature-spec"]
        TS["to-stories"]
        TB["triage-backlog + AGENT-BRIEF.md"]
        ACC["accept-story"]
    end

    GF --> GR
    GF --> DM
    GF --> AS
    TS --> VS
    TS --> AC
    WF --> GR
    TB --> GR
    ACC --> AC
    ACC --> AS
    PKG --> PLG
    PKG --> DOC
```

**Tech Stack:** Node.js (ESM, `node:test`, `node:assert/strict`), `yaml` npm package for strict YAML frontmatter parsing, Markdown (`SKILL.md`), JSON (`.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`), and Bash (`scripts/link-skills.sh`).

## Global Constraints

- Every `SKILL.md` must begin with a strict YAML frontmatter block containing non-empty `name` (matching its folder name) and `description` strings.
- User-invoked skills (`ask-po`, `setup-po-skills`, `wayfind-feature`, `grill-feature`, `to-feature-spec`, `to-stories`, `triage-backlog`, `accept-story`, `grill-me`, `to-questionnaire`, `wait-what`, `handoff`) MUST set `disable-model-invocation: true` in their frontmatter.
- Model-invoked skills (`domain-modeling`, `architecture-seams`, `vertical-slicing`, `acceptance-criteria`, `prototype`, `research`, `wizard`, `grilling`, `writing-for-agents`) MUST NOT set `disable-model-invocation`.
- Every skill in `skills/product/` and `skills/productivity/` must be listed in `.claude-plugin/plugin.json` and linked in the top-level `README.md` and its bucket `README.md`.
- Every skill that dispatches a sub-agent must explicitly instruct starting the sub-agent with a fresh context window.

---

### Task 1: Repository Scaffolding, Validator Script & Test Suite

**Files:**
- Create: `package.json`
- Create: `.gitignore`
- Create: `scripts/check-frontmatter.mjs`
- Create: `scripts/check-repo.test.mjs`
- Create: `scripts/link-skills.sh`
- Create: `.claude-plugin/plugin.json`
- Create: `.claude-plugin/marketplace.json`
- Create: `.out-of-scope/ceremonial-bloat.md`
- Create: `SCOPE.md`
- Create: `AGENTS.md`

**Interfaces:**
- Produces: `npm test` (`node --test scripts/check-repo.test.mjs`) and `npm run check-frontmatter` (`node scripts/check-frontmatter.mjs`) which validate YAML frontmatter, invocation flags, and plugin manifest consistency.

- [ ] **Step 1: Initialize git repository (if not already initialized) and create `package.json` and `.gitignore`**

```json
{
  "name": "po-skills",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "description": "Agent skills for SAFe Product Owners, Technical Product Owners, and Platform POs: wayfinding, domain & architecture grilling, vertical story/enabler slicing, backlog triage, and two-axis story acceptance.",
  "repository": {
    "type": "git",
    "url": "https://github.com/simone/po-skills"
  },
  "license": "MIT",
  "scripts": {
    "check-frontmatter": "node scripts/check-frontmatter.mjs",
    "test": "node --test scripts/check-repo.test.mjs"
  },
  "devDependencies": {
    "yaml": "^2.7.0"
  }
}
```

Write `.gitignore`:
```text
node_modules/
.DS_Store
.scratch/
```

- [ ] **Step 2: Write `scripts/check-frontmatter.mjs` and `scripts/check-repo.test.mjs`**

Create `scripts/check-frontmatter.mjs`:
```javascript
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, relative, basename, dirname } from "node:path";
import { parseDocument } from "yaml";

const root = new URL("..", import.meta.url).pathname;

export function* skillFiles(dir) {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) yield* skillFiles(fullPath);
    else if (entry.name === "SKILL.md") yield fullPath;
  }
}

export function validateAllSkills(repoRoot = root) {
  const failures = [];
  const files = [...skillFiles(join(repoRoot, "skills"))];

  for (const file of files) {
    const where = relative(repoRoot, file);
    const folderName = basename(dirname(file));
    const content = readFileSync(file, "utf8");
    const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!match) {
      failures.push(`${where}: no frontmatter block`);
      continue;
    }
    const doc = parseDocument(match[1], { strict: true, uniqueKeys: true });
    if (doc.errors.length > 0) {
      failures.push(`${where}: ${doc.errors[0].message.split("\n")[0]}`);
      continue;
    }
    const data = doc.toJS();
    for (const key of ["name", "description"]) {
      if (typeof data?.[key] !== "string" || data[key].trim() === "") {
        failures.push(`${where}: missing \`${key}\``);
      }
    }
    if (data?.name && data.name !== folderName) {
      failures.push(`${where}: frontmatter name \`${data.name}\` does not match folder \`${folderName}\``);
    }
  }

  return { files, failures };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { files, failures } = validateAllSkills();
  if (failures.length > 0) {
    console.error(failures.join("\n"));
    console.error(`\n${failures.length} SKILL.md frontmatter error(s).`);
    process.exit(1);
  }
  console.log(`All ${files.length} SKILL.md frontmatter blocks parsed cleanly.`);
}
```

Create `scripts/check-repo.test.mjs`:
```javascript
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { validateAllSkills } from "./check-frontmatter.mjs";

const root = new URL("..", import.meta.url).pathname;

test("all present SKILL.md files have valid YAML frontmatter matching folder names", () => {
  const { failures } = validateAllSkills(root);
  assert.deepEqual(failures, []);
});

test("plugin.json and marketplace.json exist and are valid JSON", () => {
  const pluginPath = join(root, ".claude-plugin", "plugin.json");
  const marketPath = join(root, ".claude-plugin", "marketplace.json");
  assert.ok(existsSync(pluginPath), "Missing .claude-plugin/plugin.json");
  assert.ok(existsSync(marketPath), "Missing .claude-plugin/marketplace.json");

  const plugin = JSON.parse(readFileSync(pluginPath, "utf8"));
  const market = JSON.parse(readFileSync(marketPath, "utf8"));
  assert.equal(plugin.name, "po-skills");
  assert.equal(market.plugins[0].name, "po-skills");
  assert.equal(plugin.skills.length, 21);
});
```

- [ ] **Step 3: Create `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `SCOPE.md`, `.out-of-scope/ceremonial-bloat.md`, `AGENTS.md`, and `scripts/link-skills.sh`**

Create `.claude-plugin/plugin.json`:
```json
{
  "name": "po-skills",
  "version": "1.0.0",
  "description": "Agent skills for SAFe Product Owners, Technical Product Owners, and Platform POs: wayfinding, product & architecture grilling, domain modeling, vertical story & enabler slicing, backlog triage, and two-axis story acceptance.",
  "author": {
    "name": "Simone"
  },
  "license": "MIT",
  "keywords": [
    "product-owner",
    "technical-product-owner",
    "safe",
    "platform-engineering",
    "grilling",
    "domain-modeling",
    "vertical-slicing",
    "acceptance-criteria"
  ],
  "skills": [
    "./skills/product/ask-po",
    "./skills/product/setup-po-skills",
    "./skills/product/wayfind-feature",
    "./skills/product/grill-feature",
    "./skills/product/to-feature-spec",
    "./skills/product/to-stories",
    "./skills/product/triage-backlog",
    "./skills/product/accept-story",
    "./skills/product/domain-modeling",
    "./skills/product/architecture-seams",
    "./skills/product/vertical-slicing",
    "./skills/product/acceptance-criteria",
    "./skills/product/prototype",
    "./skills/product/research",
    "./skills/product/wizard",
    "./skills/productivity/grill-me",
    "./skills/productivity/to-questionnaire",
    "./skills/productivity/wait-what",
    "./skills/productivity/handoff",
    "./skills/productivity/grilling",
    "./skills/productivity/writing-for-agents"
  ]
}
```

Create `.claude-plugin/marketplace.json`:
```json
{
  "name": "po-skills",
  "owner": {
    "name": "Simone"
  },
  "description": "Agent skills for SAFe Product Owners, Technical Product Owners, and Platform POs.",
  "plugins": [
    {
      "name": "po-skills",
      "source": "./",
      "description": "Agent skills for SAFe Product Owners, Technical Product Owners, and Platform POs (wayfinding, grilling, domain & architecture seams, vertical story/enabler slicing, backlog triage, story acceptance).",
      "category": "product",
      "keywords": [
        "product-owner",
        "safe",
        "technical-po",
        "platform-po",
        "grilling",
        "vertical-slicing"
      ]
    ]
  ]
}
```

Create `SCOPE.md`, `.out-of-scope/ceremonial-bloat.md`, `AGENTS.md`, and `scripts/link-skills.sh` following the spec.

- [ ] **Step 4: Install dependencies and run tests**

Run: `npm install && npm test && npm run check-frontmatter`
Expected: PASS (`All 0 SKILL.md frontmatter blocks parsed cleanly` and 2 passing tests).

- [ ] **Step 5: Commit Task 1**

```bash
git init
git add package.json package-lock.json .gitignore scripts/ .claude-plugin/ .out-of-scope/ SCOPE.md AGENTS.md docs/superpowers/specs/2026-11-21-po-skills-design.md
git commit -m "chore: scaffold po-skills repo, plugin manifests, and frontmatter validator"
```

---

### Task 2: Shared Productivity Skills (`skills/productivity/*`)

**Files:**
- Create: `skills/productivity/README.md`
- Create: `skills/productivity/grilling/SKILL.md`
- Create: `skills/productivity/writing-for-agents/SKILL.md`
- Create: `skills/productivity/grill-me/SKILL.md`
- Create: `skills/productivity/to-questionnaire/SKILL.md`
- Create: `skills/productivity/wait-what/SKILL.md`
- Create: `skills/productivity/handoff/SKILL.md`
- Modify: `scripts/check-repo.test.mjs`

**Interfaces:**
- Consumes: `validateAllSkills` from `scripts/check-frontmatter.mjs`
- Produces: The 6 `skills/productivity/` skills (`grilling`, `writing-for-agents`, `grill-me`, `to-questionnaire`, `wait-what`, `handoff`) and `skills/productivity/README.md`.

- [ ] **Step 1: Add failing test for `skills/productivity/` skills in `scripts/check-repo.test.mjs`**

```javascript
test("all 6 productivity skills exist with correct invocation flags", () => {
  const expected = [
    { name: "grilling", userOnly: false },
    { name: "writing-for-agents", userOnly: false },
    { name: "grill-me", userOnly: true },
    { name: "to-questionnaire", userOnly: true },
    { name: "wait-what", userOnly: true },
    { name: "handoff", userOnly: true },
  ];
  for (const item of expected) {
    const p = join(root, "skills", "productivity", item.name, "SKILL.md");
    assert.ok(existsSync(p), `Missing ${p}`);
    const text = readFileSync(p, "utf8");
    if (item.userOnly) {
      assert.match(text, /disable-model-invocation:\s*true/);
    } else {
      assert.doesNotMatch(text, /disable-model-invocation:\s*true/);
    }
  }
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL (`Missing .../skills/productivity/grilling/SKILL.md`).

- [ ] **Step 3: Write the 6 `skills/productivity/*/SKILL.md` files and `skills/productivity/README.md`**

Write each skill:
1. `skills/productivity/grilling/SKILL.md`: Frontier-based decision tree interview engine (`❓ Q1 ... ➡️ Recommended answer`), delegating environment/repo fact-finding to background sub-agents with fresh context windows, never asking the human for facts that can be looked up, and balancing questions across value, boundaries, and constraints.
2. `skills/productivity/writing-for-agents/SKILL.md`: Discipline for writing terse, token-efficient agent documentation (`AGENTS.md`, `CLAUDE.md`, `GLOSSARY.md`, `NFR.md`, ADRs, and briefs) using progressive disclosure and concrete pointers instead of duplicated prose.
3. `skills/productivity/grill-me/SKILL.md`: User-invoked wrapper (`disable-model-invocation: true`) that invokes `grilling` for standalone non-repo decisions or plans.
4. `skills/productivity/to-questionnaire/SKILL.md`: User-invoked skill (`disable-model-invocation: true`) that turns decisions a PO cannot answer alone into an async Markdown questionnaire for a PM, System Architect, Security SME, or peer PO ("grill the send: who it goes to and what you need back").
5. `skills/productivity/wait-what/SKILL.md`: User-invoked skill (`disable-model-invocation: true`) that re-pitches an unclear technical, architectural, or business message in plain English using `GLOSSARY.md` terms.
6. `skills/productivity/handoff/SKILL.md`: User-invoked skill (`disable-model-invocation: true`) that compacts current session state, settled decisions, open questions, and artifact pointers into a handoff document for another agent or human partner.
7. `skills/productivity/README.md`: Index of all 6 productivity skills grouped by **User-invoked** and **Model-invoked**.

- [ ] **Step 4: Run tests and frontmatter check**

Run: `npm test && npm run check-frontmatter`
Expected: PASS.

- [ ] **Step 5: Commit Task 2**

```bash
git add skills/productivity/ scripts/check-repo.test.mjs
git commit -m "feat(productivity): add grilling, writing-for-agents, grill-me, to-questionnaire, wait-what, and handoff skills"
```

---

### Task 3: Core Product & Technical PO Model-Invoked Disciplines (`skills/product/*` Model-Invoked)

**Files:**
- Create: `skills/product/domain-modeling/SKILL.md`
- Create: `skills/product/architecture-seams/SKILL.md`
- Create: `skills/product/vertical-slicing/SKILL.md`
- Create: `skills/product/acceptance-criteria/SKILL.md`
- Create: `skills/product/prototype/SKILL.md`
- Create: `skills/product/research/SKILL.md`
- Create: `skills/product/wizard/SKILL.md`
- Modify: `scripts/check-repo.test.mjs`

**Interfaces:**
- Consumes: `grilling` and `writing-for-agents` conventions.
- Produces: The 7 model-invoked disciplines under `skills/product/` supporting both `stream-aligned` and `platform` (K8s, observability, IaC, OSS customization) Team Topology modes.

- [ ] **Step 1: Add failing test for the 7 model-invoked product skills in `scripts/check-repo.test.mjs`**

```javascript
test("all 7 model-invoked product skills exist and cover stream-aligned and platform modes", () => {
  const skills = [
    "domain-modeling",
    "architecture-seams",
    "vertical-slicing",
    "acceptance-criteria",
    "prototype",
    "research",
    "wizard",
  ];
  for (const name of skills) {
    const p = join(root, "skills", "product", name, "SKILL.md");
    assert.ok(existsSync(p), `Missing ${p}`);
    const text = readFileSync(p, "utf8");
    assert.doesNotMatch(text, /disable-model-invocation:\s*true/);
  }
  const archText = readFileSync(join(root, "skills/product/architecture-seams/SKILL.md"), "utf8");
  assert.match(archText, /One-Way Door/i);
  assert.match(archText, /Expand.Contract/i);
  assert.match(archText, /Upstream OSS/i);

  const sliceText = readFileSync(join(root, "skills/product/vertical-slicing/SKILL.md"), "utf8");
  assert.match(sliceText, /Enabler/i);
  assert.match(sliceText, /Platform/i);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL (`Missing .../skills/product/domain-modeling/SKILL.md`).

- [ ] **Step 3: Implement the 7 model-invoked product skills**

Create each skill file:
1. `skills/product/domain-modeling/SKILL.md`:
   - Supports single-context (`GLOSSARY.md` + `docs/adr/`) and multi-context (`GLOSSARY-MAP.md` across microservices/ART repos or platform domains).
   - Challenges fuzzy terminology, invents concrete edge-case scenarios, cross-references code/schemas/Helm charts/CRDs to catch contradictions, and updates `GLOSSARY.md` and `docs/adr/NNNN-<slug>.md` inline.
2. `skills/product/architecture-seams/SKILL.md`:
   - Evaluates system integration seams for both `stream-aligned` (REST/GraphQL/gRPC contracts, async domain events, DB schemas) and `platform` (Helm `values.yaml`, Kustomize overlays, K8s CRDs/Operators, Terraform module inputs/outputs, OTel collector pipelines, IAM/Network policies).
   - Classifies changes into **Two-Way Doors** vs. **One-Way Doors** + blast radius.
   - Evaluates **Upstream OSS vs. Custom Drift** (enforcing official extension points over brittle forks that block OSS version upgrades).
   - Forces **Expand–Contract** sequencing for breaking schema, API, or CRD/module changes.
   - Reads and updates `NFR.md` (SLOs, security/RBAC, multi-tenancy, observability, upgrade/rollback safety).
3. `skills/product/vertical-slicing/SKILL.md`:
   - Enforces tracer-bullet vertical slicing across both `stream-aligned` (end-to-end DB → API → UI/Consumer value path) and `platform` (end-to-end signal or capability path, e.g., workload → collector → backend → Golden Path consumer interface).
   - Defines strict rules for **Typed SAFe Enablers**: `[Enabler: Spike]`, `[Enabler: Architecture]`, `[Enabler: Infra/NFR]`, `[Enabler: Expand-Contract]`, and `[Platform Capability]`.
   - Requires every Enabler to declare either the downstream User Stories it unblocks (`Blocked by:` edges) or, in `platform` mode, the consuming ART team / measurable NFR outcome it serves.
4. `skills/product/acceptance-criteria/SKILL.md`:
   - Generates deterministic BDD **Given / When / Then** scenarios using `GLOSSARY.md` terms (happy path, negative/failure modes, auth/tenancy boundaries).
   - Adds **NFR & Operational Proof** requirements: contract checks, declarative infra rendering (`helm template`, `terraform plan`, `kubeconform`), live telemetry/smoke proof (metrics, logs, traces, K8s events), and Day-2 rollback verification.
   - Identifies the highest architectural test seam without hardcoding brittle line numbers.
5. `skills/product/prototype/SKILL.md`:
   - Builds throwaway prototypes to answer product, UI workflow, state-machine, or API/CRD payload questions before locking a spec.
6. `skills/product/research/SKILL.md`:
   - Dispatches a background sub-agent with a fresh context window to investigate primary sources (upstream OSS docs, CNCF/K8s release notes, regulatory specs, codebase history) and saves a cited Markdown brief.
7. `skills/product/wizard/SKILL.md`:
   - Generates an interactive bash wizard guiding a human operator through manual steps (cloud IAM bootstrap, 3rd-party SaaS console setup, gated cluster cutover).

- [ ] **Step 4: Run tests and frontmatter check**

Run: `npm test && npm run check-frontmatter`
Expected: PASS.

- [ ] **Step 5: Commit Task 3**

```bash
git add skills/product/ scripts/check-repo.test.mjs
git commit -m "feat(product): add 7 model-invoked PO/TPO disciplines including platform and OSS seam support"
```

---

### Task 4: Setup & Upstream Discovery Orchestrators (`setup-po-skills`, `ask-po`, `wayfind-feature`, `grill-feature`)

**Files:**
- Create: `skills/product/setup-po-skills/SKILL.md`
- Create: `skills/product/setup-po-skills/references/jira.md`
- Create: `skills/product/setup-po-skills/references/azure-devops.md`
- Create: `skills/product/setup-po-skills/references/github-issues.md`
- Create: `skills/product/setup-po-skills/references/local-markdown.md`
- Create: `skills/product/setup-po-skills/references/triage-states.md`
- Create: `skills/product/setup-po-skills/references/domain-and-nfr.md`
- Create: `skills/product/ask-po/SKILL.md`
- Create: `skills/product/wayfind-feature/SKILL.md`
- Create: `skills/product/grill-feature/SKILL.md`
- Modify: `scripts/check-repo.test.mjs`

**Interfaces:**
- Consumes: `grilling`, `domain-modeling`, `architecture-seams`, `research`, `prototype`, `to-questionnaire`.
- Produces: `/setup-po-skills` (plus tracker & domain/NFR seed templates), `/ask-po`, `/wayfind-feature`, and `/grill-feature`.

- [ ] **Step 1: Add failing test for setup and upstream orchestrators in `scripts/check-repo.test.mjs`**

```javascript
test("setup-po-skills, ask-po, wayfind-feature, and grill-feature exist with tracker references", () => {
  const userSkills = ["setup-po-skills", "ask-po", "wayfind-feature", "grill-feature"];
  for (const name of userSkills) {
    const p = join(root, "skills", "product", name, "SKILL.md");
    assert.ok(existsSync(p), `Missing ${p}`);
    const text = readFileSync(p, "utf8");
    assert.match(text, /disable-model-invocation:\s*true/);
  }
  const refs = [
    "jira.md",
    "azure-devops.md",
    "github-issues.md",
    "local-markdown.md",
    "triage-states.md",
    "domain-and-nfr.md",
  ];
  for (const r of refs) {
    const rp = join(root, "skills", "product", "setup-po-skills", "references", r);
    assert.ok(existsSync(rp), `Missing reference template ${rp}`);
  }
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL (`Missing .../skills/product/setup-po-skills/SKILL.md`).

- [ ] **Step 3: Write `setup-po-skills` (and its 6 reference templates), `ask-po`, `wayfind-feature`, and `grill-feature`**

1. `skills/product/setup-po-skills/SKILL.md` + `references/*.md`:
   - Explores the repo first (`git remote`, existing `AGENTS.md`/`CLAUDE.md`, `GLOSSARY.md`, `NFR.md`, `docs/adr/`, Helm/Terraform/K8s/app signals to auto-detect `stream-aligned` vs. `platform` vs. `hybrid`).
   - Walks through 4 quick confirmation sections:
     - **Section A: Team Topology Mode** (`stream-aligned`, `platform`, `hybrid`).
     - **Section B: Issue Tracker & SAFe Work-Item Hierarchy** (`Jira`, `Azure DevOps`, `GitHub Issues`, `Local Markdown`, or custom; mapping `Epic → Feature → Story / Enabler`).
     - **Section C: Backlog Triage & Definition of Ready (DoR) Vocabulary** (`raw`, `needs-refinement`, `blocked-dependency`, `needs-architect-input`, `ready-for-sprint`, `ready-for-agent`, `accepted`, `out-of-scope`).
     - **Section D: Domain & NFR Docs Layout** (`GLOSSARY.md` / `GLOSSARY-MAP.md`, `NFR.md`, `docs/adr/`).
   - Writes `docs/agents/team-context.md`, `docs/agents/issue-tracker.md`, `docs/agents/triage-states.md`, and `docs/agents/domain-and-nfr.md`, and updates the `## Agent skills` section in `CLAUDE.md` or `AGENTS.md`.
2. `skills/product/ask-po/SKILL.md`:
   - Comprehensive router over the entire `po-skills` catalog: maps the main flow (`/wayfind-feature` → `/grill-feature` → `/to-feature-spec` → `/to-stories` → `/triage-backlog` → `/accept-story`), the Platform PO flow, stakeholder discovery detours (`/to-questionnaire`, `prototype`, `research`), and handoff to engineering/coding agents (`ready-for-agent` → `/implement` / `/tdd`).
3. `skills/product/wayfind-feature/SKILL.md`:
   - Charts an oversized Epic, PI Objective, or Platform Initiative as a `wayfinder:map` issue/document containing **Destination & Benefit Hypothesis**, **Decisions So Far**, **Cross-Team / ART Dependencies**, **ROAM Risk Register** (`Resolved`, `Owned`, `Accepted`, `Mitigated`), **Fog of War**, and **Out of Scope**.
   - Works one child **Decision Ticket** at a time (sized to a single session) until the frontier is clear enough for `/to-feature-spec`.
4. `skills/product/grill-feature/SKILL.md`:
   - User-invoked composition skill (`disable-model-invocation: true`) that invokes `grilling`, `domain-modeling`, and `architecture-seams` together, tailored to the repo's Team Topology mode (`stream-aligned`, `platform`, or `hybrid`).

- [ ] **Step 4: Run tests and frontmatter check**

Run: `npm test && npm run check-frontmatter`
Expected: PASS.

- [ ] **Step 5: Commit Task 4**

```bash
git add skills/product/setup-po-skills/ skills/product/ask-po/ skills/product/wayfind-feature/ skills/product/grill-feature/ scripts/check-repo.test.mjs
git commit -m "feat(product): add setup-po-skills, ask-po, wayfind-feature, and grill-feature orchestrators"
```

---

### Task 5: Specification, Slicing, Triage & Acceptance Orchestrators (`to-feature-spec`, `to-stories`, `triage-backlog`, `accept-story`) & Top-Level Docs

**Files:**
- Create: `skills/product/to-feature-spec/SKILL.md`
- Create: `skills/product/to-stories/SKILL.md`
- Create: `skills/product/triage-backlog/SKILL.md`
- Create: `skills/product/triage-backlog/AGENT-BRIEF.md`
- Create: `skills/product/triage-backlog/OUT-OF-SCOPE.md`
- Create: `skills/product/accept-story/SKILL.md`
- Create: `skills/product/README.md`
- Create: `README.md`
- Modify: `scripts/check-repo.test.mjs`

**Interfaces:**
- Consumes: `vertical-slicing`, `acceptance-criteria`, `architecture-seams`, `domain-modeling`, `grilling`.
- Produces: `/to-feature-spec`, `/to-stories`, `/triage-backlog` (with `AGENT-BRIEF.md` and `OUT-OF-SCOPE.md`), `/accept-story`, `skills/product/README.md`, and the root `README.md`.

- [ ] **Step 1: Add failing test for the remaining 4 product orchestrators and README/plugin parity in `scripts/check-repo.test.mjs`**

```javascript
test("to-feature-spec, to-stories, triage-backlog, and accept-story exist with required templates", () => {
  const userSkills = ["to-feature-spec", "to-stories", "triage-backlog", "accept-story"];
  for (const name of userSkills) {
    const p = join(root, "skills", "product", name, "SKILL.md");
    assert.ok(existsSync(p), `Missing ${p}`);
    const text = readFileSync(p, "utf8");
    assert.match(text, /disable-model-invocation:\s*true/);
  }
  assert.ok(existsSync(join(root, "skills/product/triage-backlog/AGENT-BRIEF.md")));
  assert.ok(existsSync(join(root, "skills/product/triage-backlog/OUT-OF-SCOPE.md")));
});

test("all 21 skills in plugin.json exist on disk and are linked in root README.md and bucket READMEs", () => {
  const plugin = JSON.parse(readFileSync(join(root, ".claude-plugin/plugin.json"), "utf8"));
  const rootReadme = readFileSync(join(root, "README.md"), "utf8");
  const productReadme = readFileSync(join(root, "skills/product/README.md"), "utf8");
  const productivityReadme = readFileSync(join(root, "skills/productivity/README.md"), "utf8");

  const { files } = validateAllSkills(root);
  assert.equal(files.length, 21);

  for (const relPath of plugin.skills) {
    const skillMdPath = join(root, relPath, "SKILL.md");
    assert.ok(existsSync(skillMdPath), `Plugin skill path missing on disk: ${skillMdPath}`);
    assert.ok(
      rootReadme.includes(`${relPath}/SKILL.md`),
      `Root README.md missing link to ${relPath}/SKILL.md`
    );
    const skillName = relPath.split("/").pop();
    if (relPath.startsWith("./skills/product/")) {
      assert.ok(
        productReadme.includes(`./${skillName}/SKILL.md`),
        `skills/product/README.md missing link to ./${skillName}/SKILL.md`
      );
    } else if (relPath.startsWith("./skills/productivity/")) {
      assert.ok(
        productivityReadme.includes(`./${skillName}/SKILL.md`),
        `skills/productivity/README.md missing link to ./${skillName}/SKILL.md`
      );
    }
  }
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL (`Missing .../skills/product/to-feature-spec/SKILL.md`).

- [ ] **Step 3: Implement `to-feature-spec`, `to-stories`, `triage-backlog`, `accept-story`, `skills/product/README.md`, and root `README.md`**

1. `skills/product/to-feature-spec/SKILL.md`:
   - Synthesizes the grilled conversation and repo state into a SAFe Feature / Platform Capability Spec (Problem/Opportunity, Benefit Hypothesis, Consumer Scenarios, Domain & Architecture Decisions, Verification & Acceptance Seams, NFR & Day-2 Operational Guardrails, Out of Scope).
   - Confirms verification seams with the PO before publishing to the configured tracker.
2. `skills/product/to-stories/SKILL.md`:
   - Invokes `vertical-slicing` and `acceptance-criteria`.
   - Drafts tracer-bullet **Vertical Stories** and **Typed SAFe Enablers** (`[Enabler: Spike]`, `[Enabler: Architecture]`, `[Enabler: Infra/NFR]`, `[Enabler: Expand-Contract]`, `[Platform Capability]`) with explicit `Blocked By:` edges.
   - Quizzes the PO on granularity, blocking edges, and end-to-end demoability/verifiability before publishing to the tracker.
3. `skills/product/triage-backlog/SKILL.md` + `AGENT-BRIEF.md` + `OUT-OF-SCOPE.md`:
   - Moves backlog items through the PO state machine (`raw`, `needs-refinement`, `blocked-dependency`, `needs-architect-input`, `ready-for-sprint`, `ready-for-agent`, `accepted`, `out-of-scope`).
   - Enforces the **Definition of Ready (DoR)** gate and writes durable dual human/agent briefs per `AGENT-BRIEF.md`.
4. `skills/product/accept-story/SKILL.md`:
   - Spawns two parallel sub-agents with fresh context windows to evaluate delivered work (git diff, PR, Helm/Terraform render diff, test output, or demo evidence):
     - **Sub-Agent 1 (Value, Acceptance Criteria & Scope Drift):** Checks every `Given/When/Then` scenario and `GLOSSARY.md` rule; flags missing criteria or unrequested scope creep.
     - **Sub-Agent 2 (Architecture, OSS & NFR Guardrails):** Checks contract compatibility, upstream OSS drift vs. supported extension seams, `NFR.md` compliance, observability signals, and rollback safety.
   - Aggregates both independent reports into a `✅ ACCEPTED`, `⚠️ ACCEPTED WITH FOLLOW-UP TICKET`, or `❌ CHANGES REQUESTED` verdict without masking findings across axes.
5. `skills/product/README.md` and root `README.md`:
   - Complete documentation of the 4 PO/TPO Failure Modes, Team Topology modes (`stream-aligned` vs. `platform`), 30-second installation instructions, coexistence with `mattpocock/skills`, and the full reference catalog linking all 21 skills.

- [ ] **Step 4: Run full test suite and frontmatter validator**

Run: `npm test && npm run check-frontmatter`
Expected: PASS (`All 21 SKILL.md frontmatter blocks parsed cleanly` and all 5 test suites green).

- [ ] **Step 5: Commit Task 5**

```bash
git add skills/product/ README.md scripts/check-repo.test.mjs
git commit -m "feat(product): add to-feature-spec, to-stories, triage-backlog, accept-story, and complete README catalog"
```
