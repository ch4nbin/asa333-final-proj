import { employerPetition, remittances } from './sources.js';

export default {
  id: 'jaden',
  title: 'Jaden’s Family',
  route: 'Los Angeles → Seattle',
  blurb: 'A career change tests how much one paycheck can support across two countries.',
  image: 'assets/images/jaden.jpg',
  imageAlt: 'Jaden, his younger brother, and their parents unpack in their Seattle apartment, with the Space Needle beyond the window.',
  startingMoney: 9800,
  start: 'boxes',
  nodes: {
    boxes: {
      title: 'Boxes in Seattle',
      text: 'Jaden and his younger brother were both born in Los Angeles. After Jaden turns eight, the family moves to Seattle, where Dad works in electronics. Mom looks after the boys and has no paid job. Every month, part of Dad’s paycheck goes to relatives in India. On their first rainy night, Dad sets his laptop on a moving box and looks up how to become a software engineer.',
      choices: [
        { text: 'Pay for an evening coding course', to: 'call', money: -2800 },
        { text: 'Study at home while keeping the electronics job', to: 'call' },
      ],
    },
    call: {
      title: 'The call from India',
      text: 'Dad finishes a small coding project and starts applying. Then a call comes from India. A relative has an unexpected medical bill. Mom opens the household notebook. Sending the full amount would mean dipping into the money they set aside for a gap between paychecks.',
      choices: [
        { text: 'Send the full amount from savings', to: 'offer', money: -2200 },
        { text: 'Send part now and arrange help with relatives', to: 'offer', money: -900 },
      ],
    },
    offer: {
      title: 'The question after the interview',
      image: 'assets/images/jaden-offer.jpg',
      imageAlt: 'A laptop and a pencil drawing of the Space Needle sit on a kitchen table.',
      text: 'A software company likes Dad’s project but says it cannot handle visa sponsorship. Dad is in H-1B status in this story, and a new employer would need to file a petition for the role. A second company can handle the paperwork, but its start date is uncertain. Dad’s current employer has an internal training program.',
      choices: [
        { text: 'Pursue the company that can file the petition', to: 'gap' },
        { text: 'Apply to the internal training program', to: 'bridge' },
        { text: 'Keep the electronics job for now', to: 'pause' },
      ],
    },
    gap: {
      title: 'The moving start date',
      image: 'assets/images/jaden-offer.jpg',
      imageAlt: 'A laptop and a pencil drawing of the Space Needle sit on a kitchen table.',
      text: 'The company moves the start date while its team gets the paperwork in order. Dad’s electronics job is still there, but balancing its hours with the new company’s preparation is getting harder. The family needs a cushion for rent, childcare, and another transfer to India if the transition takes longer than expected.',
      choices: [
        { text: 'Set aside a cushion and wait for the new role', to: 'switch', money: -5000, requires: { money: 5000 } },
        { text: 'Keep the current paycheck and step back from the offer', to: 'pause' },
      ],
    },
    bridge: {
      title: 'One step closer',
      text: 'Dad keeps his electronics job and joins a training program at the company. The software team invites him to show them a tool he built. Jaden helps him rehearse at the kitchen table. The family still sends money to India, and the career change Dad hoped would take months may take years.',
      ending: {
        takeaway: 'Training helps Dad build skills while keeping the paycheck his family depends on.',
        concept: 'Managed mobility in the labor market',
        explanation: 'Dad’s ability to put his skills to work depends partly on which employers will handle immigration paperwork. The internal program offers a way to learn while he keeps his existing job. Workers without access to training or a willing employer have fewer options.',
        sources: [employerPetition, remittances],
      },
    },
    switch: {
      title: 'A different first day',
      text: 'The company completes the immigration steps needed for Dad to start. As he packs his lunch, Jaden slides a drawing of the Space Needle into his bag. The family has a smaller cushion and a different job, with immigration paperwork still part of its future.',
      ending: {
        takeaway: 'Dad gets the software job after the family sets aside enough money to wait.',
        concept: 'Unequal access to job mobility',
        explanation: 'A willing employer handled the petition, and savings gave the family room to absorb an uncertain start date. Another family with the same skills and job offer might have to stop at that point if rent, childcare, or money sent home left less room to wait.',
        sources: [employerPetition, remittances],
      },
    },
    pause: {
      title: 'The steady paycheck',
      text: 'Dad puts the coding project in a folder marked “Next.” The electronics job keeps rent paid and the transfers going. On Sunday, he and Jaden sit down to fix a bug together. Dad still wants to switch careers, but this offer came at a time the family could not afford to take it.',
      ending: {
        takeaway: 'The family keeps its income steady, and Dad puts the career change on hold.',
        concept: 'Diaspora and family obligations',
        explanation: 'Dad’s paycheck supports people in Seattle and relatives in India. Money sent across borders is called a remittance. An uncertain start date can put both households under pressure, so keeping the current job is one way to protect people who rely on that income.',
        sources: [remittances, employerPetition],
      },
    },
  },
};
