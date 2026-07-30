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

## 2. Check the starting point is clean

Do not start a new batch on top of unverified work from a different task. Finish
and verify the active batch first, then commit it as a save point.

If the working tree holds user changes you did not make, leave them alone. Never
commit, stash, revert, or move someone else's work to create a clean starting
point without asking. Say what you found and let them decide.

## 3. Bound the iteration

Identify the visible change, affected journey, fidelity mode, design authority,
and verification target.

For a tweak, state the change and the check you will run in one line, then make
it. The user's request is the approval; do not ask for it again.

For a batch, give the user a brief, non-technical rundown and wait for approval.
One approval covers small corrections needed to complete that batch. Treat extra
screens, changed journeys, raised fidelity, persistence, external services, or
deployment as a scope change requiring another rundown.

## 4. Check what the feedback actually means

When the user says something is wrong, broken, or not what they wanted, confirm
what they are seeing before rewriting anything. Reproduce it, or restate your
reading of it in one sentence and let them correct you.

Vague feedback is normal from someone describing a picture in their head. Acting
on a guess costs a whole batch; asking costs a sentence. If the report is a
defect, use `playbooks/fix-prototype-issue.md`.

## 5. Change the smallest coherent surface

- Reuse and extend tokens or components before creating parallel patterns.
- Keep shared state in its existing owner and temporary input state local.
- Update fixtures separately from screen presentation.
- Write a failing focused test before changing behaviour in state or data logic.
- Avoid unrelated refactors and preserve existing public component contracts when
  practical.

## 6. Recheck the journey

Run the fast check during the change. Then use `playbooks/verify-and-handoff.md`
at the depth the change size calls for. Update current truth in the continuity
documents only where it changed; do not append a session log.
