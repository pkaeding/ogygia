import { EYE, GATE, PLAZA, TEMPLE, atGate, onCorridor, onTemple } from '../../core/chankillo';
import { bc } from '../../core/time';
import type { Place, V3 } from '../types';

const V = ([x, z]: [number, number], y: number): V3 => [x, y, z];

const main = { title: 'Chankillo: A 2300-Year-Old Solar Observatory in Coastal Peru', by: 'Iván Ghezzi and Clive Ruggles, Science 315', url: 'https://www.science.org/doi/10.1126/science.1136415', year: 2007 };
const social = { title: 'The social and ritual context of horizon astronomical observations at Chankillo', by: 'Iván Ghezzi and Clive Ruggles', url: 'https://www.cambridge.org/core/services/aop-cambridge-core/content/view/F324EF9E0FB0FC45FBFBD448B7B4583A/S1743921311012567a.pdf/the-social-and-ritual-context-of-horizon-astronomical-observations-at-chankillo.pdf', year: 2011 };
const trece = { title: 'Las Trece Torres de Chankillo: arqueoastronomía y organización social en el primer observatorio solar de América', by: 'Iván Ghezzi and Clive Ruggles, Boletín de Arqueología PUCP 10', url: 'https://repositorio.pucp.edu.pe/items/c15e54ee-af83-4aec-90ac-5c41e15d5acf' };
const portal = { title: 'Chankillo, Peru', by: 'UNESCO Portal to the Heritage of Astronomy', url: 'https://web.astronomicalheritage.net/show-entity?identity=51&idsubentity=1' };
const study = { title: 'Chankillo, Peru (case study)', by: 'Iván Ghezzi', url: 'https://web.astronomicalheritage.net/images/astronomicalheritage.net/documents/ts2/TS2-05-Chankillo.pdf' };
const listed = { title: 'Chankillo Archaeoastronomical Complex', by: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/1624/', year: 2021 };
const war = { title: 'Religious Warfare at Chankillo', by: 'Iván Ghezzi', url: 'https://www.researchgate.net/publication/227033146_Religious_Warfare_at_Chankillo', year: 2006 };
const news = { title: 'Mystery Towers in Peru Are an Ancient Solar Calendar', by: 'Science 315', url: 'https://www.science.org/doi/10.1126/science.315.5816.1206a', year: 2007 };
const malville = { title: 'Astronomy and ceremony at Chankillo: An Andean perspective', by: 'J. McKim Malville', url: 'https://www.cambridge.org/core/journals/proceedings-of-the-international-astronomical-union/article/astronomy-and-ceremony-at-chankillo-an-andean-perspective/47A3D34DCD32EB67C3C4840C0C10F0E3', year: 2011 };
const brosch = { title: 'Thinking about Archeoastronomy', by: 'Noah Brosch, arXiv', url: 'https://arxiv.org/pdf/1103.5600', year: 2011 };
const past = { title: 'An ancient solar observatory', by: 'The Past, World Archaeology', url: 'https://the-past.com/world-archaeology/134/news/an-ancient-solar-observatory/' };
const older = { title: 'Structure for observing celestial movements predates the Chankillo observatory', by: 'Heritage Daily', url: 'https://www.heritagedaily.com/2025/11/structure-for-observing-celestial-movements-predates-the-chankillo-observatory/156469', year: 2025 };
const fox = { title: 'Discovery of Oldest Known Art and Agriculture Calendar in New World', by: 'Newswise', url: 'https://www.newswise.com/articles/discovery-of-oldest-known-art-and-agriculture-calendar-in-new-world' };
const caral = { title: 'The River and the Sky: Astronomy and Topography in Caral Society, America’s First Urban Centers', by: 'A. César González-García and others, Latin American Antiquity 32', url: 'https://arxiv.org/pdf/2110.02581', year: 2021 };
const valleys = { title: 'Chankillo and the Monumental Astronomical Traditions of the Casma, Sechin, and Nepeña Valleys', by: 'UNESCO tentative list', url: 'https://whc.unesco.org/en/tentativelists/7055/' };
const fall = { title: 'Fall of a Sacred Fortress', by: 'Archaeology Magazine', url: 'https://archive.archaeology.org/1005/abstracts/peru.html', year: 2010 };
const wood = { title: 'Primera serie dendroarqueológica en los Andes Centrales: resultados preliminares de Chankillo, Casma', by: 'Iván Ghezzi and others', url: 'https://www.researchgate.net/publication/283169201_Primera_serie_dendroarqueologica_en_los_Andes_Centrales_resultados_preliminares_de_Chankillo_Casma' };
const pillars = { title: 'Inca Pillars of Society', by: 'Science', url: 'https://www.science.org/content/article/inca-pillars-society' };
const titicaca = { title: 'The Sanctuary of Titicaca: Where the Sun Returns to Earth', by: 'David Dearborn, Matthew Seddon and Brian Bauer, Latin American Antiquity', url: 'https://www.researchgate.net/publication/272574538_The_Sanctuary_of_Titicaca_Where_the_Sun_Returns_to_Earth', year: 1998 };
const cult = { title: 'Return of the Sun Cult', by: 'Smithsonian Magazine', url: 'https://www.smithsonianmag.com/science-nature/return-of-the-sun-cult-152321532/' };

const place: Place = {
  id: 'chankillo', name: 'Chankillo', where: 'Casma valley, Peru', lat: -9.559, lon: -78.2315, people: 'Builders whose own name is lost', from: bc(300), to: bc(200),
  hook: 'Thirteen towers stand along a desert ridge like teeth. The Sun comes up between them, and the gap it picks tells you the date.',
  question: 'Could you read the day of the year off a mountain?',
  when: { hour: 6.66, day: 0, year: bc(250) }, threads: ['sky-watchers'],
  stops: [
    {
      id: 'dawn', title: 'Between which two teeth?', eye: [EYE.x, EYE.up, EYE.z], look: [EYE.x + 6, EYE.up + 0.85, EYE.z], when: { hour: 6.1 }, stay: true,
      text: [
        'It is cold and still. A crowd stands in the dark in one of the driest places on Earth. Everybody is looking at the same ridge, and nobody is talking.',
        'Thirteen towers stand up there like teeth. The Sun is about to come up between two of them. Tomorrow it will come up a little to one side.',
        'In June it rises just past the left-hand end of the row. In December, at the right-hand end. Then it turns back. The whole year fits on this one hill.',
        'Slide the day, and watch it walk.',
      ],
      claims: ['spans', 'precise', 'ten'],
    },
    {
      id: 'corridor', title: 'The blind white passage', eye: V(onCorridor(15, 0.15), 1.62), look: V(onCorridor(-6, 0), 1.75), when: { hour: 7.05, day: 292 }, stay: true,
      text: [
        'This is how you got to the spot. A passage 40 metres long, plastered and painted white, with walls too high to see over. It has no door into the building beside it.',
        'So you walk, and you see nothing but white and sky. Then the walls stop, and the whole row is there at once.',
        'Right here, at the open end, people left pots, shells and stone tools. At no other doorway in Chankillo have such gifts turned up. Walk out and see why.',
      ],
      claims: ['corridor', 'few'],
    },
    {
      id: 'read', title: 'Now you are the watcher', eye: [EYE.x, EYE.up, EYE.z], look: [EYE.x + 6, EYE.up + 0.85, EYE.z], when: { hour: 6.63 }, stay: true,
      text: [
        'We have picked a morning and we are not telling you which. The Sun is just clearing the ridge. What day is it?',
        'There is a catch, and the watchers knew it. The Sun passes every gap twice a year, once going out and once coming back. You have to remember which way it is going.',
        'Count the towers. Answer. Then try to beat yourself.',
      ],
      claims: ['precise', 'chiefs'],
    },
    {
      id: 'luck', title: 'What if it is only luck?', eye: [70, 138, 495], look: [372, -8, 262], when: { hour: 7.6, day: 40 },
      text: [
        'People see patterns in stones all the time. So test it. Gold lines run from the white passage to the first Sun of June and of December. The blue ones run to the two ends of the row.',
        'Now throw the towers down anywhere, lying any way, and see how often the ends fit the year.',
        'It hardly ever happens. The ridge was here already, though. What people chose was how long to make the row, and above all where to stand.',
      ],
      claims: ['chance', 'long-row'],
    },
    {
      id: 'moon', title: 'The Moon will not behave', eye: [EYE.x, EYE.up, EYE.z], look: [EYE.x + 6, EYE.up + 0.85, EYE.z], when: { hour: 19.6, day: 274 }, stay: true,
      text: [
        'The Sun does the same thing every year. The Moon crosses its whole range in a month, and the range itself swells and shrinks over 18.6 years.',
        'In some years the full Moon comes up well outside the towers, over the mountain. Nine years later it stays inside the row.',
        'Thirteen towers, and twelve or thirteen moons in a year: it is hard not to wonder. In the hilltop fort, the diggers found a passage that faces the Moon at the far end of its swing.',
      ],
      claims: ['moon', 'eclipse', 'moon-passage'],
    },
    {
      id: 'towers', title: 'Stairs to nowhere', eye: [449, 5.2, 131], look: [441.5, 2.6, 157], when: { hour: 9, day: 91 },
      text: [
        'Close up, each tower is a solid block of stone and mud, flat on top. There is no room inside. Each one has two stairs let into it, one from the north and one from the south.',
        'Up, across, down, and up the next one, thirteen times. Why would a pointer on a skyline need stairs?',
        'Nothing was found on the tops to say what people did there. Some of the stairs are too steep to climb with any dignity.',
      ],
      claims: ['size', 'stairs', 'wood'],
    },
    {
      id: 'plaza', title: 'Somebody in the Sun', eye: [PLAZA.x, 1.7, PLAZA.z], look: [441, 6.4, 158], when: { hour: 16.9, day: 91 }, stay: true,
      text: [
        'Now the other side of the hill, on the shortest day of the southern year. This was the public side: a big plaza, stores for maize beer, panpipes and thorny oyster shell left as gifts.',
        'The Sun is going down behind Tower 1, the tallest. A few people have climbed up.',
        'From where you stand they turn black, and then they are inside the Sun.',
      ],
      claims: ['feast', 'chiefs', 'inca'],
    },
    {
      id: 'gate', title: 'A gate that locks the wrong way', eye: V(atGate(15, 6), 1.9), look: [GATE.x, 3.4, GATE.z], when: { hour: 8.2, day: 300 },
      text: [
        'Up on the hill stands the largest building: three rings of wall, the outer one up to 8 metres high and 6.5 thick. It looks like a fort to anybody who has ever seen a fort.',
        'But there are nine gates, which is a lot of holes in a fort. There is no water. And the holds for the bars are on the outside.',
        'Close the gate, and ask yourself who is being kept from whom.',
      ],
      claims: ['fort', 'bars', 'battles'],
    },
    {
      id: 'pillars', title: 'Somebody meant this', eye: V(onTemple(21, 9), 4.6), look: [TEMPLE.x, 1.9, TEMPLE.z], when: { hour: 7, day: 274 },
      text: [
        'Behind the last wall stood the Temple of the Pillars. Then, one day, people came in and broke it. Walls, pillars, sacred images.',
        'They did not stop there. They carried stone up and buried the wreck. Then Chankillo was left empty, and the Sun went on keeping its appointments with nobody there.',
        'You do not work that hard to destroy something you do not believe in.',
      ],
      claims: ['smashed', 'who'],
    },
  ],
  claims: [
    { id: 'spans', label: 'accepted', text: 'Seen from two spots, one on each side, the row of towers is as wide as the Sun’s whole yearly swing along the horizon.', why: 'Surveyed by Ghezzi and Ruggles, who found that it fits almost exactly. We worked it out again over a satellite height model of the real ridge: June lands just left of Tower 1, December on Tower 13, and the equinox between Towers 6 and 7, as they report.', by: 'Iván Ghezzi and Clive Ruggles', sources: [main, social] },
    { id: 'precise', label: 'debated', text: 'A practised watcher could tell the date here to within two or three days.', why: 'That is the excavators’ figure. UNESCO’s listing says one to two days. Both hold for most of the year, but not close to the solstices, when the Sun hardly moves. Nobody has found a record that somebody kept such a count.', by: 'Iván Ghezzi and Clive Ruggles', sources: [portal, listed] },
    { id: 'ten', label: 'debated', text: 'The gaps cut the year into stretches of ten to twelve days, and that was the point of them.', why: 'The first half can be measured: in the middle of the row, gap follows gap about every ten days. Whether anybody counted time in tens here is not known.', sources: [cult, main] },
    { id: 'corridor', label: 'measured', text: 'The western watching point is the open end of a passage 40 metres long, and offerings lay there and at no other doorway.', why: 'It was dug by Ghezzi’s team. They give the passage as 2.4 metres wide, with walls once about 2.2 metres high, plastered and painted white, and no way through into the building beside it.', by: 'Iván Ghezzi', sources: [social, study] },
    { id: 'few', label: 'debated', text: 'Only a few people were ever let through to watch from here.', why: 'The way in was narrow and could be controlled, and there is room for very few at the end. That it was for a chosen few is a reading of the building, though a natural one.', by: 'Iván Ghezzi and Clive Ruggles', sources: [social] },
    { id: 'chiefs', label: 'speculative', text: 'Whoever could say what the Sun would do next could tell everybody else what to do.', why: 'Ghezzi and Ruggles think the towers propped up a rising class of warrior leaders with a cult of the Sun. It fits the guarded passage and the warrior figures found here. No ruler’s grave or name has turned up.', by: 'Iván Ghezzi and Clive Ruggles', sources: [social, trece] },
    { id: 'chance', label: 'measured', text: 'A row of this length, set down at random near a watcher, spans the year from end to end about one time in a thousand.', why: 'This is our own sum, and you can run it yourself on this page. It allows an error of one tower and one gap at each end. Change the rules and the number changes, but it stays small. It cannot tell you why people did it.', sources: [main] },
    { id: 'long-row', label: 'debated', text: 'The row is about 300 metres long.', why: 'Most accounts say so, and the usual story deserves checking too. The published towers and gaps add up to about 200, and so do published map positions of the two ends. Only a 200 metre row fits the Sun from here, so that is what we built.', sources: [portal, { title: 'Chankillo: The Oldest Sun Observatory in the Americas', by: '360 on History', url: 'https://360onhistory.com/blog-posts/chankillo-oldest-sun-observatory-americas/' }] },
    { id: 'moon', label: 'speculative', text: 'The towers were stations of the Moon, for ceremonies on its bright nights.', why: 'McKim Malville offers this himself with a caution: a Moon calendar would want uneven gaps, and these are even. In its widest years the Moon also rises well past both ends of the row, as you can see here. Ghezzi and Ruggles leave room for some link.', by: 'J. McKim Malville', sources: [social, malville] },
    { id: 'eclipse', label: 'against', text: 'The site was built to follow the Moon from the fort, and to warn of eclipses.', why: 'It is a bold thought: the towers would track the Moon through its long swing. Seen from the fort, though, the row covers only about 11 degrees of the horizon, and the Moon needs nearly 60. The sum is ours, from the map.', by: 'Georgelin, as told by Noah Brosch', sources: [brosch] },
    { id: 'moon-passage', label: 'debated', text: 'A passage in the fortified temple was lined up on the Moon at the far end of its 18.6-year swing.', why: 'Announced by the excavators. One passage has to point somewhere, so this needs its full measurements in print before anybody can say how good the match is.', by: 'Iván Ghezzi and colleagues', sources: [past, older] },
    { id: 'size', label: 'measured', text: 'The towers cover 75 to 125 square metres each, stand 2 to 6 metres high, and leave gaps of 4.7 to 5.1 metres.', why: 'From the survey. The even gaps matter: they make the row work like the marks on a ruler.', sources: [portal, study] },
    { id: 'stairs', label: 'speculative', text: 'People climbed over the towers one after another, and the skyline calendar came second.', why: 'McKim Malville points at the double stairs, and thinks of ceremony on the move more than of measuring. He sees a climb from the Earth towards the Sun. Ghezzi also thinks the tops were used at special times. The tops are bare, so neither view has a find to lean on.', by: 'J. McKim Malville', sources: [malville, study] },
    { id: 'wood', label: 'measured', text: 'The wooden lintels are still in place over the gates after more than 2,000 years.', why: 'They are algarrobo, a desert tree. Rings from many of them were matched to one another, and radiocarbon places the building between about 400 and 200 BC. In a wetter land they would be gone.', by: 'Iván Ghezzi and others', sources: [wood] },
    { id: 'feast', label: 'accepted', text: 'Crowds gathered on the eastern side for feasts.', why: 'The plaza is large and open, with offerings, panpipes, thorny oyster and places to keep maize beer. The two sides seem to have been for different people: few in the west, many in the east.', by: 'Iván Ghezzi and Clive Ruggles', sources: [social, { title: 'Peru’s Sunny View', by: 'Science News', url: 'https://www.sciencenews.org/article/perus-sunny-view' }] },
    { id: 'inca', label: 'speculative', text: 'The Inca, some 1,700 years later, inherited the idea when they set up Sun pillars round Cusco.', why: 'Spanish writers describe the pillars, though they disagree on how many there were, and remains of two stand above the Island of the Sun. The idea is alike. No chain of sites joins them across all those centuries, and a good idea can be had twice.', sources: [pillars, titicaca, main] },
    { id: 'fort', label: 'debated', text: 'The building on the hill was a fortified temple.', why: 'It has been called a fort, a refuge, a temple and a stage for ceremonial battles. Thick walls and parapets say fort. The many gates, the lack of water and the pillared temple inside say otherwise. Ghezzi argues that a holy place was just what an enemy would go for.', by: 'Iván Ghezzi', sources: [war, news] },
    { id: 'bars', label: 'measured', text: 'The holds for barring the gates are on the outside of the walls.', why: 'Ghezzi lists them so. What it means is open. Perhaps the gates were shut to keep the crowd’s eyes out, or to keep something in.', by: 'Iván Ghezzi', sources: [war] },
    { id: 'battles', label: 'speculative', text: 'The walls were a stage for battles fought as a rite.', why: 'Figures from Chankillo show warriors in pairs, as if in duels, and people in the Andes still hold ritual fights today. The wrecking of the temple, on the other hand, looks real enough.', sources: [news, war, { title: 'In Bolivia’s Andes, Indigenous Quechua settle disputes with ritual dance, hand-to-hand combat', by: 'NBC News', url: 'https://www.nbcnews.com/news/latino/bolivias-andes-indigenous-quechua-settle-disputes-ritual-dance-hand-ha-rcna151077' }] },
    { id: 'smashed', label: 'accepted', text: 'The temple was wrecked and buried on purpose.', why: 'Walls, pillars and images were broken all through, and a thick layer of rock and debris was put on top. An earthquake does not choose, and it does not tidy up.', by: 'Iván Ghezzi', sources: [study, fall] },
    { id: 'who', label: 'debated', text: 'An enemy from outside did it, after beating the people of Chankillo in war.', why: 'The place was given up at about that time, which fits. But no attacker has a name. At Kotosh, up in the mountains, people filled in and buried their own temples long before this, so a closing from within is not ruled out.', by: 'Iván Ghezzi', sources: [war, study, { title: 'Kotosh', by: 'Encyclopedia.com', url: 'https://encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/kotosh' }] },
    { id: 'first', label: 'debated', text: 'Chankillo is the oldest solar observatory in the Americas.', why: 'It is the oldest that covers the whole year. Robert Benfer’s Temple of the Fox at Buena Vista, from around 2200 BC, is said to point at the solstice Sun, and buildings at Caral seem to follow the Moon. Those are single lines, which chance finds more easily.', sources: [listed, fox, caral] },
    { id: 'came-from', label: 'speculative', text: 'Skill like this did not start here. Watchers on this coast had been keeping count for thousands of years.', why: 'In 2025 the excavators announced an older building for watching the sky at Chankillo itself; its dates are still to come. Peru’s proposal to UNESCO sees a forerunner at Sechín Bajo, in the next valley, which was begun around 3500 BC. The steps between have not been found.', sources: [older, valleys] },
  ],
  idea: {
    title: 'A calendar this good has a long childhood', by: 'After Iván Ghezzi and colleagues; the strong form is ours',
    text: [
      'Nobody builds this on the first try. To place thirteen towers so that they catch every sunrise of the year, you must already know where the Sun turns back. You must have stood on one spot, on many mornings, over many years.',
      'So the towers are not the beginning. They are what the knowledge looked like once it was old enough to be built in stone. Before them there were posts, or piles of rock, or a notch in the hills that a grandmother had pointed out.',
      'The signs are there. An older building for watching the sky has just turned up under the same sand. About ten kilometres away by the map, people were laying out great round plazas 3,000 years earlier. Farther south, a temple at Buena Vista seems to have been lined up on the solstice Sun more than 4,000 years ago.',
      'If that is right, the coast of Peru had sky watchers for thousands of years before the first tower. And what was lost when the temple was smashed was a very long memory.',
    ],
    claims: ['came-from', 'first', 'inca'],
  },
  settle: [
    'Radiocarbon dates and a full plan for the older building announced in 2025, with its sight lines measured and compared with chance.',
    'Traces on the tops of the towers: footwear, ash or beer in the cracks of the stairs would show whether people climbed them, and how often.',
    'A survey of the bare ridges round the valley for rows of post holes or small cairns, trial versions of the towers.',
    'Finds in the rubble over the Temple of the Pillars: a foreign pot or sling stone would point at the attackers, and offerings laid in it would point at a burial by its own people.',
  ],
  rebuilt: 'The land is real, from satellite heights, and the Sun, the Moon’s range and the skyline are worked out from it for 250 BC. The towers follow the published sizes, but which tower has which size within that range is our guess, and the row is about 200 metres long, not 300. The passage has its published size; its exact spot and bearing, and the rooms beside it, are ours. The three walls are traced from a satellite picture with 10 metre dots; the outer wall has its published size and the others are guesses. The number of gates is published, but not their places here. The size, plan and place of the Temple of the Pillars, its eight pillars’ look, the round buildings’ size, the doors, the colours and all the people are our inventions. The crowd by the western passage is there for the feeling of it: the finds put the crowds in the east. The Sun and Moon are drawn about twice as wide as they really look, and the bending of light by the air is left out.',
};
export default place;
