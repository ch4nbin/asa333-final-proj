// Renders story nodes into the book and moves the player through the graph.

import { createState, applyChoice, meetsRequirements } from './state.js';

const el = {
  family: document.getElementById('hud-family'),
  money: document.getElementById('hud-money'),
  image: document.getElementById('scene-image'),
  text: document.getElementById('scene-text'),
  choices: document.getElementById('choices'),
};

let story;
let state;

export function startStory(selectedStory) {
  story = selectedStory;
  state = createState(story);
  el.family.textContent = story.title;
  render();
}

function render() {
  const node = story.nodes[state.nodeId];
  if (!node) throw new Error(`Missing node "${state.nodeId}" in ${story.id}`);

  el.money.textContent = `Savings: $${state.money.toLocaleString()}`;
  el.text.textContent = node.text;
  el.image.src = node.image ?? '';
  el.image.hidden = !node.image;
  el.choices.replaceChildren();

  if (node.ending) {
    renderEnding(node.ending);
    return;
  }

  for (const choice of node.choices) {
    if (!meetsRequirements(state, choice.requires)) continue;
    const button = document.createElement('button');
    button.textContent = choice.money
      ? `${choice.text} (${choice.money > 0 ? '+' : '-'}$${Math.abs(choice.money).toLocaleString()})`
      : choice.text;
    button.addEventListener('click', () => {
      applyChoice(state, choice);
      render();
    });
    el.choices.append(button);
  }
}

function renderEnding(ending) {
  // TODO: richer ending page — recap of choices, money spent, real-world facts.
  const heading = document.createElement('h2');
  heading.textContent = `Ending: ${ending.title}`;

  const restart = document.createElement('button');
  restart.textContent = 'Back to the start';
  restart.addEventListener('click', () => location.reload());

  el.choices.append(heading, restart);
}
