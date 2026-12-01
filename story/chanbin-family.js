import { administrativeProcessing, dependentWork, studentVisa } from './sources.js';

export default {
  id: 'chanbin',
  title: 'Chanbin’s Family',
  route: 'South Korea → United States',
  blurb: 'A theology PhD offer takes a family in Seoul to the edge of a big decision.',
  image: 'assets/images/chanbin.jpg',
  imageAlt: 'A South Korean family with two small boys gathers around a letter at their kitchen table.',
  startingMoney: 9800,
  start: 'letter',
  nodes: {
    letter: {
      title: 'The letter from America',
      text: 'One evening in Seoul, Dad opens an email. A U.S. university has offered him a place in its theology PhD program. Three-year-old Chanbin drives a toy bus across the table while his one-year-old brother reaches for it. All four were born in South Korea. Mom, who cares for the boys and has no paid job, sits down with Dad to work out what it would take for everyone to go.',
      choices: [
        { text: 'Ask the university about bringing everyone', to: 'paperwork' },
        { text: 'Plan for Dad to go ahead alone', to: 'apart' },
        { text: 'Ask to defer the offer for a year', to: 'deferred' },
      ],
    },
    paperwork: {
      title: 'Four names on the folder',
      text: 'Dad would apply for an F-1 student visa. Mom and the boys would apply for F-2 visas. The school asks for evidence that the family can pay its expenses. Mom crosses a second paycheck out of the budget. In F-2 status, she would be unable to take paid work in the U.S.',
      choices: [
        { text: 'Use savings for paperwork and applications', to: 'waiting', money: -1800 },
        { text: 'Wait for word on extra university funding', to: 'funding' },
      ],
    },
    funding: {
      title: 'The funding deadline',
      text: 'The department can offer a little more money next year. The university needs an answer Friday, so Mom puts two calendars on the table. On one, Dad leaves this summer. On the other, they all get a year to save.',
      choices: [
        { text: 'Have Dad start the program on his own', to: 'apart' },
        { text: 'Take the extra year to plan together', to: 'deferred' },
      ],
    },
    waiting: {
      title: 'A suitcase that stays open',
      image: 'assets/images/chanbin-wait.jpg',
      imageAlt: 'A little toy bus and folded children’s sweaters wait in an open suitcase.',
      text: 'After the interview, the applications need additional processing. Classes are getting closer, and the family has no date for a decision. Eventually the visas are issued. By then, the cheap flights are gone and the campus family apartments have a waiting list.',
      choices: [
        { text: 'Pay for flights and temporary lodging', to: 'together', money: -7800 },
        { text: 'Ask the university to move the start date', to: 'deferred' },
      ],
    },
    apart: {
      title: 'Two clocks',
      image: 'assets/images/chanbin-wait.jpg',
      imageAlt: 'A little toy bus and folded children’s sweaters wait in an open suitcase.',
      text: 'Dad’s visa is issued in time for orientation. A ticket and a room near campus cost less than moving everyone. Chanbin asks whether Dad will still read to him. Mom sets her phone beside the toy bus and checks what time bedtime will be across the ocean.',
      choices: [
        { text: 'Buy one ticket and keep saving for a reunion', to: 'separated', money: -4200 },
        { text: 'Stay together and ask for more time', to: 'deferred' },
      ],
    },
    together: {
      title: 'Room for four',
      text: 'The boys fall asleep side by side in the temporary apartment. Dad starts class Monday. Mom marks the bus stop, the grocery store, and the library on a folded map. The welcome is real, and so is the cost of settling in on one stipend.',
      ending: {
        takeaway: 'The family made it together. They now have less savings and one stipend to live on.',
        concept: 'Managed mobility',
        explanation: 'The university set the start date, the consulate controlled visa timing, and immigration status limited who could earn a paycheck. The family could absorb the higher price of flights and temporary housing because it had savings. A family with the same admission offer and less money could face a different outcome.',
        sources: [administrativeProcessing, dependentWork, studentVisa],
      },
    },
    separated: {
      title: 'Goodnight from far away',
      text: 'Dad reads a picture book over a video call. In Seoul, Chanbin holds up each page so Dad knows when to turn his copy. School has begun, but the family needs more money and time before they can live under one roof again.',
      ending: {
        takeaway: 'Going ahead alone lowers the immediate cost. The family carries the cost of separation.',
        concept: 'Diaspora and care across borders',
        explanation: 'Dad can move for school while Mom keeps daily life going in Seoul. Separate paperwork and the cost of moving everyone shape who can go together. The bedtime call shows the extra work it takes to care for a family across distance and time zones.',
        sources: [studentVisa, dependentWork],
      },
    },
    deferred: {
      title: 'Another year in Seoul',
      text: 'The university agrees to defer Dad’s start. Mom hangs next year’s calendar. Chanbin draws a bus next to the month Dad might leave, then asks if they can go to the park. For today, that is the trip they can take together.',
      ending: {
        takeaway: 'The family stays together in Seoul. Dad’s education goes on hold for a year.',
        concept: 'Unequal access to mobility',
        explanation: 'A university can offer a place before a family has the resources to use it. Families with more financial support can act sooner and absorb unexpected costs. In this ending, staying together depends on the university giving Dad another year.',
        sources: [studentVisa, dependentWork],
      },
    },
  },
};
