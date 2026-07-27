---
name: prototyping
description: Use when a user wants a browser-based prototype created or iterated from a brief, Figma design, screenshot, wireframe, brand system, or existing local prototype.
---

# prototyping

Create local browser-based prototypes for non-technical users while keeping the
codebase fast to change and safe for another AI session to continue.

## Non-negotiables

1. Inspect the request, references, and existing files before proposing work.
2. Before creating or editing files, give a brief, non-technical rundown of the
   screens or flows, interaction depth, fidelity mode, known input gaps, and how
   the result will be checked.
3. Wait for approval after the rundown. Do not turn it into a technical plan.
4. Use one mode: `wireframe`, `design-matched`, or `exploratory high-fidelity`.
5. Use React + Vite + JavaScript for a new prototype. Preserve sound conventions
   in an existing prototype.
6. Default to realistic front-end interactions and session-only state. Do not add
   a backend, accounts, permanent storage, or external services without approval.
7. Keep visual values centralised, reuse components, separate fixture data from
   screens, and avoid growing the prototype as one large component.
8. Do not deploy. Provide a local preview; discuss deployment options only when
   the user asks.
9. Never claim exact design fidelity or complete verification when source inputs
   or checking tools are missing.

## Route the request

- New project -> read `playbooks/create-prototype.md` and
  `references/prototype-architecture.md`.
- Existing project -> read `playbooks/iterate-prototype.md`; load the architecture
  reference only when its boundaries are relevant.
- Any build -> read `references/fidelity-and-quality.md` for the selected mode and
  `references/continuity.md` before handoff.
- Before implementation -> scan `references/pitfalls.md` for the failure modes
  relevant to the approved batch.
- Before handoff -> read `playbooks/verify-and-handoff.md`.

Do not automatically invoke research, Figma mutation, design critique, user
testing, or deployment. Use another specialist only when the user requests that
additional job or its output is genuinely required.

## Choose fidelity

- **Wireframe:** the request is about structure, hierarchy, flow, or early testing;
  visual polish is explicitly unnecessary.
- **Design-matched:** supplied designs are the visual authority and the user wants
  the browser result to match them.
- **Exploratory high-fidelity:** the user wants a polished direction but has not
  supplied a finished visual target.

State the inferred mode in the rundown. Ask one question only when the evidence is
ambiguous enough to change the result materially.

## Approval boundary

Read-only inspection does not need approval. File creation, installation, and
edits do. One approval covers a coherent batch and its small implementation
corrections. Pause for a new brief rundown when the work would add screens,
change journeys, raise fidelity, introduce persistence or services, deploy, or
otherwise change the agreed outcome.

## Design inputs

Use readable Figma context when available. Otherwise accept screenshots, exported
assets, brand guidance, and written descriptions. Record which source is
authoritative and the target viewport sizes. If fonts, assets, component states,
responsive frames, or access are missing, name the limitation before promising a
design-matched result.

## Completion gate

Run the project tests and production build. Use a real browser when available to
exercise primary journeys, relevant mobile and desktop sizes, console output,
keyboard operation, focus, semantics, and screenshots. Update the three-file
continuity bundle and give the user the local preview instructions in plain
language.
