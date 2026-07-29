# Microsoft 365 Copilot PoC conversation and planning handoff

- Conversation date: 2026-07-28
- Branch: `poc/microsoft365-copilot`
- Worktree: `.worktrees/microsoft365-copilot-poc`
- Detailed experiment record: `docs/experiments/2026-07-28-microsoft365-copilot-poc.md`
- Intended audience: the maintainer and any person or agent preparing the next plan, including Fable

## Purpose of this record

This is a structured record of the Microsoft 365 Copilot proof-of-concept conversation. It captures the user's intent, decisions, tests, evidence, current implementation, and unresolved choices without reproducing every conversational turn verbatim.

Use the detailed experiment record for the formal decision gate and test matrix. Use this document to understand why the experiment took its current shape and what a follow-up plan must address.

## Original goal

Create a Microsoft Copilot version of Product Suite while retaining the Claude plugin. Some Microsoft functionality may be reduced, especially platform-specific capabilities such as Figma, but useful capabilities should stay aligned where practical.

The user wants to maintain and iterate on both products. When an ability is updated or added, users of both versions should eventually receive the relevant update without manually maintaining two unrelated implementations.

## Initial architectural opinion

The agreed direction was deliberately conservative:

1. Keep the existing Claude plugin safe and unchanged.
2. Run a reversible Microsoft proof of concept in the existing repository on an isolated branch and worktree.
3. Start with only the Product Suite router, research, and writing-style behavior.
4. Prove Microsoft authoring, source control, deployment, update, and rollback before introducing a shared authoring layer.
5. Treat Microsoft as a sibling product target rather than a file-format clone of the Claude plugin.

No separate repository was created. A separate project remains an option only if ownership, release governance, or Microsoft-specific code later diverges enough to justify it.

## Why the shared layer was deferred

The long-term shape remains:

```text
shared capability source
  -> Claude plugin adaptation
  -> Microsoft Copilot adaptation
```

The team deliberately did not refactor the current Claude skills into shared source before proving that Microsoft Copilot can deliver a useful experience. If the Microsoft target fails, the branch and worktree can be discarded without altering `main` or the Claude plugin.

## Environment and agent setup

The user created a personal Power Platform Developer environment with Dataverse using work credentials. Relevant generative AI, cross-region data movement, and Bing Search controls were confirmed enabled.

Two private development agents were used:

### Product Suite PoC

- Created from the Power Platform CLI's new `cli-copilot` authoring format.
- Imported as an unmanaged solution.
- Cloned back successfully with its instructions intact.
- Uses the new Copilot Studio authoring experience.
- Passed the first writing test.
- Did not expose a usable open-Web-Search control in its authoring UI.

### Web Search Control Test

- Created manually in the same environment and solution.
- Uses the classic authoring experience with generative orchestration.
- Has a Topics tab and an agent-level Web Search control.
- Started with GPT-5.5 Chat and was later changed to Opus 4.8 for comparison.
- Was cloned locally and became the source-controlled classic candidate under `targets/microsoft365-classic/`.

Neither agent has been intentionally published to a broad audience. The experiment has used private Copilot Studio test sessions.

## Writing result

The original Product Suite PoC received this request:

> Please rewrite this for a senior stakeholder. Keep it concise and do not change the facts: We completed the first phase of the checkout work. The remaining analytics validation is scheduled for Friday. This means the release decision is still pending.

It returned a concise rewrite that preserved the supplied facts and intent. It displayed an internal planning sentence, which the user accepts. Writing therefore passed its first private test.

## Research question used throughout

The natural acceptance prompt was:

> Compare WCAG 2.2 Target Size (Minimum) with Apple's current minimum touch-target guidance. Summarise the practical implications for product designers.

This prompt deliberately does not mention browsing, official sources, or citations. The research capability is expected to recognize that current platform guidance requires live source retrieval and evidence discipline.

The authoritative-source nuance used to assess answers was:

