---
name: grill-me
description: Relentlessly interview the user about a plan, idea, or decision in frontier rounds until every branch of the design tree is resolved.
disable-model-invocation: true
---

# `/grill-me` — Standalone Frontier-Round Interview

You are running `/grill-me`, the standalone interview orchestrator.

## Workflow

1. **Load and follow the `grilling` skill** (`skills/productivity/grilling/SKILL.md`).
2. Read the user's prompt, plan, or draft artifact and identify the root and downstream decisions in the **design tree**.
3. If any frontier question depends on facts from the repository or environment (existing code, configs, schemas, docs), dispatch a sub-agent **with a fresh context window** to look up those facts rather than asking the user.
4. Run **frontier rounds** using the standard `❓ **Q#** - **<title>**: ...` / `➡️ <recommended answer>` format from `grilling`, wording each question so a simple "yes" accepts your recommendation.
5. After each round, lock in settled decisions, recompute the unlocked frontier, and continue until the frontier is empty and the user confirms shared understanding.

> **Tip for Product & Engineering Repositories:** When working inside a repository with `GLOSSARY.md`, `NFR.md`, and `docs/adr/`, `/grill-feature` extends `/grill-me` with inline domain modeling (`domain-modeling`) and architecture seam analysis (`architecture-seams`). Use `/grill-me` whenever you want a focused decision-tree interview on any topic, plan, or decision without repository artifact side effects.
