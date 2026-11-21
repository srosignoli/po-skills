# Permanent Scope Memory (`.out-of-scope/` & `OUT-OF-SCOPE.md`)

Backlogs rot when rejected ideas, speculative gold-plating, ceremonial boilerplate, and architectural anti-patterns reappear every Program Increment (PI) because nobody remembers *why* they were cut.

The `.out-of-scope/` directory at the repository root serves as **permanent, version-controlled scope memory** for both Product Owners and AI agents during `/wayfind-feature`, `/grill-feature`, `/to-feature-spec`, `/to-stories`, `/triage-backlog`, and `/accept-story`.

---

## 1. What Belongs in `.out-of-scope/`

Create or update a concise markdown record in `.out-of-scope/<slug>.md` whenever the Product Owner or System/Platform Architect explicitly rejects or permanently defers:

1. **Rejected Features & Scope Creep:** Capabilities intentionally excluded from the product or platform Golden Path so the team stays focused on its core Benefit Hypothesis.
2. **Architectural & Upstream OSS Anti-Patterns:**
   - Proposals to fork an upstream OSS Helm chart or operator when a supported `values.yaml`, Kustomize overlay, or plugin seam exists.
   - Proposals that violate a settled One-Way Door ADR (`docs/adr/`) or standing `NFR.md` guardrail (e.g., unbounded high-cardinality Prometheus labels or cross-tenant shared credentials).
3. **Ceremonial Agile Bloat & Orphan Technical Tasks:** Horizontal layer tickets or speculative refactoring tasks with no downstream consumer story or `NFR.md` linkage.
4. **Deferred Future-PI Capabilities ("Not Now, Until <Trigger>"):** Ideas that are valid only if a concrete future trigger occurs (e.g., tenant count exceeds 500 or a regulatory mandate takes effect).

---

## 2. File Format (`.out-of-scope/<slug>.md`)

Keep each file under 25 lines so sub-agents can scan the entire `.out-of-scope/` directory in minimal tokens:

```markdown
# Out of Scope: <Concise Title in GLOSSARY.md Terms>

- **Status:** `Permanently Excluded` | `Deferred Until Trigger`
- **Date Recorded:** `YYYY-MM-DD`
- **Related Tracker Ticket(s) / ADR:** `<Ticket ID (Full Title) or docs/adr/NNNN-slug.md>`

## What Was Excluded
<1–3 sentences describing the rejected feature, branch, or technical approach using canonical `GLOSSARY.md` terms.>

## Why It Was Excluded
<Concrete product, NFR, or upstream OSS maintainability rationale.>

## Re-Evaluation Trigger (Only if Deferred)
<Exact measurable condition that must become true before any human or agent may re-open this topic — or `None (Permanent Exclusion)`.>
```

---

## 3. How Skills Use `.out-of-scope/`

1. **During `/triage-backlog` (DoR Gate 5):**
   - The fresh-context verification sub-agent scans `.out-of-scope/`.
   - If an incoming `raw` or `needs-refinement` ticket proposes something recorded in `.out-of-scope/` and its **Re-Evaluation Trigger** has not been met, `/triage-backlog` flags the conflict immediately and recommends transitioning the ticket to `out-of-scope` with a citation to `.out-of-scope/<slug>.md`.
2. **During `/to-stories` & `AGENT-BRIEF.md` Generation:**
   - Relevant `.out-of-scope/<slug>.md` entries are cited under **Out of Scope for This Slice** so coding agents do not "helpfully" gold-plate rejected behavior.
3. **During `/accept-story` (Axis 1 Scope-Drift Audit):**
   - The Axis 1 sub-agent checks delivered diffs against the ticket's Out-of-Scope boundary and `.out-of-scope/` to catch unrequested scope drift before merge.
