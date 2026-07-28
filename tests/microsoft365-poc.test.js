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

test('classic Microsoft 365 candidate keeps web research and tested model configuration in source', async () => {
  const agent = await read('targets/microsoft365-classic/agent.mcs.yml');
  const settings = await read('targets/microsoft365-classic/settings.mcs.yml');
  const search = await read('targets/microsoft365-classic/topics/Search.mcs.yml');

  assert.match(agent, /webBrowsing: true/);
  assert.match(agent, /modelNameHint: Opus48/);
  assert.match(settings, /schemaName: cps_webSearchControl/);
  assert.match(settings, /GenerativeActionsEnabled: true/);
  assert.match(settings, /kind: GenerativeAIRecognizer/);
  assert.match(search, /kind: SearchAndSummarizeContent/);
  assert.match(search, /webBrowsing: true/);
});

test('classic Microsoft 365 candidate invokes source-led research without explicit browsing instructions', async () => {
  const agent = await read('targets/microsoft365-classic/agent.mcs.yml');

  assert.match(agent, /Use source-led research when/i);
  assert.match(agent, /current, recent, latest, or otherwise time-sensitive/i);
  assert.match(agent, /use Web Search without waiting for the user to request browsing/i);
  assert.match(agent, /Never present memory as sourced evidence/i);
  assert.match(agent, /Read the underlying source/i);
  assert.match(agent, /link directly to the page that supports the claim/i);
  assert.match(agent, /different definitions or thresholds/i);
  assert.match(agent, /Separate sourced findings from inference/i);
});

test('classic Microsoft 365 candidate carries the Claude source-quality workflow', async () => {
  const agent = await read('targets/microsoft365-classic/agent.mcs.yml');

  assert.match(agent, /Strong.*Official, primary, or original evidence/is);
  assert.match(agent, /Medium.*Key Evidence only when corroborated by stronger evidence/is);
  assert.match(agent, /Weak.*must never be Key Evidence/is);
  assert.match(agent, /classify every serious candidate source by trust tier and allowed use/i);
  assert.match(agent, /Exclude weak, duplicative, stale, or unretrievable sources from key evidence/i);
  assert.match(agent, /If an expected official or primary source is not found/i);
  assert.match(agent, /Trust tier.*Allowed use.*Why it matters.*caveat/is);
});

test('Microsoft 365 PoC documents its local validation and rollback boundary', async () => {
  const projectReadme = await read('README.md');
  const readme = await read('targets/microsoft365/README.md');
  const experiment = await read('docs/experiments/2026-07-28-microsoft365-copilot-poc.md');
  const handoff = await read('docs/experiments/2026-07-28-microsoft365-copilot-conversation-handoff.md');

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
  assert.match(experiment, /conversation and planning handoff/i);
  assert.match(handoff, /## Original goal/);
  assert.match(handoff, /## Research test progression/);
  assert.match(handoff, /## Decisions still open/);
  assert.match(handoff, /## Planning brief for Fable/);
  assert.match(handoff, /### Acceptance test/);
  assert.match(handoff, /## Rollback position/);
});
