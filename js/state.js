// Holds everything that changes during a playthrough.

export function createState(story) {
  return {
    storyId: story.id,
    nodeId: story.start,
    money: story.startingMoney ?? 0,
    flags: {},
    history: [], // node ids visited, for a recap at the end
  };
}

export function applyChoice(state, choice) {
  if (choice.money) state.money += choice.money;
  if (choice.flags) Object.assign(state.flags, choice.flags);
  state.history.push(state.nodeId);
  state.nodeId = choice.to;
}

export function meetsRequirements(state, requires) {
  if (!requires) return true;
  if (requires.money !== undefined && state.money < requires.money) return false;
  if (requires.flags) {
    for (const [key, value] of Object.entries(requires.flags)) {
      if (state.flags[key] !== value) return false;
    }
  }
  return true;
}
