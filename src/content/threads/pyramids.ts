import type { Thread } from '../types';

const wiki = (title: string, url: string) => ({ title, by: 'Wikipedia', url });
const djoser = { title: 'The first true pyramids', by: 'Encyclopedia.com', url: 'https://www.encyclopedia.com/humanities/culture-magazines/first-true-pyramids' };
const meroe = { title: 'The Nubian kingdom and its pyramids', by: 'National Geographic', url: 'https://www.nationalgeographic.com/history/history-magazine/article/ancient-egypt-nubian-kingdom-pyramids-sudan' };
const accoddi = { title: 'An ancient ziggurat in Sardinia', by: 'Atlas Obscura', url: 'https://www.atlasobscura.com/articles/ancient-european-ziggurat-sardinia' };
const cholula = wiki('Great Pyramid of Cholula', 'https://en.wikipedia.org/wiki/Tlachihualtepetl');
const sun = { title: 'Teotihuacan: Pyramids of the Sun and the Moon', by: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/essays/teotihuacan-pyramids-of-the-sun-and-the-moon' };
const gunung = { title: 'Gunung Padang paper retracted', by: 'Artnet News', url: 'https://news.artnet.com/art-world/gunung-padang-paper-retracted-2455578', year: 2024 };
const gunung2 = { title: 'Paper claiming world’s oldest pyramid retracted over error', by: 'Times Higher Education', url: 'https://www.timeshighereducation.com/news/paper-claiming-worlds-oldest-pyramid-retracted-over-error', year: 2024 };
const caral = { title: 'First City in the New World?', by: 'Smithsonian Magazine', url: 'https://www.smithsonianmag.com/history/first-city-in-the-new-world-66643778/' };
const poverty = { title: 'Poverty Point', by: 'National Park Service', url: 'https://www.nps.gov/articles/povertypoint.htm' };
const ur = { title: 'Ur: the Ziggurat', by: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/essays/ur-the-ziggurat' };
const hancock = { title: 'Fingerprints of the Gods', by: 'Graham Hancock', url: 'https://archive.org/details/fingerprintsofthegodsbygrahamhancock', year: 1995 };

const thread: Thread = {
  id: 'pyramids', title: 'Everybody builds a mountain',
  hook: 'Egypt, Iraq, Peru, Mexico, Sudan, Java, Louisiana, Sardinia. People who had never heard of each other all looked at a flat place and thought: this needs a mountain.',
  intro: [
    'A pyramid is a very odd thing to make. You cannot live in it. It keeps nothing dry. It eats the work of thousands of people, and at the end you have a hill.',
    'And yet it may be the most popular big idea in the ancient world. The dates run from before 3000 BC to the edge of our own time.',
    'One idea that travelled, or one that keeps being born?',
  ],
  ties: [
    { name: 'Monte d’Accoddi, Sardinia', lat: 40.7908, lon: 8.4489, when: '3000s BC', what: 'A flat-topped mound with a long ramp, alone in a field. Nothing else like it is known in western Europe. People visiting for the first time tend to say "Iraq?", and nobody has a good answer.' },
    { name: 'Giza, Egypt', lat: 29.9792, lon: 31.1342, when: 'About 2560 BC', place: 'giza', what: 'The Great Pyramid stood 146 metres high. No building beat it for some 3,800 years. The first stone pyramid of all had been finished barely a hundred years before.' },
    { name: 'Meroë, Sudan', lat: 16.9383, lon: 33.7492, when: 'About 300 BC to AD 350', what: 'Steep, sharp and close together, like teeth. The kings and queens of Kush built more pyramids than Egypt ever did.' },
    { name: 'Ur, Iraq', lat: 30.9627, lon: 46.1031, when: 'About 2100 BC', what: 'A mountain of mud brick with three great stairs, made so that the Moon god would have somewhere to step down.' },
    { name: 'Gunung Padang, Java', lat: -6.9944, lon: 107.0564, when: 'Terraces about 2,000 years old; the core is argued over', place: 'gunung-padang', what: 'Five stone terraces crown a steep hill of natural volcanic columns. A team claimed in 2023 that the hill itself had been shaped by people more than 16,000 years ago.' },
    { name: 'Poverty Point, Louisiana', lat: 32.6369, lon: -91.4072, when: 'About 1700 to 1100 BC', place: 'poverty-point', what: 'Fishers and hunters, with no farms and no kings that we know of, heaped up a mound over 20 metres high. The soil shows no sign of rain between the layers. It may have gone up in under three months.' },
    { name: 'La Venta, Mexico', lat: 18.1042, lon: -94.0407, when: 'About 900 to 400 BC', place: 'la-venta', what: 'A mountain of clay about 30 metres high, in a swamp with no hills and no stone. In the 1960s an instrument picked up something odd inside, near the top. Nobody has dug to see.' },
    { name: 'Teotihuacan, Mexico', lat: 19.6925, lon: -98.8438, when: 'About AD 200', place: 'teotihuacan', what: 'The Pyramid of the Sun is about 225 metres along each side, almost the same as the Great Pyramid, and half as tall. A tunnel runs under it to a chamber near the centre.' },
    { name: 'Cholula, Mexico', lat: 19.0575, lon: -98.3019, when: 'About 300 BC to AD 800 or later', what: 'The biggest pyramid on Earth by volume is a grassy hill with a church on top. It was built over and over, each one swallowing the last, for about a thousand years.' },
    { name: 'Caral, Peru', lat: -10.8932, lon: -77.5203, when: 'About 2600 BC', what: 'Stepped temples rose here in the same centuries as Egypt’s first pyramids. The builders carried rock in bags of woven reed, and left the bags inside.' },
  ],
  cases: {
    contact: [
      { id: 'kush', label: 'accepted', text: 'The pyramids of Sudan were inspired by those of Egypt.', why: 'Kings of Kush ruled Egypt for a while, about 700 BC, and went home with the idea. They made it their own: smaller, steeper and far more numerous.', sources: [meroe] },
      { id: 'sardinia', label: 'speculative', text: 'Somebody who had seen the temple mounds of Mesopotamia built Monte d’Accoddi.', why: 'The likeness is startling and the dates can be made to touch. No object from Iraq has been found there, and the first mound may be older than the great ziggurats it is supposed to copy.', sources: [accoddi, wiki('Monte d’Accoddi', 'https://en.wikipedia.org/wiki/Monte_d%27Accoddi')] },
      { id: 'egypt-mexico', label: 'against', text: 'Egyptians taught the peoples of Mexico to build pyramids.', why: 'Egypt had stopped building big ones more than 1,500 years before Teotihuacan. The purposes differ too: mostly tombs in one place, mostly temple platforms in the other. No Egyptian object has turned up in a proper dig in Mexico.', sources: [djoser, sun] },
    ],
    inheritance: [
      { id: 'padang-old', label: 'against', text: 'Gunung Padang is a pyramid built during the ice age, 16,000 to 27,000 years ago.', why: 'The dated soil is really that old, but there was nothing to show that people had touched it. The journal withdrew the paper in 2024 for that reason. The authors stand by it. The terraces on top are real, and lovely.', by: 'Danny Hilman Natawidjaja and others', sources: [gunung, gunung2] },
      { id: 'primal-mound', label: 'speculative', text: 'All pyramids recall the same first hill, rising from the waters of a drowned world.', why: 'Egyptians did tell of a mound that rose from the flood at the beginning, and Mexican pyramids are mountains with water below. It is a poetic match. To make it history we would need a common ancestor, and there is none in the ground.', by: 'Graham Hancock and others', sources: [hancock, sun] },
    ],
    coincidence: [
      { id: 'gravity', label: 'accepted', text: 'If you want to build very high without steel, a pyramid is the only shape that will stay up.', why: 'A heap finds its own slope. Wide below and narrow above is what gravity allows. This explains the shape very well. It does not explain the wish.', sources: [djoser] },
      { id: 'trial-error', label: 'accepted', text: 'Egypt learned the hard way: we can see the failures.', why: 'Djoser’s has steps. The one at Meidum lost its casing. The Bent Pyramid starts at about 54 degrees and changes its mind to 43. The Red Pyramid gets it right. A people handed a finished plan does not need to practise in public.', sources: [djoser] },
      { id: 'cholula-volume', label: 'measured', text: 'The largest pyramid in the world is at Cholula in Mexico, not in Egypt.', why: 'By volume it beats the Great Pyramid, on a base of about 300 by 315 metres. It is only 25 metres high, so nobody notices until they have climbed it.', sources: [cholula] },
      { id: 'caral-twin', label: 'measured', text: 'Peru and Egypt began building monumental mounds within a few centuries of each other.', why: 'Reed bags in the walls at Caral gave dates of about 2600 BC. There is no sign that either knew of the other. We find that more wonderful than contact would be.', by: 'Ruth Shady', sources: [caral] },
      { id: 'no-farmers', label: 'accepted', text: 'You do not need farming, kings or cities to raise a mountain.', why: 'Poverty Point proves it: about a million cubic yards of earth, moved by people who lived by hunting, fishing and gathering.', sources: [poverty] },
      { id: 'step-down', label: 'debated', text: 'A pyramid is a stair, so that the sky and the Earth can visit each other.', why: 'It fits Ur, where the god came down, and Mexico, where priests went up. It fits early Egypt, where a text tells the king to climb. It fits a plain tomb less well.', sources: [ur, sun] },
    ],
  },
  weigh: 'The shape comes from gravity. We are fairly sure of that. But gravity never told anyone to start. The urge to make a mountain, and to put something precious in or on it, seems to be part of us. Sardinia still keeps us awake at night.',
  settle: [
    'Drill Gunung Padang again and look for a hearth, a tool, a seed: anything that says "a person was here".',
    'Find where the people of Monte d’Accoddi came from. DNA from graves nearby could tell us within a few years.',
    'Look under Cholula. Most of it has never been dug.',
  ],
};
export default thread;
