# AGENTS.md

## Delegated-agent exception

The startup/load-order gates below apply to the root/main agent. A delegated worker, explorer, tester, or reviewer follows its task capsule instead: do not run the global vault lifecycle, read general vault/project context, invoke unassigned skills, or spawn agents. Read only explicitly named files and directly relevant code/tests.

This is the entry point for any AI agent working on this project. Read this file first, then follow the load order below before editing plugin files, skills, helpers, or tests.

---

## What this project is

claude-product-suite is a Claude plugin providing a modular toolbox of product, design, research, testing, communication, and creative workflow skills for product teams. Skills are useful independently and can be combined when a user asks for a connected workflow; the suite should not force a prescribed product lifecycle. Current skills include `product-suite-router` for job-to-be-done routing, `research` for brief-first source-led UX/product research, `contentsquare-analysis` for Contentsquare-only analytics workflows, `figma-writing` for safe write-side Figma MCP operations such as cloning frames, updating text while preserving design-system bindings, generating variants, and inserting nodes in auto-layout frames, `design-critique` for source-grounded UX critique of static design artefacts, `usertesting` for UserTesting.com study planning, script review, export guidance, and concise synthesis, `brainstorming` for product/design ideation, `writing-style` for plain-language drafting and AI trope scrubbing, and `prototyping` for local React/Vite browser prototype creation and iteration.

**Stack:** Claude plugin manifest, Markdown skills/playbooks, pure JavaScript helpers, Node.js built-in `node:test`

---

## Load order

Use progressive specialist loading. Read the always-required files before starting any task, then read specialist `SKILL.md` files only when the task routes to them.

| Priority | File | Why |
|---|---|---|
| 1 - always | `README.md` | Project overview, layout, commands, and contribution shape |
| 2 - always | `skills/product-suite-router/SKILL.md` | Suite-level routing guard and capability map entry point |
| 3 - always | `skills/product-suite-router/references/capability-map.md` | Current implemented/future capability map |
| 4 - always | `../vault/Projects/claude-product-suite.md` | Current status, decisions, gotchas, and next steps |
| 5 - always | `../vault/Patterns/vault-note-governance.md` | Rules for keeping the vault project note lean |
| 6 - when routed to research | `skills/research/SKILL.md` | Current research skill router and evidence guard |
| 6 - when routed to Contentsquare | `skills/contentsquare-analysis/SKILL.md` | Contentsquare-only analysis router and platform guard |
| 6 - when routed to Figma writing | `skills/figma-writing/SKILL.md` | Figma write-side router and safety guard |
| 6 - when routed to design critique | `skills/design-critique/SKILL.md` | Design critique router and artefact-only safety guard |
| 6 - when routed to UserTesting.com | `skills/usertesting/SKILL.md` | UserTesting.com workflow router and testing safety guard |
| 6 - when routed to brainstorming | `skills/brainstorming/SKILL.md` | Product/design ideation router and option-shaping guard |
| 6 - when routed to writing style | `skills/writing-style/SKILL.md` | Plain-language drafting and AI trope-scrubbing guard |
| 6 - when routed to browser prototyping | `skills/prototyping/SKILL.md` | Local browser-prototype router, approval guard, and progressive playbook map |
| 7 - before helper changes | `skills/figma-writing/helpers/figma-helpers.js` | Shared helper preamble pasted into Figma MCP calls |
| 7 - before Figma setup or permission changes | `skills/figma-writing/references/setup-and-permissions.md` | Write-capable Figma MCP setup, auth, and edit-access guidance |
| 7 - before pitfall/playbook changes | `skills/figma-writing/references/pitfalls.md` | Index to focused Figma failure-mode references |
| 7 - before real Figma validation | `docs/hand-test-figma-helpers.md` | Manual validation flow for API-bound helpers |
| 7 - for historical design context | `docs/specs/2026-05-28-figma-writing-skill-design.md` | v1 design rationale |
| 7 - for historical implementation context | `docs/plans/2026-05-28-figma-writing-v1-implementation-plan.md` | v1 implementation plan |

---

## Startup Gate (Mandatory)

Before running commands, searching code, or editing files, every agent must load the always-required startup context:

1. Read this `AGENTS.md`.
2. Read `README.md`.
3. Read `skills/product-suite-router/SKILL.md`.
4. Read `skills/product-suite-router/references/capability-map.md`.
5. Read vault project note: `../vault/Projects/claude-product-suite.md`.
6. Read vault governance note: `../vault/Patterns/vault-note-governance.md`.
7. In the first response of the session, explicitly confirm these files were loaded.

Read specialist `SKILL.md` files only when the task routes to them through the router or capability map. Load other items from the table above only when their scope applies to the task.

If any step is missed, stop and complete it before continuing.

---

## Vault Note Contract (Anti-Bloat)

The vault project note at `../vault/Projects/claude-product-suite.md` is startup memory, not history.

### Fixed purpose

- Keep only current operating truth needed to start work quickly.
- Keep active decisions, current gotchas, and near-term next steps.
- Do not use it as a changelog, deploy log, or commit diary.

### Hard limits

- Max 220 lines.
- Max 14,000 characters.
- Required `##` sections:
  - `What it is`
  - `Current status`
  - `Active decisions`
  - `Known gotchas`
  - `Next steps`
  - `References`
- Bullet caps:
  - `Current status`: 12 bullets max
  - `Active decisions`: 8 bullets max
  - `Known gotchas`: 8 bullets max
  - `Next steps`: 6 bullets max
  - `References`: 12 bullets max

