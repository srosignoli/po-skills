# Out of Scope: Ceremonial Agile Bloat

Skills named after calendar events, status meetings, or slide-deck artifacts — such as `/write-sprint-goal-slide`, `/pi-planning-deck`, `/daily-standup-script`, `/retro-icebreaker`, or `/wsjf-spreadsheet-filler` — are permanently out of scope for `po-skills`.

## Why

1. **Skills counteract failure modes, not calendar invites.**
   Every skill in `po-skills` is a thinking, discovery, slicing, or verification primitive designed to prevent a specific failure mode (e.g., premature solutioning, horizontal layer tickets, unverified acceptance criteria, or bloated backlogs). Ceremonial artifacts merely format status updates without improving decision quality.

2. **Existing primitives already cover real preparation work.**
   When preparing for PI Planning, iteration refinement, or stakeholder alignment, the real work is:
   - Understanding whether to discover, stress-test, slice, or cut (`/wayfind-feature`, `/triage-backlog`)
   - Grilling the feature and architectural seams (`/grill-feature`, `domain-modeling`, `architecture-seams`)
   - Producing an explicit contract and thin vertical slices (`/to-feature-spec`, `/to-stories`, `vertical-slicing`)
   - Compressing context for another person or session (`/handoff`)

   Once those artifacts exist, summarizing them for a meeting takes a single prompt — not a dedicated skill.
