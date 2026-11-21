---
name: wait-what
description: Pause when a technical, architectural, or domain message doesn't land; surface the missing context or unstated assumption and re-explain in plain English anchored in the project's canonical vocabulary.
disable-model-invocation: true
---

# `/wait-what` — Plain-English Sense-Check & Assumption Unpacker

Invoked the moment a technical, architectural, or domain explanation doesn't land — whether in an agent response, a codebase comment, an ADR, a stakeholder message, or a specification.

## Workflow

1. **Pinpoint the disconnect:** Identify the exact term, architectural mechanism, or unstated assumption in the recent message (or user-quoted passage) that caused friction or ambiguity.
2. **Ground in project truths:**
   - Check `GLOSSARY.md` (plus `NFR.md` and relevant `docs/adr/` records if inside a repository) so your explanation uses the project's canonical terms rather than generic textbook definitions.
   - If you need to verify how a term or seam actually behaves in the codebase, dispatch a sub-agent **with a fresh context window** to inspect the relevant module or config.
3. **Re-explain clearly in three parts:**
   - **Unstated Assumption / Missing Context:** State in one or two sentences what the original message assumed the reader already knew.
   - **What It Sounds Like vs. What It Actually Means Here:**
     - *What it sounds like:* The intuitive or surface-level interpretation that makes the statement confusing or contradictory.
     - *What it actually means here:* The plain, concrete English explanation anchored in the repository's canonical `GLOSSARY.md` vocabulary and actual system boundaries.
   - **Concrete Example:** Walk through one realistic scenario (with specific actors, inputs, and observable outcomes) showing what happens step by step.
4. **Check if `GLOSSARY.md` needs a clarification:** If the confusion came from an overloaded or undocumented domain/platform term in the repo, ask if the user wants to add or sharpen the definition in `GLOSSARY.md`.
