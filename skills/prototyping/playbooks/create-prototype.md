# Create a Prototype

## 1. Inspect

- Confirm the destination and whether it is empty or already contains user files.
- Check the available Node version and package tooling.
- Inspect supplied briefs, Figma context, screenshots, assets, and brand material.
- Determine the screens, primary journeys, realistic states, target viewports,
  and fidelity mode.
- Do not overwrite an existing directory or unrelated files.

## 2. Get approval

Give a brief, non-technical rundown of:

- what screens or flows will be created;
- what the important interactions will do;
- the selected fidelity mode;
- missing inputs or visible limits; and
- how the result will be checked.

Wait for approval before file creation, copying, installation, or edits.

## 3. Scaffold

Copy `assets/starter/` from this skill into the approved empty destination. Keep
the starter asset itself unchanged. Immediately replace its generic name, content,
fixtures, tokens, and continuity text with project-specific material; do not hand
off the generic starter screen.

Run `npm install` after the copy. If package installation needs network or user
permission, explain that dependency plainly and request it rather than bypassing
the environment.

Initialise version control in the new project and make one commit once the
scaffold runs. Describe it to the user as a save point they can return to, not as
a git workflow. Do not create branches, worktrees, or pull requests.

## 4. Build the approved slice

- Establish project tokens before component styling.
- Build shared components before duplicating a repeated pattern.
- Put realistic fixtures and static options under `src/data/`.
- Put shared navigation and workflow state under `src/app/`.
- Compose screens from explicit data and operations.
- Add focused pure tests before behaviour implementation.
- Implement the primary journey and the agreed supporting states.

Do not add speculative screens, a backend, persistence, deployment, or external
services.

## 5. Verify and hand off

Use `playbooks/verify-and-handoff.md`. Start the local preview only after tests and
the build succeed, then give the user the local address and a plain-language
summary of what they can try.

Commit the verified batch as the next save point.
