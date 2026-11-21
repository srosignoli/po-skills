---
name: to-questionnaire
description: Turn unresolved decisions or facts into a targeted Markdown discovery questionnaire (to-questionnaire-<slug>.md) for a specific stakeholder or peer to answer asynchronously or in a focused meeting.
disable-model-invocation: true
---

# `/to-questionnaire` — Targeted Stakeholder Discovery Questionnaire

Turn decisions or facts the Product Owner or user cannot resolve alone into a concise, well-structured Markdown discovery questionnaire (`to-questionnaire-<slug>.md`) tailored to a specific recipient (e.g., Product Manager, System Architect, Security/Compliance Officer, SRE, or peer ART PO).

## Core Rule: Grill the Send, Not the Subject

Do **not** re-grill the underlying technical or product subject from scratch. You already have the open questions from the current conversation or draft spec. Instead, clarify the **send** in at most two quick exchanges before writing the file:

1. **Who is it going to?**
   Ask in one exchange for the recipient's role, domain/technical expertise, and relationship to the effort (e.g., "System Architect for the Payments ART", "Compliance Officer reviewing PCI scope"). This sets the tone, vocabulary, and how much background context to include.
2. **What do you need back?**
   Ask in one exchange to confirm the concrete decisions, sign-offs, or facts needed from this person so the PO can unblock the feature, enabler, or story. (Propose the list from the current conversation so the user can simply reply "yes").
3. **Write the questionnaire** to `to-questionnaire-<slug>.md` in the working directory using the template below.

If any factual detail from the repository (such as an existing schema name, ADR reference, or service boundary) is needed to frame a question accurately, dispatch a sub-agent **with a fresh context window** to verify the fact before writing the file.

## Output Template (`to-questionnaire-<slug>.md`)

Write the file using this structure:

```markdown
# <Title>

**Purpose:** <One sentence stating what decision or milestone this questionnaire unblocks>
- **From:** <Sender role / name>
- **To:** <Recipient role / name>
- **How your answers will be used:** <e.g., Lock scope and NFRs for Feature X before PI Planning / finalize ADR-0012>

## Context

<2–5 sentences of tailored background giving the recipient just enough context for their role without making them read a full spec.>

## How to answer

Reply inline after each `>` prompt below. A brief answer or "Confirmed: recommended option" is plenty.

## <Theme heading>

### <Question — single clear idea>

_Why this matters:_ <Optional one-line note explaining what downstream story, contract, or NFR depends on this answer.>

<Optional recommended default or options if helpful>

> 

## Anything else?

### Are there constraints, risks, or dependencies we didn't ask about that could affect this work?

> 
```

## Quality Checks Before Saving

- Every `### <Question>` heading asks **one single idea** — split compound questions into separate `###` items.
- Questions are phrased in the recipient's vocabulary (business/outcome language for PMs, contract/seam language for System Architects, control/audit language for Compliance, SLO/operational language for SREs).
- Every question includes a `>` answer stub so the recipient can fill it in directly in Markdown.