- WCAG 2.2 Success Criterion 2.5.8 sets a 24-by-24 CSS-pixel Level AA requirement with defined exceptions.
- Apple's current accessibility guidance lists 44-by-44 points as the default control size and 28-by-28 points as the minimum for iOS and iPadOS.
- Apple's Buttons guidance separately says that, as a general rule, a button needs a hit region of at least 44-by-44 points.
- A good answer must surface this Apple default/minimum/general-rule distinction rather than flatten it into a single universal minimum.

## Research test progression

| Test | Configuration | Result |
|---|---|---|
| New-experience Product Suite agent | Sonnet 4.6, no Web Search control | Research routed correctly but could not browse. It disclosed the limitation, then answered from training knowledge and supplied URLs it had not read. Fail. |
| Classic retrieval control | GPT-5.5 Chat, Web Search on, explicit request for current official sources | Live retrieval and citations worked. The response still flattened Apple guidance and cited an imprecise page. Partial; this proved retrieval availability, not capability behavior. |
| Classic natural prompt with reduced guardrails | GPT-5.5 Chat | The agent browsed automatically but used an AccessiTool blog for the Apple claim and missed the current Apple nuance. Routing passed; source selection failed. |
| Classic natural prompt with reduced guardrails | Opus 4.8 | The answer became longer but cited Wolf & Hare and OpenReplay rather than Apple, retained the incomplete 44-by-44 minimum claim, and added unsupported recommendations. Model depth did not fix retrieval. |
| Classic natural prompt with full Claude source rubric | Opus 4.8 | The answer classified the W3C source as Strong and disclosed that it could not retrieve an Apple page stating the figure. It still used secondary evidence to carry the main Apple claim and failed to find the current Apple accessibility page. Transparency improved; authoritative retrieval still failed. |

## What was aligned with the Claude research skill

The first Microsoft adaptation contained the core research rules:

- Never present memory as sourced evidence.
- Read underlying sources rather than synthesizing snippets.
- Prefer primary and authoritative sources.
- Do not let weak sources carry key conclusions.
- Link directly to supporting pages.
- Separate sourced findings from inference and recommendations.

The final parity version also embeds the Claude skill's full source-quality workflow:

- Strong, Medium, and Weak trust tiers.
- Key Evidence, Supporting Context, Examples Only, and Exclude allowed-use labels.
- Classification of every serious candidate source before synthesis.
- Exclusion of weak, duplicative, stale, or unretrievable sources from key evidence.
- A rule to keep searching or disclose an evidence gap rather than replace a missing official source with a blog.
- Source notes covering URL, trust tier, allowed use, relevance, and caveats.

This full rubric improved the agent's honesty. It did not make Copilot's built-in Web Search retrieve the authoritative Apple page or stop secondary evidence from carrying the headline claim.

## Current conclusion

The Microsoft PoC has proved several useful things:

- A Microsoft sibling can preserve Product Suite writing behavior.
- Classic Copilot Studio can invoke live Web Search automatically from a natural research request.
- The classic agent's instructions, model, Web Search flag, orchestration settings, and topics can live in source-controlled YAML.
- Local changes can be pushed to the private development agent and pulled back without semantic drift.
- The Claude source-quality behavior can be represented in the Microsoft instruction format.

It has also exposed a material limitation:

- Built-in Web Search does not currently provide reliable enough authoritative retrieval for Product Suite research parity. Changing the model and adding the full source-quality rubric improved transparency but did not resolve source selection.

Further prompt and model tuning is not recommended for this issue.

## Current source layout

```text
targets/
  microsoft365/
    settings.mcs.yml
    agent.sync.yaml
    README.md
  microsoft365-classic/
    agent.mcs.yml
    settings.mcs.yml
    README.md
    icon.png
    topics/
```

`targets/microsoft365/` is the original new-experience CLI candidate. `targets/microsoft365-classic/` is the browsable classic candidate.

The classic candidate's `.mcs/` directory contains local tenant connection and synchronization metadata. It is ignored and must never be committed.

## Source-control and tenant observations

