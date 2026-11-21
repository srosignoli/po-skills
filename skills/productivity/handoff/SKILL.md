---
name: handoff
description: Compact the current conversation into a self-contained handoff document (HANDOFF.md or handoff-<slug>.md) so a fresh agent session, peer PO, System Architect, or Coding Agent can continue without losing context.
disable-model-invocation: true
---

# `/handoff` — Session Compaction & Context Handoff

Compact the current session into a self-contained, durable handoff document (`HANDOFF.md` or `handoff-<slug>.md`) so a fresh agent session — or a peer Product Owner, System Architect, or Coding Agent — can pick up immediately with zero context loss.

## Workflow

1. Review the conversation and any files created or modified during the session.
2. If you need to confirm the exact current state of repository artifacts before writing the handoff, dispatch a sub-agent **with a fresh context window** to verify file paths and git status.
3. Follow the `writing-for-agents` discipline: high token economy, durable pointers to contracts/seams instead of brittle line numbers, and explicit links to single-source-of-truth files (`GLOSSARY.md`, `NFR.md`, `docs/adr/`).
4. Write the handoff document to `handoff-<slug>.md` (or `HANDOFF.md` if the user requests a default root handoff file) using the required structure below.

## Required Handoff Structure

```markdown
# Handoff: <Concise Title>

## Goal & Destination
- **Objective:** <What feature, capability, enabler, or decision we are driving toward>
- **Intended Recipient:** <Next agent session / Peer PO / System Architect / Coding Agent>
- **Current Phase:** <e.g., Discovery & Grilling complete → ready for Feature Spec / Stories sliced → ready for implementation>

## Decisions Settled
- <Bullet list of every key product, domain, architectural seam, and NFR decision locked in during this session>
- **Canonical Artifact Links:**
  - `GLOSSARY.md`: <New or updated terms defined>
  - `NFR.md`: <Standing or feature-specific constraints referenced/updated>
  - `docs/adr/`: <ADR files created or referenced, e.g., `docs/adr/0003-...md`>

## What Was Done / Artifacts Produced
- <Exact file paths created or modified, or tracker/ticket links updated, with a one-line summary of each>

## Open Frontier / Next Steps
- **Unresolved Questions / Blockers:** <Remaining frontier questions, pending questionnaire replies, or external dependencies>
- **Immediate Next Action:** <What needs to be decided or built next>
- **Recommended Next Skill:** <Which skill to invoke next in a fresh session, e.g., `/grill-feature`, `/to-feature-spec`, `/to-stories`, `/accept-story`, or `/grill-me`>
```
