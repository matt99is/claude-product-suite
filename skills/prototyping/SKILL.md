---
name: prototyping
description: Use when a user wants a browser-based prototype created or iterated from a brief, Figma design, screenshot, wireframe, brand system, or existing local prototype.
---

# prototyping

Create local browser-based prototypes for non-technical users while keeping the
codebase fast to change and safe for another AI session to continue.

A prototype is disposable. Changing it is cheap and being wrong is recoverable,
so process weight is a real cost with little to buy. Keep the ceremony
proportional to what the user will actually see.

## Non-negotiables

1. Inspect the request, references, and existing files before proposing work.
2. Match the process to the change size below. A tweak needs one line of intent;
   a batch needs a short rundown and approval.
3. Use one mode: `wireframe`, `design-matched`, or `exploratory high-fidelity`.
4. Use React + Vite + JavaScript for a new prototype. Preserve sound conventions
   in an existing prototype.
5. Default to realistic front-end interactions and session-only state. Do not add
   a backend, accounts, permanent storage, or external services without approval.
6. Keep visual values centralised, reuse components, separate fixture data from
   screens, and avoid growing the prototype as one large component.
7. Do not deploy. Provide a local preview; discuss deployment options only when
   the user asks.
8. Never claim exact design fidelity or complete verification when source inputs
   or checking tools are missing.

## One workflow controller

The change size selected below is the only authority for process depth. Other
skills supply techniques inside it; they do not add a second lifecycle.

- Do not produce a design document, written specification, implementation plan,
  or task checklist for prototype work. The rundown replaces all of them.
- Do not run a separate discovery, planning, or code-review workflow on top of
  the approval and verification gates in this skill.
- Do not delegate prototype building to subagents or run parallel agents per
  screen. Build it in this session.

If another skill prescribes more ceremony than the change size calls for, use its
useful technique and leave its artefacts, gates, and review loops behind.

## Choose the change size

**Tweak.** One clear, reversible, visible change to something that already
exists: copy, a colour, spacing, a fixture value, an obvious broken control.
The user's request is the approval. State the change and the check you will run
in one line, make it, then report. Do not ask for a second approval.

**Batch.** A new prototype, a new screen or journey, a fidelity change, a
structural or state change, or anything touching persistence, services, or
deployment. Give a brief, non-technical rundown of the screens or flows, the
important interactions, the fidelity mode, known input gaps, and how the result
will be checked. Wait for approval before creating or editing files.

When unsure which applies, treat it as a batch. Read-only inspection needs no
approval either way.

## Route the request

Load only what the current step needs.

- New project -> `playbooks/create-prototype.md` and
  `references/prototype-architecture.md`.
- Existing project -> `playbooks/iterate-prototype.md`.
- Something is broken or behaving unexpectedly ->
  `playbooks/fix-prototype-issue.md`.
- Choosing or defending a fidelity decision -> the matching section of
  `references/fidelity-and-quality.md`.
- Before a batch implementation -> the entries in `references/pitfalls.md` that
  match the risks in that batch, not the whole file.
- Before handoff -> `playbooks/verify-and-handoff.md`, then
  `references/continuity.md` when the continuity documents need changing.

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

One batch approval covers that batch and the small corrections needed to finish
it. Pause for a new rundown when the work would add screens, change journeys,
raise fidelity, introduce persistence or services, deploy, or otherwise change
the agreed outcome. A tweak that turns out to require any of those stops and
becomes a batch.

## Design inputs

Use readable Figma context when available. Otherwise accept screenshots, exported
assets, brand guidance, and written descriptions. Record which source is
authoritative and the target viewport sizes. If fonts, assets, component states,
responsive frames, or access are missing, name the limitation before promising a
design-matched result.

## Completion gate

Scale the evidence to the change, and never report a check you did not run. A
tweak needs the fast check and a look at what changed. A batch needs the full
gate in `playbooks/verify-and-handoff.md`: tests, production build, and browser
verification of the affected journeys. Update the continuity documents when
current truth changed, then give the user the local preview instructions in plain
language.
