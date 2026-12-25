import type { Thread } from '../types';

const watkins = { title: 'How to Kill a Dragon: Aspects of Indo-European Poetics', by: 'Calvert Watkins', url: 'https://academic.oup.com/book/47065', year: 1995 };
const dhuy = { title: 'Le motif du dragon serait paléolithique', by: 'Julien d’Huy', url: 'https://halshs.archives-ouvertes.fr/halshs-01099414v1', year: 2013 };
const neurons = { title: 'Pulvinar neurons reveal neurobiological evidence of past selection for rapid detection of snakes', by: 'Van Le, Isbell and others, PNAS', url: 'https://pubmed.ncbi.nlm.nih.gov/24167268/', year: 2013 };
const rainbow = { title: 'Serpent is core of a religion', by: 'Times Higher Education, on Taçon, Wilson and Chippindale', url: 'https://www.timeshighereducation.com/node/9966', year: 1996 };
const gobekli = { title: 'The Snakes of Göbekli Tepe: An Ethological Consideration', url: 'https://www.aminer.org/pub/5f0de69c9fced0a24b03be0b/the-snakes-of-go-bekli-tepe-an-ethological-consideration', year: 2019 };
const meggers = { title: 'The Transpacific Origin of Mesoamerican Civilization', by: 'Betty Meggers, American Anthropologist', url: 'https://research.si.edu/publication-details/?id=131861', year: 1975 };
const mound = { title: 'Serpent Mound', by: 'Archaeology Magazine', url: 'https://archive.archaeology.org/9611/newsbriefs/serpentmound.html', year: 1996 };
const teo = { title: 'Teotihuacan: Ciudadela', by: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/essays/teotihuacan-ciudadela' };
const apep = { title: 'Apophis', by: 'World History Encyclopedia', url: 'https://worldhistory.org/Apophis' };

const thread: Thread = {
  id: 'serpents', title: 'The serpent under everything',
  hook: 'It swallows the Sun in Egypt. It holds back the rivers in India. It circles the sea in Iceland, wears feathers in Mexico, and is the rainbow in Arnhem Land.',
  intro: [
    'Nearly everybody has a great snake. It is bound up with water and sky, it stands at the edge of the world, and very often someone has to fight it before life can go on.',
    'You could say that people everywhere are afraid of snakes. True. They are afraid of leopards too, and there is no leopard coiled round the world.',
    'So what is this story, and how old is it?',
  ],
  ties: [
    { name: 'Göbekli Tepe, Türkiye', lat: 37.2232, lon: 38.9225, when: 'About 9500 BC', place: 'gobekli-tepe', what: 'In the first four rings to be dug, the snake was the commonest animal: more than a quarter of all the carvings, about twice as many as the fox. They pour down the pillars in bundles.' },
    { name: 'Apep, Egypt', lat: 25.7, lon: 32.64, when: 'Named from about 2100 BC', what: 'Each night the Sun’s boat sails under the Earth, and each night a giant snake tries to stop it. The snake is cut to pieces before dawn. It is always back the next evening. Priests had a book of instructions for helping the Sun win.' },
    { name: 'Vritra, India', lat: 31.0, lon: 75.5, when: 'Hymns of about 1500 to 1000 BC', what: 'The serpent lies across the mountains and holds in all the waters. Indra splits it with a thunderbolt, and the rivers run down to the sea like cattle let out of a pen.' },
    { name: 'The Rainbow Serpent, Australia', lat: -12.5, lon: 133.8, when: 'Painted for about 6,000 years', what: 'Maker of rivers, bringer of floods, still sacred. Rock paintings in Arnhem Land show it from about the time the rising sea was drowning the plains. The oldest ones look oddly like a seahorse’s cousin, the pipefish.' },
    { name: 'Monument 19, La Venta, Mexico', lat: 18.1042, lon: -94.0407, when: 'Between 1200 and 400 BC', place: 'la-venta', what: 'A rattlesnake with a crest curls right round a seated man, as if to carry him. It is one of the earliest feathered serpents in Mexico.' },
    { name: 'Kukulcán, Chichén Itzá', lat: 20.6829, lon: -88.5686, when: 'About AD 1000', place: 'chichen-itza', what: 'The feathered serpent comes down the pyramid as a line of light.' },
    { name: 'The Feathered Serpent, Teotihuacan', lat: 19.6816, lon: -98.8466, when: 'About AD 150 to 250', place: 'teotihuacan', what: 'Its stone heads burst from collars of feathers all up the temple front. More than two hundred people were buried beneath and around it when it was built.' },
    { name: 'Serpent Mound, Ohio', lat: 39.0253, lon: -83.4303, when: '300 BC or AD 1070: still argued', place: 'serpent-mound', what: 'About 400 metres of earth, coiled at one end, with jaws open round an egg at the other. It lies on the rim of a vast and very ancient impact crater.' },
    { name: 'Jörmungandr, Iceland', lat: 64.2559, lon: -21.1295, when: 'Written down in the 1200s', what: 'Thrown into the ocean by Odin, it grew until it circled the world and bit its own tail. Thor once hooked it while fishing. At the end of all things they kill each other.' },
  ],
  cases: {
    contact: [
      { id: 'olmec-shang', label: 'speculative', text: 'The dragon of Shang China and the feathered serpent of Mexico are related, by way of ships across the Pacific.', why: 'Betty Meggers of the Smithsonian set out a list of likenesses in 1975. Most archaeologists think each could have arisen twice. No Shang object has ever been dug up in Mexico.', by: 'Betty Meggers', sources: [meggers] },
      { id: 'mexico-spread', label: 'accepted', text: 'Within Mexico and Central America, the feathered serpent passed from people to people for two thousand years.', why: 'You can follow it from Teotihuacan to the Toltecs, the Maya and the Aztecs, with its feathers, its wind and its planet Venus.', sources: [teo] },
    ],
    inheritance: [
      { id: 'one-dragon', label: 'accepted', text: 'Indra’s fight with Vritra and Thor’s with the World Serpent go back to one older poem.', why: 'Languages from Iceland to India share a parent, and Calvert Watkins traced the same few words, "he slew the serpent", in their oldest verses. The family tree of the words is well tested. That a poem came with them is a strong inference.', by: 'Calvert Watkins', sources: [watkins] },
      { id: 'paleo-dragon', label: 'debated', text: 'The great water serpent is one of humanity’s oldest stories, carried out of Africa by the first travellers.', why: 'Julien d’Huy treats story details like genes and builds family trees from them. The trees point to Africa and a very deep date. Critics say that stories jump sideways between neighbours, which spoils a tree.', by: 'Julien d’Huy', sources: [dhuy] },
      { id: 'rainbow-age', label: 'debated', text: 'The Rainbow Serpent is the longest-lived religious image that anyone has traced: about 6,000 years.', why: 'It rests on the order in which rock paintings overlap, and on elders who still know the stories. The paint itself is hard to date.', by: 'Paul Taçon, Meredith Wilson and Christopher Chippindale', sources: [rainbow] },
    ],
    coincidence: [
      { id: 'snake-cells', label: 'measured', text: 'Some cells in a monkey’s brain answer faster and more strongly to pictures of snakes than to faces, hands or shapes.', why: 'Researchers recorded single cells in macaques. The team thinks that snakes helped to shape how primates see. That last step is still a theory.', by: 'Lynne Isbell and others', sources: [neurons] },
      { id: 'water-shape', label: 'speculative', text: 'Rivers wind, lightning wriggles, rainbows arch. A snake is simply what water looks like when it is alive.', why: 'It would explain why the great serpents keep so close to rain and rivers. It fits well, and it is hard to see what could prove it wrong.', sources: [dhuy] },
      { id: 'gobekli-snakes', label: 'measured', text: 'Snakes were the commonest animal on the first pillars dug at Göbekli Tepe, 28 percent of the pictures.', why: 'It is a count from four rings, and bundles of snakes were scored as one. In other rings the fox leads. Nobody knows what the snakes meant.', sources: [gobekli] },
      { id: 'mound-date', label: 'debated', text: 'Serpent Mound was first raised about 300 BC, and repaired some fourteen hundred years later.', why: 'Soil cores gave the early dates. An earlier dig had found charcoal of about AD 1070 inside the mound. Both teams have a case.', sources: [mound] },
      { id: 'apep', label: 'accepted', text: 'Apep appears by name fairly late, long after the first pyramids.', why: 'The oldest pyramid texts have hostile snakes in plenty, but not him. So even in Egypt the great enemy of the Sun has a birthday.', sources: [apep] },
    ],
  },
  weigh: 'We think three things are true at once. Our eyes were built to notice snakes. Some of these serpents are cousins, with a pedigree we can read in the grammar. And beneath both there may be something very old, told round fires before anyone left Africa. That last part is the one worth chasing.',
  settle: [
    'Run the story-tree method on a tale whose history we already know, and see if it gets the right answer.',
    'Date the oldest Rainbow Serpent paintings directly, from wasp nests or mineral skins above and below the paint.',
    'Dig one more trench at Serpent Mound, with both teams standing in it.',
  ],
};
export default thread;
