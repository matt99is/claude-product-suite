# Microsoft 365 Copilot proof of concept

- Date started: 2026-07-28
- Status: classic-agent source and sync loop verified; full Claude source-quality parity improves transparency but built-in Web Search still fails authoritative retrieval; publishing untested
- Branch: `poc/microsoft365-copilot`
- Commit establishing the PoC: `7457830`

The companion [conversation and planning handoff](2026-07-28-microsoft365-copilot-conversation-handoff.md) records the rationale, test progression, current implementation, and planning brief for the next phase.

## Hypothesis

A reduced Product Suite can run as a Microsoft Copilot Studio agent while the existing Claude plugin remains stable. If the Microsoft deployment and update loop works, both products can later be generated or adapted from a shared capability source without forcing identical platform behavior.

This experiment tests the Microsoft target before changing the Claude plugin architecture.

## Scope

The PoC contains three adapted parts:

- The Product Suite job-to-be-done router.
- Source-led research behavior and evidence guardrails.
- Plain-language writing and editing behavior.

The PoC does not include Figma, Contentsquare, UserTesting.com, design critique, brainstorming, or browser prototyping. It contains no tenant identifiers, credentials, actions, knowledge sources, or production integrations.

## Implementation

Microsoft Power Platform CLI 2.10.1 generated a CLI-authored Copilot Studio workspace under `targets/microsoft365/`.

The current instructions are manually adapted from:

- `skills/product-suite-router/SKILL.md`
- `skills/research/SKILL.md`
- `skills/writing-style/SKILL.md`

This manual adaptation is temporary. It lets the team evaluate Microsoft behavior without first committing to a generator or reorganising the Claude skills.

## Evidence so far

The following results are proven locally:

- `pac copilot init` created an official CLI-authored workspace without connecting to a tenant.
- `pac copilot pack` accepted the workspace and created `cps_ProductSuitePoc.zip` with one agent component.
- The unmanaged solution imported successfully into a personal Developer environment with Dataverse.
- `pac copilot clone` retrieved the imported agent with the full instructions intact. Differences from the committed workspace were YAML quoting, blank lines, field order, and final-newline normalisation only.
- The first private Copilot Studio writing test produced a concise stakeholder rewrite, preserved the supplied facts and intent, and stayed proportional to the request.
- A private research test routed correctly but could not retrieve live sources. The agent disclosed that limitation, then answered from training knowledge; this failed the source-led research quality bar because the cited pages were not actually read.
- The new agent experience shows public websites, SharePoint, OneDrive for Business, and file upload as knowledge sources, but does not show the documented Web search setting for this agent/environment.
- A manually created classic-authoring agent in the same solution and environment uses generative orchestration with GPT-5.5 Chat and exposes a Web search toggle. With that toggle enabled, it returned current W3C and Apple links, proving that Bing-grounded retrieval is available in the environment.
- The classic-agent control answer was not yet good enough for Product Suite research: it cited Apple's generic HIG landing page for a 44-by-44-point claim and omitted Apple's current distinction between the 44-by-44-point default and 28-by-28-point minimum control sizes for iOS and iPadOS.
- `pac copilot clone` downloaded the classic agent successfully to a temporary local folder. Its editable YAML records blank instructions, `webBrowsing: true`, the `GPT55Chat` model hint, generative orchestration, and the conversational-boosting search behavior. Microsoft keeps tenant connection metadata under `.mcs/` and generates an ignore rule for that directory.
- The classic clone was added as an isolated candidate under `targets/microsoft365-classic/`. Its adapted Product Suite instructions tell the agent to invoke Web Search automatically for current or source-led research, verify direct supporting pages, and preserve conflicting definitions or thresholds.
- `pac copilot push` applied the instruction change to the temporary classic agent, and the subsequent `pac copilot pull` reported zero changes. This proves source alignment for the first edit cycle. The pull took roughly ten minutes despite applying no changes, so update-loop latency remains a practical concern to retest.
- With the adapted instructions active, the natural WCAG/Apple prompt invoked research and Web Search without mentioning browsing or sources. The answer still treated 44-by-44 points as Apple's minimum and cited a third-party AccessiTool blog rather than Apple, so primary-source selection and conflicting-threshold verification failed even though routing and retrieval succeeded.
- Changing only the model to Opus 4.8 did not fix the research result. The answer became longer but cited Wolf & Hare and OpenReplay rather than Apple, repeated the incomplete 44-by-44-point minimum claim, and added unsupported guidance. This isolates the main blocker to built-in Web Search retrieval and grounding rather than the general model's reasoning depth.
- The Microsoft adaptation contains the Claude skill's core rules—prefer primary sources, read underlying pages, and prevent weak sources from carrying key claims—but not its full source-quality workflow. The Claude skill also loads explicit Strong/Medium/Weak trust tiers, allowed-use labels, candidate-source classification, and an exclusion step before synthesis. One exact-guardrail parity test remains before concluding that built-in Web Search needs replacement.
- The classic candidate now embeds those full Claude source-quality rules, including the instruction to leave an evidence gap rather than substitute a blog when an expected official source cannot be found. The parity update passed local contract tests and pushed to the temporary agent as one change; its natural-prompt behavior remains to be tested.
- In the full-rubric natural test, Opus 4.8 classified the W3C source as Strong, acknowledged that the Apple claim was supported only by secondary evidence, and disclosed that it could not retrieve an Apple page stating the figure. This is a meaningful transparency improvement. It still presented 44-by-44 points as Apple's confirmed minimum in the main comparison, cited third-party sources for that claim, and failed to find Apple's current accessibility page, so authoritative retrieval and enforcement of the allowed-use rule did not pass.
- Repository contract tests verify the Microsoft workspace shape, supported routing, research guardrails, writing guardrails, documentation, and rollback boundary.
- The full repository test suite and release checks pass.
- The `main` branch and Claude plugin files remain unchanged.

