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

Before changing files, give the user a brief, non-technical rundown of the
screens or flows, interaction depth, fidelity mode, known input gaps, and planned
checks. Wait for approval.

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
npm run check
```

## Verification

Run `npm run check`. For visual or interaction changes, also inspect the primary
journeys in a browser, check relevant mobile and desktop sizes, review console
errors, keyboard focus, semantics, and screenshots, and compare design-matched
work at the reference viewport.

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
