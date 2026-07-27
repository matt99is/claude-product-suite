# Prototyping Pitfalls

## False fidelity

**Symptom:** The handoff says pixel-perfect although fonts, assets, states,
viewports, or readable design context were missing.

**Correct pattern:** Treat pixel accuracy as a verified target. State the specific
fidelity limits and show what was checked.

## Fidelity inflation

**Symptom:** An early wireframe receives branding, animation, and polish that make
layout changes expensive.

**Correct pattern:** Let the selected fidelity mode control both implementation
effort and verification.

## Unapproved drift

**Symptom:** A small iteration grows into extra screens, redesigned journeys, or
new technical services.

**Correct pattern:** Stop at the approved outcome. Give a new brief rundown when a
scope change would materially alter what the user sees or how the prototype works.

## Accidental production

**Symptom:** A prototype gains authentication, persistence, API complexity,
deployment infrastructure, or production error architecture without a clear need.

**Correct pattern:** Use realistic fixtures and session-only state. Expand the
architecture only after separate approval.

## Monolithic speed

**Symptom:** The first edit is quick, but every later iteration touches one huge
component and duplicates visual values.

**Correct pattern:** Start with tokens, small reusable components, fixture data,
and focused shared interaction state. Keep the structure proportional.

## Template visual bias

**Symptom:** Every prototype looks like the starter instead of the supplied design
or brief.

**Correct pattern:** Copy structural foundations only. Replace starter content and
derive all visible decisions from the selected fidelity mode and project inputs.

## Dead controls

**Symptom:** Buttons, tabs, links, or forms look interactive but do nothing.

**Correct pattern:** Wire the interaction, disable it with an explanation, or mark
it as a deliberate placeholder and record the gap in `docs/PROTOTYPE.md`.

## Documentation bloat

**Symptom:** Every session creates another plan or repeats component, token, and
journey details across files.

**Correct pattern:** Maintain the three current-state documents. Replace stale
facts and keep implementation detail at its code definition.

## Verification theatre

**Symptom:** Tests pass, but nobody opened the changed journey or compared its
visual state.

**Correct pattern:** Combine tests and a production build with browser interaction,
console inspection, viewport checks, and screenshots. Report unavailable checks.