The following points are not yet proven:

- The agent behaves well beyond the tested writing case in Copilot Studio test chat and Microsoft 365 Copilot.
- A deterministic research tool through an MCP server, REST API, custom connector, or custom-data flow can retrieve and return authoritative page content with URLs reliably enough for Product Suite research.
- Local edits can be pushed, published, updated, and rolled back without losing the source alignment established by the post-import clone.
- The reduced experience is useful enough to justify maintaining a Microsoft target.

Power Platform CLI 2.10.1 reports the imported agent's Dataverse component state as `Published`, but Microsoft documents that imported agents must still be explicitly published before they can be shared. No channel or audience was configured during import. In this environment, `pac copilot status` also fails while querying a missing `componentstate_Property` attribute, so the experiment does not use that command as publication evidence.

## Tenant prerequisites

Use a development Power Platform environment with Dataverse rather than production. The test owner needs permission to create or import solutions and agents. Generative AI features and the Copilot Studio app might require tenant-admin enablement.

A Copilot Studio trial can be used for authoring and test chat, but Microsoft states that a trial cannot publish an agent. Testing the complete publish and update loop therefore needs suitable Copilot Studio or Microsoft 365 Copilot licensing, or tenant pay-as-you-go capacity where applicable.

Current Microsoft references:

- [Copilot Studio access and licensing](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-licensing-subscriptions)
- [Microsoft 365 Copilot development prerequisites](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/prerequisites)
- [Power Platform CLI Copilot commands](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/copilot)
- [Publishing an agent for Microsoft 365 Copilot](https://learn.microsoft.com/en-us/microsoft-copilot-studio/microsoft-365-copilot-extend-with-agents)
- [Copilot Studio web search privacy and controls](https://learn.microsoft.com/en-us/microsoft-copilot-studio/data-privacy-security-web-search)
- [Manage knowledge sources in the new agent experience](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/knowledge-edit-source)
- [Power Platform regional data movement and Bing search settings](https://learn.microsoft.com/en-us/power-platform/admin/geographical-availability-copilot)

## Tenant test matrix

Run these checks in order and record the result, tester, date, and material observations.

| Area | Test | Pass condition |
|---|---|---|
| Import | Import the packaged solution into a development environment | The Product Suite PoC agent appears without manual repair |
| Basic routing | Ask one clear research request and one clear writing request | Each request follows the intended capability without unnecessary process |
| Ambiguity | Ask for help that could mean research or rewriting | The agent asks one useful clarifying question |
| Research evidence | Request a small source-led comparison | Claims use available sources, inference is labelled, and unavailable retrieval is stated honestly |
| Writing | Supply text for a light polish | Facts and intent are preserved; the edit stays proportional |
| Unsupported capability | Ask the agent to edit Figma or query Contentsquare | It names the limitation and does not imply the action succeeded |
| Publish | Publish to a restricted development audience | The intended tester can open and use the published agent |
| Update | Change one writing instruction locally, push/import, and publish again | The published behavior changes while the Claude plugin remains unchanged |
| Rollback | Restore the previous agent content or remove the development deployment | Users return to the prior behavior or lose access as intended |
| Source alignment | Pull or clone the tenant agent after the update | Local files represent the tenant state without unexplained drift |

## Tenant test results

| Date | Area | Result | Observation |
|---|---|---|---|
| 2026-07-28 | Import | Pass | The unmanaged solution imported and the Product Suite PoC agent appeared without manual repair |
| 2026-07-28 | Basic routing | Pass | Clear writing and current-research requests selected the intended behavior |
| 2026-07-28 | Writing | Pass | The response was concise and preserved the facts and intent. It included a planning sentence, which the tester accepts. “On hold until that concludes” was accepted as a reasonable paraphrase of the supplied causal statement that the release decision remained pending while analytics validation was outstanding |
| 2026-07-28 | Research evidence | Fail / blocked | No live web-browsing tool was available. The response disclosed this but then supplied remembered claims and URLs it had not read, so the output was not source-led. The documented Web search setting is absent even though the environment's relevant generative AI and Bing controls are enabled |
| 2026-07-28 | Classic web search control | Partial | A manually created classic-authoring agent using generative orchestration and GPT-5.5 Chat used live web search and returned official W3C and Apple links. Retrieval passed, but evidence quality did not: the Apple citation was too broad and the answer omitted Apple's current default-versus-minimum control-size distinction |
| 2026-07-28 | Update | Pass | A local edit to the classic candidate's instruction block pushed successfully to the temporary development agent as one change |
| 2026-07-28 | Source alignment | Pass | Pulling immediately after the push applied zero changes, confirming an exact round trip for the first edit cycle; the pull took roughly ten minutes |
| 2026-07-28 | Natural-prompt research | Partial / fail | The adapted agent routed and invoked Web Search automatically, but cited a third-party AccessiTool blog for Apple guidance and again omitted Apple's current default-versus-minimum distinction. Tool invocation passed; primary-source selection and evidence verification failed |
| 2026-07-28 | Deep-model research | Fail | With only the model changed to Opus 4.8, the same prompt cited two third-party blogs rather than Apple, retained the incomplete threshold claim, and introduced additional unsupported recommendations. The model change did not repair built-in Web Search grounding |
| 2026-07-28 | Full-rubric research parity | Fail with improvement | The agent classified source quality and disclosed the missing Apple primary source, but still used secondary material as the key basis for Apple's claimed minimum and failed to retrieve Apple's current accessibility page. Instructions improved honesty but did not make built-in search meet the evidence contract |

## Decision gate

Continue to a permanent Microsoft target only if all of these are true:

- Import, publish, update, rollback, and source alignment work reliably in a development tenant.
- Research and writing behavior is useful in real prompts, including honest handling of unavailable tools.
- Updating the Microsoft adaptation is understandable and reviewable by the likely maintainer.
- The Microsoft-specific files and release steps do not distort the Claude plugin workflow.
- The value of the reduced Microsoft experience justifies its licensing and administration requirements.

Do not introduce the shared authoring layer until this gate passes. If it passes, design the shared source and generators as a separate reviewed change, then migrate one capability at a time.

## Rollback

Before tenant import, discard the PoC branch and worktree to return to the Claude-only project. The `main` branch requires no rollback because the experiment has not been merged.

After tenant import, remove or unpublish the development agent and delete the imported development solution only after confirming the exact tenant targets. Tenant cleanup is an administrative action and must not be inferred from deleting local files.

## Experiment log

Keep this section concise. Record only milestones that change the experiment decision.

- 2026-07-28: Local CLI-authored workspace created, contract-tested, and packaged successfully. Tenant import and runtime behavior remain untested.
- 2026-07-28: Unmanaged solution imported into a personal Developer environment. The agent was identified and cloned back successfully; its instructions remained semantically aligned with the committed source. Private test-chat behavior remains untested.
- 2026-07-28: First private Copilot Studio writing test passed. The agent selected writing behavior, produced a concise stakeholder rewrite, and preserved the source meaning; internal planning text was visible and accepted by the tester.
- 2026-07-28: First source-led research test failed. The agent had no live browsing capability and answered from training knowledge after disclosing that limitation. The documented Web search toggle is absent from the agent UI; environment-level Bing search consent is the next diagnostic.
- 2026-07-28: The environment-level generative AI, cross-region data movement, and Bing search controls were confirmed enabled. The missing Web search control is therefore isolated to the agent shape or current new-experience rollout; a manually created agent in the same environment is the next comparison.
- 2026-07-28: A manually created classic-authoring agent using generative orchestration and GPT-5.5 Chat produced a Bing-grounded answer after Web search was enabled, proving environment support. The answer remained only a partial research pass because its Apple citation and minimum-size interpretation were insufficiently precise.
- 2026-07-28: The classic agent cloned locally through Power Platform CLI. Web Search, GPT-5.5 Chat, generative orchestration, and the instruction field are represented in editable YAML, while environment connection metadata is ignored. No clone files were added to the repository pending the source-shape decision.
- 2026-07-28: The classic candidate was added under `targets/microsoft365-classic/`, contract-tested, reviewed, and pushed to the temporary tenant agent. The pull-back reported zero drift, although it took roughly ten minutes. The natural-prompt research retest is next.
- 2026-07-28: The natural research prompt triggered Web Search automatically, but GPT-5.5 Chat grounded the Apple claim in a third-party AccessiTool article and missed Apple's current threshold nuance. Instructions alone have not yet produced reliable source discipline; a controlled deeper-model test is next.
- 2026-07-28: Opus 4.8 failed the reduced primary-source instructions and added unsupported detail. A direct comparison then found that the Microsoft adaptation omits Claude's explicit trust tiers and source-classification workflow. One full-rubric parity test is required before deciding whether to build a deterministic research tool or reduce Microsoft research scope.
- 2026-07-28: Claude's full trust-tier, allowed-use, source-classification, exclusion, and source-note workflow was added to the classic candidate and pushed successfully with Opus 4.8 and Web Search unchanged. The identical natural prompt is the final built-in-search parity test.
- 2026-07-28: The final parity test improved source labelling and evidence-gap disclosure but still failed authoritative retrieval and allowed secondary sources to carry the Apple claim. Further prompt or model tuning is not justified; research parity now requires a deterministic retrieval tool or a reduced Microsoft capability promise.