### Update rule

- Replace existing bullets when state changes; do not append chronological entries.
- Keep one bullet per capability/state, written as present tense current truth.
- Move durable history to repo docs.

### Archive policy

- Default: no rolling archive notes.
- Optional: one manual snapshot before major rewrites, only on explicit user request.

Validation command, from the vault repo root:

```bash
python3 scripts/check_vault.py --strict-missing
```

---

## Key commands

```bash
# Unit tests
npm test

# Syntax-check helper file
npm run check

# Release governance only
npm run release:check

# Local plugin marketplace install while repo remains private
/plugin marketplace add <absolute path to this local clone>
/plugin install claude-product-suite@claude-product-suite
```

---

## Critical gotchas

- No build step and no runtime dependencies are expected; keep helpers as plain JavaScript and tests on Node's built-in runner.
- `node --test tests/` does not work reliably here; use the package script, which expands to `node --test tests/*.test.js`.
- Research is deliberate, not a mandatory pre-step for prototype, deck, wireframe, UserTesting.com, or Figma requests. Route to research only when the user asks for evidence gathering, competitor/best-practice research, or source-led synthesis.
- NotebookLM support is only a paste-ready clean URL list in the portable research skill; do not require NotebookLM, vault paths, or private automation.
- The Figma plugin sandbox cannot import local modules. Helper code is pasted as a preamble into each write-side Figma MCP call.
- Helper result convention: hard failures throw; soft drift returns an envelope such as `{ ok, warnings, value }`.
- Never silently swap fonts, never change `textAutoResize` without an explicit reason, and match sibling text nodes by positional index rather than `pathKey`.
- Cloning a Figma node preserves bindings, but mutating styled properties under a binding can break them; use `setTextPreservingBindings` rather than bypassing it.
- API-bound helpers require the hand-test guide against a real Figma file; unit tests only cover pure-data helper behavior.
- `skills/figma-writing/references/pitfalls.md` is an index. Read the focused topic files under `skills/figma-writing/references/pitfalls/` instead of loading the whole failure-mode catalogue by default.
- Browser prototype work routes to `skills/prototyping/`; its bundled starter is structural and unbranded, and generated projects remain local unless deployment is separately requested.
- Prototyping process depth is controlled solely by its tweak/batch change size. Do not add design documents, specifications, implementation plans, separate review loops, or subagent delegation to prototype work, and do not let generated prototypes accumulate plan or session-log files.

---

## Development workflow

- Follow the provider-neutral development policy in `../vault/Patterns/agent-development-operating-model.md`; it is the single authority for execution depth, debugging discipline, testing, review, and completion evidence.
- Product Suite skills provide product-domain techniques inside that policy. They do not replace the development policy or add a second lifecycle.

## Verification gates

| Gate | Required evidence |
|---|---|
| Targeted test | Run the closest affected `node --test` file or helper test. |
| Fast check | Run `npm test`. |
| Full check | Run `npm test` and `npm run check`; add `npm run release:check` only for release-governance changes. |
| User-journey check | Use the relevant manual flow: the Figma hand-test for API-bound helper work, or browser verification for prototype work. |
| CI gate | No automated CI gate is currently configured; report local evidence explicitly. |

---

## Repo structure

```text
AGENTS.md                         # this file - LLM entry point
CLAUDE.md                         # thin Claude Code pointer to AGENTS.md
README.md                         # overview, layout, commands
package.json                      # npm scripts, private package metadata
.claude-plugin/
  plugin.json                     # plugin manifest
  marketplace.json                # local marketplace wrapper
commands/
  figma-learn.md                  # slash command for Figma learnings
  research-learn.md               # slash command for research learnings
skills/
  product-suite-router/
    SKILL.md                      # suite-level intent router
    references/                   # capability map and routing pitfalls
  research/
    SKILL.md                      # brief-first source-led research guard
    references/                   # source quality and research pitfalls
    playbooks/                    # research operation recipes
  contentsquare-analysis/
    SKILL.md                      # Contentsquare-only analysis router and guard
    references/                   # platform, workspace, and output guidance
    playbooks/                    # CS analysis operation recipes
  figma-writing/
    SKILL.md                      # Figma write-side router and guard
    helpers/figma-helpers.js      # helper preamble for write-side Figma calls
    references/pitfalls.md        # index to focused gotcha references
    references/pitfalls/          # focused Figma gotcha references
    playbooks/                    # operation recipes
  design-critique/
    SKILL.md                      # artefact-only UX critique router and guard
    references/                   # source canon and critique principles
    playbooks/                    # critique operation recipes
  usertesting/
    SKILL.md                      # UserTesting.com workflow router and guard
    references/                   # platform capabilities and bias guardrails
    playbooks/                    # test planning and synthesis recipes
  brainstorming/
    SKILL.md                      # product/design ideation router and guard
    references/                   # brainstorming quality bars and pitfalls
    playbooks/                    # shape/generate and compare/narrow recipes
  writing-style/
    SKILL.md                      # plain-language drafting and AI trope-scrubbing guard
    references/                   # writing quality bar and trope watchlist
    playbooks/                    # drafting and rewrite recipes
  prototyping/
    SKILL.md                      # browser-prototype router and approval guard
    assets/starter/               # thin unbranded React/Vite starter
    references/                   # fidelity, architecture, continuity, and pitfalls
    playbooks/                    # create, iterate, fix, verify, and handoff recipes
tests/                            # Node test suite and Figma mocks
docs/
  hand-test-figma-helpers.md
  specs/
  plans/
  superpowers/
```
