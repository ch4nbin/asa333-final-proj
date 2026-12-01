import { getStoryStats } from '../js/story-stats.js';
import { stories } from '../story/index.js';

const total = { choices: 0, paths: 0, endings: 0 };

for (const story of stories) {
  const { choices, paths, endings } = getStoryStats(story);
  console.log(`\n${story.title} · ${choices} choices · ${paths} playable paths · ${endings.length} distinct endings`);
  for (const ending of endings) console.log(`  ${ending.title} · ${ending.paths} path(s)`);
  total.choices += choices;
  total.paths += paths;
  total.endings += endings.length;
}

console.log(`\nTotal · ${total.choices} choices · ${total.paths} playable paths · ${total.endings} distinct endings`);
