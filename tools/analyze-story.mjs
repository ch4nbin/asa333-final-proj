// Counts choices, endings, and distinct paths for each story.
// Usage: node tools/analyze-story.mjs
//
// Note: paths are counted structurally. Choices gated by `requires` are counted
// as always available, so this is an upper bound on what a player can reach.

import { stories } from '../story/index.js';

for (const story of stories) {
  const nodes = story.nodes;
  const problems = [];

  let totalChoices = 0;
  const endings = [];
  for (const [id, node] of Object.entries(nodes)) {
    if (node.ending) {
      endings.push({ id, ...node.ending });
      continue;
    }
    if (!node.choices?.length) problems.push(`"${id}" has no choices and is not an ending`);
    for (const choice of node.choices ?? []) {
      totalChoices++;
      if (!nodes[choice.to]) problems.push(`"${id}" points to missing node "${choice.to}"`);
    }
  }

  // Count root-to-ending paths, and how many paths reach each ending.
  const pathsTo = Object.fromEntries(endings.map((e) => [e.id, 0]));
  const reachable = new Set();

  function walk(id, stack) {
    const node = nodes[id];
    if (!node) return;
    reachable.add(id);
    if (stack.has(id)) {
      problems.push(`loop detected at "${id}" (path count would be infinite)`);
      return;
    }
    if (node.ending) {
      pathsTo[id]++;
      return;
    }
    stack.add(id);
    for (const choice of node.choices ?? []) walk(choice.to, stack);
    stack.delete(id);
  }
  walk(story.start, new Set());

  for (const id of Object.keys(nodes)) {
    if (!reachable.has(id)) problems.push(`"${id}" is never reachable`);
  }

  const totalPaths = Object.values(pathsTo).reduce((a, b) => a + b, 0);

  console.log(`\n=== ${story.title} ===`);
  console.log(`Scenes:          ${Object.keys(nodes).length - endings.length}`);
  console.log(`Total choices:   ${totalChoices}`);
  console.log(`Distinct endings: ${endings.length}`);
  console.log(`Distinct paths:  ${totalPaths}`);
  for (const e of endings) {
    console.log(`  - ${e.title} [${e.type}]: ${pathsTo[e.id]} path(s)`);
  }
  if (problems.length) {
    console.log('Problems:');
    for (const p of [...new Set(problems)]) console.log(`  ! ${p}`);
  }
}
