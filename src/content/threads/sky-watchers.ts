import type { Thread } from '../types';

const newgrange = { title: 'The winter solstice phenomenon at Newgrange, Ireland: accident or design?', by: 'T. P. Ray, Nature', url: 'https://ui.adsabs.harvard.edu/abs/1989Natur.337..343R/abstract', year: 1989 };
const goseck = { title: 'Circles for Space', by: 'Scientific American', url: 'https://www.scientificamerican.com/article/circles-for-space/' };
const nabta = { title: 'Ancient Alignments', by: 'Scientific American', url: 'https://www.scientificamerican.com/article/ancient-alignments/', year: 1998 };
const brophy = { title: 'Satellite imagery measures of the astronomically aligned megaliths at Nabta Playa', by: 'Thomas Brophy and Paul Rosen', url: 'https://ui.adsabs.harvard.edu/abs/2005MAA.....5...15B/abstract', year: 2005 };
const orion = { title: 'Are the Egyptian pyramids aligned with the stars?', by: 'Astronomy', url: 'https://www.astronomy.com/science/are-the-egyptian-pyramids-aligned-with-the-stars/' };
const wurdi = { title: 'Wurdi Youang: an Australian Aboriginal stone arrangement with possible solar indications', by: 'Ray Norris, Cilla Norris, Duane Hamacher and Reg Abrahams', url: 'https://arxiv.org/pdf/1210.7000', year: 2013 };
const chankillo = { title: 'The social and ritual context of horizon astronomical observations at Chankillo', by: 'Iván Ghezzi and Clive Ruggles', url: 'https://www.cambridge.org/core/services/aop-cambridge-core/content/view/F324EF9E0FB0FC45FBFBD448B7B4583A/S1743921311012567a.pdf/the-social-and-ritual-context-of-horizon-astronomical-observations-at-chankillo.pdf', year: 2011 };
const lidar = { title: 'Origins of Mesoamerican astronomy and calendar: evidence from the Olmec and Maya regions', by: 'Šprajc, Inomata and Aveni, Science Advances', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9821873/', year: 2023 };
const castillo = { title: 'Seeing with Maya Eyes', by: 'Andrew L. Slayman, Archaeology Magazine', url: 'https://archive.archaeology.org/9607/abstracts/chichen.html', year: 1996 };
const nazca = { title: 'Nasca Lines', by: 'EBSCO Research Starters', url: 'https://ebsco.com/research-starters/anthropology/nasca-lines' };
const reiche = { title: 'Maria Reiche’s Line to Archaeoastronomy', url: 'https://arxiv.org/pdf/1210.1170', year: 2012 };
const jericho = { title: 'Casting a shadow on Neolithic Jericho', by: 'Ran Barkai and Roy Liran, Antiquity', url: 'https://www.antiquity.ac.uk/projgall/barkai327' };

const thread: Thread = {
  id: 'sky-watchers', title: 'The people who caught the Sun',
  hook: 'For a few minutes a year, a beam of light walks down a stone passage in Ireland and touches the back wall. Somebody aimed it 5,200 years ago.',
  intro: [
    'You do not need a telescope to know the sky. You need a fixed place to stand, a sharp horizon, and about twenty years of getting up early.',
    'All over the world, people turned that knowledge into buildings. Some catch midwinter dawn, some count the days between, some seem to copy the stars themselves.',
    'Did they teach each other? Or does the Sun teach everyone?',
  ],
  ties: [
    { name: 'Carnac and the Gulf of Morbihan, France', lat: 47.5966, lon: -3.0599, when: 'From about 4600 BC', place: 'carnac', what: 'Alexander Thom thought that one great stone was the pointer of a Moon observatory, watched from eight places round the bay. The sums work. The watching places are in doubt.' },
    { name: 'Newgrange, Ireland', lat: 53.6947, lon: -6.4755, when: 'About 3200 BC', place: 'newgrange', what: 'A slot above the door lets in the midwinter sunrise and nothing else. The beam narrows to a blade and reaches the heart of the mound. Michael O’Kelly sat there on 21 December 1967 and was the first person in modern times to see it happen.' },
    { name: 'Stonehenge, England', lat: 51.1789, lon: -1.8262, when: 'About 2500 BC', place: 'stonehenge', what: 'The whole monument faces along one line: midsummer sunrise one way, midwinter sunset the other.' },
    { name: 'Goseck, Germany', lat: 51.1983, lon: 11.8646, when: 'About 4900 BC', what: 'A ring of ditch and timber with three gates. Stand in the middle on the shortest day, and the Sun rises in one southern gate and sets in the other. It is some 2,400 years older than the great stones at Stonehenge.' },
    { name: 'Giza, Egypt', lat: 29.9792, lon: 31.1342, when: 'About 2560 BC', place: 'giza', what: 'The Great Pyramid’s sides point to north, south, east and west to within a small fraction of a degree. There was no compass, and no star at the pole.' },
    { name: 'Nabta Playa, Egypt', lat: 22.508, lon: 30.7257, when: 'About 5000 BC', what: 'Cattle herders in what is now empty desert set up a small ring of slabs with a line of sight to midsummer sunrise, the season when the rains came and filled the lake.' },
    { name: 'Angkor Wat, Cambodia', lat: 13.4125, lon: 103.867, when: 'AD 1100s', place: 'angkor', what: 'Stand at the western gate at the equinox and the Sun rises out of the tip of the central tower.' },
    { name: 'La Venta, Mexico', lat: 18.1042, lon: -94.0407, when: 'About 900 to 400 BC', place: 'la-venta', what: 'The whole city lies along a line about 8 degrees west of north. One idea is that it points to where the bowl of the Big Dipper went down.' },
    { name: 'Wurdi Youang, Australia', lat: -37.876, lon: 144.4, when: 'Undated', what: 'An egg-shaped ring of about a hundred stones, laid out by the Wathaurung people. Outlying stones and the ring’s straight sides both point to where the Sun sets at midsummer, midwinter and the equinox.' },
    { name: 'Chankillo, Peru', place: 'chankillo', lat: -9.559, lon: -78.2315, when: 'About 300 to 250 BC', what: 'Thirteen towers stand along a ridge like teeth. From the right spot, the rising Sun moves along them from one end in June to the other in December. You could read the date to within two or three days.' },
    { name: 'Nazca, Peru', lat: -14.739, lon: -75.13, when: 'About 200 BC to AD 600', place: 'nazca', what: 'Hundreds of dead-straight lines cross the desert. Maria Reiche gave her life to them, sweeping them clean and measuring, because some of them meet the Sun on the shortest day of the year.' },
    { name: 'Chichén Itzá, Mexico', lat: 20.6829, lon: -88.5686, when: 'About AD 1000', place: 'chichen-itza', what: 'Near the equinoxes, late in the afternoon, seven triangles of light run down the stair of the great pyramid and join a serpent’s stone head.' },
    { name: 'Dendera, Egypt', lat: 26.1418, lon: 32.6702, when: 'About 50 BC', place: 'dendera', what: 'The temple is said to have been founded on the morning Sirius came back. At New Year the goddess was carried to the roof to meet the first light.' },
  ],
  cases: {
    contact: [
      { id: 'circle-builders', label: 'debated', text: 'In Atlantic Europe the habit of building to the Sun was carried by sea from coast to coast.', why: 'Passage tombs in Brittany, Ireland and Orkney share plans, carvings and solar lines, and people clearly moved between them. Whether one place began it is still argued.', sources: [newgrange] },
      { id: 'sky-school', label: 'speculative', text: 'Travelling astronomers carried one body of sky knowledge between the Old World and the New.', why: 'It would be a wonderful thing to prove. But the buildings answer to different days and different needs: a 260-day count in Mexico, midwinter in Ireland, midsummer rains in Egypt. A shared school should share a syllabus.', by: 'Graham Hancock and others', sources: [lidar, nabta] },
    ],
    inheritance: [
      { id: 'orion-giza', label: 'debated', text: 'The three pyramids of Giza were laid out to copy the three stars of Orion’s belt.', why: 'The small third pyramid does sit off the line, like the faint third star, and Egyptians did link Orion with Osiris. Critics have measured the angles and found the match is loose, and the map has to be turned over to work.', by: 'Robert Bauval', sources: [orion] },
      { id: 'orion-nabta', label: 'speculative', text: 'The stones at Nabta Playa mapped Orion too, about 6270 BC.', why: 'Thomas Brophy worked it out from satellite pictures and the drift of the stars. The original diggers dispute it, and the date rests on the star match itself, not on anything dug up.', by: 'Thomas Brophy', sources: [brophy, nabta] },
      { id: 'jericho-shadow', label: 'debated', text: 'By about 8000 BC the tower of Jericho was already marking the midsummer sunset.', why: 'On the longest evening, the shadow of the mountain falls on the tower first and then covers the town. The line is measured. That it was planned, and why, is a guess. If it holds, watching the Sun is older than farming villages with pots.', by: 'Ran Barkai and Roy Liran', sources: [jericho] },
    ],
    coincidence: [
      { id: 'newgrange-meant', label: 'accepted', text: 'The light slot at Newgrange was built on purpose.', why: 'When it was new, the first light would have come in exactly at sunrise and cut the chamber in two. A special box, held open above the doorway, serves no other purpose anyone can think of.', sources: [newgrange] },
      { id: 'goseck-gates', label: 'accepted', text: 'Two gates of the Goseck ring were set to the midwinter sunrise and sunset.', why: 'The gates have been measured by satellite positioning, and they fit. Other rings of the same age face other ways, so the Sun was one reason among several.', sources: [goseck] },
      { id: 'towers', label: 'accepted', text: 'The thirteen towers of Chankillo worked as a calendar for the whole year.', why: 'The row is just as wide as the Sun’s yearly swing along the horizon, seen from two purpose-built viewing spots. Few ancient alignments are this complete.', by: 'Iván Ghezzi and Clive Ruggles', sources: [chankillo] },
      { id: 'wurdi-chance', label: 'debated', text: 'The stones of Wurdi Youang line up with the setting Sun by design.', why: 'Two separate parts of the ring point the same way, and the surveyors argue that luck is an unlikely cause. The stones have never been dated, and the old knowledge about them was broken by colonisation.', by: 'Ray Norris and others', sources: [wurdi] },
      { id: 'nazca-calendar', label: 'debated', text: 'The lines of Nazca are the largest astronomy book in the world.', why: 'Some lines do meet the Sun on its turning days. In 1968 Gerald Hawkins fed 186 directions to a computer: 39 hit the Sun or Moon, about twice what luck would give, and the stars did worse. Most lines need another reason.', by: 'Maria Reiche and Paul Kosok', sources: [nazca, reiche] },
      { id: 'serpent-shadow', label: 'debated', text: 'The serpent of light at Chichén Itzá was planned by its architects.', why: 'The effect was first photographed in 1948 and first explained as Kukulcán in 1969. It lasts for weeks, not for one day, and a similar pyramid nearby faces another way. No Maya text mentions it.', sources: [castillo] },
      { id: 'olmec-days', label: 'measured', text: 'From about 1100 BC, great platforms in southern Mexico faced sunrises that are 260 days apart.', why: 'A laser survey measured 415 ceremonial sites. The commonest directions pick out dates that split the year by the sacred count, centuries before anyone wrote that count down.', by: 'Ivan Šprajc, Takeshi Inomata and Anthony Aveni', sources: [lidar] },
    ],
  },
  weigh: 'The Sun is the one teacher every people on Earth shared, and its lesson is the same in every valley. We think these lines were found many times over. What humbles us is the patience. The bold star maps need better proof than a good match on paper, and we would love to see it.',
  settle: [
    'Date the ring at Wurdi Youang from the soil under its stones. If it is many thousands of years old, the history of astronomy changes.',
    'Measure every known passage tomb and count how many face nothing at all. Only then can we say how special the special ones are.',
    'Find a builder’s plan, a sighting pole or a worn standing spot that shows how the lines were set out.',
  ],
};
export default thread;
