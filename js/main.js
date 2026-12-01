import { stories } from '../story/index.js';
import { startStory } from './engine.js';
import { getStoryStats } from './story-stats.js';

const titleScreen = document.getElementById('title-screen');
const bookScreen = document.getElementById('book-screen');
const familyList = document.getElementById('family-list');
const map = document.getElementById('story-map');
const mapFamilies = document.getElementById('map-families');
let selectedFamily;

const totals = { choices: 0, paths: 0, endings: 0 };

for (const story of stories) {
  const stats = getStoryStats(story);
  totals.choices += stats.choices;
  totals.paths += stats.paths;
  totals.endings += stats.endings.length;

  const chapter = document.createElement('button');
  chapter.type = 'button';
  chapter.className = 'family-entry';
  chapter.innerHTML = `
    <img alt="" width="96" height="96">
    <span class="family-copy">
      <span class="family-title"></span>
      <span class="family-route"></span>
      <span class="family-description"></span>
    </span>
    <span class="family-arrow" aria-hidden="true">→</span>
  `;
  chapter.querySelector('img').src = story.image;
  chapter.querySelector('.family-route').textContent = story.route;
  chapter.querySelector('.family-title').textContent = story.title;
  chapter.querySelector('.family-description').textContent = story.blurb.replace(/\.$/, '');
  chapter.addEventListener('click', () => {
    selectedFamily = chapter;
    titleScreen.hidden = true;
    bookScreen.hidden = false;
    startStory(story);
  });
  familyList.append(chapter);

  const entry = document.createElement('details');
  entry.className = 'map-family';
  const summary = document.createElement('summary');
  summary.textContent = story.title;
  const description = document.createElement('p');
  description.textContent = formatStats(stats.choices, stats.paths, stats.endings.length);
  const outcomes = document.createElement('ul');
  for (const ending of stats.endings) {
    const item = document.createElement('li');
    item.textContent = `${ending.title} (${ending.paths} ${ending.paths === 1 ? 'path' : 'paths'})`;
    outcomes.append(item);
  }
  entry.append(summary, description, outcomes);
  mapFamilies.append(entry);
}

document.getElementById('map-total').textContent = formatStats(totals.choices, totals.paths, totals.endings);
document.getElementById('show-map').addEventListener('click', () => map.showModal());
document.getElementById('back-to-families').addEventListener('click', () => {
  bookScreen.hidden = true;
  titleScreen.hidden = false;
  selectedFamily.focus();
});

function formatStats(choices, paths, endings) {
  return `${choices} choices · ${paths} playable paths · ${endings} distinct endings`;
}
