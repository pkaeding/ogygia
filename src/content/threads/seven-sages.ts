import type { Thread } from '../types';

const apkallu = { title: 'Apkallu', by: 'Livius', url: 'https://livius.org/articles/concept/apkallu' };
const apkalluW = { title: 'Apkallu', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Apkallu' };
const gods = { title: 'White gods', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/White_gods' };
const vira = { title: 'Viracocha', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Viracocha' };
const townsend = { title: 'Burying the White Gods: New Perspectives on the Conquest of Mexico', by: 'Camilla Townsend, American Historical Review', url: 'https://historycooperative.org/journal/burying-the-white-gods-new-perspectives-on-the-conquest-of-mexico/', year: 2003 };
const plutarch = { title: 'Isis and Osiris, chapter 13', by: 'Plutarch', url: 'https://cts.perseids.org/read/greekLit/tlg0007/tlg089/perseus-eng3/13' };
const rishi = { title: 'Saptarshi', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Saptarshi' };
const edfu = { title: 'Edfu Texts', by: 'Ancient Pages', url: 'https://ancientpages.com/2021/05/27/edfu-texts-reveal-secrets-of-predynastic-egypt-and-zep-tepi' };
const saa = { title: 'Letter on Ancient Apocalypse', by: 'Society for American Archaeology', url: 'https://documents.saa.org/container/docs/default-source/doc-governmentaffairs/saa-letter-ancient-apocalypse.pdf', year: 2022 };
const hancock = { title: 'Fingerprints of the Gods', by: 'Graham Hancock', url: 'https://archive.org/details/fingerprintsofthegodsbygrahamhancock', year: 1995 };
const magicians = { title: 'Magicians of the Gods', by: 'Graham Hancock', url: 'https://us.macmillan.com/books/9781466846067', year: 2015 };
const nanmadol = { title: 'Nan Madol', by: 'National Park Service', url: 'https://www.nps.gov/places/nan-madol.htm' };
const harm = { title: 'The white gods myth', by: 'The Decolonial Centre', url: 'https://decolonialcentre.org/2025/05/01/white-gods-myth/', year: 2025 };

const thread: Thread = {
  id: 'seven-sages', title: 'The teachers from the sea',
  hook: 'He walks out of the water. He teaches people to write, build, measure and farm. Then he goes back into the sea, and nobody ever finds out where he came from.',
  intro: [
    'Ask a very old people how they learned to live well, and they will often tell you about a visitor. He comes from elsewhere, he is kind, he teaches, and he leaves.',
    'Graham Hancock reads these as witness statements: survivors of a drowned civilisation, going from shore to shore with what they could save.',
    'It is a beautiful idea. It has also been bent into an ugly one, and we will not skip that part.',
  ],
  ties: [
    { name: 'Viracocha, Lake Titicaca', lat: -16.5547, lon: -68.6734, when: 'Written down from the 1550s', place: 'puma-punku', what: 'He rises from the lake in the dark, makes the Sun and the Moon, shapes people from stone, and walks the length of the Andes teaching. At the coast he keeps walking, out across the Pacific.' },
    { name: 'Quetzalcoatl, Cholula', lat: 19.0575, lon: -98.3019, when: 'A priest-king set about AD 900 to 1000', what: 'The Feathered Serpent is wind, and Venus. It is also the name of a ruler of Tollan who loved the arts and turned away from human sacrifice. He is shamed by an enemy, goes east to the sea, and is gone.' },
    { name: 'Osiris and the sages of Edfu, Egypt', lat: 24.9779, lon: 32.8734, when: 'Edfu’s walls: 237 to 57 BC', what: 'Osiris gives the Egyptians crops and laws, then travels the whole Earth, taming it with talk and song. On the walls of Edfu, seven sages and builder gods come from an island that was lost under the water.' },
    { name: 'Göbekli Tepe, Türkiye', lat: 37.2232, lon: 38.9225, when: 'About 9500 BC', place: 'gobekli-tepe', what: 'Great carved stones, near the time and place where farming began. Hancock asks whether somebody arrived here with lessons to give.' },
    { name: 'The Apkallu, Eridu', lat: 30.8158, lon: 45.9961, when: 'In texts from the first millennium BC', what: 'Seven sages, sent by the god of the deep water before the flood. The first is Uan, whom the Greeks called Oannes: fish on the outside, man within. By day he taught writing, numbers and building. At sunset he went back under the sea.' },
    { name: 'The Saptarishi, India', lat: 29.945, lon: 78.164, when: 'From the Vedic hymns on', what: 'Seven seers who heard the holy words. They are still up there: they are the seven stars of the Plough. In later tellings they board Manu’s ship and carry knowledge through the flood.' },
    { name: 'Olisihpa and Olosohpa, Nan Madol', lat: 6.8444, lon: 158.335, when: 'Stone city from about AD 1180', place: 'nan-madol', what: 'Two brothers with great powers come over the sea by canoe, looking for a place to build an altar. They raise a city on the reef out of basalt columns, and the stones, people say, flew.' },
  ],
  cases: {
    contact: [
      { id: 'sage-list', label: 'accepted', text: 'The fish-man Oannes reached Greek readers from a real priest of Babylon, who was using old local texts.', why: 'Berossus wrote about 280 BC. A tablet from Uruk, dated 165 BC, lists the same sages beside the same kings, and his Oannes is their Uan.', by: 'Berossus', sources: [apkallu, apkalluW] },
      { id: 'sages-to-india', label: 'speculative', text: 'The seven sages of Mesopotamia and India are the same seven.', why: 'Both sets carry knowledge across a flood, and the two lands traded. But India’s seven are tied to seven stars, seven is everyone’s favourite number, and they join the ship only in later texts.', sources: [rishi, apkallu] },
    ],
    inheritance: [
      { id: 'survivors', label: 'speculative', text: 'The teachers were real: survivors of an advanced ice age people, sent out to start again.', why: 'The pattern of sea, flood and gifts does repeat, and Edfu’s lost island is a haunting detail. What is missing is a harbour, a tool, a grave or a foreign seed from that time. The first crops are all children of local wild plants.', by: 'Graham Hancock', sources: [magicians, hancock, edfu] },
      { id: 'edfu-late', label: 'accepted', text: 'The Edfu texts were carved more than two thousand years after the pyramids.', why: 'The temple went up under Greek-speaking kings. Its scribes say they copied much older books. Perhaps they did. Nobody has found one.', sources: [edfu] },
    ],
    coincidence: [
      { id: 'not-white', label: 'accepted', text: 'The "white, bearded god" of the Americas was largely shaped by Spanish writers after the conquest.', why: 'Cieza de León first tied Viracocha to whiteness, in 1553. The older native legends do not have it. That the Mexica took Cortés for a god appears years after the event, in books by people who had not been there.', by: 'Camilla Townsend and others', sources: [townsend, gods] },
      { id: 'story-as-weapon', label: 'accepted', text: 'That version has been used to take the credit away from Native peoples, and to excuse conquest.', why: 'It was used to say that others built their cities. Archaeologists wrote to Netflix about it in 2022. Hancock firmly rejects the charge of racism. Our rule here is simple: the builders were the ancestors of the people who live there.', sources: [saa, harm] },
      { id: 'beards-before', label: 'measured', text: 'Bearded faces do appear in the art of Peru before any Spaniard came.', why: 'Moche potters made them. Some Native American men grow beards, so they need no visitor. But the beard, at least, was not a Spanish invention.', sources: [gods, vira] },
      { id: 'osiris-song', label: 'accepted', text: 'Our fullest story of Osiris the travelling teacher comes from a Greek, Plutarch, about AD 100.', why: 'Egyptian texts speak of his death and his kingdom, not of a world tour. Plutarch may have kept something old, or he may have been thinking of Dionysus.', by: 'Plutarch', sources: [plutarch] },
      { id: 'teacher-shape', label: 'speculative', text: 'A people that forgets how it learned something will invent a teacher.', why: 'Farming and writing took many lifetimes, and no one person saw it happen. A visitor makes a far better story than two thousand years of small improvements.', sources: [apkalluW] },
      { id: 'nan-madol-date', label: 'measured', text: 'Building in great stones at Nan Madol began about AD 1180.', why: 'The date fits the islanders’ own history, in which the two brothers found a line of rulers. Here the legend and the laboratory sit side by side quite happily.', sources: [nanmadol, { title: 'Nan Madol', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Nan_Madol' }] },
    ],
  },
  weigh: 'We love these stories, and we think some of them hold memories of real travellers: a navigator, a refugee, a clever stranger with good seeds. We see no sign yet that they were all from one place. And we hold on tightly to this: every one of these peoples was able to teach itself.',
  settle: [
    'Read the Edfu building texts in full. The first complete modern translation is still being made.',
    'Find a crop, a tool or a gene that turns up suddenly, far from home, at the end of the ice age.',
    'Gather the Andean and Mexican versions told in Quechua, Aymara and Nahuatl, and set the Spanish ones aside.',
  ],
};
export default thread;
