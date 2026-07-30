# Changelog

All notable changes to `claude-product-suite` are documented here.

This project follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) style and uses [Semantic Versioning](https://semver.org/) for public plugin releases.

## [Unreleased]

### Added

- Added a tweak/batch change-size split to `prototyping`, so a clear reversible change proceeds on the user's request instead of waiting for a second approval, while new screens, journeys, fidelity changes, and structural work still require a rundown.
- Added a `One workflow controller` rule to `prototyping` that blocks a second lifecycle of design documents, written specifications, implementation plans, task checklists, separate review workflows, and per-screen subagent delegation.
- Added `skills/prototyping/playbooks/fix-prototype-issue.md` for reproduce-first debugging with a stop rule after two failed fix attempts.
- Added a claim/evidence table and a proportional verification gate to prototyping handoff, plus save-point commits and a fresh-session suggestion after substantial batches.
- Added a rationalisation table to prototyping pitfalls, and guidance for resolving ambiguous visual decisions by offering options with a recommendation or showing cheap variants.
- Added `check:fast` to the bundled prototype starter so iteration and handoff have separate verification depths.

### Changed

- Changed prototyping reference routing to just-in-time loading so a single build no longer loads every reference by default.
- Changed prototyping continuity rules to forbid specification, plan, implementation-record, and session-log files inside generated prototypes, and to require tool-agnostic project documentation.

## [0.8.0] - 2026-07-27

### Added

- Added `prototyping`, an end-to-end specialist for non-technical users creating or iterating local browser prototypes from briefs, Figma designs, screenshots, assets, or existing projects.
- Added wireframe, design-matched, and exploratory high-fidelity modes; a brief non-technical approval rundown before changes; browser, accessibility, screenshot, test, and build verification guidance; and explicit local-only deployment boundaries.
- Added a thin unbranded React/Vite/JavaScript starter with central tokens, reusable components, separated fixture data and session state, a focused state-transition test, and a three-document continuity bundle.
- Added focused prototyping references and playbooks for creation, iteration, fidelity, architecture, continuity, pitfalls, verification, and handoff.

### Changed

- Updated the product-suite router, capability map, README, roadmap, plugin metadata, startup routing table, and content-contract tests so local browser prototyping is an implemented specialist capability.

## [0.7.1] - 2026-06-30

### Changed

- Reduced project startup context by switching `AGENTS.md` and `CLAUDE.md` to progressive specialist loading.
- Split the large Figma writing pitfalls catalogue into a small index plus focused topic files for text and fonts, auto-layout, API quirks, style matching and bindings, tables/charts/diagrams, and verification/collaboration.
- Added release governance checks so version files, changelog entries, git tags, and user-facing plugin changes stay aligned.
- Added content-contract coverage so startup loading, Figma pitfall progressive disclosure, and release governance stay in place.

## [0.7.0] - 2026-06-29

### Added

- Added `writing-style`, an all-purpose plain-language drafting and rewrite skill for product, design, research, stakeholder, marketing, and general communication.
- Added writing references and playbooks covering AI trope scrubbing, clear-copy drafting, em dash dependence, `not just X, but Y`, rule of three cadence, vague uplift language, detector caution, and source-informed plain-writing quality checks.

### Changed

- Updated the product-suite router, capability map, README, roadmap, plugin metadata, and content-contract tests so writing style is treated as an implemented communication skill.

## [0.6.0] - 2026-06-29

### Added

- Added `contentsquare-analysis`, a Contentsquare-only analysis skill for clarifying CS questions, checking MCP capability, validating mappings, page groups, segments, funnels, zones, and errors, and producing standardised stakeholder or analyst outputs.
- Added Contentsquare analysis references and playbooks covering project workspace contracts, platform validation pitfalls, output style, question framing, funnel and journey analysis, page and segment analysis, zone analysis, error impact, launch impact, and stakeholder summaries.

### Changed

- Updated the product-suite router, capability map, README, roadmap, plugin metadata, and content-contract tests so Contentsquare analysis is treated as an implemented specialist skill.

## [0.5.5] - 2026-06-17

### Fixed

- Refined Figma design-system binding guidance so embedded colours inside preserved logos, illustrations, icon artwork, image fills, and external brand assets are reported separately from true design-system drift, while detached wrappers and Claude-created surfaces still require binding checks.


## [0.5.4] - 2026-06-17

### Changed

- Added a Figma writing fidelity gate so quick wireframes and ideation frames stay lightweight while production-ready, system-backed, and component or library work use stricter design-system discovery and verification.
- Strengthened the design-system Figma playbook to interrogate exemplar components for colours, fonts, spacing, padding, radius, and layout conventions before creating custom non-component nodes.

### Fixed

- Added guidance for raw black, white, neutral, surface, border, and divider colours so text style binding is not mistaken for colour binding, and unresolved literal values are reported as drift.


## [0.5.3] - 2026-06-16

### Added

- Added roadmap and capability-map entries for a future BA/product-delivery shaping skill covering workshop notes, stakeholder asks, process maps, ADO-ready epics/features/requirements, INVEST reviews, alternate user stories, and gap/ambiguity checks before refinement.


## [0.5.2] - 2026-06-16

### Fixed

- Promoted Figma URL placement into a non-negotiable rule: when a target node or page URL is supplied, resolve that node and create work on its containing page instead of relying on `figma.currentPage`.
- Strengthened design-system-safe Figma guidance so matching fonts and colours is not accepted as compliance unless non-component nodes are linked through styles or variables, with wrong-page and unbound-value failures covered by content-contract tests.


## [0.5.1] - 2026-06-16

### Fixed

- Tightened the design-system-safe Figma playbook after real validation showed Claude could copy correct design-system fonts and colours onto non-component nodes without linking them back to text styles, paint styles, or variables.
- Added a Figma pitfall for resolved design-system values copied without bindings, with verification guidance to read back `textStyleId`, `fillStyleId`, `strokeStyleId`, and `boundVariables`.


## [0.5.0] - 2026-06-16

### Added

- Added a design-system-safe Figma writing playbook for creating frames, components, tables, charts, graphs, dashboards, and production-looking UI from existing components, variables, styles, modes, Code Connect mappings, and auto-layout conventions.
- Added guidance for editable table-like structures, truthful chart and graph primitives, chart kit reuse, and avoiding colour-only series distinctions.

### Changed

- Updated Figma writing routing, capability map, README, roadmap, and pitfalls so design-system-safe Figma creation and table/chart/graph guidance are treated as implemented playbook-level guidance rather than future capability.
- Expanded Figma pitfalls for library enablement, design-system component reuse, variable-bound paints, fill-versus-hug auto-layout sizing, and decorative chart risks.


## [0.4.4] - 2026-06-15

### Changed

- Updated Figma setup guidance to attempt available write-capable tools before showing setup instructions, and added surface-specific fallback guidance for Claude Code CLI, Claude Desktop, Claude.ai web or chat, and Claude Cowork.
- Expanded Figma writing pitfalls for auto-layout primary-axis resizing, wrapping diagnostics, stale geometry, async node lookup, mixed-font sources, cross-file style matching, existing table edits, and concurrent editing.
- Added a roadmap item to split the growing Figma pitfalls catalogue into focused references when context cost warrants it.

## [0.4.3] - 2026-06-15

### Fixed

- Corrected Figma setup guidance to use only the official remote Figma MCP plugin and browser authorization for write-to-canvas access, with desktop MCP, personal access tokens, and tunnels treated as non-write setup paths for this skill.

### Added

- Added a Figma writing playbook for process maps and flow charts, including style-source inspection, a default stakeholder-map style, diagram-safe primitives, and verification guidance.
- Hardened Figma text helpers for optional API property access and mixed-font text nodes, and added a general style-matched node creation playbook.

## [0.4.0] - 2026-06-08

### Added

- Added `brainstorming`, a product/design/creative ideation skill for shaping fuzzy ideas, generating concepts, comparing options, narrowing directions, and creating lightweight handoffs.
- Added brainstorming references and playbooks covering quality bars, pitfalls, shape/generate workflows, and compare/narrow workflows.
- Added content-contract coverage for brainstorming skill boundaries and over-routing risks.

### Changed

- Updated `product-suite-router`, capability map, roadmap, and README so brainstorming is treated as an implemented specialist skill.


## [0.3.0] - 2026-06-08

### Added

- Added `design-critique`, a standalone source-grounded UX critique skill for static design artefacts with a baked-in principles library, severity-ranked findings, visual-accessibility limits, and optional research escalation.
- Added `usertesting`, a UserTesting.com workflow skill for audience and screener definition, concise low-bias unmoderated test planning, export guidance, and qualitative synthesis.
- Added `docs/roadmap.md` as the working backlog for planned suite capabilities, including Figma wireframing, UserTesting.com workflows, brainstorming, and high-fidelity prototyping.
- Added content-contract coverage for the roadmap, README plugin reinstall command, UserTesting.com skill, and release version guard.
- Added Figma setup and permissions guidance for write-capable MCP configuration, read-only symptoms, remote vs desktop server setup, and edit-access troubleshooting.

### Changed

- Reframed the suite as a modular product-team toolbox rather than a prescribed product lifecycle.
- Updated `product-suite-router` to classify requests by job-to-be-done, avoid lifecycle forcing, route UserTesting.com workflows, and compose specialist skills only when needed.
- Reorganised `docs/roadmap.md` around toolbox areas: thinking and strategy, evidence and discovery, design quality, making artefacts, testing and iteration, and communication.
- Bumped the plugin release to `0.3.0` so Claude Code can detect the new installable version.

### Fixed

- Fixed the README fallback reinstall command for GitHub marketplace installs.
- Added a regression test so user-facing plugin changes after the latest release tag require a newer manifest/package version.

## [0.2.0] - 2026-06-01

### Added

- Added `CHANGELOG.md` and `docs/release.md` to document release history, Semantic Versioning rules, and the release checklist.
- Added content-contract tests that keep package and plugin manifest versions synchronized and require release documentation.

### Changed

- Made `/figma-learn` and `/research-learn` local by default so public users can capture personal learning without editing the bundled plugin or creating git commits.
- Documented maintainer learning as normal project work with explicit approval, checks, and local commits.
- Updated README guidance for plugin updates after GitHub changes are published.

## [0.1.0] - 2026-06-01

### Added

- Initial private plugin release with `figma-writing`, `product-suite-router`, and `research` skills.
- Added Figma helper preamble, Figma playbooks, research playbooks, learning commands, plugin manifests, and Node content-contract tests.
