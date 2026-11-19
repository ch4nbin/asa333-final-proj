// Jaden's family: Indian family in the U.S., Dad switching from electronics to
// software engineering while supporting extended family in India.
// Placeholder skeleton only. Real scenes, fees, and outcomes TBD (see docs/story-outline.md).

export default {
  id: 'jaden',
  title: "Jaden's Family",
  blurb: 'A family moves from Los Angeles to Seattle as Dad changes careers while supporting relatives in India.',
  startingMoney: 15000, // TODO: realistic savings figure
  start: 'intro',

  nodes: {
    intro: {
      text: 'TODO: Dad wants to move from electronics into software engineering.',
      choices: [
        { text: 'Take a coding course', to: 'job_search', money: -3000 },
        { text: 'Teach himself at night', to: 'job_search' },
      ],
    },
    job_search: {
      text: "TODO: Job hunting in Seattle. A new job means a new employer handling Dad's visa.",
      choices: [
        { text: 'Send money home to family in India this month', to: 'ending_new_job', money: -1500 },
        { text: 'Save it for the move', to: 'ending_new_job' },
      ],
    },

    ending_new_job: {
      text: 'TODO: Dad lands a software job, but the green card wait continues.',
      ending: { title: 'Still Waiting', type: 'neutral' },
    },
  },
};
