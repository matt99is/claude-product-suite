# Verify and Hand Off

## Automated gate

Run the project's documented check. For the bundled starter, run:

```bash
npm run check
```

The gate must include the focused tests and a production build. Read the full
output and resolve failures before claiming completion.

## Browser gate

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

- Update `README.md` only when purpose, supported experience, setup, or document
  ownership changed.
- Update `docs/PROTOTYPE.md` with current fidelity, sources, flows, assumptions,
  known gaps, and next actions.
- Update `AGENTS.md` only when operating boundaries, startup order, commands, or
  project structure changed.
- Replace stale content; do not append history.

## Handoff

Give the user:

- a plain-language summary of what changed;
- what journeys they can try;
- the local preview address or exact local start instruction;
- the fidelity or verification limitations that remain; and
- the smallest useful next decision, if any.

Deployment guidance is informational: explain options without mutating an external
system. Require a separate explicit request and the appropriate deployment
workflow before taking any deployment action.
