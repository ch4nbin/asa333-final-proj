import { applyChoice, createState, meetsRequirements } from './state.js';

export function getStoryStats(story) {
  const options = new Set();
  const endings = new Map();

  function walk(state, visited) {
    const { nodeId } = state;
    const node = story.nodes[nodeId];
    if (!node) throw new Error(`Unknown scene "${nodeId}" in ${story.id}`);
    if (visited.has(nodeId)) throw new Error(`Story loop at "${nodeId}" in ${story.id}`);

    if (node.ending) {
      const ending = endings.get(nodeId) ?? { title: node.title, paths: 0 };
      ending.paths++;
      endings.set(nodeId, ending);
      return;
    }

    const choices = node.choices.filter(choice => meetsRequirements(state, choice.requires));
    if (choices.length === 0) throw new Error(`No playable choices at "${nodeId}" in ${story.id}`);
    const nextVisited = new Set([...visited, nodeId]);
    for (const choice of choices) {
      options.add(choice);
      const next = { ...state, history: [...state.history], flags: { ...state.flags } };
      applyChoice(next, choice);
      walk(next, nextVisited);
    }
  }

  walk(createState(story), new Set());
  return {
    choices: options.size,
    paths: [...endings.values()].reduce((sum, ending) => sum + ending.paths, 0),
    endings: [...endings.values()],
  };
}
