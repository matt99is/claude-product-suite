# Iterate a Prototype

## 1. Reconstruct current truth

- Read the project agent instructions, `README.md`, and `docs/PROTOTYPE.md` when
  present.
- Inspect the relevant screens, components, tokens, fixture data, state owner,
  and focused tests.
- Check the working tree and preserve unrelated user changes.
- Run the smallest useful baseline check before editing.

Preserve sound project conventions. Do not migrate a working prototype to the
bundled starter structure merely for consistency.

## 2. Bound the iteration

Identify the visible change, affected journey, fidelity mode, design authority,
and verification target. Give the user a brief, non-technical rundown and wait for
approval.

One approval covers small corrections needed to complete that batch. Treat extra
screens, changed journeys, raised fidelity, persistence, external services, or
deployment as a scope change requiring another rundown.

## 3. Change the smallest coherent surface

- Reuse and extend tokens or components before creating parallel patterns.
- Keep shared state in its existing owner and temporary input state local.
- Update fixtures separately from screen presentation.
- Write a failing focused test before changing behaviour.
- Avoid unrelated refactors and preserve existing public component contracts when
  practical.

## 4. Recheck the journey

Run focused tests during the change. Then use
`playbooks/verify-and-handoff.md` for the complete approved batch. Update current
truth in the continuity documents; do not append a session log.
