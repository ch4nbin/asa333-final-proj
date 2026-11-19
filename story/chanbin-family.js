// Chanbin's family: South Korea -> U.S. for Dad's theology PhD.
// Placeholder skeleton only. Real scenes, fees, and outcomes TBD (see docs/story-outline.md).

export default {
  id: 'chanbin',
  title: "Chanbin's Family",
  blurb: 'A family of four leaves South Korea so Dad can study theology in the U.S.',
  startingMoney: 20000, // TODO: realistic savings figure
  start: 'intro',

  nodes: {
    intro: {
      text: 'TODO: Dad receives an acceptance letter to a PhD program in theology.',
      choices: [
        { text: 'Accept the offer', to: 'apply_visa' },
        { text: 'Defer for a year', to: 'ending_stay' },
      ],
    },
    apply_visa: {
      text: 'TODO: Student visa application for Dad, dependent visas for Mom and the boys.',
      choices: [
        { text: 'Pay the application fees', to: 'interview', money: -1000 },
      ],
    },
    interview: {
      text: 'TODO: Visa interview at the U.S. Embassy in Seoul.',
      choices: [
        { text: 'Answer confidently', to: 'ending_arrive' },
        { text: 'Bring extra financial documents', to: 'ending_arrive' },
      ],
    },

    ending_arrive: {
      text: 'TODO: The family lands in the U.S. — but the journey is just starting.',
      ending: { title: 'Arrival', type: 'neutral' },
    },
    ending_stay: {
      text: 'TODO: The family stays in Korea for now.',
      ending: { title: 'Not This Year', type: 'bad' },
    },
  },
};
