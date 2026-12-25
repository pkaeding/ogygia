import type { Place } from '../types';

const inah = { title: 'La Venta', by: 'Instituto Nacional de Antropología e Historia (INAH)', url: 'https://lugares.inah.gob.mx/en/node/4311' };
const heads = { title: 'Olmec colossal heads', by: 'Wikipedia, after Diehl, Pool and others', url: 'https://en.wikipedia.org/wiki/Olmec_colossal_heads' };
const whe = { title: 'Olmec Colossal Stone Heads', by: 'World History Encyclopedia', url: 'https://www.worldhistory.org/article/672/olmec-colossal-stone-heads/' };
const model = { title: 'A 3D model of Complex A, La Venta, Mexico', by: 'Susan Gillespie and Michael Volk', url: 'https://people.clas.ufl.edu/sgillesp/files/gillespie_and_volk_2014_3d_model_complex_a_la_venta_final-1.pdf', year: 2014 };
const reilly = { title: 'Enclosed Ritual Spaces and the Watery Underworld in Formative Period Architecture', by: 'F. Kent Reilly III', url: 'https://www.mesoweb.org/pari/publications/RT09/EnclosedSpaces.pdf', year: 1994 };
const smart = { title: 'Offering #4, La Venta', by: 'Smarthistory', url: 'https://smarthistory.org/?p=14926' };
const metStone = { title: 'La Venta: Stone Sculpture', by: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/en/essays/la-venta-stone-sculpture' };
const tombs = { title: 'An archaeological evaluation of the Olmec “royal tombs” at La Venta, Mexico', by: 'Susan Gillespie and Michael Volk, Ancient Mesoamerica', url: 'https://www.cambridge.org/core/product/BC1C7A1A21EAB2850B810A3E4D2B679E', year: 2023 };
const robbing = { title: 'Robbing Native American Cultures: Van Sertima’s Afrocentricity and the Olmecs', by: 'Haslip-Viera, Ortiz de Montellano and Barbour, Current Anthropology', url: 'https://www.journals.uchicago.edu/doi/pdfplus/10.1086/204626', year: 1997 };
const origin = { title: 'El verdadero origen de los olmecas', by: 'Arqueología Mexicana', url: 'https://arqueologiamexicana.mx/mexico-antiguo/el-verdadero-origen-de-los-olmecas' };
const luke = { title: 'Luke Caverns on the Olmecs', by: 'Season 1, episode 3, on Tubi', url: 'https://tubitv.com/tv-shows/200456340/s01-e03-luke-caverns-on-the-olmecs' };
const hancock = { title: 'Fingerprints of the Gods', by: 'Graham Hancock', year: 1995 };
const mirror = { title: 'Olmec mirrors: an example of archaeological American mirrors', by: 'José Lunazzi', url: 'https://arxiv.org/abs/physics/0701328' };
const altern = { title: 'Olmec alternative origin speculations', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Olmec_alternative_origin_speculations' };

const place: Place = {
  id: 'la-venta', name: 'La Venta', where: 'Tabasco, Mexico', lat: 18.1042, lon: -94.0407, people: 'Olmec', from: -899, to: -399,
  hook: 'They carried a thousand tonnes of green stone through a swamp, laid it in a deep pit, and covered it with clay.',
  question: 'Why would you bury the most beautiful thing you ever made?',
  when: { hour: 8.2, day: 320, year: -699 },
  stops: [
    {
      id: 'island', title: 'A city in the wet', eye: [352, 5, 240], look: [250, 4.6, 211], when: { hour: 7.2, day: 300 },
      text: [
        'Water on every side. Mist, reeds, the cough of a heron. Then a mountain, where there are no mountains.',
        'It is made of clay, carried by hand: about 100,000 cubic metres of it, 30 metres high. There is no stone here at all. Every rock you will see came from far across the swamp.',
        'From about 900 to 400 BC this was one of the greatest places in the Americas. We do not know what its people called it, or themselves. "Olmec" is an Aztec word, "people of the rubber country", for others who lived here two thousand years later.',
      ],
      claims: ['when', 'clay', 'first', 'mother'],
    },
    {
      id: 'face', title: 'The face', eye: [8.0, 1.45, 210.3], look: [7.6, 1.32, 206], when: { hour: 9.6, day: 285 },
      text: [
        'Twenty-four tonnes of basalt, 2.41 metres high, and it looks straight through you.',
        'Seventeen such heads are known, four of them from here. No two have the same face or the same tight helmet. Most scholars think they are portraits of rulers.',
        'They are not smiling. Well, one is: Head 2, on the far side of the city.',
      ],
      claims: ['sizes', 'portraits', 'faces-here', 'van-sertima', 'painted', 'broken'],
    },
    {
      id: 'raft', title: 'Bring him home', eye: [173, 5.2, 226.5], look: [193, 2, 213.6], when: { hour: 8.6, day: 300 },
      text: [
        'The stone comes from the Tuxtla volcanoes, far beyond the edge of the swamp. No wheels for carts. No oxen, no horses. Rivers, ropes, and people.',
        'Build a raft. Too few logs and a king goes to the bottom. Then land him, and see how many hands it takes.',
        'Nobody has ever found an Olmec raft. Engineers who worked out the forces doubt that logs could do it on open water or against the current. So how?',
      ],
      claims: ['tuxtlas', 'raft', 'causeway'],
    },
    {
      id: 'throne', title: 'The man in the cave', eye: [-31.3, 1.5, 233.6], look: [-33.3, 0.95, 228.6], when: { hour: 10, day: 285 },
      text: [
        'A block of basalt as wide as a car is long. Out of a hole in it leans a man, with a rope in his fist. Follow the rope round the corner, and there is somebody on the other end.',
        'The cave is the way into the earth, where rain and maize and ancestors come from. Whoever sat on top sat over that door.',
        'Other stones here show grown-ups holding a limp child with a cleft head and a snarling mouth. Some see a jaguar. Some see a sprouting grain of maize.',
      ],
      claims: ['throne', 'jaguar', 'maize-hero'],
    },
    {
      id: 'bag', title: 'The serpent and the bag', eye: [35.2, 1.75, 221.2], look: [34, 1.05, 218.9], when: { hour: 9.8, day: 285 },
      text: [
        'A rattlesnake with a crest curls right round a man, like a seat, or a boat, or a thought. This is one of the oldest feathered serpents in Mexico. It would still be on temples when the Spanish came.',
        'Look at his hand. He is holding out a little bag by its handle.',
        'You may have seen that shape before, on walls in Iraq and on a pillar in Türkiye. We follow it round the world in the thread "What is in the bag?"',
      ],
      claims: ['serpent', 'bag', 'hancock', 'meggers'],
    },
    {
      id: 'summit', title: 'Eight degrees off', eye: [-17, 40.6, 92.5], look: [-43, 9, -70], when: { hour: 8.4, day: 300 },
      text: [
        'From the top, the whole city lies along one line: courts, mounds, tombs, buried treasure, left and right alike.',
        'The line does not point north. It points about 8 degrees west of north. Draw it and see. Builders this careful did not miss by accident.',
        'What were they following? A star? A mountain? Perhaps a splinter of magnetic stone, floating on water.',
      ],
      claims: ['axis', 'dipper', 'compass', 'inside'],
    },
    {
      id: 'treasure', title: 'Bury the treasure', eye: [-30.4, 7.6, 17.6], look: [-45.6, 7.4, -2.5], when: { hour: 10.6, day: 285 },
      text: [
        'A low platform in a quiet court. Ordinary mud bricks. Now dig.',
        'Under it lies a face made of green stone, bigger than a bedroom floor. Under the face, 28 more layers of green stone. A thousand tonnes, from hills hundreds of kilometres away.',
        'It seems to have been covered as soon as it was finished. The makers saw it for days, perhaps. Then nobody, for some 2,400 years.',
        'Its twin lies under the platform next door.',
      ],
      claims: ['massive', 'layers', 'watery', 'mosaic-face'],
    },
    {
      id: 'offering-4', title: 'The meeting', eye: [-55.6, 2.65, -150.1], look: [-51.6, 2.15, -153.4], stay: true, when: { hour: 13.6, day: 285 },
      text: [
        'You are now 18 centimetres tall. So is everybody here.',
        'Sixteen little men of green stone, jade and one of rough red granite. He stands with his back to six polished axes, and the rest have turned to him. Four seem to be filing past. Nobody knows what is being decided.',
        'They were set in sand and buried. Long afterwards, somebody dug a hole down to exactly here, looked, and closed it again. They had no map that we know of. They remembered.',
      ],
      claims: ['sixteen', 'checked', 'xu', 'cascajal'],
    },
    {
      id: 'tomb', title: 'A log cabin of stone', eye: [-41.6, 2.75, -77.6], look: [-40.9, 1.95, -69.6], stay: true, when: { hour: 9.4, day: 80 },
      text: [
        'Forty-four natural columns of basalt, stood up and laid across like logs. Five of them lean against the front as a door.',
        'On the slabs inside lay two bundles, thick with red cinnabar, and small things of jade. The diggers of 1942 saw a royal grave. There was almost no bone, and a new study asks if anybody was ever in it.',
        'Near here lay polished mirrors of iron ore, hollow like a spoon. The Olmec could throw a picture with one, and perhaps light a fire from the Sun.',
      ],
      claims: ['columns', 'no-bodies', 'mirrors', 'rubber', 'moved'],
    },
  ],
  claims: [
    { id: 'when', label: 'accepted', text: 'La Venta was a great centre from about 900 to 400 BC, on dry ground among rivers and swamp.', why: 'Radiocarbon dates and pottery agree on the broad span, and the ground is there to see. Exact years for each stone and building are much less sure.', sources: [inah, metStone] },
    { id: 'clay', label: 'measured', text: 'The great pyramid is about 30 m high, and built of packed clay and sand.', why: 'It has been surveyed many times. The volume, about 100,000 cubic metres, is worked out from its shape. The square, stepped look you see here follows more recent digging at its edges. Nobody has dug through its middle.', sources: [inah, { title: 'La Venta', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/La_Venta' }] },
    { id: 'first', label: 'debated', text: 'The Olmec are a lost first civilisation of the Americas: so lost that even their own name is gone.', why: 'Luke Reagan, known as Luke Caverns, tells their story this way, and in Mexico he has a good case: nothing so large is known there before them. For the Americas as a whole, Caral in Peru is over a thousand years older. And they may not be wholly lost: their language was probably kin to Mixe and Zoque, which are still spoken not far away.', by: 'Luke Reagan (Luke Caverns)', sources: [luke] },
    { id: 'mother', label: 'debated', text: 'The Olmec were the "mother culture" from which the later peoples of Mexico learned gods, kings and calendars.', why: 'A study of 725 samples of clay found pots going out from San Lorenzo, an older Olmec city, and none coming in. Others tested pots under the microscope and found traffic both ways. They speak of sister cultures that grew up together.', sources: [{ title: 'Pottery points to ‘mother culture’', by: 'Science News', url: 'https://www.sciencenews.org/?p=37463' }, { title: 'New analysis of pottery stirs Olmec trade controversy', by: 'University of Wisconsin-Madison', url: 'https://news.wisc.edu/new-analysis-of-pottery-stirs-olmec-trade-controversy/' }] },
    { id: 'sizes', label: 'measured', text: 'The four heads of La Venta stand 2.41, 1.63, 1.98 and 2.26 metres high. The largest Olmec head known, from La Cobata, is about 3.4 metres.', why: 'Published measurements. The weights, from 11.8 to 24 tonnes here, are estimates. For the two flat heads they look high to us: a block of that size in solid basalt would weigh less.', sources: [heads] },
    { id: 'portraits', label: 'accepted', text: 'The heads are portraits of real rulers.', why: 'Each has its own face and its own headdress, and carving one took a huge effort. No name is written on any of them, so nobody can prove it.', sources: [heads, whe] },
    { id: 'faces-here', label: 'accepted', text: 'The faces on the heads look like people who live in Tabasco and Veracruz today.', why: 'Archaeologists who work there have said so for decades. It fits the little DNA there is: two people from Olmec burials, at San Lorenzo and Loma del Zapote, both belonged to haplogroup A, one of the founding families of Native America. Two is a small number, and we know the study only from reports of it.', sources: [heads, origin] },
    { id: 'van-sertima', label: 'against', text: 'The heads show Africans, who crossed the Atlantic and helped to start the civilisation of Mexico.', why: 'Ivan Van Sertima put this to a wide public in 1976. He wanted to give African sailors a place in history that had been denied them. But the Nubian kings he had in mind lived centuries after the first heads were carved, no African object has been dug up at an Olmec site, and the heads look like local people. Scholars, some of them Latin American, also named the harm: it takes the Olmec away from the ancestors of living Mexicans. That is a wrong with a long history of its own.', by: 'Ivan Van Sertima', sources: [{ title: 'They Came Before Columbus', by: 'Ivan Van Sertima', year: 1976 }, robbing] },
    { id: 'painted', label: 'debated', text: 'The heads were once painted in bright colours.', why: 'One head from San Lorenzo has traces of plaster and red paint. One in seventeen is a thin sample, but paint does not last three thousand years in a swamp.', sources: [heads] },
    { id: 'broken', label: 'debated', text: 'The Olmec broke and buried their own monuments, perhaps when a ruler died, to close down his power.', why: 'Heads have pits and grooves cut in them, thrones have lost corners, and many stones were laid carefully in the ground. David Grove argued for the death of kings. Others see a revolt, an invasion, or thrift: two San Lorenzo heads were recut from older thrones.', by: 'David Grove, and others', sources: [heads] },
    { id: 'tuxtlas', label: 'measured', text: 'The basalt came from the Tuxtla mountains, west of here across the lowlands.', why: 'The rock matches lava from the Cerro Cintepec flows. There is no such stone near La Venta.', sources: [heads, metStone] },
    { id: 'raft', label: 'debated', text: 'The great stones came on rafts, by river and along the coast.', why: 'It is the usual answer, and water saves a great deal of dragging. But no raft has been found, and one study of the forces concluded that log rafts would not have been a workable way to move such stones upstream or over open water. Our toy asks only if the raft floats.', sources: [{ title: 'An Analysis of Log Raft Open Water Performance and Crew Capability to Move Megaliths Pre-classic Olmec Used for Colossal Head Sculptures', url: 'https://www.researchgate.net/publication/257690219_An_Analysis_of_Log_Raft_Open_Water_Performance_and_Crew_Capability_to_Move_Megaliths_Pre-classic_Olmec_Used_for_Colossal_Head_Sculptures' }] },
    { id: 'causeway', label: 'speculative', text: 'The heads came mostly by land, along raised roads of earth that the swamps have since swallowed.', why: 'If rafts fail, this is what is left. A computer study has traced gentle land routes from the mountains to San Lorenzo. We know of no such road found at La Venta. A silting delta would hide one well.', sources: [{ title: 'Applying GIS tools to define prehistoric megalith transport route corridors: Olmec megalith transport routes: a case study', by: 'Leslie Hazell and Graham Brodie, Journal of Archaeological Science', url: 'https://www.doi.org/10.1016/j.jas.2012.05.015', year: 2012 }] },
    { id: 'throne', label: 'accepted', text: 'Altar 4 is not an altar. It is a throne.', why: 'The man in the niche wears the crest of an eagle, and the ledge above him is a comfortable seat. A painting in the cave of Oxtotitlán shows what is most likely a ruler sitting on something very like it.', by: 'David Grove', sources: [metStone, { title: 'Oxtotitlán', by: 'Wikipedia', url: 'https://www.wikipedia.org/wiki/Oxtotitlan' }] },
    { id: 'jaguar', label: 'debated', text: 'The snarling child in Olmec art is half human and half jaguar.', why: 'Early scholars called it the were-jaguar, and the drooping mouth does look like a cat’s. Others see a maize god whose cleft head is a seed about to sprout, or a crocodile, or a toad.', sources: [{ title: 'Werejaguar', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Werejaguar' }] },
    { id: 'maize-hero', label: 'speculative', text: 'The Olmec already told the story of Homshuk, the boy who is maize.', why: 'Homshuk is at the heart of the stories of the Popoluca, and their neighbours tell them too. In one, a bat is sent to kill the boy in the dark and takes the old man’s head instead. The story was written down in the 1940s. That it is 2,500 years older is a guess of ours, with no text behind it.', sources: [{ title: 'Homshuk. Análisis temático del relato', by: 'Alfredo López Austin, Anales de Antropología', url: 'https://journals.unam.mx/index.php/antropologia/article/view/15695' }] },
    { id: 'serpent', label: 'accepted', text: 'Monument 19 is one of the earliest feathered serpents in Mexico.', why: 'It has a rattle, a crest and a sky band. Whether it was already the god whom the Aztecs called Quetzalcoatl, two thousand years later, is another question.', sources: [{ title: 'La Venta Monument 19', by: 'Mesoweb', url: 'https://www.mesoweb.com/features/life_death/life08.html' }] },
    { id: 'bag', label: 'debated', text: 'The bag held incense.', why: 'Priests in later Mexico carry copal in bags like this, again and again. Nobody has found an Olmec one with something in it.', sources: [{ title: 'La Venta Monument 19', by: 'Mesoweb', url: 'https://www.mesoweb.com/features/life_death/life08.html' }] },
    { id: 'hancock', label: 'speculative', text: 'The Olmec did not invent their civilisation. They inherited it, from an older people whose bearded faces are carved here on Stela 3.', why: 'The diggers themselves nicknamed the bearded man "Uncle Sam". Some Native American men do grow beards, and other Olmec figures wear false ones. And there is a run-up: villages, then mounds, then San Lorenzo, over many centuries. No object from the older people has turned up.', by: 'Graham Hancock', sources: [hancock, altern] },
    { id: 'meggers', label: 'speculative', text: 'Travellers from Shang China helped to set the Olmec going.', why: 'Betty Meggers listed the likenesses in 1975: jade, cats, sacred mountains, signs of rank. Jade was loved in both lands, but the stone at La Venta is American, and nothing Chinese has been found in the ground.', by: 'Betty Meggers', sources: [{ title: 'The Transpacific Origin of Mesoamerican Civilization: A Preliminary Review of the Evidence and Its Theoretical Implications', by: 'Betty Meggers, American Anthropologist', url: 'https://research.si.edu/publication-details/?id=131861', year: 1975 }, altern] },
    { id: 'axis', label: 'measured', text: 'La Venta is laid out along a line about 8 degrees west of true north.', why: 'It was surveyed in the 1950s and again since. Other Olmec sites lean the same way.', sources: [{ title: 'An Hypothesis on Olmec Astronomy, with Special Reference to the La Venta Site', by: 'Marion Popenoe Hatch', url: 'https://digitalassets.lib.berkeley.edu/anthpubs/ucb/proof/pdfs/arf013-002.pdf', year: 1971 }, model] },
    { id: 'dipper', label: 'speculative', text: 'The line points to the place where the bowl of the Big Dipper sank to the horizon.', why: 'Marion Popenoe Hatch worked out that around 800 BC this happened about 8 degrees west of north. You can check it here, as our stars move with the centuries. But a sky full of stars offers many chances for a match, and a team who measured hundreds of early sites in the region found that most of them watched the Sun instead.', by: 'Marion Popenoe Hatch', sources: [{ title: 'An Hypothesis on Olmec Astronomy, with Special Reference to the La Venta Site', by: 'Marion Popenoe Hatch', url: 'https://digitalassets.lib.berkeley.edu/anthpubs/ucb/proof/pdfs/arf013-002.pdf', year: 1971 }, { title: 'Origins of Mesoamerican astronomy and calendar: evidence from the Olmec and Maya regions', by: 'Šprajc, Inomata and Aveni, Science Advances', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9821873/', year: 2023 }] },
    { id: 'compass', label: 'speculative', text: 'The Olmec had a compass a thousand years before China.', why: 'Michael Coe’s team dug a small polished bar of magnetic iron ore, with a groove along it, from San Lorenzo. John Carlson floated it, and it swung to a steady direction, though not to north. He called it a possible "zeroth-order" compass and said plainly that this was not proof. There is only one, and it is broken.', by: 'Michael Coe and John Carlson', sources: [{ title: 'Lodestone Compass: Chinese or Olmec Primacy?', by: 'John B. Carlson, Science', url: 'https://bhroberts.org/records/dMTmWh-0GtxQ8/john_b_carlson_discusses_the_presence_and_knowledge_of_the_lodestone_compass_among_the_olmecs', year: 1975 }] },
    { id: 'inside', label: 'debated', text: 'There is something inside the pyramid.', why: 'Late in the 1960s a team walked over it with a magnetometer, hunting for buried basalt, and found an odd signal high on the south side. It could be a stone building, a cache, or a burned floor. Nobody has dug to see.', sources: [{ title: 'Magnetometer Survey of the La Venta Pyramid and Other Papers on Mexican Archaeology', by: 'University of California Archaeological Research Facility', url: 'https://arf.berkeley.edu/publications/magnetometer-survey-la-venta-pyramid-and-other-papers-mexican-archaeology', year: 1970 }, { title: 'La Venta', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/La_Venta' }] },
    { id: 'massive', label: 'accepted', text: 'About a thousand tonnes of rough serpentine lie under each of two platforms in the northern court.', why: 'The diggers counted layers and measured the pit. The weight is their estimate, and published figures differ. The stone comes from hills in Oaxaca and Puebla, far to the south and west.', sources: [reilly, inah, { title: 'Internet Archaeology, issue 26', by: 'On the sources of Olmec serpentine', url: 'https://www.intarch.ac.uk/journal/issue26/21/5.html' }] },
    { id: 'layers', label: 'measured', text: 'Below the mosaic of the south-west platform are 28 layers of serpentine blocks.', why: 'Counted in the dig of 1955.', sources: [model] },
    { id: 'watery', label: 'speculative', text: 'The green stone is a sea. They were filling the pit with the water of the underworld.', why: 'Kent Reilly reads the whole court this way: a sunken, watery place with the living world on top. Green stands for water and maize in later Mexico. The Olmec left no word about it.', by: 'F. Kent Reilly III', sources: [reilly] },
    { id: 'mosaic-face', label: 'debated', text: 'The mosaic is the face of a jaguar.', why: 'That was the first idea, and turned one way it glares at you. Others see a dragon, or a map of the world with its four corners and centre. Try it upside down.', sources: [{ title: 'La Venta', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/La_Venta' }] },
    { id: 'sixteen', label: 'measured', text: 'Offering 4 is sixteen figures, 16 to 20 cm tall, and six celts, 24 to 27 cm tall.', why: 'All were dug up together in 1955 with their places recorded. Most are serpentine; the celts and two of the men are jade.', sources: [smart, { title: 'Olmec figurine', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Olmec_figurine' }] },
    { id: 'checked', label: 'accepted', text: 'Some generations after the burial, somebody dug down to the figures, looked at them, and filled the hole again.', why: 'The diggers saw the later shaft cut through the coloured floors, and it stopped at the heads. "About a century" is a fair guess. Some reviewers want the evidence looked at again.', sources: [smart, { title: 'La Venta’s Offering 4: Representation of Olmec Ritual Practices', by: 'Arlene Colman, Society for American Archaeology', url: 'https://core.tdar.org/document/395106/la-ventas-offering-4-representation-of-olmec-ritual-practices', year: 2015 }] },
    { id: 'xu', label: 'against', text: 'The marks on the celts of Offering 4 are Chinese writing from the time of the Shang kings.', why: 'Mike Xu showed the signs to experts in Beijing, and says that some of them agreed. Scholars of Olmec art see parts of a well-known Olmec picture, cut through when an older carving was made into axes.', by: 'Mike Xu', sources: [{ title: 'Sino-Platonic Papers, number 273', by: 'Zhang He, on the Olmec celts and Chinese writing', url: 'https://sino-platonic.org/complete/spp273_olmec_chinese_writing.pdf', year: 2017 }, { title: 'Brave new world', by: 'TCU Magazine', url: 'https://magazine.tcu.edu/winter-1999/brave-new-world/', year: 1999 }] },
    { id: 'cascajal', label: 'debated', text: 'The Olmec had writing by about 900 BC, the first in the Americas.', why: 'The Cascajal block, an 11.5 kg slab of serpentinite with 62 signs, was found in a heap of gravel, not in a dig, so its age is argued from what lay round it. A study of its surface in 2019 supports it. Nobody can read it.', sources: [{ title: 'Cascajal Block', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Cascajal_Block' }] },
    { id: 'columns', label: 'measured', text: 'The tomb is about 3 by 2 metres inside and 1.8 to 2.2 metres high, built of basalt columns.', why: 'Measured when it was dug in 1942. The count of 44 columns comes from a single account.', sources: [tombs, inah] },
    { id: 'no-bodies', label: 'debated', text: 'Nobody was buried in the "royal tombs" of La Venta.', why: 'Hardly any human remains were found. A new look at the field drawings suggests that the tombs were all made in one short spell of building, and not one by one as kings died. The authors call them substitute burials. The older view, of two young people wrapped in bundles, rests on poor traces of bone.', sources: [tombs] },
    { id: 'mirrors', label: 'debated', text: 'The Olmec lit fires with hollow mirrors of iron ore.', why: 'The mirrors are real, finely curved, and polished. Tests show that a small bright copy can light blackened cotton. No scorched tinder says that the Olmec did it.', sources: [mirror] },
    { id: 'rubber', label: 'measured', text: 'People near here were making solid rubber balls by about 1600 BC.', why: 'More than a dozen came out of the spring at El Manatí, in Veracruz, where the mud had kept them. They are the oldest known. The ball game was played for the next three thousand years, and still is.', sources: [{ title: 'Rubber Ball Recipe', by: 'Archaeology Magazine', url: 'https://archaeology.org/issues/july-august-2024/digs-discoveries/rubber-ball-recipe/', year: 2024 }, { title: 'The Mesoamerican Ballgame', by: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/essays/the-mesoamerican-ballgame' }] },
    { id: 'moved', label: 'measured', text: 'Most of the stones are no longer here. In 1957 and 1958 they were trucked to a park in Villahermosa.', why: 'Oil works were spreading over the site. The poet Carlos Pellicer had the monuments moved, and arranged them among the trees. The Parque-Museo La Venta opened on 4 March 1958. Copies stand at the site today.', sources: [{ title: 'A park that’s heads above the rest', by: 'The Christian Science Monitor', url: 'https://csmonitor.com/2003/0924/p12s02-altr.html', year: 2003 }, { title: 'En riesgo, Poema vivo de Carlos Pellicer en el Parque Museo La Venta', by: 'Excélsior', url: 'https://www.excelsior.com.mx/expresiones/en-riesgo-poema-vivo-de-carlos-pellicer-en-el-parque-museo-la-venta/1721795' }] },
  ],
  idea: {
    title: 'A lost first civilisation, and what it knew', by: 'Luke Reagan, Graham Hancock, Michael Coe and John Carlson',
    text: [
      'Out of a swamp with no stone comes the first great sculpture of Mexico. It does not look like a beginning. The heads are perfect. The line of the city is ruled like a pencil stroke. Under the floor lies a thousand tonnes of green stone, placed with a jeweller’s care and never shown to anyone.',
      'Luke Reagan asks us to take the word "lost" seriously. We have no name, no king list, no story in their own words. We have named them after rubber. What we stare at, the heads, may not be what mattered most to them.',
      'Graham Hancock goes further. People who start this well, he argues, had teachers. The Olmec are heirs, and the bearded man on Stela 3 is one of those who left them the inheritance.',
      'Then there is a splinter of iron ore from San Lorenzo that swings when you float it. If it is what it seems, somebody in this wet green country had found the pull of the Earth itself, a thousand years before anybody wrote it down in China, and may have set a city by it.',
      'And they buried their best work, and remembered where. What else is down there?',
    ],
    claims: ['first', 'hancock', 'compass', 'checked', 'inside'],
  },
  settle: [
    'Scan the pyramid. Cosmic-ray cameras have found empty spaces inside Giza, and here the odd signal of the 1960s is still waiting.',
    'Read the whole genome of several people from Olmec graves, with the agreement of the communities who live there. Two short stretches of DNA are not enough.',
    'Find a second lodestone bar. One is an accident until there are two.',
    'Core the old river beds between here and the Tuxtlas for a sunken stone, a raft, or a buried road.',
    'Find signs like those of the Cascajal block in a layer that can be dated.',
  ],
  rebuilt: 'The land is measured, with the modern town and forest taken off by guesswork, and the swamp filled with water. The creek and landing are invented. The pyramid has its real height, but its steps, stair and colours follow recent ideas and our own taste. Heads, throne, tomb and offerings have published sizes. Their carving is ours, made from photographs, and heads that nobody can see here today stand about where they were found. The throne and the serpent have been moved close together. The size of the serpent stone is a guess. The pit is a little tidier than the real one, the colours and depths of its clays are ours, and so is the exact pattern of the mosaic. In Offering 4 the sizes are right as a range, but who stands exactly where, which way the group faces, and the colours and depths of the sand are our reading. The cut in front of the tomb is there to let you in. The houses, clothes and paint are invented.',
  threads: ['handbags', 'serpents', 'crossings', 'sky-watchers', 'pyramids'],
};
export default place;
