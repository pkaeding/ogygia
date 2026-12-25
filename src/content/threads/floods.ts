import type { Thread } from '../types';

const livius = { title: 'The Great Flood: the Epic of Ziusudra', by: 'Livius', url: 'https://www.livius.org/articles/misc/great-flood/flood2/' };
const liviusGreek = { title: 'The Great Flood: Deucalion and other Greek accounts', by: 'Livius', url: 'https://www.livius.org/articles/misc/great-flood/flood4/' };
const ark = { title: 'New evidence suggests Noah’s Ark may have been round', by: 'PBS NewsHour, on Irving Finkel’s Ark Tablet', url: 'https://www.pbs.org/newshour/world/new-evidence-suggests-noahs-ark-may-have-been-round' };
const manu = { title: 'Satapatha Brahmana: the flood and the fish', by: 'Translated by Julius Eggeling', url: 'https://sacred-texts.com/hin/sbr/sbe12/sbe1234.htm' };
const nunn = { title: 'Aboriginal memories of inundation of the Australian coast dating from more than 7000 years ago', by: 'Patrick Nunn and Nicholas Reid', url: 'https://rune.une.edu.au/web/handle/1959.11/22097', year: 2016 };
const sciNews = { title: 'Handed-down tales tell of ancient sea level rise', by: 'Science News', url: 'https://www.sciencenews.org/article/handed-down-tales-tell-ancient-sea-level-rise' };
const wu = { title: 'China’s legendary flood may have been real', by: 'National Geographic, on Wu Qinglong and others', url: 'https://nationalgeographic.com/science/article/china-yellow-river-great-flood-xia-dynasty-yu', year: 2016 };
const wuNo = { title: 'Comment on “Outburst flood at 1920 BCE supports historicity of China’s Great Flood and the Xia dynasty”', by: 'Science', url: 'https://ui.adsabs.harvard.edu/abs/2017Sci...355Q1382W', year: 2017 };
const beckwith = { title: 'Hawaiian Mythology: Era of Overturning', by: 'Martha Beckwith', url: 'https://sacred-texts.com/pac/hm/hm24.htm', year: 1940 };
const witzel = { title: 'Comparative mythology papers', by: 'Michael Witzel, Harvard', url: 'https://sites.harvard.edu/witzel/files/2022/05/Comp_Myth.pdf' };
const witzelNo = { title: 'Review of The Origins of the World’s Mythologies', by: 'Journal of Folklore Research Reviews', url: 'https://scholarworks.iu.edu/journals/index.php/jfrr/article/view/38998' };
const whoi = { title: 'Noah’s Not-so-big Flood', by: 'Woods Hole Oceanographic Institution', url: 'https://www.whoi.edu/oceanus/feature/noahs-not-so-big-flood' };
const pulse = { title: 'A reconciled solution of Meltwater Pulse 1A sources using sea-level fingerprinting', by: 'Yucheng Lin and others, Nature Communications', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8016857', year: 2021 };
const hancock = { title: 'Magicians of the Gods', by: 'Graham Hancock', url: 'https://us.macmillan.com/books/9781466846067', year: 2015 };

const thread: Thread = {
  id: 'floods', title: 'The water that remembers',
  hook: 'A god whispers a warning through a reed wall. A tiny fish asks to be saved, and promises to return the favour. And off Australia, old people point to the sea and say: we used to walk there.',
  intro: [
    'Almost everywhere you go, somebody will tell you that the world was drowned once, and that a few people lived.',
    'Here is the part that gives us goosebumps. It was. Between about 20,000 and 6,000 years ago the ocean climbed more than 120 metres. It swallowed land the size of whole countries, and people were living on it.',
    'So which of these stories are borrowed, which are made up, and which are memory?',
  ],
  ties: [
    { name: 'Deucalion and Pyrrha, Greece', lat: 38.5357, lon: 22.6217, when: 'First told in writing in the 400s BC', what: 'Zeus drowns the wicked. A man and a woman float in a chest until it touches Parnassus. They throw stones over their shoulders, and the stones become people.' },
    { name: 'Ziusudra, Iraq', lat: 31.7772, lon: 45.5097, when: 'Tablets from about 1700 BC', what: 'The king of Shuruppak hears of the flood through a wall and builds a great boat. In later versions he is Atrahasis, then Utnapishtim, who tells the story to Gilgamesh. One tablet gives building plans: the boat is round.' },
    { name: 'Manu and the fish, India', lat: 31.1, lon: 77.2, when: 'Written before about 500 BC', what: 'Manu finds a little fish in his washing water and keeps it safe until it is huge. When the flood comes it tows his ship, tied to its horn, to a mountain in the north.' },
    { name: 'Gun and Yu, China', lat: 35.83, lon: 102.85, when: 'Set about 2000 BC', what: 'No ark here. Gun tries to dam the flood and fails. His son Yu digs channels for it instead, working for thirteen years and passing his own door without going in. He tames the rivers and founds a dynasty.' },
    { name: 'Port Phillip Bay, Australia', lat: -38.1, lon: 144.87, when: 'Perhaps 7,000 or more years old', what: 'The people of Melbourne’s bay said it was once dry ground where they hunted kangaroo. It was. Twenty other places round the coast have stories like it.' },
    { name: 'Nuʻu, Hawaiʻi', lat: 19.8207, lon: -155.4681, when: 'Written down in the 1800s', what: 'Nuʻu rides out the sea in a house on a great canoe, and comes to rest on Mauna Kea. He thanks the Moon by mistake.' },
    { name: 'Unu Pachakuti, the Andes', lat: -15.84, lon: -69.33, when: 'Written down after 1532', what: 'Viracocha is displeased with his first people and sends the water that turns the world over. In one telling, a man and a woman live through it in a box.' },
    { name: 'Mohenjo-daro, Pakistan', lat: 27.3274, lon: 68.1395, when: 'About 2500 to 1900 BC', place: 'mohenjo-daro', what: 'No story has come down to us from here, or none that we can read. But the city raised itself on brick platforms again and again to stay above its river, and its ships knew the way to the land of Ziusudra.' },
  ],
  cases: {
    contact: [
      { id: 'one-tablet', label: 'accepted', text: 'The floods of Iraq, the Bible and probably Greece are one story, handed on.', why: 'The birds sent out to look for land, the mountain, the offering afterwards: the matches between Gilgamesh and Genesis are far too close for luck. Greece is a step further off, but most scholars look east for it too.', sources: [livius, liviusGreek] },
      { id: 'manu-travel', label: 'debated', text: 'Manu’s flood came to India from Iraq along the trade roads.', why: 'The two lands traded by sea before 2000 BC, and both stories have a warning, a ship and a mountain. The helpful fish with the horn is all India’s own. No early text shows the hand-over.', sources: [manu, livius] },
      { id: 'missionary-floods', label: 'accepted', text: 'Some flood stories grew more like the Bible after missionaries arrived.', why: 'Martha Beckwith found Nuʻu’s tale had been drawn towards Noah’s. She also thought there was older Hawaiian material under it. It is a warning for all of us who love a match: ask who wrote it down, and when.', by: 'Martha Beckwith', sources: [beckwith] },
    ],
    inheritance: [
      { id: 'australian-memory', label: 'debated', text: 'Aboriginal Australians have carried true memories of the rising sea for more than 7,000 years, perhaps over 10,000.', why: 'In 21 places, stories tell of drowned coast that really was dry land, with the right islands joined up. Doubters say people could guess it from the shape of the bay, and Port Phillip may have dried out again much later.', by: 'Patrick Nunn and Nicholas Reid', sources: [nunn, sciNews] },
      { id: 'ice-age-flood', label: 'speculative', text: 'The world’s flood stories remember the end of the ice age, when the sea came for the coasts.', why: 'The drowning was real, and at times people would have seen it happen within a life. But the sea rose over centuries, while the stories speak of days. A memory might squeeze the one into the other. It might not.', by: 'Graham Hancock', sources: [hancock, pulse] },
      { id: 'first-story', label: 'speculative', text: 'The flood belongs to a set of stories told before people left Africa.', why: 'Michael Witzel compared myths in thousands and thinks the flood is among the oldest layers. Reviewers say the net was cast so wide that it was bound to catch something.', by: 'Michael Witzel', sources: [witzel, witzelNo] },
    ],
    coincidence: [
      { id: 'yu-dam', label: 'debated', text: 'Yu’s flood was real: about 1920 BC a landslide lake burst and poured down the Yellow River.', why: 'The dam and its lake are there to see in Jishi Gorge, and the date comes from people killed by the earthquake that began it. Other geologists dispute the size of the flood and how far downstream it was felt.', by: 'Wu Qinglong and others', sources: [wu, wuNo] },
      { id: 'black-sea', label: 'debated', text: 'About 7,600 years ago the Mediterranean broke through and drowned the shores of the Black Sea.', why: 'William Ryan and Walter Pitman argued for a sudden, enormous flood. Later cores suggest the water rose by only 5 to 10 metres. Still enough to lose a village.', by: 'William Ryan and Walter Pitman', sources: [whoi] },
      { id: 'pulse', label: 'measured', text: 'About 14,600 years ago the sea rose by some 18 metres in roughly 500 years.', why: 'It shows in drowned coral reefs far apart. That is as much as four centimetres a year, year after year. On a flat coast your grandmother’s camp would be under the waves.', sources: [pulse] },
      { id: 'round-ark', label: 'measured', text: 'A tablet nearly 4,000 years old gives plans for a round ark of 3,600 square metres, with animals going in "two by two".', why: 'Irving Finkel of the British Museum read it. Round boats made of rope and tar were still in use on Iraq’s rivers in the last century. The size is storyteller’s arithmetic.', by: 'Irving Finkel', sources: [ark] },
      { id: 'rivers-flood', label: 'accepted', text: 'Many flood stories need no great event at all: people live by rivers, and rivers flood.', why: 'Every farming valley has seen its whole world turn to water once in a lifetime. A bad enough flood is the end of the world for those in it.', sources: [livius] },
    ],
  },
  weigh: 'There was no one flood, and no single story. But we do think that somewhere among them there are real memories of the ice age sea, and that Australia has the best claim. If a story can stay true for four hundred generations, a great deal of what we have filed under "myth" deserves a second hearing.',
  settle: [
    'Map the drowned hunting grounds named in the Australian stories. A camp, found where a story says it was, would be hard to argue with.',
    'Core Port Phillip Bay again, to learn when it was last dry.',
    'Look for flood stories recorded before any missionary came near, and weigh those first.',
  ],
};
export default thread;
