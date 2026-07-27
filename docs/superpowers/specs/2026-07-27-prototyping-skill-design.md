# Browser Prototyping Skill Design

## Purpose

Add a browser-prototyping specialist for non-technical users. The specialist
creates or iterates local React/Vite prototypes while the AI owns the code,
commands, checks, and handoff. Figma frames, screenshots, assets, and briefs are
inputs; Figma-native prototypes and automatic deployment are out of scope.

## User workflow

1. Inspect the request, available design references, and existing project without
   changing files.
2. Select `wireframe`, `design-matched`, or `exploratory high-fidelity` mode.
3. Give a brief non-technical rundown of the screens or flows, interaction depth,
   fidelity, known input gaps, and verification approach.
4. Wait for approval before creating or editing files.
5. Build the approved batch with realistic in-browser interactions and
   session-only state by default.
6. Run tests and a production build, inspect the main journeys in a browser, and
   compare design-matched work at the reference viewport sizes.
7. Provide a local preview and update compact continuity documentation.

Minor implementation corrections stay within an approved batch. New screens,
changed journeys, higher fidelity, persistence, external services, deployment,
or other material scope changes require a new brief rundown and approval.

## Fidelity modes

- **Wireframe:** optimise information hierarchy, layout, navigation, and task
  flow. Use restrained neutral styling and avoid invented polish.
- **Design-matched:** treat supplied Figma frames or screenshots as the visual
  authority. Extract reusable tokens and components, verify screenshots at
  matching viewports, and report any missing fonts, assets, states, or access.
- **Exploratory high-fidelity:** establish an intentional visual direction from
  the brief and brand inputs, include it in the rundown, and apply it consistently
  without generic AI visual tropes.

The specialist targets pixel-accurate matching when the source material permits
it, but never claims exact fidelity when required inputs are unavailable. It
flags accessibility conflicts rather than silently changing the reference or
reproducing a serious issue without warning.

## Standard starter

New prototypes use a thin, unbranded React + Vite + JavaScript starter. It owns a
predictable structure for the app shell and shared interaction state, reusable
components, fixture data, design tokens, screens, and small utilities. It avoids
backend, authentication, persistence, production infrastructure, and heavy state
libraries unless separately approved.

The starter encodes structural conventions, not a visual house style. Existing
projects keep sound local conventions instead of being forcibly reshaped.

## Continuity contract

Generated projects keep only three active handoff documents:

- `AGENTS.md`: lean startup order, boundaries, and verification commands.
- `README.md`: prototype purpose and local run instructions.
- `docs/PROTOTYPE.md`: current fidelity mode, design sources, supported screens
  and flows, assumptions, known gaps, and immediate next actions.

Visual values and component details stay at their code definitions. The AI
replaces stale current-state notes instead of accumulating session logs, copied
token tables, or a planning document for every iteration.

A provider-specific entry file may be a thin pointer to `AGENTS.md`; it must not
become a fourth source of project truth.

## Skill structure

`skills/prototyping/SKILL.md` is the lean router and approval guard. It loads only
the relevant create/iterate playbook and the fidelity, architecture, continuity,
or pitfalls reference required for the request. A bundled `assets/starter/`
provides deterministic scaffolding.

The product-suite router routes browser prototype creation and iteration directly
to this specialist. It does not automatically add research, Figma mutation, user
testing, or deployment workflows.

## Verification

Every approved batch runs the project tests and production build. When browser
automation is available, it also checks the primary journeys, relevant mobile and
desktop sizes, console errors, broken controls, screenshots, labels, keyboard
operation, focus, semantics, and basic contrast. Capability gaps are reported
plainly rather than treated as successful verification.
