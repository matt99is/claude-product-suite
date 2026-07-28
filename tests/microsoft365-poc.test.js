import { readFile } from 'node:fs/promises';
import test from 'node:test';
import assert from 'node:assert/strict';

async function read(path) {
  return await readFile(new URL(`../${path}`, import.meta.url), 'utf8');
}

test('Microsoft 365 PoC is an official CLI-authored Copilot Studio workspace', async () => {
  const settings = await read('targets/microsoft365/settings.mcs.yml');
  const sync = await read('targets/microsoft365/agent.sync.yaml');

  assert.match(settings, /displayName: ["']Product Suite PoC["']/);
  assert.match(settings, /schemaName: ["']cps_productSuitePoc["']/);
  assert.match(settings, /authoringModel: CliCopilot/);
  assert.match(settings, /kind: CLICopilotRecognizer/);
  assert.match(sync, /layoutVersion: 1/);
});

test('Microsoft 365 PoC routes only to its two adapted capabilities', async () => {
  const settings = await read('targets/microsoft365/settings.mcs.yml');

  assert.match(settings, /Preserve the user's primary intent/i);
  assert.match(settings, /source-led research/i);
  assert.match(settings, /writing and editing/i);
  assert.match(settings, /one clarifying question/i);
  assert.match(settings, /Only claim capabilities available in this agent/i);
  assert.match(settings, /Do not claim access to Claude tools, Figma, Contentsquare/i);
});

test('Microsoft 365 PoC preserves the core research and writing guardrails', async () => {
  const settings = await read('targets/microsoft365/settings.mcs.yml');

  assert.match(settings, /Never present memory as sourced evidence/i);
  assert.match(settings, /Separate sourced findings from inference/i);
  assert.match(settings, /clean URL list/i);
  assert.match(settings, /Preserve the user's facts, intent, audience, and requested level of polish/i);
  assert.match(settings, /Do not invent evidence/i);
  assert.match(settings, /Do not optimize for AI detectors/i);
});

test('Microsoft 365 PoC documents its local validation and rollback boundary', async () => {
  const projectReadme = await read('README.md');
  const readme = await read('targets/microsoft365/README.md');
  const experiment = await read('docs/experiments/2026-07-28-microsoft365-copilot-poc.md');

  assert.match(projectReadme, /Microsoft 365 Copilot experiment/i);
  assert.match(projectReadme, /docs\/experiments\/2026-07-28-microsoft365-copilot-poc\.md/);
  assert.match(readme, /proof of concept/i);
  assert.match(readme, /pac copilot pack/i);
  assert.match(readme, /does not change the Claude plugin/i);
  assert.match(readme, /manually adapted/i);
  assert.match(readme, /shared authoring layer/i);
  assert.match(readme, /rollback/i);
  assert.match(readme, /docs\/experiments\/2026-07-28-microsoft365-copilot-poc\.md/);
  assert.match(experiment, /## Hypothesis/);
  assert.match(experiment, /## Evidence so far/);
  assert.match(experiment, /## Tenant test matrix/);
  assert.match(experiment, /## Tenant test results/);
  assert.match(experiment, /Writing.*Pass/is);
  assert.match(experiment, /## Decision gate/);
  assert.match(experiment, /## Rollback/);
  assert.match(experiment, /Do not introduce the shared authoring layer/i);
});
