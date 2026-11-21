# AGENTS.md — Repository Conventions for `po-skills`

This repository contains agent skills for SAFe Product Owners, Technical Product Owners, and Platform POs. Follow these rules whenever adding or editing skills.

## Directory Structure & Skill Buckets

There are two promoted buckets under `skills/`:

- `skills/product/` — SAFe Product Owner, Technical PO, and Platform PO workflows and methodology references (wayfinding, feature grilling, domain modeling, architecture seams, feature specs, vertical story & enabler slicing, acceptance criteria, backlog triage, story acceptance, research, prototyping, and setup).
- `skills/productivity/` — General non-code communication, interviewing, sense-checking, and agent-writing primitives (`grill-me`, `to-questionnaire`, `wait-what`, `handoff`, `grilling`, `writing-for-agents`).

Each skill lives in `skills/<bucket>/<skill-name>/SKILL.md` with its frontmatter `name` matching `<skill-name>` exactly.

## Manifest & Documentation Sync

Every skill in `skills/product/` or `skills/productivity/` must be listed in:
1. `.claude-plugin/plugin.json` (`skills` array)
2. Top-level `README.md`
3. Its bucket `README.md` (`skills/product/README.md` or `skills/productivity/README.md`)

## Frontmatter & Invocation Conventions

- Every `SKILL.md` must begin with valid YAML frontmatter containing non-empty `name` and `description` strings.
- **User-invoked skills** (slash commands such as `/ask-po`, `/wayfind-feature`, `/grill-feature`, `/to-feature-spec`, `/to-stories`, `/triage-backlog`, `/accept-story`, `/setup-po-skills`, `/grill-me`, `/to-questionnaire`, `/wait-what`, `/handoff`) must carry `disable-model-invocation: true` in their frontmatter.
- **Model-invoked skills** (methodology references and helper skills such as `domain-modeling`, `architecture-seams`, `vertical-slicing`, `acceptance-criteria`, `prototype`, `research`, `wizard`, `grilling`, `writing-for-agents`) omit `disable-model-invocation`.

## Sub-Agent Context Hygiene

- Every skill that dispatches a sub-agent (or instructs the agent to spawn a sub-agent for codebase exploration, verification, or review) must explicitly state to **start the sub-agent with a fresh context window** so prior conversation assumptions do not bias verification or discovery.

## Verification

After any edit to skills, manifests, or scripts, run:

```bash
npm test
npm run check-frontmatter
```

Both commands must pass before committing.