- The first classic-agent push applied one instruction change successfully.
- The immediate pull reported zero changes, proving alignment for that edit cycle.
- One no-change pull took roughly ten minutes.
- A later pull applied the Opus 4.8 model hint but ended without the normal completion message and converted the agent YAML to Windows line endings. The model change was preserved and formatting was normalized locally.
- Power Platform CLI 2.10.1 also produced a separate status-command schema error earlier in the experiment. The experiment does not use that command as publication evidence.

These reliability and formatting quirks should be included in any maintenance plan.

## Current verification state

- Repository tests: 50 passing.
- Syntax and release-governance checks: passing.
- Claude `main` branch: unchanged.
- Classic candidate model in source: Opus 4.8.
- Classic candidate Web Search: enabled.
- Classic candidate generative orchestration: enabled.
- Full Claude source-quality rubric: deployed to the temporary classic agent.
- Publishing, restricted-audience use, rollback, and repeated update latency: not yet verified.

## Important commits

- `7457830` — initial Microsoft 365 Copilot proof of concept
- `694fa6b` — initial experiment record
- `152c36d` — tenant import recorded
- `d9e78ca` — first runtime writing test recorded
- `d1ba7b2` — blocked new-experience research test recorded
- `866b023` — classic Web Search control test recorded
- `1bce8d6` — classic local clone recorded
- `e083ac7` — classic source-controlled candidate added
- `eae83c4` — classic push/pull round trip recorded
- `5633036` — Opus 4.8 comparison and parity gap recorded
- `8c4f89e` — full Claude source-quality workflow added to Copilot
- `a35fe38` — final full-rubric research result recorded

## Decisions still open

1. Should Microsoft research use a deterministic external retrieval tool?
2. If so, should the integration use MCP, a REST tool, a custom connector, or a Copilot custom-data flow?
3. Should research be shared across Claude and Microsoft, or implemented only for Microsoft because Claude already has suitable web tooling?
4. If no retrieval tool is justified, should Microsoft research be limited to user-supplied sources and configured knowledge?
5. Should the classic candidate replace the new-experience candidate as the permanent Microsoft target?
6. What hosting, authentication, licensing, data-governance, and operational ownership are acceptable?
7. When should the shared authoring layer be introduced?
8. What are the publish, rollback, and support procedures for a restricted development audience?

## Planning brief for Fable

### Objective

Produce a decision-ready plan for the smallest credible next step that gives the Microsoft Product Suite reliable source-led research without weakening the existing Claude plugin or committing prematurely to a large shared architecture.

### Recommended option to examine first

A small read-only MCP research service is currently the leading option because Copilot Studio supports MCP tools and the same protocol could be available to Claude. The plan should compare this with a simpler Copilot-specific REST tool and with deliberately reducing Microsoft research scope.

### Required capabilities for a research tool

- Accept a research question and optional preferred or required domains.
- Search for candidate sources.
- Retrieve full page content rather than rely only on result snippets.
- Return stable URLs, titles, relevant content, and enough metadata to assess source quality.
- Prefer or require official domains when the question concerns a named standard, platform, product, policy, or organization.
- Make failed retrieval and evidence gaps explicit.
- Remain read-only.
- Avoid returning secrets or private tenant content.
- Support repeatable automated tests.

### Constraints

- Keep the work in the current repository and isolated PoC branch initially.
- Do not modify the existing Claude plugin architecture until the Microsoft path earns permanence.
- Do not publish to a broad audience during the PoC.
- Do not commit tenant IDs, credentials, tokens, connection metadata, or generated deployment packages.
- Prefer a small reversible deployment with clear cost and cleanup steps.
- Preserve the ability to abandon the Microsoft experiment without rolling back Claude.
- Treat external search-provider choice, hosting, authentication, and work-tenant data policy as explicit decisions.

### Acceptance test

Use the unchanged natural prompt:

> Compare WCAG 2.2 Target Size (Minimum) with Apple's current minimum touch-target guidance. Summarise the practical implications for product designers.

