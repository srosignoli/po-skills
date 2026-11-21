# Scope

Changes to `po-skills` — whether adding a new skill, extending an existing skill, or modifying core methodology — must clear a two-part bar:

1. **Observed failure in a real PO / Technical PO / Platform PO session.**
   Every skill or rule in this repository exists to counteract a concrete failure mode observed in real product ownership work (e.g., premature story decomposition before understanding the problem, horizontal layer slicing masquerading as agile stories, vague acceptance criteria lacking verification commands, or accepting stories on code checks alone without checking product fit). Hypothetical completeness is not sufficient reason to add a skill.

2. **Fits the philosophy.**
   - **No ceremonial Agile bloat:** Does not match anything in `.out-of-scope/` (see `.out-of-scope/ceremonial-bloat.md`). Skills represent thinking, investigation, and verification primitives — not calendar ceremonies or corporate slide templates.
   - **Composable primitives over one-off workflows:** Behaviors that can be composed from existing primitives (e.g., `/grill-me`, `/wayfind-feature`, `/grill-feature`, `/to-feature-spec`, `/to-stories`, `/triage-backlog`, `/accept-story`) do not get dedicated new skills.
   - **High-signal, low-token guidance:** Instructions stay focused on failure modes, sharp heuristics, and executable verification rather than textbook definitions.
