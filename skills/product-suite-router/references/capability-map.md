# Product Suite Capability Map

This map tells the router which skills exist, which are partial, and which are
future capability. Update it only when a skill has a usable `SKILL.md` and
supporting references or playbooks that change Claude behavior.

The suite is a product-team toolbox, not a prescribed product lifecycle. A
request may enter through any area. Route to the tool that matches the current
job-to-be-done, and combine tools only when the user asks for a connected
workflow or one output is genuinely needed by another.

## Toolbox Areas

| Area | Capability | Status | Route |
|---|---|---|---|
| Evidence and discovery | Research | Implemented | `skills/research/SKILL.md` |
| Evidence and discovery | Evidence synthesis | Implemented | `skills/research/SKILL.md` |
| Evidence and discovery | Contentsquare analysis | Implemented | `skills/contentsquare-analysis/SKILL.md` |
| Design quality | Design critique | Implemented | `skills/design-critique/SKILL.md` |
| Making artefacts | Figma writing | Existing partial v1 | `skills/figma-writing/SKILL.md`; includes write-capable setup and permission troubleshooting |
| Making artefacts | Figma design-system-safe creation | Implemented guidance | `skills/figma-writing/SKILL.md`; use `playbooks/build-with-design-system.md` for frames, components, variables, modes, tokens, and auto-layout-safe UI |
| Making artefacts | Figma-native wireframing | Future | General assistance until Figma writing gains a dedicated wireframing playbook |
| Making artefacts | Browser wireframing | Implemented | `skills/prototyping/SKILL.md`; use `wireframe` fidelity mode |
| Making artefacts | Prototyping | Implemented | `skills/prototyping/SKILL.md`; creates and iterates local React/Vite browser prototypes |
| Making artefacts | Figma charts, graphs, and tables | Implemented guidance | `skills/figma-writing/SKILL.md`; use `playbooks/build-with-design-system.md` for editable design-system-aware tables, charts, and graphs |
| Thinking and strategy | Brainstorming | Implemented | `skills/brainstorming/SKILL.md` |
| Thinking and strategy | Product brief processing | Future | General assistance unless evidence gathering or source-led synthesis is requested |
| Thinking and strategy | Prioritisation and decision framing | Future | General assistance until a dedicated skill exists |
| Delivery shaping and refinement | BA/product delivery shaping | Future | General assistance until a dedicated skill exists; planned inputs include workshop notes, stakeholder asks, process maps, and rough requirements |
| Delivery shaping and refinement | ADO-ready epics, features, requirements, and INVEST review | Future | General assistance until a dedicated skill exists; do not claim bundled ADO-specific playbooks yet |
| Testing and iteration | UserTesting.com workflows | Implemented | `skills/usertesting/SKILL.md` |
| Testing and iteration | Experiment planning | Future | General assistance until a dedicated skill exists |
| Communication | Writing style | Implemented | `skills/writing-style/SKILL.md`; covers plain-language drafting, rewrite, tone and voice passes, and AI trope scrubbing |
| Communication | Slide decks | Future | General assistance until a dedicated skill exists |
| Communication | Stakeholder updates and product narratives | Future | General assistance until a dedicated skill exists |

## Routing Defaults

- Route research and source-led synthesis to `research`.
- Route Contentsquare analysis, CS funnel/page/journey/error/zone interpretation, CS evidence validation, and CS-based stakeholder reporting to `contentsquare-analysis`.
- Route Figma mutations and write-capable Figma setup troubleshooting to `figma-writing`.
- Route static artefact UX critique, heuristic review, and visual-accessibility critique to `design-critique`.
- Route UserTesting.com study planning, script review, export guidance, and results synthesis to `usertesting`.
- Route product/design ideation, concept shaping, option generation, idea narrowing, positioning angles, UX flow options, copy ideation, and experiment ideas to `brainstorming`.
- Route writing, editing, rewrite, tone, voice, copy, prose, de-AI, AI trope scrubbing, and plain-language style passes to `writing-style`.
- Route local browser prototype creation and iteration to `prototyping`.
- Do not route decks, prototypes, wireframes, general testing plans, brief processing, brainstorming, or Figma work through research by default.
- When a future capability is requested, help with general reasoning and say that the suite does not yet have a dedicated specialist skill for that capability.
- When the user asks for a connected workflow, use the smallest set of implemented skills that actually serve the requested output.

## Future Capability Rule

Future capability means "known direction", not "implemented behavior". Do not
invent playbooks, helpers, or guarantees for future capability areas until their
skill folders exist.
