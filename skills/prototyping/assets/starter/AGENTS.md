# Prototype Agent Instructions

## What this project is

This is a local React, Vite, and JavaScript browser prototype. It demonstrates
front-end journeys with fixture data and session-only state. It is not a
production system.

## Startup gate

Before searching or editing:

1. Read this file.
2. Read `README.md`.
3. Read `docs/PROTOTYPE.md`.
4. Inspect only the code and tests relevant to the requested journey.

## Change size

Match the process to the change. This is the only control on process depth; do
not add a second round of design, planning, or review on top of it.

**Tweak.** One clear, reversible, visible change to something that already
exists. The request is the approval. State the change and the check you will run
in one line, make it, then report.

**Batch.** A new screen or journey, a fidelity change, a structural or state
change, or anything touching persistence, services, or deployment. Give the user
a brief, non-technical rundown of the screens or flows, interaction depth,
fidelity mode, known input gaps, and planned checks. Wait for approval.

When unsure, treat it as a batch. Read-only inspection needs no approval.

- Do not write specification, plan, or implementation-record files for this
  prototype. The rundown replaces them.
- Do not delegate the build to subagents or run parallel agents per screen.
- After two failed fix attempts, stop and report what has been ruled out.

## Boundaries

- Use `src/design/tokens.css` for visual values.
- Reuse `src/components/` before duplicating visual or behavioural patterns.
- Keep fixtures and static options in `src/data/`.
- Keep shared navigation and workflow state in `src/app/`.
- Keep temporary form state inside the relevant form.
- Keep screens focused on composition and explicit props.
- Default to session-only state.
- Do not add a backend, authentication, persistence, external services, or
  deployment without approval.
- When remote browser review is requested, follow the sibling-vault
  [preview-hosting policy](../vault/Patterns/preview-hosting.md) and
  [preview service registry](../vault/Patterns/preview-service-registry.md): use
  a protected `foundrylab.uk` preview before separately requested Netlify
  publishing. A new starter has no preview route until one is provisioned and
  verified.
- Do not leave apparently interactive controls non-functional. Label and record
  deliberate placeholders in `docs/PROTOTYPE.md`.
- Preserve unrelated user changes.

## Continuity

Maintain current truth in three places only:

- `AGENTS.md`: operating rules and commands.
- `README.md`: purpose, supported experience, and local setup.
- `docs/PROTOTYPE.md`: fidelity, sources, flows, assumptions, gaps, and next
  actions.

Replace stale information. Do not append session logs or duplicate token and
component details from code.

## Commands

```bash
npm run dev
npm test
npm run build
npm run check:fast
npm run check
```

## Verification

Scale the evidence to the change, and never report a check you did not run.

- Tweak: run `npm run check:fast` and look at the screen you changed.
- Batch: run `npm run check`, then inspect the primary journeys in a browser,
  check relevant mobile and desktop sizes, review console errors, keyboard focus,
  semantics, and screenshots, and compare design-matched work at the reference
  viewport.

Tests passing is not evidence that a journey works, and a clean terminal is not
evidence that the browser console is clean. If a check was unavailable, say so
rather than implying it passed.

Commit a verified batch as a save point the user can return to. Do not create
branches or pull requests, and do not commit, stash, or revert changes the user
made themselves without asking.

## Structure

```text
CLAUDE.md                       # Thin provider entry pointer
docs/PROTOTYPE.md
src/
├── app/          # Shared interaction state
├── components/   # Reusable UI and layout
├── data/         # Fixtures and options
├── design/       # Tokens and global styles
├── screens/      # Journey composition
├── App.jsx
└── main.jsx
```
