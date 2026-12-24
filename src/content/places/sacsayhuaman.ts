import type { Place, Source } from '../types';

const wiki: Source = { title: 'Sacsayhuamán', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Sacsayhuam%C3%A1n' };
const whe: Source = { title: 'Sacsayhuaman', by: 'World History Encyclopedia', url: 'https://www.worldhistory.org/Sacsayhuaman/' };
const quarrying: Source = { title: 'Inca Quarrying and Stonecutting', by: 'Jean-Pierre Protzen, Journal of the Society of Architectural Historians', url: 'https://doi.org/10.2307/990027', year: 1985 };
const worked: Source = { title: 'How The Incas Worked Stone', by: 'Science Frontiers, on Protzen’s work', url: 'https://www.science-frontiers.com/sf044/sf044p01.htm' };
const nova: Source = { title: 'Secrets of Lost Empires: Inca (transcript)', by: 'NOVA', url: 'https://www.pbs.org/wgbh/nova/transcripts/2404inca.html' };
const muyuq: Source = { title: 'Muyuq Marka', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Muyuq_Marka' };
const killke: Source = { title: 'Killke culture', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Killke_culture' };
const tunnel: Source = { title: 'Researchers Have Found an Inca Tunnel Beneath the Peruvian City of Cusco', by: 'Smithsonian Magazine', url: 'https://www.smithsonianmag.com/smart-news/researchers-have-found-an-inca-tunnel-beneath-the-Peruvian-city-of-cusco-180985872/', year: 2025 };
const worlds: Source = { title: 'The Cosmogony of the Three Worlds', by: 'Jan Peter de Jong, on Alfredo and Jesús Gamarra, at grahamhancock.com', url: 'https://grahamhancock.com/jongjp2/' };
const weary: Source = { title: 'Sacsayhuaman Panorama View. Cuzco, Inca Empire Capital', by: 'GoGeometry, retelling Garcilaso', url: 'https://gogeometry.com/incas/cuzco_sacsayhuaman_panorama_view.htm' };
const table: Source = { title: 'Coefficient of Friction', by: 'Roy Mech', url: 'https://www.roymech.co.uk/Useful_Tables/Tribology/co_of_frict.htm' };
const roll: Source = { title: 'Roll Me a Great Stone: A Brief Historiography of Megalithic Construction and the Genesis of the Roller Hypothesis', by: 'Barney Harris, Oxford Journal of Archaeology', url: 'https://discovery.ucl.ac.uk/id/eprint/10069133/1/Harris%20-2018-Oxford_Journal_of_Archaeology.pdf', year: 2018 };

const place: Place = {
  id: 'sacsayhuaman', name: 'Sacsayhuamán', where: 'Cusco, Peru', lat: -13.5078, lon: -71.9822, people: 'Inca', from: 1440, to: 1533,
  hook: 'Somebody took stones as heavy as twenty elephants, and fitted them together like a child’s puzzle.',
  question: 'How do you move a hundred-tonne stone, and then try it for size?',
  when: { hour: 8.6, day: 100, year: 1500 },
  stops: [
    {
      id: 'plaza', title: 'Teeth of stone', eye: [-134, 15, 6], look: [-62, 3, 47], when: { hour: 8.4 },
      text: [
        'You are at 3,580 metres, on the hill above Cusco. Three walls stand one behind another, and they run in zigzags for about 400 metres.',
        'No mortar holds them. Every stone is cut to the stones around it. No two are alike.',
        'The Spanish took it for a fortress. Later writers have seen a temple, a thunderbolt, and the teeth of a puma. It may have been more than one of these.',
      ],
      claims: ['size', 'labour', 'lightning', 'fort'],
    },
    {
      id: 'great-stone', title: 'The largest one', eye: [-84, 2, 29], look: [-76, 4.4, 46], when: { hour: 9.4 },
      text: [
        'Stand next to it. The tallest stone is more than eight metres high, and most estimates put it between 120 and 200 tonnes.',
        'Now look at the joints. The edges are sunk and the faces swell, as if the wall had been made of something soft and then set hard.',
        'Percy Fawcett heard a story in these mountains, about a bird that rubs a leaf on rock until the rock goes soft enough to dig a nest. He began to wonder.',
      ],
      claims: ['largest', 'pounded', 'plant', 'cast'],
    },
    {
      id: 'drag', title: 'Move it yourself', eye: [-131, 6.5, 8], look: [-98, 3, 23], when: { hour: 8.8 },
      text: [
        'Here is a stone, a road, and a rope. Choose how heavy, how steep, and what is underfoot. Then see if your people can shift it.',
        'Try dry earth first. Then pour water on clay.',
        'The hard part comes after. Old stories here tell of a great stone that got tired on the way, wept blood, and never arrived.',
      ],
      claims: ['haul', 'tired', 'dragged', 'ollantaytambo', 'nova-pull'],
    },
    {
      id: 'throne', title: 'The Inca’s throne', eye: [-13.4, 3.5, -48], look: [-31, 1.2, -40.5], when: { hour: 10.2 },
      text: [
        'Across the plaza the rock itself has been carved. Steps climb from both sides to a seat, as sharp as if they were cut last week.',
        'It is called the throne of the Inca. In Quechua it has another name, which one guide gives as "where the monkey stands up".',
        'Nobody knows what it was for. Sit there, though, and the whole length of the walls is laid out in front of you.',
      ],
      claims: ['throne'],
    },
    {
      id: 'slides', title: 'The slides', eye: [37, 6, -106], look: [12, 3.2, -86], when: { hour: 15 },
      text: [
        'Behind the throne the hill turns to glass. Long rounded grooves run down it, smooth enough to slide on.',
        'No mason made these. Two geologists think the whole hill is the polished face of a fault, where one mass of rock was dragged over another.',
        'So the Earth had already done here, to a hillside, what the builders did to their stones: rubbed rock on rock until it shone.',
      ],
      claims: ['slides'],
    },
    {
      id: 'towers', title: 'The round tower', eye: [8, 14, 100], look: [26, -1, 128], when: { hour: 9.8 },
      text: [
        'On top of the hill are three rings of stone. This was Muyuq Marka, the round tower. Two square towers stood beside it.',
        'In May 1536 Manco Inca’s army took this hill and tried to win back the city below. Juan Pizarro was hit by a stone here, and died of it.',
        'The towers were pulled down for their stone. The great walls were too heavy to steal. Raise the towers and see what the city looked up at.',
      ],
      claims: ['rings', 'battle', 'killke', 'older'],
    },
    {
      id: 'city', title: 'The puma’s body', eye: [-14, 4.2, 192], look: [2, 9.6, 229], when: { hour: 8.8, year: 2026 },
      text: [
        'Cusco, as it is now: tiled roofs on Inca streets, and people whose ancestors built the walls. Two buried rivers still run under the old centre.',
        'Draw the puma. The fortress is the head, the rivers draw the sides, and they meet at the tail. In Quechua the meeting place is still called Pumachupan, the puma’s tail.',
        'Then follow the tunnel. For centuries people here have told of a way underground from the Temple of the Sun to this hill. In 2025 archaeologists said they had found it.',
      ],
      claims: ['puma', 'tunnel', 'earthquakes'],
    },
  ],
  claims: [
    { id: 'size', label: 'measured', text: 'Three terrace walls run in zigzags for about 400 metres, each some 6 metres high where they are whole.', why: 'You can put a tape on them. The figure for length changes with where you start and whether you follow the zigzags, so sources run from 400 to 540 metres.', sources: [wiki] },
    { id: 'largest', label: 'debated', text: 'The largest stone weighs between about 120 and 200 tonnes.', why: 'Its height, a little over 8 metres, is easy to measure. Nobody has weighed it, and nobody can see how far back it goes. Older books say 300 tonnes and more, which few now accept.', sources: [wiki] },
    { id: 'labour', label: 'debated', text: 'Twenty thousand people worked here at a time: 4,000 cutting stone, 6,000 hauling it on ropes of leather and fibre, the rest digging and laying foundations.', why: 'The soldier Pedro Cieza de León wrote this down in the 1550s, from what Inca people told him. The numbers are round, and he was not there. They do match what the sums say about dragging.', by: 'Pedro Cieza de León', sources: [wiki] },
    { id: 'fort', label: 'debated', text: 'The walls were built as a fortress.', why: 'Zigzags let defenders strike from two sides, and Inca soldiers held the place in 1536. But the finest walls face an open plaza and a carved hill, and the Spanish also heard of temples and storehouses here.', sources: [whe] },
    { id: 'lightning', label: 'speculative', text: 'The zigzag is a thunderbolt: the walls honour the god of thunder and rain.', why: 'The archaeologist Federico Kauffmann Doig argued that this was a temple to the power of water, and thunder was worshipped in Cusco. No early writer whom we have found says the zigzag stood for lightning.', by: 'Federico Kauffmann Doig and others', sources: [{ title: 'Machu Picchu, tomo II', by: 'Federico Kauffmann Doig and others', url: 'https://www.scribd.com/document/449211923/Macchu-Picchu-tomo-II-et-al-Kauffman-Doig-pdf' }] },
    { id: 'pounded', label: 'accepted', text: 'The stones were shaped by pounding with harder stones, and fitted by trial and error.', why: 'Jean-Pierre Protzen shaped blocks this way himself, and found the same dimples on Inca walls. He also said plainly that he did not know how stones of 100 tonnes were handled while they were being fitted. Nobody does.', by: 'Jean-Pierre Protzen', sources: [quarrying, worked] },
    { id: 'plant', label: 'speculative', text: 'The builders knew a plant whose juice softens stone, and used it to make the joints.', why: 'Fawcett set the story down, and Spanish-era writers tell of birds with such a leaf. It would explain the swollen faces beautifully. No one has shown a plant that does this to limestone at any useful depth, though weak acids do etch it.', by: 'Percy Fawcett, from stories he was told', sources: [{ title: 'Inca Stone-Dissolving Plants', by: 'Jason Colavito, who reprints the sources', url: 'https://www.jasoncolavito.com/inca-stone-dissolving-plants.html' }, { title: 'Books: Fawcett of the Mato Grosso', by: 'Time', url: 'https://time.com/archive/6825665/books-fawcett-of-the-mato-grosso/', year: 1953 }] },
    { id: 'cast', label: 'against', text: 'The blocks were poured, like concrete, and set in place.', why: 'The chemist Joseph Davidovits has argued in journals that some blocks at Puma Punku, in Bolivia, are man-made stone. For these walls we found only popular reports. The blocks here are limestone like the rock nearby, unfinished ones lie in Inca quarries, and hammer marks show on the faces.', by: 'Joseph Davidovits and others', sources: [{ title: 'Ancient geopolymer in south-American monument. SEM and petrographic evidence', by: 'Davidovits, Huaman and Davidovits, Materials Letters', url: 'https://hal-u-picardie.archives-ouvertes.fr/hal-03633102v1', year: 2019 }, quarrying] },
    { id: 'haul', label: 'accepted', text: 'Enough people on ropes can move a 100-tonne stone over a prepared road.', why: 'The sums allow it: about 1,400 people on level dry earth, or some 700 on wet clay. Our drag figures come from engineers’ tables, and from Protzen’s own reckoning that 140 tonnes up a 10 degree ramp needs 2,400 people. The distances are one geologist’s 15 km for the limestone, though others put it nearer, and 35 km for Rumiqolqa, whose stone went into finer buildings. No one has tried it with a stone this size here.', sources: [table, worked, roll, { title: 'Friction Physics Reveals Details Of How People Hauled 100-Plus-Ton Stones To China’s Forbidden City', by: 'Popular Science', url: 'https://www.popsci.com/article/technology/friction-physics-reveals-details-how-people-hauled-100-plus-ton-stones-chinas/' }, { title: 'Monuments, Megaliths, and Inca Builders', by: 'Roseanne Chambers', url: 'https://roseannechambers.com/monuments-megaliths-and-inca-builders/' }, { title: 'Evidence for Long-Distance Transportation of Building Stones in the Inka Empire, from Cuzco, Peru to Saraguro, Ecuador', by: 'Dennis Ogburn, Latin American Antiquity', url: 'https://www.cambridge.org/core/journals/latin-american-antiquity/article/abs/evidence-for-longdistance-transportation-of-building-stones-in-the-inka-empire-from-cuzco-peru-to-saraguro-ecuador/B8E7D16D8941A3FD0BF846CC744594A6' }] },
    { id: 'tired', label: 'debated', text: 'One great stone broke loose on a slope and killed three or four thousand of the people hauling it.', why: 'Garcilaso, whose mother was an Inca princess, had it as a spoken tradition: 20,000 people on the ropes, and a stone that got tired and wept blood. The number may have grown in the telling. That stones ran away on slopes is all too likely.', by: 'Garcilaso de la Vega', sources: [weary] },
    { id: 'dragged', label: 'measured', text: 'Drag marks survive on large blocks at Ollantaytambo, in the Sacred Valley.', why: 'Protzen recorded polish and scratches on blocks brought from the Kachiqhata quarry over gravel roads. Fine blocks from the Rumiqolqa quarry show no such marks, so those must have travelled some other way.', sources: [quarrying, worked] },
    { id: 'ollantaytambo', label: 'measured', text: 'Great blocks lie abandoned along the road between the quarry and the temple at Ollantaytambo.', why: 'They are still there. People call them the tired stones. Protzen traced the ramps and roads they were on when work stopped.', sources: [quarrying] },
    { id: 'nova-pull', label: 'measured', text: 'In a filmed trial, 250 people pulled a real 15-tonne Inca block up a cobbled slope of about 8 degrees.', why: 'At first it would not budge. Then somebody used levers, and it went. Set our toy to 15 tonnes, 8 degrees and gravel and it asks for about 220 people, which is uncannily close.', sources: [nova] },
    { id: 'throne', label: 'debated', text: 'The carved steps across the plaza were a seat for the Inca at ceremonies.', why: 'The name is modern and no early account that we have found describes it in use. An altar, a place for offerings, or a model of a mountain would fit as well.', sources: [{ title: 'Sacsayhuaman, Capital of the Inca Empire', by: 'CuscoPeru.com', url: 'https://www.cuscoperu.com/en/travel/cusco/archaeological-centers/sacsayhuaman/' }] },
    { id: 'slides', label: 'debated', text: 'The slides are the polished face of an ancient fault, not the work of ice, lava or people.', why: 'The geologists Moores and Wahl weighed all three. Ice never came within 250 metres of this height, and the hill is not lava. They say the fault is probable, not proved.', by: 'Moores and Wahl', sources: [{ title: 'Rodadero Slides', by: 'Atlas Obscura, citing The Art of Geology', url: 'https://atlasobscura.com/places/rodadero-slides' }] },
    { id: 'rings', label: 'measured', text: 'The round tower stood on three rings of wall, the outer one about 22 metres across.', why: 'The rings were dug out in 1934 and have been measured at 22.2, 15 and 9.35 metres. Channels run between them, so many think that it held water. One early Spaniard saw towers here before they fell, and still we do not agree on how high they were.', sources: [muyuq, { title: 'Dome', by: 'MIT Libraries, image record of the tower', url: 'https://dome.mit.edu/handle/1721.3/26903' }] },
    { id: 'battle', label: 'accepted', text: 'In May 1536 Inca soldiers held Sacsayhuamán against the Spanish and their Andean allies. Juan Pizarro was struck by a stone here and died.', why: 'Several people who were there wrote about it. They disagree about how many fought: 100,000 and 200,000 are both given for the Inca side.', sources: [{ title: 'The Siege of Cusco in 1536-7', by: 'World History Encyclopedia', url: 'https://www.worldhistory.org/article/2020/the-siege-of-cusco-in-1536-7/' }] },
    { id: 'killke', label: 'debated', text: 'People of the Killke culture were building on this hill in the 1100s, three centuries before the Inca empire.', why: 'Their pottery has been found under Inca work, and rooms and channels that may be theirs came to light at the edge of the site in 2008. That they built any of the great walls is a minority view.', sources: [killke, wiki] },
    { id: 'older', label: 'speculative', text: 'The giant walls belong to a much older people. The Inca found them, mended them and added the smaller work.', why: 'Garcilaso says that the walls looked like the work of enchantment or demons, even to those who had seen them. Limestone blocks are hard to date. Against it: Inca people told the Spanish which of their kings built this, and no tools or homes of an older great builder have been found.', by: 'Alfredo and Jesús Gamarra; Graham Hancock', sources: [worlds, { title: 'Fingerprints of the Gods', by: 'Graham Hancock', year: 1995 }, wiki] },
    { id: 'puma', label: 'debated', text: 'Inca Cusco was laid out in the shape of a puma, with Sacsayhuamán as its head.', why: 'Two early writers, Betanzos and Sarmiento, compare the city to a lion’s body, and John Rowe read that as a real plan in 1967. Tom Zuidema replied that it was a figure of speech for the people of the city, and had been bent by European ideas.', by: 'Manuel Chávez Ballón and John Rowe', sources: [{ title: 'What Kind of a Settlement Was Inca Cuzco?', by: 'John H. Rowe, Ñawpa Pacha 5', year: 1967 }, { title: 'Imperial Construction in the Inca City of Cuzco: a Material Approach to the Ideological, Political, & Cosmological Implications of Building Stone Choice', url: 'https://www.academia.edu/25996151/Imperial_Construction_in_the_Inca_City_of_Cuzco_a_Material_Approach_to_the_Ideological_Political_and_Cosmological_Implications_of_Building_Stone_Choice' }] },
    { id: 'tunnel', label: 'debated', text: 'A tunnel about 1,750 metres long, the chinkana, joins the Temple of the Sun in Cusco to Sacsayhuamán.', why: 'Jorge Calero and Mildred Fernández announced it in January 2025, from old accounts, sound tests and ground radar. They began to dig that May. By the last reports we found, from early 2026, nobody had walked the main passage, and no full study was out.', by: 'Jorge Calero Flores and Mildred Fernández Palomino', sources: [tunnel, { title: 'Sacsayhuamán 2026: Ticket, Hours, Tunnel Dig & Inti Raymi', by: 'Evolution Treks Peru', url: 'https://www.evolutiontreksperu.com/sacsayhuaman-fortress-peru-guide-tours-hiking-maps-buildings-facts-and-history/' }] },
    { id: 'earthquakes', label: 'accepted', text: 'Earthquakes in 1650 and 1950 wrecked much of Spanish Cusco, while Inca walls beneath it stood.', why: 'The convent of Santo Domingo fell both times. The Inca temple under it stayed up. The 1950 shock was only about magnitude 5.7, yet it damaged more than half the city’s buildings. How far the stone shapes themselves deserve the credit has hardly been tested.', sources: [{ title: 'Church and Convent of Santo Domingo, Cusco', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Church_and_Convent_of_Santo_Domingo,_Cusco' }, { title: 'Earthquakes and architecture', by: 'Geography, Geology & Environment at the University of Hull', url: 'https://gees-talk.blogspot.com/2016/08/earthquakes-and-architecture-ancient.html', year: 2016 }, { title: 'Continuous Seismic Monitoring of a Colonial Church in Cusco, Peru', url: 'https://www.researchgate.net/publication/392749331_Continuous_seismic_monitoring_of_a_colonial_church_in_Cusco_Peru_unveiling_remarkable_soil-structure_interaction_and_nonlinear_dynamics' }] },
  ],
  idea: {
    title: 'Stone that was once soft', by: 'Percy Fawcett, Alfredo and Jesús Gamarra, Joseph Davidovits',
    text: [
      'Forget what you know about stone and use your eyes. These blocks bulge like dough. They sag into one another at the corners. The joints curve, and follow the curve all the way through.',
      'A mason who works by trial and error likes straight cuts and small blocks. Whoever built this chose the hardest shapes there are, at the greatest size there is, for three walls, hundreds of times over. That makes sense only if, for them, it was easy.',
      'The Andes remember how it was easy. There was a leaf, and a bird that knew it. The Gamarras, father and son, studied these walls and concluded that they were shaped while the stone could still be moulded, in an age long before the Inca.',
      'Davidovits comes at it from the laboratory. He makes stone out of powders at the temperature of a kitchen, and he thinks he has found the same trick in the Andes.',
      'And Garcilaso, who played on this hill as a boy, wrote that people who saw it could hardly believe that men had made it. If a method was lost, it was lost before he could ask.',
      'For another road to soft stone, by way of acid mud, see the wall at Machu Picchu.',
    ],
    claims: ['plant', 'cast', 'older', 'pounded'],
  },
  settle: [
    'Take thin slices across a joint. Stone that was softened or poured would have lost its fossils and its natural grain at the face. Pounded stone would be crushed there and whole beneath.',
    'Date the last sunlight on the hidden faces between the great blocks, or charcoal sealed under the lowest course. Either could show whether the walls are 600 years old or much more.',
    'Walk the tunnel. One party with a rope and a survey instrument, from one end to the other, would end five centuries of stories.',
    'Haul a real 100-tonne block over wet clay, uphill, and count the people.',
  ],
  rebuilt: 'The hill, the valley and the heights are measured. The three walls follow the real line, length and number of teeth, but the exact plan and every stone in them are our invention, and weights are reckoned from size. The rings of the round tower are the right width. How tall the towers were, their roofs, and the sheds behind them are guesses. The throne and slides are simplified, and set closer together than they are. The haul road is ours. The roofs of Cusco are scattered by rule, and stand for the city today.',
  threads: ['fitted-stones'],
};
export default place;
