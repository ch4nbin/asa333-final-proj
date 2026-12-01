import { createState, applyChoice, meetsRequirements } from './state.js';

const el = {
  family: document.getElementById('hud-family'),
  route: document.getElementById('hud-route'),
  money: document.getElementById('hud-money'),
  image: document.getElementById('scene-image'),
  title: document.getElementById('scene-title'),
  text: document.getElementById('scene-text'),
  choices: document.getElementById('choices'),
  ending: document.getElementById('ending-note'),
  breakdown: document.getElementById('ending-breakdown'),
  breakdownHeading: document.getElementById('breakdown-heading'),
  endingChoices: document.getElementById('ending-choices'),
  endingSavings: document.getElementById('ending-savings'),
  endingConcept: document.getElementById('ending-concept'),
  endingExplanation: document.getElementById('ending-explanation'),
  sourceList: document.getElementById('source-list'),
};

const dollars = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

let story;
let state;

export function startStory(selectedStory) {
  story = selectedStory;
  state = createState(story);
  el.route.textContent = story.route;
  render({ opening: true });
}

function makeButton(label, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  const text = document.createElement('span');
  text.textContent = label;
  button.append(text);
  button.addEventListener('click', onClick);
  return button;
}

function renderBreakdown(ending) {
  el.ending.textContent = ending.takeaway;
  el.endingConcept.textContent = ending.concept;
  el.endingExplanation.textContent = ending.explanation;
  el.endingSavings.textContent = `Savings: ${dollars.format(story.startingMoney)} → ${dollars.format(state.money)}`;
  el.endingChoices.replaceChildren(...state.history.map(choice => {
    const item = document.createElement('li');
    item.textContent = choice.money ? `${choice.text} (${dollars.format(choice.money)})` : choice.text;
    return item;
  }));
  el.sourceList.replaceChildren(...ending.sources.map(({ label, url, note }) => {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = url;
    link.textContent = label;
    const explanation = document.createElement('p');
    explanation.textContent = note;
    item.append(link, explanation);
    return item;
  }));
}

function render({ opening = false } = {}) {
  const node = story.nodes[state.nodeId];
  const image = node.image ?? story.image;
  const newIllustration = el.image.getAttribute('src') !== image;
  if (newIllustration) el.image.src = image;
  el.image.alt = node.imageAlt ?? story.imageAlt;
  el.family.textContent = story.title;
  el.money.textContent = dollars.format(state.money);
  el.title.textContent = node.title;
  el.text.textContent = node.text;
  el.choices.replaceChildren();
  el.ending.hidden = !node.ending;
  el.breakdown.hidden = !node.ending;

  if (node.ending) {
    renderBreakdown(node.ending);
    el.choices.append(
      makeButton('Read the ending breakdown ↓', () => {
        el.breakdownHeading.focus({ preventScroll: true });
        el.breakdown.scrollIntoView({ block: 'start' });
      }),
      makeButton('Read this story again', () => startStory(story)),
    );
  } else {
    for (const choice of node.choices) {
      const affordable = meetsRequirements(state, choice.requires);
      const button = makeButton(choice.text, () => {
        applyChoice(state, choice);
        render();
      });
      if (choice.money) {
        const cost = document.createElement('span');
        cost.className = 'choice-cost';
        cost.textContent = affordable
          ? ` (${dollars.format(choice.money)})`
          : ` (needs ${dollars.format(choice.requires.money)})`;
        button.append(cost);
      }
      button.disabled = !affordable;
      el.choices.append(button);
    }
  }

  el.title.focus({ preventScroll: opening });
  if (opening) window.scrollTo(0, 0);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const page = el.title.parentElement;
  page.getAnimations().forEach(animation => animation.cancel());
  page.animate(
    [{ transform: 'rotateY(-6deg)', opacity: 0.82 }, { transform: 'rotateY(0)', opacity: 1 }],
    { duration: 300, easing: 'cubic-bezier(.22, 1, .36, 1)' },
  );
}
