# Verify and Hand Off

## Evidence rule

Do not state that something works, passes, matches, or is finished unless you ran
the check that proves it during this piece of work. Report what you actually
checked and name what you could not.

| Claim | What proves it | Not sufficient |
|---|---|---|
| The prototype works | The changed journey exercised in a browser | Tests passing |
| Tests pass | Fresh test output with zero failures | An earlier run, or the change looking correct |
| It builds | A production build completing | Tests passing, or the dev server running |
| It matches the design | Screenshots compared at the matching viewport | Tokens extracted from the design |
| No errors | The browser console read after the journey | A clean terminal |
| The bug is fixed | The original symptom retried and gone | The code changed |

## Automated gate

Scale the gate to the change size.

For a tweak, run the fast check and look at what changed:

```bash
npm run check:fast
```

For a batch, run the full gate. For the bundled starter:

```bash
npm run check
```

The full gate must include the focused tests and a production build. Read the
full output and resolve failures before claiming completion.

## Browser gate

Required for a batch. For a tweak, look at the affected screen; the full sweep is
not needed for a copy or colour change.

When browser automation is available:

1. Start the local application on a confirmed free port.
2. Exercise every primary journey changed in the approved batch.
3. Check relevant initial, loading, empty, error, disabled, validation, success,
   and return states.
4. Inspect the browser console for errors and broken resources.
5. Check keyboard order, visible focus, form labels, headings, semantics, and basic
   contrast.
6. Capture mobile and desktop screenshots when both layouts are relevant.
7. For design-matched work, compare each screenshot with the reference at the
   matching viewport and iterate on consequential differences.

If browser tooling or a design source is unavailable, report the missing check.
Do not turn an unperformed check into a completion claim.

## Continuity gate

- Update a document only when what it records actually changed.
- Update `README.md` only when purpose, supported experience, setup, or document
  ownership changed.
- Update `docs/PROTOTYPE.md` when fidelity, sources, flows, assumptions, known
  gaps, or next actions changed.
- Update `AGENTS.md` only when operating boundaries, startup order, commands, or
  project structure changed.
- Replace stale content; do not append history.
- Do not add specification, plan, implementation-record, or session-log files to
  the prototype. Three current-state documents are the whole system.

## Save point

Commit the verified batch so the user has a point to return to. Keep it to one
cohesive commit with a plain-language message. Do not create branches, worktrees,
or pull requests, and do not commit changes the user made themselves without
asking.

## Handoff

Give the user:

- a plain-language summary of what changed;
- what journeys they can try;
- the local preview address or exact local start instruction;
- the fidelity or verification limitations that remain; and
- the smallest useful next decision, if any.

After a substantial batch, suggest starting the next significant change in a
fresh session. Prototype sessions fill up with screenshots and file listings
quickly, and a fresh session reads the three continuity documents and continues
without that weight.

Deployment guidance is informational: explain options without mutating an external
system. Require a separate explicit request and the appropriate deployment
workflow before taking any deployment action.
