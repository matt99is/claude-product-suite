import { readFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import test from 'node:test';
import assert from 'node:assert/strict';

const execFileAsync = promisify(execFile);

function compareVersions(a, b) {
  const aParts = a.split('.').map(Number);
  const bParts = b.split('.').map(Number);

  for (let i = 0; i < 3; i += 1) {
    if (aParts[i] > bParts[i]) return 1;
    if (aParts[i] < bParts[i]) return -1;
  }

  return 0;
}

async function read(path) {
  return await readFile(new URL(`../${path}`, import.meta.url), 'utf8');
}

test('product-suite-router skill defines routing boundaries', async () => {
  const skill = await read('skills/product-suite-router/SKILL.md');

  assert.match(skill, /name:\s*product-suite-router/);
  assert.match(skill, /primary intent/i);
  assert.match(skill, /toolbox/i);
  assert.match(skill, /Do not force a lifecycle/i);
  assert.match(skill, /independent specialist tools/i);
  assert.match(skill, /Do not automatically route/i);
  assert.match(skill, /research/i);
  assert.match(skill, /figma-writing/i);
  assert.match(skill, /design-critique/i);
  assert.match(skill, /contentsquare-analysis/i);
  assert.match(skill, /brainstorming/i);
  assert.match(skill, /future capability/i);
});

test('router references include capability map and pitfalls', async () => {
  const capabilityMap = await read('skills/product-suite-router/references/capability-map.md');
  const pitfalls = await read('skills/product-suite-router/references/routing-pitfalls.md');

  assert.match(capabilityMap, /Research/i);
  assert.match(capabilityMap, /Contentsquare analysis.*Implemented/is);
  assert.match(capabilityMap, /Figma writing/i);
  assert.match(capabilityMap, /Design critique/i);
  assert.match(capabilityMap, /Brainstorming.*Implemented/is);
  assert.match(capabilityMap, /Thinking and strategy/i);
  assert.match(capabilityMap, /Evidence and discovery/i);
  assert.match(capabilityMap, /Design quality/i);
  assert.match(capabilityMap, /Making artefacts/i);
  assert.match(capabilityMap, /Testing and iteration/i);
  assert.match(capabilityMap, /Communication/i);
  assert.match(capabilityMap, /Wireframing/i);
  assert.match(capabilityMap, /Delivery shaping and refinement/i);
  assert.match(capabilityMap, /ADO-ready epics, features, requirements, and INVEST review/i);
  assert.match(capabilityMap, /Future/i);

  assert.match(pitfalls, /Over-routing/i);
  assert.match(pitfalls, /False capability/i);
  assert.match(pitfalls, /Chain inflation/i);
  assert.match(pitfalls, /Lifecycle forcing/i);
  assert.match(pitfalls, /Brainstorming Over-Capture/i);
  assert.match(pitfalls, /Platform agnosticism/i);
  assert.match(pitfalls, /Analytics overreach/i);
});

test('contentsquare analysis skill enforces CS-only rigorous workflow', async () => {
  const skill = await read('skills/contentsquare-analysis/SKILL.md');
  const platform = await read('skills/contentsquare-analysis/references/contentsquare-platform.md');
  const workspace = await read('skills/contentsquare-analysis/references/project-workspace-contract.md');
  const output = await read('skills/contentsquare-analysis/references/output-style.md');
  const plan = await read('skills/contentsquare-analysis/playbooks/question-to-analysis-plan.md');
  const funnel = await read('skills/contentsquare-analysis/playbooks/funnel-and-journey-analysis.md');
  const zones = await read('skills/contentsquare-analysis/playbooks/zone-analysis.md');
  const errors = await read('skills/contentsquare-analysis/playbooks/error-impact-analysis.md');
  const launch = await read('skills/contentsquare-analysis/playbooks/launch-impact-analysis.md');
  const summary = await read('skills/contentsquare-analysis/playbooks/stakeholder-summary.md');

  assert.match(skill, /name:\s*contentsquare-analysis/);
  assert.match(skill, /Contentsquare-only/i);
  assert.match(skill, /MCP capability/i);
  assert.match(skill, /project-local context/i);
  assert.match(skill, /observation.*interpretation.*recommendation.*next check.*caveat/is);

  assert.match(platform, /mappings/i);
  assert.match(platform, /page groups/i);
  assert.match(platform, /segments/i);
  assert.match(platform, /funnels/i);
  assert.match(platform, /zones/i);
  assert.match(platform, /UI.*MCP/is);
  assert.match(platform, /object IDs/i);

  assert.match(workspace, /tracking-plan\.md/i);
  assert.match(workspace, /release-register\.md/i);
  assert.match(workspace, /saved-objects\.md/i);
  assert.match(workspace, /working-notes\.md/i);

  assert.match(output, /Question answered/i);
  assert.match(output, /Data used/i);
  assert.match(output, /Confidence and caveats/i);
  assert.match(output, /Repeatability/i);

  assert.match(plan, /decision/i);
  assert.match(plan, /surface/i);
  assert.match(funnel, /optional.*mandatory/is);
  assert.match(zones, /exposure rate/i);
  assert.match(errors, /recoveries/i);
  assert.match(errors, /observable abandoners/i);
  assert.match(launch, /release register/i);
  assert.match(summary, /stakeholder/i);
});

test('research skill enforces brief-first source-led workflow', async () => {
  const skill = await read('skills/research/SKILL.md');

  assert.match(skill, /name:\s*research/);
  assert.match(skill, /brief/i);
  assert.match(skill, /Never synthesise from memory/i);
  assert.match(skill, /source quality/i);
  assert.match(skill, /NotebookLM/i);
  assert.match(skill, /one URL per line/i);
});

test('research references define source trust and pitfalls', async () => {
  const sourceQuality = await read('skills/research/references/source-quality.md');
  const pitfalls = await read('skills/research/references/research-pitfalls.md');

  assert.match(sourceQuality, /Strong/i);
  assert.match(sourceQuality, /Medium/i);
  assert.match(sourceQuality, /Weak/i);
  assert.match(sourceQuality, /Weak.*Key Evidence/is);
  assert.match(sourceQuality, /one URL per line/i);

  assert.match(pitfalls, /Synthesising from memory/i);
  assert.match(pitfalls, /Weak sources carrying key claims/i);
  assert.match(pitfalls, /Vague brief/i);
});

test('research playbooks cover the first supported workflows', async () => {
  const briefPlan = await read('skills/research/playbooks/brief-to-research-plan.md');
  const sourceLed = await read('skills/research/playbooks/source-led-research.md');
  const synthesis = await read('skills/research/playbooks/evidence-synthesis.md');
  const competitor = await read('skills/research/playbooks/competitor-scan.md');

  assert.match(briefPlan, /What the research must inform/i);
  assert.match(sourceLed, /candidate sources/i);
  assert.match(sourceLed, /clean URL list/i);
  assert.match(synthesis, /supplied source/i);
  assert.match(competitor, /comparison dimensions/i);
});

test('design critique skill enforces artefact-only source-grounded critique', async () => {
  const skill = await read('skills/design-critique/SKILL.md');
  const principles = await read('skills/design-critique/references/principles-library.md');
  const playbook = await read('skills/design-critique/playbooks/artefact-critique.md');

  assert.match(skill, /name:\s*design-critique/);
  assert.match(skill, /static design artefacts/i);
  assert.match(skill, /context/i);
  assert.match(skill, /primary objective/i);
  assert.match(skill, /severity/i);
  assert.match(skill, /confidence/i);
  assert.match(skill, /visual accessibility only/i);
  assert.match(skill, /research/i);

  assert.match(principles, /WCAG 2\.2/i);
  assert.match(principles, /Nielsen Norman Group/i);
  assert.match(principles, /Baymard/i);
  assert.match(principles, /24 by 24 CSS pixels/i);
  assert.match(principles, /4\.5:1/i);
  assert.match(principles, /3:1/i);
  assert.match(principles, /48 by 48 dp/i);
  assert.match(principles, /44 by 44 pt/i);
  assert.match(principles, /Do not claim full accessibility compliance/i);

  assert.match(playbook, /What works/i);
  assert.match(playbook, /Issue/i);
  assert.match(playbook, /Principle/i);
  assert.match(playbook, /Consequence/i);
  assert.match(playbook, /Recommendation/i);
});

test('figma writing skill guards write-capable setup', async () => {
  const skill = await read('skills/figma-writing/SKILL.md');
  const setup = await read('skills/figma-writing/references/setup-and-permissions.md');

  assert.match(skill, /write-capable Figma MCP/i);
  assert.match(skill, /setup-and-permissions\.md/);
  assert.match(skill, /claude plugin install figma@claude-plugins-official/);
  assert.match(skill, /edit access/i);

  assert.match(setup, /remote Figma MCP server/i);
  assert.match(setup, /desktop MCP.*not.*write/i);
  assert.match(setup, /figma-use/i);
  assert.match(setup, /Skills do not add MCP capabilities/i);
  assert.match(setup, /read-only/i);
  assert.match(setup, /\/plugin/);
  assert.match(setup, /\/mcp/);
  assert.match(setup, /claude plugin install figma@claude-plugins-official/);
  assert.match(setup, /Do not start with a setup wizard/i);
  assert.match(setup, /write-capable tools.*attempt/is);
  assert.match(setup, /If the write attempt fails.*troubleshoot/is);
  assert.match(setup, /Claude Code CLI/i);
  assert.match(setup, /Claude Desktop/i);
  assert.match(setup, /Claude\.ai web/i);
  assert.match(setup, /Claude Cowork/i);
  assert.match(setup, /Cowork.*Claude Code/is);
});

test('figma writing skill covers process maps and flow charts', async () => {
  const skill = await read('skills/figma-writing/SKILL.md');
  const tablePitfalls = await read('skills/figma-writing/references/pitfalls/tables-charts-and-diagrams.md');
  const playbook = await read('skills/figma-writing/playbooks/create-process-map-or-flowchart.md');

  assert.match(skill, /process map/i);
  assert.match(skill, /flow chart/i);
  assert.match(skill, /create-process-map-or-flowchart\.md/);

  assert.match(tablePitfalls, /diagram/i);
  assert.match(tablePitfalls, /Connector/i);
  assert.match(tablePitfalls, /decision diamond/i);

  assert.match(playbook, /reference frame/i);
  assert.match(playbook, /existing process map/i);
  assert.match(playbook, /go-to style/i);
  assert.match(playbook, /green milestone/i);
  assert.match(playbook, /pink diamond/i);
  assert.match(playbook, /sequential, parallel, repeated, conditional, or independent/i);
});
test('figma writing skill covers style-matched node creation and mixed fonts', async () => {
  const skill = await read('skills/figma-writing/SKILL.md');
  const pitfalls = await read('skills/figma-writing/references/pitfalls.md');
  const textPitfalls = await read('skills/figma-writing/references/pitfalls/text-and-fonts.md');
  const autoLayoutPitfalls = await read('skills/figma-writing/references/pitfalls/auto-layout.md');
  const apiPitfalls = await read('skills/figma-writing/references/pitfalls/api-quirks.md');
  const stylePitfalls = await read('skills/figma-writing/references/pitfalls/style-matching-and-bindings.md');
  const tablePitfalls = await read('skills/figma-writing/references/pitfalls/tables-charts-and-diagrams.md');
  const verificationPitfalls = await read('skills/figma-writing/references/pitfalls/verification-and-collaboration.md');
  const playbook = await read('skills/figma-writing/playbooks/build-nodes-matching-existing-style.md');
  const handTest = await read('docs/hand-test-figma-helpers.md');

  assert.match(skill, /style-matched node creation/i);
  assert.match(skill, /build-nodes-matching-existing-style.md/);

  assert.match(pitfalls, /pitfalls\/text-and-fonts\.md/i);
  assert.match(pitfalls, /pitfalls\/auto-layout\.md/i);
  assert.match(pitfalls, /pitfalls\/api-quirks\.md/i);
  assert.match(pitfalls, /pitfalls\/style-matching-and-bindings\.md/i);
  assert.match(pitfalls, /pitfalls\/tables-charts-and-diagrams\.md/i);
  assert.match(pitfalls, /pitfalls\/verification-and-collaboration\.md/i);

  assert.match(textPitfalls, /Mixed-font text requires segment font loading/i);
  assert.match(apiPitfalls, /Optional API property access can throw/i);
  assert.match(stylePitfalls, /Style-matched node creation/i);

  assert.match(autoLayoutPitfalls, /primaryAxisSizingMode/i);
  assert.match(autoLayoutPitfalls, /Never resize the primary dimension after setting it to AUTO/i);
  assert.match(textPitfalls, /too-wide container/i);
  assert.match(verificationPitfalls, /stale geometry/i);
  assert.match(verificationPitfalls, /get_screenshot.*re-request/is);
  assert.match(apiPitfalls, /getNodeByIdAsync/i);
  assert.match(stylePitfalls, /cross-file clone/i);
  assert.match(verificationPitfalls, /Concurrent editing/i);
  assert.match(verificationPitfalls, /re-read current geometry/i);
  assert.match(tablePitfalls, /plugin-created tables/i);
  assert.match(tablePitfalls, /Do not promise native table creation/i);

  assert.match(playbook, /style source/i);
  assert.match(playbook, /read-only probe/i);
  assert.match(playbook, /clone text-heavy/i);
  assert.match(playbook, /extracted fills, strokes, radii, typography/i);

  assert.match(handTest, /mixed styled text segments/i);
  assert.match(handTest, /loadFontsForTextNode/i);
});


test('figma writing skill covers design-system-safe frames, components, tables, and charts', async () => {
  const skill = await read('skills/figma-writing/SKILL.md');
  const pitfalls = await read('skills/figma-writing/references/pitfalls.md');
  const bindingsPitfalls = await read('skills/figma-writing/references/pitfalls/style-matching-and-bindings.md');
  const autoLayoutPitfalls = await read('skills/figma-writing/references/pitfalls/auto-layout.md');
  const tablePitfalls = await read('skills/figma-writing/references/pitfalls/tables-charts-and-diagrams.md');
  const playbook = await read('skills/figma-writing/playbooks/build-with-design-system.md');
  const stylePlaybook = await read('skills/figma-writing/playbooks/build-nodes-matching-existing-style.md');
  const capabilityMap = await read('skills/product-suite-router/references/capability-map.md');

  assert.match(skill, /design-system-safe/i);
  assert.match(skill, /build-with-design-system\.md/);
  assert.match(skill, /tables, charts, graphs/i);
  assert.match(skill, /target node or page URL/i);
  assert.match(skill, /Do not append new work to `figma.currentPage`/i);
  assert.match(skill, /matching fonts and colours is not design-system compliance/i);
  assert.match(skill, /fidelity gate/i);
  assert.match(skill, /wireframe|ideation/i);
  assert.match(skill, /production|system-backed/i);

  assert.match(playbook, /components, variables, styles, and modes/i);
  assert.match(playbook, /interrogate exemplar components/i);
  assert.match(playbook, /neutral|black|surface|border/i);
  assert.match(playbook, /embedded asset colours/i);
  assert.match(playbook, /detached containers/i);
  assert.match(playbook, /text style binding and colour binding are separate/i);
  assert.match(playbook, /discovery budget/i);
  assert.match(playbook, /Code Connect/i);
  assert.match(playbook, /Do not start from generic colours or fonts/i);
  assert.match(playbook, /bind variables/i);
  assert.match(playbook, /non-component nodes/i);
  assert.match(playbook, /textStyleId, fillStyleId, strokeStyleId, or boundVariables/i);
  assert.match(playbook, /supplied Figma URL contains a node ID/i);
  assert.match(playbook, /Do not append new work to `figma.currentPage`/i);
  assert.match(playbook, /Matching the correct fonts and colours is not design-system compliance/i);
  assert.match(playbook, /HUG, FILL, and FIXED/i);
  assert.match(playbook, /TableNode/i);
  assert.match(playbook, /chart kit/i);
  assert.match(playbook, /Do not use colour alone/i);
  assert.match(playbook, /Sources that informed this playbook/i);

  assert.match(pitfalls, /Design-system discovery/i);
  assert.match(bindingsPitfalls, /Library assets are not enabled/i);
  assert.match(bindingsPitfalls, /Variable-bound paints/i);
  assert.match(bindingsPitfalls, /Resolved design-system values copied without bindings/i);
  assert.match(bindingsPitfalls, /Raw black or neutral colours/i);
  assert.match(bindingsPitfalls, /Embedded asset colours/i);
  assert.match(autoLayoutPitfalls, /New frame created on the wrong page/i);
  assert.match(autoLayoutPitfalls, /FILL children can prevent hug sizing/i);
  assert.match(tablePitfalls, /Charts built from decoration/i);

  assert.match(stylePlaybook, /lightweight wireframe/i);
  assert.match(stylePlaybook, /Do not run a production-level token audit/i);

  assert.match(capabilityMap, /Figma design-system-safe creation.*Implemented/is);
  assert.match(capabilityMap, /Figma charts, graphs, and tables.*Implemented/is);
});

test('figma learning command keeps public learning local by default', async () => {
  const command = await read('commands/figma-learn.md');

  assert.match(command, /Capture a new Figma writing learning/i);
  assert.match(command, /Show the draft to the user/i);
  assert.match(command, /Wait for approval/i);
  assert.match(command, /local learning/i);
  assert.match(command, /Do not run `git commit` by default/i);
  assert.match(command, /maintainer/i);
});

test('research learning command keeps public learning local by default', async () => {
  const command = await read('commands/research-learn.md');

  assert.match(command, /Capture a new research learning/i);
  assert.match(command, /Show the draft to the user/i);
  assert.match(command, /Wait for approval/i);
  assert.match(command, /local learning/i);
  assert.match(command, /Do not run `git commit` by default/i);
  assert.match(command, /maintainer/i);
  assert.match(command, /research-pitfalls/i);
});


test('release documentation defines changelog and semantic versioning', async () => {
  const changelog = await read('CHANGELOG.md');
  const releaseDoc = await read('docs/release.md');
  const readme = await read('README.md');

  assert.match(changelog, /# Changelog/i);
  assert.match(changelog, /## \[0\.2\.0\]/);
  assert.match(changelog, /Keep a Changelog/i);
  assert.match(releaseDoc, /Semantic Versioning/i);
  assert.match(releaseDoc, /patch/i);
  assert.match(releaseDoc, /minor/i);
  assert.match(releaseDoc, /major/i);
  assert.match(releaseDoc, /package\.json/);
  assert.match(releaseDoc, /plugin\.json/);
  assert.match(releaseDoc, /git tag v/);
  assert.match(readme, /plugin update claude-product-suite/i);
  assert.match(readme, /design-critique/i);
});

test("roadmap captures planned suite capabilities", async () => {
  const roadmap = await read("docs/roadmap.md");

  assert.match(roadmap, /# Roadmap/i);
  assert.match(roadmap, /modular toolbox/i);
  assert.match(roadmap, /not a prescribed product lifecycle/i);
  assert.match(roadmap, /## Product Direction/i);
  assert.match(roadmap, /## Toolbox Areas/i);
  assert.match(roadmap, /## Near-Term Priorities/i);
  assert.match(roadmap, /user testing/i);
  assert.match(roadmap, /UserTesting\.com/i);
  assert.match(roadmap, /wireframing/i);
  assert.match(roadmap, /chart/i);
  assert.match(roadmap, /graph/i);
  assert.match(roadmap, /table/i);
  assert.match(roadmap, /Figma skill/i);
  assert.match(roadmap, /brainstorming/i);
  assert.match(roadmap, /prototyping/i);
  assert.match(roadmap, /centralised design library/i);
  assert.match(roadmap, /reusable components/i);
  assert.match(roadmap, /BA\/product-delivery shaping/i);
  assert.match(roadmap, /process map -> epics -> features -> requirements for ADO/i);
  assert.match(roadmap, /INVEST reviews/i);
});

test('prototyping skill supports approved local browser prototype workflows', async () => {
  const skill = await read('skills/prototyping/SKILL.md');
  const fidelity = await read('skills/prototyping/references/fidelity-and-quality.md');
  const architecture = await read('skills/prototyping/references/prototype-architecture.md');
  const continuity = await read('skills/prototyping/references/continuity.md');
  const pitfalls = await read('skills/prototyping/references/pitfalls.md');
  const create = await read('skills/prototyping/playbooks/create-prototype.md');
  const iterate = await read('skills/prototyping/playbooks/iterate-prototype.md');
  const verify = await read('skills/prototyping/playbooks/verify-and-handoff.md');
  const fix = await read('skills/prototyping/playbooks/fix-prototype-issue.md');
  const starterPackage = JSON.parse(await read('skills/prototyping/assets/starter/package.json'));
  const rootPackage = JSON.parse(await read('package.json'));
  const starterAgents = await read('skills/prototyping/assets/starter/AGENTS.md');
  const starterClaude = await read('skills/prototyping/assets/starter/CLAUDE.md');
  const starterReadme = await read('skills/prototyping/assets/starter/README.md');
  const starterPrototype = await read('skills/prototyping/assets/starter/docs/PROTOTYPE.md');
  const starterTokens = await read('skills/prototyping/assets/starter/src/design/tokens.css');
  const starterIndex = await read('skills/prototyping/assets/starter/index.html');
  const starterFavicon = await read('skills/prototyping/assets/starter/public/favicon.svg');
  const starterGitignore = await read('skills/prototyping/assets/starter/.gitignore');

  assert.match(skill, /name:\s*prototyping/);
  assert.match(skill, /browser-based prototype/i);
  assert.match(skill, /non-technical/i);
  assert.match(skill, /brief.*rundown/i);
  assert.match(skill, /Wait for approval/i);
  assert.match(skill, /wireframe/i);
  assert.match(skill, /design-matched/i);
  assert.match(skill, /exploratory high-fidelity/i);
  assert.match(skill, /local preview/i);
  assert.match(skill, /Do not deploy/i);

  assert.match(skill, /One workflow controller/i);
  assert.match(skill, /\*\*Tweak\.\*\*/);
  assert.match(skill, /\*\*Batch\.\*\*/);
  assert.match(skill, /Do not (produce|delegate).*(implementation plan|subagents)/is);
  assert.match(fix, /Reproduce before changing anything/i);
  assert.match(fix, /two failed fix attempts/i);
  assert.match(pitfalls, /Rationalisations/i);
  assert.match(fidelity, /recommendation/i);
  assert.match(continuity, /Do not add specification/i);
  assert.match(iterate, /fix-prototype-issue\.md/);
  assert.match(verify, /What proves it/i);
  assert.match(verify, /save point/i);
  assert.match(verify, /fresh session/i);
  assert.match(create, /save point/i);

  assert.match(fidelity, /matching viewport/i);
  assert.match(fidelity, /missing fonts/i);
  assert.match(fidelity, /accessibility conflict/i);
  assert.match(architecture, /React.*Vite.*JavaScript/is);
  assert.match(architecture, /session-only/i);
  assert.match(architecture, /one large component/i);
  assert.match(continuity, /AGENTS\.md/i);
  assert.match(continuity, /docs\/PROTOTYPE\.md/i);
  assert.match(continuity, /replace stale/i);
  assert.match(pitfalls, /false fidelity/i);
  assert.match(pitfalls, /accidental production/i);
  assert.match(pitfalls, /documentation bloat/i);

  assert.match(create, /copy.*assets\/starter/is);
  assert.match(create, /npm install/i);
  assert.match(iterate, /preserve.*conventions/is);
  assert.match(iterate, /scope change/i);
  assert.match(verify, /production build/i);
  assert.match(verify, /console/i);
  assert.match(verify, /keyboard/i);
  assert.match(verify, /screenshot/i);
  assert.match(verify, /Deployment guidance is informational/i);
  assert.match(verify, /separate explicit request.*deployment action/is);

  assert.equal(starterPackage.scripts.test, 'node --test');
  assert.match(starterPackage.scripts.check, /npm test.*npm run build/i);
  assert.equal(starterPackage.scripts['check:fast'], 'npm test');
  assert.match(starterAgents, /Change size/i);
  assert.match(starterAgents, /check:fast/);
  assert.match(starterAgents, /README\.md/);
  assert.match(starterAgents, /docs\/PROTOTYPE\.md/);
  assert.match(starterClaude, /AGENTS\.md.*authoritative/is);
  assert.match(starterClaude, /README\.md/);
  assert.match(starterClaude, /docs\/PROTOTYPE\.md/);
  assert.match(starterReadme, /local browser prototype/i);
  assert.match(starterPrototype, /Fidelity mode/i);
  assert.match(starterPrototype, /Supported screens and flows/i);
  assert.match(starterPrototype, /Known gaps/i);
  assert.match(starterTokens, /--color-/i);
  assert.match(starterTokens, /--space-/i);
  assert.match(starterTokens, /--font-/i);
  assert.match(starterIndex, /rel="icon".*href="\/favicon\.svg"/i);
  assert.match(starterFavicon, /<svg/i);
  assert.match(starterGitignore, /node_modules\//i);
  assert.match(starterGitignore, /dist\//i);
  assert.match(starterGitignore, /\.vite\//i);
  assert.match(starterGitignore, /\.env/i);
  assert.match(
    rootPackage.scripts.test,
    /skills\/prototyping\/assets\/starter\/src\/app\/\*\.test\.js/,
  );
});

test('router and capability map treat browser prototyping as implemented', async () => {
  const router = await read('skills/product-suite-router/SKILL.md');
  const capabilityMap = await read('skills/product-suite-router/references/capability-map.md');
  const readme = await read('README.md');

  assert.match(router, /browser.*prototyp/i);
  assert.match(router, /skills\/prototyping\/SKILL\.md/);
  assert.match(capabilityMap, /Prototyping.*Implemented.*skills\/prototyping\/SKILL\.md/is);
  assert.match(readme, /`prototyping`/i);
  assert.match(readme, /React.*Vite/i);
});

test("README frames the suite as a modular toolbox", async () => {
  const readme = await read("README.md");

  assert.match(readme, /modular toolbox/i);
  assert.match(readme, /product teams/i);
  assert.match(readme, /without forcing a prescribed lifecycle/i);
  assert.match(readme, /independently or combined/i);
  assert.match(readme, /brainstorming/i);
});

test("README documents correct plugin reinstall command", async () => {
  const readme = await read("README.md");

  assert.match(readme, /claude-product-suite@claude-product-suite/);
  assert.doesNotMatch(readme, /claude-product-suite-product-suite/);
});

test("startup context uses progressive specialist loading", async () => {
  const agents = await read("AGENTS.md");
  const claude = await read("CLAUDE.md");

  assert.match(agents, /progressive specialist loading/i);
  assert.match(agents, /Read specialist `SKILL\.md` files only when the task routes to them/i);
  assert.match(agents, /skills\/product-suite-router\/references\/capability-map\.md/);
  assert.doesNotMatch(agents, /\| 3 - always \| `skills\/research\/SKILL\.md`/);
  assert.doesNotMatch(agents, /\| 4 - always \| `skills\/contentsquare-analysis\/SKILL\.md`/);
  assert.doesNotMatch(agents, /\| 5 - always \| `skills\/figma-writing\/SKILL\.md`/);

  assert.match(claude, /progressive specialist loading/i);
  assert.match(claude, /Read specialist `SKILL\.md` files only when the task routes to them/i);
  assert.doesNotMatch(claude, /\d+\. Read `skills\/research\/SKILL\.md`/);
  assert.doesNotMatch(claude, /\d+\. Read `skills\/figma-writing\/SKILL\.md`/);
});


test('package and plugin manifest versions stay in sync', async () => {
  const pkg = JSON.parse(await read('package.json'));
  const plugin = JSON.parse(await read('.claude-plugin/plugin.json'));

  assert.equal(pkg.version, plugin.version);
  assert.match(pkg.version, /^\d+\.\d+\.\d+$/);
});

test("current package version has a changelog entry", async () => {
  const pkg = JSON.parse(await read("package.json"));
  const changelog = await read("CHANGELOG.md");

  assert.match(changelog, new RegExp(`## \\[${pkg.version}\\] - \\d{4}-\\d{2}-\\d{2}`));
});

test("user-facing plugin changes require a new release version", async () => {
  const pkg = JSON.parse(await read("package.json"));
  const { stdout: tagOutput } = await execFileAsync("git", [
    "tag",
    "--list",
    "v[0-9]*.[0-9]*.[0-9]*",
    "--sort=-version:refname",
  ]);
  const latestTag = tagOutput.trim().split("\n").filter(Boolean)[0];

  assert.ok(latestTag, "expected at least one semver release tag");

  const releasedVersion = latestTag.slice(1);
  const { stdout: diffOutput } = await execFileAsync("git", [
    "diff",
    "--name-only",
    latestTag,
    "--",
    ".claude-plugin",
    "commands",
    "skills",
    "README.md",
    "CHANGELOG.md",
  ]);
  const changedReleaseFiles = diffOutput.trim().split("\n").filter(Boolean);

  if (changedReleaseFiles.length > 0) {
    assert.ok(
      compareVersions(pkg.version, releasedVersion) > 0,
      `user-facing plugin changes since ${latestTag} require package.json version > ${releasedVersion}; changed files: ${changedReleaseFiles.join(", ")}`,
    );
  }
});


test("plugin marketplace manifest supports GitHub installation", async () => {
  const manifest = JSON.parse(await read('.claude-plugin/marketplace.json'));

  assert.equal(manifest.name, 'claude-product-suite');
  assert.equal(manifest.owner.name, 'Matthew Lelonek');
  assert.match(manifest.metadata.description, /Product-team toolbox/);
  assert.equal(manifest.plugins[0].name, 'claude-product-suite');
  assert.equal(manifest.plugins[0].source, './');
});


test('usertesting skill supports low-bias platform-realistic studies', async () => {
  const skill = await read('skills/usertesting/SKILL.md');
  const platform = await read('skills/usertesting/references/platform-capabilities.md');
  const guardrails = await read('skills/usertesting/references/bias-and-quality-guardrails.md');
  const plan = await read('skills/usertesting/playbooks/plan-unmoderated-test.md');
  const synthesis = await read('skills/usertesting/playbooks/synthesize-results.md');

  assert.match(skill, /name:\s*usertesting/);
  assert.match(skill, /UserTesting.com/i);
  assert.match(skill, /audience/i);
  assert.match(skill, /screener/i);
  assert.match(skill, /verbal responses/i);
  assert.match(skill, /concise/i);
  assert.match(skill, /bias/i);
  assert.match(skill, /Excel export/i);
  assert.match(skill, /synthesis/i);

  assert.match(platform, /audience filters/i);
  assert.match(platform, /screener/i);
  assert.match(platform, /tasks/i);
  assert.match(platform, /verbal response/i);
  assert.match(platform, /rating/i);
  assert.match(platform, /success/i);
  assert.match(platform, /difficulty/i);
  assert.match(platform, /transcripts/i);
  assert.match(platform, /Excel export/i);

  assert.match(guardrails, /goal/i);
  assert.match(guardrails, /not step-by-step/i);
  assert.match(guardrails, /leading/i);
  assert.match(guardrails, /written responses/i);
  assert.match(guardrails, /qualitative/i);
  assert.match(guardrails, /statistical/i);

  assert.match(plan, /Decision to inform/i);
  assert.match(plan, /Target audience/i);
  assert.match(plan, /Screener/i);
  assert.match(plan, /15-20 minutes/i);
  assert.match(plan, /pilot/i);
  assert.match(plan, /verbal/i);

  assert.match(synthesis, /data received/i);
  assert.match(synthesis, /participant/i);
  assert.match(synthesis, /task/i);
  assert.match(synthesis, /evidence/i);
  assert.match(synthesis, /visual/i);
  assert.match(synthesis, /confidence/i);
});

test('brainstorming skill supports product design ideation without over-routing', async () => {
  const skill = await read('skills/brainstorming/SKILL.md');
  const qualityBar = await read('skills/brainstorming/references/brainstorming-quality-bar.md');
  const pitfalls = await read('skills/brainstorming/references/brainstorming-pitfalls.md');
  const shapeGenerate = await read('skills/brainstorming/playbooks/shape-and-generate.md');
  const compareNarrow = await read('skills/brainstorming/playbooks/compare-and-narrow.md');

  assert.match(skill, /name:\s*brainstorming/);
  assert.match(skill, /product/i);
  assert.match(skill, /design/i);
  assert.match(skill, /creative/i);
  assert.match(skill, /Diverge/i);
  assert.match(skill, /Shape/i);
  assert.match(skill, /Compare/i);
  assert.match(skill, /Narrow/i);
  assert.match(skill, /Translate/i);
  assert.match(skill, /Do not use brainstorming/i);
  assert.match(skill, /research/i);
  assert.match(skill, /design-critique/i);
  assert.match(skill, /usertesting/i);
  assert.match(skill, /figma-writing/i);
  assert.match(skill, /creative possibilit/i);
  assert.match(skill, /validated/i);
  assert.match(skill, /handoff/i);

  assert.match(qualityBar, /specific/i);
  assert.match(qualityBar, /audience/i);
  assert.match(qualityBar, /varied/i);
  assert.match(qualityBar, /assumptions/i);
  assert.match(qualityBar, /actionable/i);

  assert.match(pitfalls, /idea soup/i);
  assert.match(pitfalls, /premature narrowing/i);
  assert.match(pitfalls, /evidence/i);
  assert.match(pitfalls, /over-routing/i);
  assert.match(pitfalls, /generic/i);
  assert.match(pitfalls, /overbuilding/i);

  assert.match(shapeGenerate, /fuzzy/i);
  assert.match(shapeGenerate, /option/i);
  assert.match(shapeGenerate, /theme/i);

  assert.match(compareNarrow, /criteria/i);
  assert.match(compareNarrow, /tradeoff/i);
  assert.match(compareNarrow, /recommend/i);
  assert.match(compareNarrow, /what would change/i);
});

test('writing style skill scrubs common AI prose tropes', async () => {
  const skill = await read('skills/writing-style/SKILL.md');
  const qualityBar = await read('skills/writing-style/references/plain-writing-quality-bar.md');
  const tropeWatchlist = await read('skills/writing-style/references/ai-trope-watchlist.md');
  const scrub = await read('skills/writing-style/playbooks/scrub-ai-tropes.md');
  const draft = await read('skills/writing-style/playbooks/draft-clear-copy.md');

  assert.match(skill, /name:\s*writing-style/);
  assert.match(skill, /AI tropes/i);
  assert.match(skill, /plain-language/i);
  assert.match(skill, /user intent/i);
  assert.match(skill, /do not optimize for AI detectors/i);
  assert.match(skill, /em dash/i);
  assert.match(skill, /not just X, but Y/i);
  assert.match(skill, /rule of three/i);
  assert.match(skill, /playbooks\/scrub-ai-tropes\.md/);
  assert.match(skill, /playbooks\/draft-clear-copy\.md/);

  assert.match(qualityBar, /front-load/i);
  assert.match(qualityBar, /specific/i);
  assert.match(qualityBar, /concrete/i);
  assert.match(qualityBar, /active voice/i);
  assert.match(qualityBar, /rhythm/i);
  assert.match(qualityBar, /scan/i);

  assert.match(tropeWatchlist, /em dash/i);
  assert.match(tropeWatchlist, /not just X, but Y/i);
  assert.match(tropeWatchlist, /rule of three/i);
  assert.match(tropeWatchlist, /delve/i);
  assert.match(tropeWatchlist, /underscore/i);
  assert.match(tropeWatchlist, /tapestry/i);
  assert.match(tropeWatchlist, /not a banned-word list/i);

  assert.match(scrub, /diagnose before rewriting/i);
  assert.match(scrub, /structural tells/i);
  assert.match(scrub, /preserve the user's meaning/i);
  assert.match(scrub, /before and after/i);
  assert.match(scrub, /tradeoff/i);

  assert.match(draft, /audience/i);
  assert.match(draft, /purpose/i);
  assert.match(draft, /choose the form/i);
  assert.match(draft, /specific nouns and verbs/i);
  assert.match(draft, /final trope pass/i);
});

test('router and docs include writing style as a communication skill', async () => {
  const router = await read('skills/product-suite-router/SKILL.md');
  const capabilityMap = await read('skills/product-suite-router/references/capability-map.md');
  const readme = await read('README.md');
  const roadmap = await read('docs/roadmap.md');

  assert.match(router, /writing-style/i);
  assert.match(router, /AI tropes/i);
  assert.match(router, /writing, editing, rewrite, tone, voice, copy, prose/i);

  assert.match(capabilityMap, /Writing style.*Implemented/is);
  assert.match(capabilityMap, /skills\/writing-style\/SKILL\.md/);

  assert.match(readme, /writing-style/i);
  assert.match(readme, /AI tropes/i);
  assert.match(readme, /em dash/i);

  assert.match(roadmap, /writing style/i);
  assert.match(roadmap, /AI prose tropes/i);
});
