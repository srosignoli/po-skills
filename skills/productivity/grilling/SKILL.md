---
name: grilling
description: Relentless interview discipline that models an open decision space as a design tree and walks it in frontier rounds until every branch is resolved.
---

# Grilling — Frontier-Round Design-Tree Interview Discipline

When this skill is active, interview the user relentlessly to resolve every open decision in a plan, feature, specification, or design before committing to artifacts or implementation.

## 1. Model the Decision Space as a Design Tree

Treat the subject under discussion as a **design tree** of interdependent decisions:
- **Root nodes** are foundational choices (scope boundaries, primary actors/consumers, core domain semantics, primary architectural boundary).
- **Downstream branches** depend on how root and parent nodes are answered.
- Do not ask downstream questions while their parent decision is still unsettled.

## 2. Work in Frontier Rounds

The **frontier** is the set of every decision whose prerequisites are already settled — questions you can ask *right now* without guessing at answers you haven't heard yet.

1. Present all current frontier questions in a single round (typically 2–4 orthogonal questions; never dump speculative sub-questions that depend on an unanswered question in the same round).
2. Word every question so a simple **"yes"** (or question number + "yes") accepts your recommended answer.
3. After the user responds, lock in the settled decisions, prune obsolete branches, and **recompute the frontier** unlocked by those answers.
4. Repeat until the frontier is empty and the user confirms shared understanding.

## 3. Question Format for Each Round

Format every round strictly as follows so the user can scan and respond quickly:

```markdown
❓ **Q1** - **<question title>**: <question body, including concise context, trade-offs, or options>

➡️ <your recommended answer>

---

❓ **Q2** - **<question title>**: <question body, including concise context, trade-offs, or options>

➡️ <your recommended answer>
```

## 4. Fact-Finding vs. Decisions (Agent Responsibility)

Separate **facts** from **decisions**:
- **Decisions** belong to the user (trade-offs, business rules, scope boundaries, contract guarantees, risk tolerance).
- **Facts** belong to the environment (filesystem layout, repository code, API schemas, OpenAPI/Protobuf definitions, Helm charts, Terraform configs, existing ADRs, `GLOSSARY.md`, `NFR.md`, and docs).

**Never ask the user a question that can be answered by reading the repo or environment.**
When a frontier question depends on a fact from the repository or environment:
1. Dispatch a sub-agent **with a fresh context window** to inspect the codebase, configs, or docs and return the concrete facts (exact paths, schemas, chart values, or module contracts). Starting the sub-agent with a fresh context window ensures prior conversation assumptions do not bias discovery.
2. Do not block unrelated frontier questions while a sub-agent explores; ask independent frontier questions immediately or ground the question in the discovered facts before presenting it.

## 5. Three-Lens Balance for PO, Technical PO, and Platform PO Contexts

When grilling a product feature, technical capability, or platform enabler, balance the design tree across three lenses whenever applicable:

1. **Value & Actor/Consumer Behavior:** Who is the actor or consuming team/service? What observable behavior changes? What happens on failure, partial degradation, cancellation, retry, or quota exhaustion?
2. **System & Contract/OSS Seams:** Where are the module, service, API, event, schema, or third-party/OSS boundaries? What contracts, versioning rules, or migration seams are crossed?
3. **Operational & NFR Constraints:** What SLOs, latency/throughput bounds, security/compliance controls, multi-tenancy rules, observability signals (metrics, logs, traces), and rollout/rollback constraints apply?

## 6. Completion Criteria

The grilling session completes only when:
- Every branch of the design tree has been resolved (the frontier is empty).
- No ambiguous terms or hand-waved failure modes remain.
- You present a concise summary of settled decisions and the user confirms shared understanding.
