# Microsoft 365 Copilot proof of concept

This folder is an isolated, source-controlled Copilot Studio proof of concept. It adapts the Product Suite router plus the `research` and `writing-style` capabilities. It does not change the Claude plugin or its current source layout.

The durable rationale, evidence, test matrix, and decision gate live in the [experiment record](../../docs/experiments/2026-07-28-microsoft365-copilot-poc.md).

The workspace was created with Microsoft Power Platform CLI 2.10.1 using the CLI-authored Copilot Studio format:

```bash
pac copilot init \
  --name "Product Suite PoC" \
  --publisher-prefix cps \
  --schema-name cps_productSuitePoc \
  --project-dir targets/microsoft365 \
  --authoring-mode cli-copilot \
  --instructions "<initial instructions>"
```

## PoC boundary

- `settings.mcs.yml` is manually adapted from the current Claude router, research, and writing-style skills.
- There is no shared authoring layer or generator yet. That is a deliberate follow-up only if this Microsoft packaging and deployment loop proves viable.
- Figma, Contentsquare, UserTesting.com, browser prototyping, and other suite capabilities are outside this PoC.
- No tenant, environment, credentials, or published agent identity is stored in this repository.

## Local verification

Run the repository tests:

```bash
npm test
```

With .NET and Power Platform CLI installed, validate that Microsoft can package the workspace locally:

```bash
pac copilot pack \
  --publisher-prefix cps \
  --project-dir targets/microsoft365 \
  --solution-name cps_ProductSuitePoc \
  --output-path /tmp/product-suite-copilot-package
```

`pac copilot pack` is local and does not publish or require authentication. Keep generated solution ZIP files outside the repository.

## Tenant trial

Publishing is intentionally separate from this local PoC. When a suitable development environment is available:

1. Authenticate with `pac auth create`.
2. Import the packed solution into the development environment.
3. Clone or connect the agent workspace so future `pac copilot pull` and `pac copilot push` operations have sync metadata.
4. Test research, writing, unsupported-capability handling, update, and rollback scenarios.
5. Publish only after the development tests pass.

## Rollback

Before tenant deployment, rollback means deleting the isolated PoC branch and worktree; `main` and the Claude plugin remain unchanged. After a tenant trial, unpublish or remove the development agent and solution as a separate administrative action, then discard the branch/worktree if the approach is not viable.

If the PoC succeeds, the next architectural step is a shared authoring layer that generates or adapts both the Claude and Microsoft targets. Until then, changes to the three source Claude skills must be reviewed and manually reflected here to avoid drift.
