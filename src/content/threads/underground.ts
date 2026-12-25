import type { Thread } from '../types';

const bruniquel = { title: 'Early Neanderthal constructions deep in Bruniquel Cave in southwestern France', by: 'Jacques Jaubert and others, Nature 534', url: 'https://www.doi.org/10.1038/NATURE18291', year: 2016 };
const rings = { title: 'Mysterious cave rings show Neanderthals liked to build', by: 'NPR', url: 'https://www.npr.org/sections/thetwo-way/2016/05/26/479505786/mysterious-cave-rings-show-neanderthals-liked-to-build', year: 2016 };
const thinAir = { title: 'Hypoxia in Paleolithic decorated caves', by: 'Yafit Kedar, Gil Kedar and Ran Barkai, Time and Mind 14', url: 'https://informahealthcare.com/doi/full/10.1080/1751696X.2021.1903177', year: 2021 };
const ustinova = { title: 'Caves and the Ancient Greek Mind: Descending Underground in the Search for Ultimate Truth', by: 'Yulia Ustinova, reviewed in the Bryn Mawr Classical Review', url: 'https://bmcr.brynmawr.edu/?p=26641', year: 2009 };
const balamku = { title: 'Maya ritual cave “untouched” for 1,000 years stuns archaeologists', by: 'National Geographic', url: 'https://www.nationalgeographic.com/culture/2019/03/maya-ritual-balamku-cave-stuns-archaeologists/', year: 2019 };
const balankanche = { title: 'Worship in Balamcanché', by: 'INAH, Mexico', url: 'https://lugares.inah.gob.mx/en/node/5390' };
const sipapu = { title: 'Sipapu', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Sipapu' };
const hopi = { title: 'How the Hopi Indians Reached Their World', by: 'World History Encyclopedia', url: 'https://www.worldhistory.org/article/2624/how-the-hopi-indians-reached-their-world' };
const taube = { title: 'The Teotihuacan Cave of Origin', by: 'Karl Taube', url: 'https://www.latinamericanstudies.org/teotihuacan/Teotihuacan-cave.pdf' };
const barabar = { title: 'Barabar Caves', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Barabar_Caves' };
const vendidad = { title: 'Vendidad, Fargard 2', by: 'translated by James Darmesteter', url: 'https://www.avesta.org/vendidad/vd2sbe.htm', year: 1880 };

const thread: Thread = {
  id: 'underground', title: 'Into the rock',
  hook: 'Somebody walked 336 metres into a black cave, broke up the stone that grew there, and built rings with it. That was 176,000 years ago, and it was not one of us.',
  intro: [
    'It is dark down there. It is damp, you can see nothing, and you may not get out. Every sensible animal stays near the door.',
    'And people keep going in. They paint there, bury there, pray there, hide there. When they have no cave they cut one, chip by chip, in solid rock. They do it in Malta, in Mexico, in India, in Türkiye.',
    'What is it that we want down there?',
  ],
  ties: [
    { name: 'Bruniquel Cave, France', lat: 44.07, lon: 1.67, when: 'About 176,500 years ago', what: 'Two rings and some heaps, made from nearly 400 pieces of broken stalagmite, with marks of fire. No daylight reaches them. The only people known in Europe then were Neanderthals.' },
    { name: 'Karahan Tepe, Türkiye', lat: 37.0922, lon: 39.3036, when: 'About 9400 BC', place: 'karahan-tepe', what: 'A pit cut down into the hill, a crowd of pillars left standing in it, and one stone head that leans from the wall to watch you come in.' },
    { name: 'Ħal Saflieni, Malta', lat: 35.8697, lon: 14.5069, when: 'About 4000 to 2500 BC', place: 'hal-saflieni', what: 'Three storeys of rooms for the dead, carved to look like a temple that stands in the open air. In one of them a low voice fills the whole rock.' },
    { name: 'Newgrange, Ireland', lat: 53.6947, lon: -6.4755, when: 'About 3200 BC', place: 'newgrange', what: 'There was no cave, so they built one: a hill of stone with a room at its heart, and one slot that lets in the Sun at midwinter.' },
    { name: 'Barabar, India', lat: 25.005, lon: 85.063, when: 'About 257 to 231 BC', place: 'barabar', what: 'The oldest known rooms cut from rock in India. The granite inside is polished like glass, and a spoken word rings on and on. Emperor Ashoka gave some of them to wandering holy men.' },
    { name: 'Longyou, China', lat: 29.0616, lon: 119.184, when: 'Perhaps 200 BC, perhaps AD 1000', place: 'longyou', what: 'Two dozen halls under a low green hill, cut all over in the same slanting strokes. They filled with water, and people washed clothes in the skylights. In 1992 four neighbours pumped one out.' },
    { name: 'Teotihuacan, Mexico', lat: 19.6925, lon: -98.8438, when: 'About AD 100 to 250', place: 'teotihuacan', what: 'A tunnel runs under the Feathered Serpent, its walls dusted with glittering pyrite, with pools of mercury near the end. Another runs under the Pyramid of the Sun.' },
    { name: 'The Kailasa, Ellora', lat: 20.0239, lon: 75.1792, when: 'From about AD 756', place: 'kailasa', what: 'Here the rock is not entered but taken away, until a mountain stands in the hole. In its middle is a small dark room.' },
    { name: 'Balamku, Chichén Itzá', lat: 20.6829, lon: -88.5686, when: 'About AD 1000', place: 'chichen-itza', what: 'People crawled on their bellies through this cave to leave incense burners with the face of the rain god. Farmers found it in 1966, and it was sealed up again. In 2018 Guillermo de Anda and his team crawled in.' },
    { name: 'Lalibela, Ethiopia', lat: 12.0317, lon: 39.0411, when: 'About AD 1200, some perhaps older', place: 'lalibela', what: 'Eleven churches stand below the ground, each cut in one piece from red rock. You walk down a trench to reach the door. People still pray in them.' },
    { name: 'Derinkuyu, Türkiye', lat: 38.3735, lon: 34.7345, when: 'Perhaps 800 BC. In use until 1923', place: 'derinkuyu', what: 'A town turned upside down, with stables, kitchens, a church, and stone doors that roll shut from the inside.' },
    { name: 'Mesa Verde, Colorado', lat: 37.1838, lon: -108.4887, when: 'About AD 1200', what: 'In the floor of the round rooms is a small hole, a sipapu. It recalls the place where the first people climbed up into this world. For the Hopi and other Pueblo peoples, this is living religion.' },
    { name: 'Dendera, Egypt', lat: 26.1418, lon: 32.6702, when: 'About 50 BC', place: 'dendera', what: 'Narrow crypts inside the walls and under the floor, entered through a slab. The holy images slept there, and on New Year’s day one of them was carried up into the Sun.' },
    { name: 'The Osireion, Egypt', lat: 26.1842, lon: 31.9187, when: 'About 1280 BC, or older', place: 'osireion', what: 'An island of stone in a ring of dark water, thirteen metres below the desert. It seems to be the first morning of the world, built where the Sun could not reach it.' },
  ],
  cases: {
    contact: [
      { id: 'taught-to-cut', label: 'debated', text: 'India learned to cut rooms in rock from Persia, whose kings lay in cliff tombs.', why: 'The polish at Barabar looks Persian, and the date falls just after Alexander broke the Persian empire and set its craftsmen loose. But the doorway copies an Indian house of wood. A home-grown craft is possible too.', sources: [barabar] },
      { id: 'mexico-caves', label: 'accepted', text: 'Within Mexico and its neighbours, people shared one idea of the cave: a mouth of the earth, where rain and ancestors come from.', why: 'Tales of seven caves of origin are told by the Aztecs and by the Maya. Karl Taube follows the idea back to Teotihuacan, and north to the Pueblo peoples. How it travelled that far is less clear.', by: 'Karl Taube', sources: [taube, balankanche, balamku] },
      { id: 'one-school', label: 'speculative', text: 'One lost school of rock-cutters taught Malta, Türkiye, India and Mexico.', why: 'It would explain why the works look alike in photographs. But they are thousands of years apart, in rocks from soft tuff to hard basalt, and the tools and plans differ. Close up, each has local pictures on its walls.', sources: [barabar] },
    ],
    inheritance: [
      { id: 'older-than-us', label: 'measured', text: 'People were building deep underground at least 176,500 years ago.', why: 'New stone has grown over the breaks at Bruniquel, and it can be dated. Fire marks, and pieces sorted by size, point to people. A few have blamed cave bears. What the rings were for, nobody can say.', by: 'Jacques Jaubert and others', sources: [bruniquel, rings] },
      { id: 'came-from-below', label: 'debated', text: 'The story that the first people climbed out of the earth is very old, and came into America with its first settlers.', why: 'It is told by the Hopi and by the Aztecs. A story so widely spread could be ancient. It could also have passed from neighbour to neighbour, or come to mind wherever people live beside caves.', sources: [hopi, sipapu, taube] },
      { id: 'winter-shelter', label: 'speculative', text: 'We go down because we remember a time when the surface was deadly.', why: 'In a Persian tale Yima is told to make a sealed enclosure before a terrible winter, and Graham Hancock links it to a cataclysm at the end of the ice age. No shelter from that time has been found under any of these places.', by: 'Graham Hancock and others', sources: [vendidad] },
    ],
    coincidence: [
      { id: 'dark-mind', label: 'debated', text: 'The deep dark itself changes the mind, so people everywhere found gods in it.', why: 'With nothing to see or hear, a brain begins to make its own sights. Yulia Ustinova uses this to explain Greek oracles in caves. Reviewers liked the evidence she gathered, and some doubted that brain science can speak for the ancient dead.', by: 'Yulia Ustinova', sources: [ustinova] },
      { id: 'thin-air', label: 'speculative', text: 'Ice age painters chose deep caves because their torches used up the oxygen, and the thin air brought visions.', why: 'A computer model says that torches in a narrow passage could do it quite soon. It was not measured in the painted caves themselves, and we cannot ask why the painters went in.', by: 'Yafit Kedar, Gil Kedar and Ran Barkai', sources: [thinAir] },
      { id: 'good-larder', label: 'accepted', text: 'Often the reason is plain: soft rock is easy to cut, and a room in it stays cool in summer and mild in winter.', why: 'Derinkuyu is dug in tuff that iron cuts with ease. Its stables and stores need no gods to explain them. Nor would anybody cut granite, basalt or a painted tomb only to keep the onions cool.', sources: [{ title: 'Derinkuyu underground city', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Derinkuyu_underground_city' }] },
    ],
  },
  weigh: 'We do not see one teacher here, because the works are too far apart in time and too different in the hand. We see one animal, which has gone into the dark on purpose for longer than there have been people like us. The rings at Bruniquel are the strangest thing on this list. Whatever we want down there, Neanderthals may have wanted it too.',
  settle: [
    'Look for more rings like those at Bruniquel, past the point where cavers usually turn back. A second set would show that the first was no whim.',
    'Measure the air in real painted caves with torches lit, as the team that made the model hopes to do.',
    'Date the first cuts at Derinkuyu, from soil trapped behind its oldest walls.',
  ],
};
export default thread;
