import type { Thread } from '../types';

const compare = { title: 'Göbekli Tepe: what is it with the handbags?', by: 'Eastern Turkey Tour', url: 'https://www.easternturkeytour.org/gobekli-tepe-what-is-it-with-the-handbags-ask-a-country-boy/' };
const dai = { title: 'More than a vulture: a response to Sweatman and Tsikritsis', by: 'The Tepe Telegrams, German Archaeological Institute', url: 'https://www.dainst.blog/the-tepe-telegrams/2017/07/03/more-than-a-vulture-a-response-to-sweatman-and-tsikritsis/', year: 2017 };
const huts = { title: 'Carvings among the world’s earliest drawings of buildings?', by: 'Indian Defence Review', url: 'https://indiandefencereview.com/carvings-worlds-earliest-drawings/' };
const fitz = { title: 'Assyrian relief of a winged spirit', by: 'The Fitzwilliam Museum', url: 'https://www.fitzmuseum.cam.ac.uk/objects-and-artworks/highlights/ANE441927' };
const met = { title: 'Assyrian relief panel', by: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/art/collection/search/322614' };
const nimrud = { title: 'Wall reliefs: Apkallus of the North-West Palace at Nimrud', by: 'World History Encyclopedia', url: 'https://www.worldhistory.org/article/1122/wall-reliefs-apkallus-of-the-north-west-palace-at-nimrud' };
const laventa = { title: 'La Venta Monument 19', by: 'Mesoweb', url: 'https://www.mesoweb.com/features/life_death/life08.html' };
const iranica = { title: 'Jiroft iv. Iconography of chlorite artifacts', by: 'Encyclopaedia Iranica', url: 'https://iranicaonline.org/articles/jiroft-iv-iconography-of-chlorite-artifacts' };
const wear = { title: 'The Function of a Chlorite Hand-Bag of the Halil Rud Civilization as Inferred from Its Wear Traces', by: 'Iranian Journal of Archaeological Studies', url: 'https://ijas.usb.ac.ir/article_1442.html', year: 2012 };
const metBag = { title: 'Object with a handle, perhaps a weight', by: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/art/collection/search/329071' };
const hancock = { title: 'Magicians of the Gods', by: 'Graham Hancock', url: 'https://us.macmillan.com/books/9781466846067', year: 2015 };

const thread: Thread = {
  id: 'handbags', title: 'What is in the bag?',
  hook: 'A winged Assyrian spirit carries one. So does a man in the arms of a feathered serpent in Mexico. And there are three in a row on a stone in Türkiye that is 11,500 years old.',
  intro: [
    'It is a small thing: a box with a curved handle, the shape a child draws for "shopping". It turns up on carvings with whole oceans and thousands of years between them, and always in serious company.',
    'Graham Hancock made these bags famous. They are the badge, he suggests, of a brotherhood of teachers.',
    'Let us look at each one closely, because the details are where it gets interesting.',
  ],
  ties: [
    { name: 'Pillar 43, Göbekli Tepe', lat: 37.2232, lon: 38.9225, when: 'About 9500 BC', place: 'gobekli-tepe', what: 'Three arches on three blocks, along the top of the famous Vulture Stone. A small animal stands beside each one. Nobody is holding them.' },
    { name: 'The palace at Nimrud, Iraq', lat: 36.0992, lon: 43.3278, when: '883 to 859 BC', what: 'Winged sages line the walls of King Ashurnasirpal, a cone in the right hand and a bucket in the left. Here we know the words: the bucket is a banduddu, the cone a mullilu, a "purifier".' },
    { name: 'Jiroft, Iran', lat: 28.677, lon: 57.74, when: 'About 2700 to 2200 BC', what: 'These you could pick up. Solid pieces of dark green stone in the shape of a handbag, carved with scorpions, eagles and snakes. One in Tehran has wear marks on its handle.' },
    { name: 'Monument 19, La Venta, Mexico', place: 'la-venta', lat: 18.1042, lon: -94.0407, when: 'Between 1200 and 400 BC', what: 'A man sits in the curve of a great crested rattlesnake, one of the first feathered serpents in Mexico. He holds out a small bag by its handle.' },
  ],
  cases: {
    contact: [
      { id: 'iran-iraq', label: 'debated', text: 'The stone handbags of Iran and the buckets of Assyria belong to one tradition.', why: 'Carved green stone from the Jiroft region was traded into Mesopotamia, so the peoples were in touch. But the bags are some 1,500 years older than the reliefs, and we have few steps in between.', sources: [iranica, nimrud] },
      { id: 'across-atlantic', label: 'speculative', text: 'The bag at La Venta shows that somebody from the Old World reached the Olmec.', why: 'The two pictures side by side are quite a shock. But the Mexican bag is soft and probably held copal incense, as priests’ bags did there for the next two thousand years. Its later history is all Mexican.', sources: [laventa, hancock] },
    ],
    inheritance: [
      { id: 'sage-badge', label: 'speculative', text: 'The bag was the badge of the bringers of civilisation, handed down from before the flood.', why: 'In two of the four places the bearer really is a wise or holy figure, and in Assyria he is one of the seven sages. The gap from Göbekli Tepe to the next known bag is nearly 7,000 years. That is a long time to keep a uniform.', by: 'Graham Hancock', sources: [hancock, nimrud] },
      { id: 'nimrud-older', label: 'accepted', text: 'The Assyrian sages are pictures of much older beings.', why: 'The apkallu belong to the age before the flood in Mesopotamian lists. When Assyrian artists carved them they thought they were showing deep antiquity. So "handed down" is right, at least within Iraq.', sources: [nimrud, fitz] },
    ],
    coincidence: [
      { id: 'bucket', label: 'accepted', text: 'The Assyrian "handbag" is a bucket of holy water.', why: 'Texts name it and describe the rite: dip the cone, sprinkle, make clean. We are lucky here. Usually nobody left us the instructions.', sources: [fitz, met] },
      { id: 'not-held', label: 'measured', text: 'The three shapes at Göbekli Tepe stand alone. No hand is near them.', why: 'You can check it in any photograph. What they share with the other bags is an outline: a square with a curve on top.', sources: [compare] },
      { id: 'houses', label: 'speculative', text: 'The Göbekli shapes are buildings seen from the side, perhaps the stone rings themselves, each with its own animal.', why: 'Different rings on the hill do favour different animals, so this one is neat. The arch would be a roof. The excavators themselves are careful to say that the meaning is lost.', sources: [huts, dai] },
      { id: 'handle-shape', label: 'accepted', text: 'Anything you carry in one hand ends up with this shape.', why: 'Weight hangs, a handle bends, a hand needs a hole. Every people that makes baskets makes this one. The shape is telling us about arms.', sources: [compare] },
      { id: 'jiroft-weight', label: 'debated', text: 'Nobody knows what the stone handbags of Jiroft were for.', why: 'Museums call them weights, with a question mark. One expert says they were certainly not weights. The worn handle shows that this one was held or hung, again and again.', sources: [iranica, wear, metBag] },
    ],
  },
  weigh: 'If you put us on the spot: a bucket, an incense pouch, a stone puzzle, and possibly three houses. Four things with one outline. But we keep going back to Jiroft. A people with no writing we can read made beautiful, heavy, useless bags of stone, and carried them until the handles wore smooth. Why?',
  settle: [
    'Test the inside corners and handles of the Jiroft bags for traces of what they touched.',
    'Find another block like Pillar 43 at Karahan Tepe or a neighbour. More examples would show if they are roofs.',
    'Fill the gap. One bag from between 9000 and 3000 BC would change the whole argument.',
  ],
};
export default thread;
