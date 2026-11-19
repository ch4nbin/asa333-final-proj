# Paths to America (working title)

A short choose-your-own-adventure game for ASA 333's Public Scholarship Project.
Players follow one of two immigrant families through the U.S. immigration process
and see how complicated, expensive, and unequal it can be.

- **Chanbin's family** — South Korean. Dad is applying to a U.S. PhD program in theology;
  mom is not employed; two sons (3 and 1), all born in South Korea.
- **Jaden's family** — Indian. Dad is employed and switching careers from electronics to
  software engineering while supporting extended family in India; mom is not employed;
  both kids were born in Los Angeles, and the family moved to Seattle after the older son turned 8.

Inspiration: [chooseyourstory.com](https://chooseyourstory.com/) and the
*Choose Your Own Adventure* book series. Visual goal: a 3D picture-book look.

## Running it

No build step. Because the game uses ES modules, open it through a local server
(not by double-clicking `index.html`):

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

To count choices, endings, and paths (required for the project):

```sh
node tools/analyze-story.mjs
```

## Project layout

```
index.html              Page shell: title screen, family select, story "book"
css/style.css           Picture-book styling (3D page look lives here)
js/main.js              Entry point: wires up the title screen and family select
js/engine.js            Story engine: renders a node, applies choice effects, handles endings
js/state.js             Game state: current node, money, flags, history
story/index.js          Registry of playable families
story/chanbin-family.js Chanbin's family story graph
story/jaden-family.js   Jaden's family story graph
tools/analyze-story.mjs Counts choices / endings / distinct paths per story
docs/story-outline.md   Research notes + plot outline for each family
assets/images/          Illustrations for each scene
assets/audio/           Optional music / sound effects
```

## How a story is written

Each family is one file that exports a graph of **nodes**. A node is either a
scene with choices or an ending.

```js
nodes: {
  intro: {
    text: 'Scene text shown on the page.',
    image: 'assets/images/chanbin/intro.png', // optional
    choices: [
      { text: 'Pay the visa fee', to: 'visa_interview', money: -185 },
      { text: 'Wait another year', to: 'wait', flags: { delayed: true } },
      // only shown if the player can afford it / has a flag
      { text: 'Hire a lawyer', to: 'lawyer', requires: { money: 3000 } },
    ],
  },
  ending_denied: {
    text: 'The visa is denied...',
    ending: { title: 'Denied at the Window', type: 'bad' },
  },
}
```

- `money` on a choice is added to the family's savings (negative = cost).
- `flags` remember earlier decisions; `requires` can check `money` or `flags`.
- An ending node has `ending` instead of `choices`.

## Next steps

- [ ] Research the real processes and fees (see `docs/story-outline.md`)
- [ ] Outline both branching stories on paper first
- [ ] Fill in the story files
- [ ] Decide on the art approach for the 3D picture-book look
- [ ] Add illustrations
- [ ] Run the analyzer and put the numbers in our presentation
