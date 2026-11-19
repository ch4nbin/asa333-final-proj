// Entry point: builds the family select screen and starts the chosen story.

import { stories } from '../story/index.js';
import { startStory } from './engine.js';

const titleScreen = document.getElementById('title-screen');
const bookScreen = document.getElementById('book-screen');
const familyList = document.getElementById('family-list');

for (const story of stories) {
  const card = document.createElement('button');
  card.className = 'family-card';
  card.innerHTML = '<h2></h2><p></p>';
  card.querySelector('h2').textContent = story.title;
  card.querySelector('p').textContent = story.blurb;
  card.addEventListener('click', () => {
    titleScreen.classList.add('hidden');
    bookScreen.classList.remove('hidden');
    startStory(story);
  });
  familyList.append(card);
}