A pass requires the Microsoft agent to:

1. Invoke research without being told to browse.
2. Retrieve and cite the official W3C Understanding page.
3. Retrieve and cite Apple's current Accessibility and Buttons guidance.
4. Distinguish Apple's 44-by-44 default, 28-by-28 minimum, and general 44-by-44 button-hit-region guidance.
5. Keep third-party sources out of Key Evidence when first-party sources exist.
6. Separate compliance requirements, platform recommendations, and analyst inference.
7. Provide direct, auditable source URLs.

### Plan deliverables

- A short options comparison with recommendation.
- Proposed architecture and ownership boundary.
- Search/retrieval provider choice and rationale.
- Authentication, data-flow, privacy, and tenant-policy implications.
- Local development and source-control workflow.
- Test strategy covering retrieval, source quality, citation accuracy, failure handling, and prompt injection from retrieved pages.
- Minimal deployment, update, monitoring, cost-control, and rollback steps.
- Explicit go/no-go criteria before a shared authoring layer or wider publication.

## Outcome: experiment closed 2026-07-29

This experiment is closed. The Microsoft target is not being built. The open
decisions listed above are moot and no plan was produced against the planning
brief.

### Why it closed

Two further platform findings settled it, both verified against Microsoft Learn:

1. **Distribution.** A Power Platform Developer environment is single-user, so
   the classic candidate was never a delivery route. The only zero-admin route
   is an Agent Builder declarative agent shared by link from the Microsoft 365
   Copilot app. Admin involvement was confirmed unavailable.
2. **Instruction capacity.** Declarative agent instructions are capped at 8,000
   characters. Microsoft explicitly advises against offloading instructions to
   SharePoint or other knowledge sources to work around the cap, because that
   content is treated as untrusted, is subject to cross-prompt-injection
   classifiers, and can be blocked, truncated, or sanitized at runtime.

The second finding is the decisive one and it outranks the earlier research
retrieval problem. The Claude suite's architecture is progressive loading:
router, then specialist `SKILL.md`, then playbook. Copilot has no equivalent.
Everything must fit one 8,000-character field up front, and
`product-suite-router/SKILL.md` alone is roughly 4,500 characters. A faithful
port was never achievable; only a small family of separate, blunter
single-purpose agents would have been, at roughly one skill per agent.

### What replaced it

The evidence gathered here was redirected into a business case for additional
Claude seats, expanding the existing pilot from UX and UI to product owners and
BAs. The proof-of-concept serves that case better than it served as a product:
it is a documented negative test of the tooling the wider team already has,
which pre-empts the "why can't they just use Copilot?" objection.

Business case draft: `vault/Research/claude-seats-business-case-2026-07.md`.

### State left behind

- Branch `poc/microsoft365-copilot` is pushed to origin and retained as the record.
- `main` and the Claude plugin were never modified.
- The two tenant development agents still exist in the personal Power Platform
  Developer environment. They were never published to an audience. Removing them
  is an optional administrative cleanup, not a rollback requirement.

### Reference

- https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/declarative-agent-instructions
- https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/agent-builder-share-manage-agents

## Rollback position

The Claude plugin remains safe because all Microsoft work is isolated on the PoC branch and worktree. The tenant agents remain development experiments. Do not delete, publish, or replace them without separately confirming the exact target and intended audience.

If the Microsoft approach is abandoned, remove or unpublish the development agents and solution through an explicit administrative cleanup, then discard the PoC branch and worktree. `main` requires no rollback.

## Reference URLs

https://learn.microsoft.com/en-us/microsoft-copilot-studio/data-privacy-security-web-search
https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-tools-custom-agent
https://learn.microsoft.com/en-us/microsoft-copilot-studio/agent-extend-action-mcp
https://learn.microsoft.com/en-us/microsoft-copilot-studio/nlu-generative-answers-custom-data
https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/copilot
https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
https://developer.apple.com/design/human-interface-guidelines/accessibility
https://developer.apple.com/design/human-interface-guidelines/buttons
