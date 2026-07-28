# Microsoft 365 Copilot classic-agent candidate

This folder is the source-controlled clone of the temporary **Web Search Control Test** agent. It exists to test whether a classic-authoring Copilot Studio agent can provide Product Suite research and writing behavior while preserving a safe local update loop.

The candidate uses:

- Generative orchestration.
- Claude Opus 4.8 for the controlled deep-model comparison.
- Web Search through Bing grounding.
- Product Suite instructions manually adapted from the current router, research, and writing-style skills.

The original CLI-created new-experience candidate remains under `targets/microsoft365/` until this classic candidate passes research, writing, push/pull, and rollback tests.

## Source layout

- `agent.mcs.yml` contains the model hint, Web Search capability, and adapted Product Suite instructions.
- `settings.mcs.yml` contains agent-wide orchestration and runtime settings.
- `topics/Search.mcs.yml` contains the generated search-and-summarize behavior.
- `topics/` contains Microsoft-generated system topics.
- `.mcs/` contains local tenant connection and synchronization metadata. It is deliberately ignored and must never be committed.

## Local verification

From the repository root, run:

```bash
npm test
```

## Tenant update loop

Run pull and push from this directory using the same authenticated Power Platform CLI profile that created the clone:

```bash
pac copilot pull --project-dir targets/microsoft365-classic
pac copilot push --project-dir targets/microsoft365-classic
```

Pull before editing when the tenant agent might have changed. Review pulled differences before accepting them. Push updates the temporary development agent but does not publish it to an audience.

## Current test

Keep Web Search unchanged. After changing the model, start a fresh Copilot Studio test session and ask naturally:

> Compare WCAG 2.2 Target Size (Minimum) with Apple's current minimum touch-target guidance. Summarise the practical implications for product designers.

The request deliberately does not mention browsing or sources. A pass requires the agent to recognize that current guidance needs research, use Web Search, cite precise official pages, distinguish Apple's default and minimum control sizes, separate WCAG requirements from Apple recommendations, and label inference.

Do not delete or replace either tenant agent until this comparison and rollback test are complete.
