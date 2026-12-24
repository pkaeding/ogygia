import type { Thread } from '../types';

const norris = { title: 'Why are there Seven Sisters?', by: 'Ray Norris and Barnaby Norris', url: 'https://arxiv.org/pdf/2101.09170', year: 2021 };
const conv = { title: 'The world’s oldest story?', by: 'Ray Norris, The Conversation', url: 'https://theconversation.com/amp/the-worlds-oldest-story-astronomers-say-global-myths-about-seven-sisters-stars-may-reach-back-100-000-years-151568', year: 2020 };
const critic = { title: 'Origin of the Pleiades story', by: 'Live Science', url: 'https://www.livescience.com/pleiades-constellation-origin-story.html' };
const songline = { title: 'Songlines: Tracking the Seven Sisters', by: 'National Museum of Australia', url: 'https://digital-classroom.nma.gov.au/songlines-tracking-seven-sisters' };
const greek = { title: 'Pleiades', by: 'Theoi Project', url: 'https://www.theoi.com/Nymphe/NymphaiPleiades.html' };
const merope = { title: 'Merope (Pleiad)', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Merope_(Pleiad)' };
const kiowa = { title: 'First Stories: Devils Tower', by: 'National Park Service', url: 'https://www.nps.gov/deto/historyculture/first-stories.htm' };
const nebra = { title: 'The Nebra Sky Disc: decoding a prehistoric vision of the cosmos', by: 'The Past', url: 'https://the-past.com/feature/the-nebra-sky-disc-decoding-a-prehistoric-vision-of-the-cosmos/' };
const pleiades = { title: 'Pleiades', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Pleiades' };
const matariki = { title: 'Matariki', by: 'World History Encyclopedia', url: 'https://www.worldhistory.org/Matariki' };

const thread: Thread = {
  id: 'seven-sisters', title: 'The sister who went missing',
  hook: 'Go out tonight and count the Pleiades. You will get six. Now ask a Greek, or a desert elder in Australia, how many there are. Seven, they say, but one is hiding.',
  intro: [
    'It is a small smudge of stars, easy to cover with a fingertip at arm’s length. People have loved it for as long as we can tell.',
    'In Greece they are seven sisters, chased across the sky by Orion the hunter. In the deserts of Australia they are seven sisters, chased across the sky by a man who is those same stars of Orion.',
    'Those two peoples parted ways a very, very long time ago.',
  ],
  ties: [
    { name: 'The Pleiades, Greece', lat: 37.9364, lon: 22.4, when: 'Known to Homer, 700s BC', what: 'Seven daughters of Atlas. Zeus sets them in the sky to save them from Orion, and he is still chasing them. One is dim, because she hides her face: Merope, who married a mortal, or Electra, mourning for Troy.' },
    { name: 'The Nebra disc, Germany', lat: 51.2831, lon: 11.52, when: 'Buried about 1600 BC', what: 'A bronze plate with a gold Sun or full Moon, a crescent, and a tight cluster of seven gold dots. It is the oldest known picture of actual stars that anyone can hold.' },
    { name: 'Krittika, India', lat: 25.3, lon: 83.0, when: 'From the Vedas on', what: 'The Krittikas nurse the war god Kartikeya. There are six of them. Their seventh, Arundhati, stayed with her husband, and shines somewhere else.' },
    { name: 'Subaru, Japan', lat: 34.6851, lon: 135.8048, when: 'Named in very early texts', what: 'An old name means "six stars". Look at the badge on the car: six. Japan counted what it saw.' },
    { name: 'Kungkarangkalpa, Australia', lat: -26.1, lon: 129.2, when: 'Age unknown; still sung', what: 'The sisters run across three deserts with Wati Nyiru behind them. Every waterhole and rock on the way is part of the song. You can walk it. It is sacred, and much of it is not for outsiders to know.' },
    { name: 'Matariki, Aotearoa New Zealand', lat: -38.68, lon: 176.07, when: 'From the first settlers on', what: 'Their return to the dawn sky in midwinter opens the Māori new year. Some say seven, and some experts count nine.' },
    { name: 'Bear Lodge, Wyoming', lat: 44.5902, lon: -104.7146, when: 'Kiowa tradition', what: 'Seven girls run from bears. The rock they climb on grows and grows, until they are up among the stars. The scratches of the claws are still on the tower.' },
  ],
  cases: {
    contact: [
      { id: 'no-greeks', label: 'against', text: 'Greek or European visitors gave the story to Aboriginal Australians.', why: 'It is woven into law, song and hundreds of places across the desert, in many languages. That does not grow from a sailor’s tale in a century or two.', sources: [songline, conv] },
      { id: 'mediterranean', label: 'debated', text: 'Within Europe and western Asia, the idea of seven was passed from neighbour to neighbour.', why: 'The disc from Nebra shows seven a thousand years before Greek poets wrote the names, and Bronze Age trade tied Germany to the Mediterranean. Seven was also a holy number nearly everywhere there.', sources: [nebra, pleiades] },
    ],
    inheritance: [
      { id: 'hundred-thousand', label: 'speculative', text: 'The Seven Sisters is the oldest story in the world, 100,000 years old, told in Africa before anyone left.', why: 'One star, Pleione, has drifted so close to its bright neighbour that we see them as one. Long ago they stood apart, and a seventh would have been there to count. So the "lost" sister may truly have been seen, and lost.', by: 'Ray Norris and Barnaby Norris', sources: [norris, conv] },
      { id: 'drift-doubt', label: 'debated', text: 'The seventh star really was easier to see 100,000 years ago.', why: 'The stars’ motion has been measured. But a critic says the sum used out-of-date positions, and that the change is smaller than claimed. This can be settled by careful measurement, which is a fine thing in a myth.', sources: [norris, critic] },
      { id: 'orion-chase', label: 'accepted', text: 'In both Greece and Australia, a man made of the stars of Orion chases the sisters for ever.', why: 'Both traditions are well recorded. This is the part of the puzzle that luck finds hardest to explain. Seven stars, sisters, a lost one, and the same bad neighbour.', sources: [greek, songline] },
    ],
    coincidence: [
      { id: 'sky-moves', label: 'accepted', text: 'Orion follows the Pleiades across the sky every night, so any storyteller would see a chase.', why: 'They rise first, and he comes up after them. It explains the chase without any help. It does not explain why they are so often women, or why there should be seven.', sources: [conv] },
      { id: 'eyes-vary', label: 'accepted', text: 'How many you see depends on your eyes and your sky: most people see six, some see more.', why: 'If the count changes from person to person, a story about a sister who comes and goes would almost tell itself.', sources: [pleiades] },
      { id: 'not-all-seven', label: 'accepted', text: 'Plenty of peoples do not say seven at all.', why: 'Japan had six, and Māori experts name nine. The Kiowa story has seven girls but nobody lost. A search that keeps only the matches will always look like magic.', sources: [pleiades, matariki, kiowa] },
      { id: 'merope', label: 'accepted', text: 'The Greeks had several different reasons for the missing sister.', why: 'Shame, grief, a comet’s tail. When a people has many explanations for one fact, the fact usually came first: they were counting six, and had been told seven.', sources: [merope, greek] },
    ],
  },
  weigh: 'We want this one to be true so badly that we do not trust ourselves. The chase explains itself. The number and the lost sister do not, quite. If there is a single story that walked out of Africa with us, this is the one we would put our money on.',
  settle: [
    'Work out the positions of Pleione and Atlas again with the newest star data, and test on real people whether they could tell the two apart.',
    'Look for the story among the peoples of southern and eastern Africa. If it left from there, some of it should have stayed.',
    'Collect every star story on record, including those that do not fit, before counting matches.',
  ],
};
export default thread;
