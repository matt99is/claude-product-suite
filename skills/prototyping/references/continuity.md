# Prototype Continuity

Keep active handoff context small enough for a new AI session to load in minutes.
Generated projects use three current-state documents.

A provider entry file such as `CLAUDE.md` may point to `AGENTS.md` and mirror its
startup order. Keep it thin and do not duplicate project rules there; it is not a
fourth source of current truth.

Three documents is the whole system. Do not add specification, design, plan,
implementation-record, decision-log, or session-summary files to the prototype,
and do not create a `docs/` subtree of process artefacts. Every extra file is
context a future session pays for on every task, and prototypes change too often
for written plans to stay true.

Write these documents for a person and a future session, without naming any
specific AI tool or its commands. Record intent and current truth rather than the
mechanics of how a change was made.

## `AGENTS.md`

Keep under 160 lines. Include:

- What the prototype is and its stack.
- The exact startup load order: `README.md`, then `docs/PROTOTYPE.md`.
- The short-rundown and approval rule.
- Architecture and styling boundaries.
- Verification commands.
- A compact repository tree.

Do not copy detailed component APIs, token values, or journey tables into it.

## `README.md`

Keep under 120 lines. Include:

- The prototype purpose and non-production boundary.
- Current supported experience at a glance.
- Node requirement and local commands.
- A small documentation map.

Write this for the user, not as an AI session diary.

## `docs/PROTOTYPE.md`

Keep under 180 lines with these sections:

- `Intent`
- `Fidelity mode`
- `Design sources`
- `Supported screens and flows`
- `Interaction and data model`
- `Assumptions`
- `Known gaps`
- `Next actions`

Keep at most 12 flow bullets, 8 assumptions, 8 known gaps, and 6 next actions.
Replace stale current truth when the prototype changes. Do not append session
history, commit summaries, copied token tables, or full implementation plans.

## Point-of-definition rule

Keep visual values in tokens, stable component contracts at component definitions,
and focused behavioural tests beside pure state/data modules. Documentation links
to those sources rather than duplicating them.
