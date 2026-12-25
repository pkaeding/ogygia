import type { Place } from '../types';

const sprajc = { title: 'Astronomical Alignments at Teotihuacan, Mexico', by: 'Ivan Šprajc, Latin American Antiquity', url: 'https://www.cambridge.org/core/journals/latin-american-antiquity/article/abs/astronomical-alignments-at-teotihuacan-mexico/470A79981CBE625747A875C336EFDFD7', year: 2000 };
const asuPlan = { title: 'Urban planning', by: 'Teotihuacan Research Laboratory, Arizona State University', url: 'https://shesc.asu.edu/centers/teotihuacan-research-laboratory/urban-planning' };
const unit = { title: 'ASU archaeologist determines standard unit of measurement in ancient Mesoamerican city', by: 'ASU News', url: 'https://news.asu.edu/content/asu-archaeologist-determines-standard-unit-measurement-ancient-mesoamerican-city' };
const metCity = { title: 'Teotihuacan', by: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/essays/teotihuacan' };
const metPyramids = { title: 'Teotihuacan: Pyramids of the Sun and the Moon', by: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/essays/teotihuacan-pyramids-of-the-sun-and-the-moon' };
const metCitadel = { title: 'Teotihuacan: Ciudadela', by: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/essays/teotihuacan-ciudadela' };
const inside = { title: 'Inside the Sun Pyramid at Teotihuacan, Mexico: 2008–2011 Excavations and Preliminary Results', by: 'Nawa Sugiyama, Saburo Sugiyama and Alejandro Sarabia, Latin American Antiquity', url: 'https://www.cambridge.org/core/journals/latin-american-antiquity/article/inside-the-sun-pyramid-at-teotihuacan-mexico-20082011-excavations-and-preliminary-results/4232E8BB232F387DD12FF3516A9C4EA6', year: 2013 };
const pool = { title: 'Mythological Mercury Pool', by: 'Archaeology', url: 'https://archaeology.org/issues/january-february-2016/collection/mexico-teotihuacan-mercury/', year: 2016 };
const mercury = { title: 'Liquid mercury found in Teotihuacan pyramid', by: 'Physics Today', url: 'https://physicstoday.aip.org/news/liquid-mercury-found-in-teotihuacan-pyramid', year: 2015 };
const secret = { title: 'A Secret Tunnel Found in Mexico May Finally Solve the Mysteries of Teotihuacán', by: 'Smithsonian Magazine', url: 'https://www.smithsonianmag.com/history/discovery-secret-tunnel-mexico-solve-mysteries-teotihuacan-180959070/' };
const mica = { title: 'The provenance of Teotihuacan mica: the control of sumptuary foreign goods by the ruling elite', by: 'Linda Manzanilla and others, Anales de Antropología', url: 'https://www.revistas.unam.mx/index.php/antropologia/article/view/58684', year: 2017 };
const hancock = { title: 'Fingerprints of the Gods', by: 'Graham Hancock', url: 'https://grahamhancock.com/fingerprints/', year: 1995 };
const colavito = { title: 'The Teotihuacan “Solar System” Revisited', by: 'Jason Colavito', url: 'https://www.jasoncolavito.com/blog/the-teotihuacan-solar-system-revisited' };
const tompkins = { title: 'Mysteries of the Mexican Pyramids', by: 'Peter Tompkins, with measurements by Hugh Harleston Jr.', url: 'https://search.worldcat.org/title/2316894', year: 1976 };
const council = { title: 'Can Government Be Self-Organized? A Mathematical Model of the Collective Social Organization of Ancient Teotihuacan, Central Mexico', by: 'Tom Froese, Carlos Gershenson and Linda Manzanilla', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4193847', year: 2014 };
const images = { title: 'The Destruction of Images in Teotihuacan: Anthropomorphic Sculpture, Elite Cults, and the End of a Civilization', by: 'Leonardo López Luján and others, Res', url: 'https://www.mesoweb.com/es/articulos/sub/Destruction.pdf', year: 2006 };

const place: Place = {
  id: 'teotihuacan', name: 'Teotihuacan', where: 'Mexico', lat: 19.6925, lon: -98.8438, people: 'Teotihuacanos', from: 100, to: 550,
  hook: 'One of the largest cities on Earth, laid out on a single tilted grid, and we do not know the name of anyone who ruled it.',
  question: 'Why does a whole city lean 15 and a half degrees?',
  when: { hour: 16.3, day: 40, year: 400 },
  stops: [
    {
      id: 'street', title: 'The street that leans', eye: [-89.6, 82, -641.5], look: [-132.4, 4, 0.4], when: { hour: 16.4 },
      text: [
        'You are above the Plaza of the Moon, looking south down the Street of the Dead. The great mass on the left is the Pyramid of the Sun.',
        'On this side of the glowing line it is about AD 400: painted plaster, smoke, perhaps 125,000 people. On the far side it is today. Pull the line down the street.',
        'Now look at the grid. Streets, pyramids, homes, even the river were turned to match one direction, 15 and a half degrees east of north. Somebody chose that. The next stops ask why.',
      ],
      claims: ['lean', 'homes', 'name', 'cerro-gordo'],
    },
    {
      id: 'sun', title: 'The Pyramid of the Sun', eye: [-297.3, 8.5, 146.7], look: [-208.1, 14, 101.8], when: { hour: 16.9 },
      text: [
        'Its foot is as wide as the Great Pyramid’s, about 224 metres, and it stands nearly half as high. Inside, it is mostly earth and rubble, and people carried all of it.',
        'A tunnel runs in from the front to a chamber close to the middle. For years people called it a natural cave, the womb of the world. In 2013 the diggers said otherwise: people cut it.',
        'In a compound beside the street, sheets of mica lay hidden under a floor. Mica glitters. Nobody could have seen it.',
      ],
      claims: ['size', 'cave', 'mica', 'mica-brazil', 'mica-why', 'unit'],
    },
    {
      id: 'sunset', title: 'Two evenings a year', eye: [-7.1, 66.6, -2.3], look: [-24.4, 66.2, -7.1], when: { hour: 18, year: 200 },
      text: [
        'Stand on the summit, your back to the hills, and wait. On two evenings a year the Sun goes down square to the street, straight out from the stair.',
        'We worked it out with this site’s own sky: 29 April and about 14 August in AD 200, a little earlier in August today. One gap is about 108 days. The other is close to 260.',
        '260 is the number of days in the sacred calendar that peoples all over Mexico and Central America kept, and some still keep. A city may have been turned to face a number.',
      ],
      claims: ['square', 'calendar', 'creation'],
    },
    {
      id: 'serpent', title: 'The Feathered Serpent', eye: [-334.2, 2.5, 1220.7], look: [-316.9, 5.2, 1214.6], when: { hour: 15.6 },
      text: [
        'Snakes burst out of collars of feathers, again and again, up the front of the temple. Between them is a square, scaled mask with rings on it. Nobody is sure what it is: a crocodile of creation, a war serpent, a headdress.',
        'Before this was built, people were killed and buried beneath it and around it. Archaeologists have found 137 of them, and think there were more than 200. Many were dressed as soldiers.',
        'Each was somebody’s child. Chemistry in their bones and teeth is slowly telling us where they grew up. It has not told us their names.',
      ],
      claims: ['sacrifice', 'victims', 'mask', 'no-king', 'owl'],
    },
    {
      id: 'underworld', title: 'Stars under the ground', eye: [-285, -15, 1211], look: [-280, -16, 1212], when: { hour: 12 },
      text: [
        'In 2003 heavy rain opened a hole in front of the temple. Sergio Gómez of Mexico’s institute of archaeology went to look. Below it was a tunnel, closed for about 1,800 years, running 100 metres to a place under the middle of the pyramid.',
        'Its walls and roof were dusted with pyrite, fool’s gold. By torchlight they shine like a night sky. At the far end lay small hills of earth, with pools of liquid mercury between them.',
        'Carry the light in, and watch the roof.',
      ],
      claims: ['tunnel', 'underworld', 'tomb'],
    },
    {
      id: 'planets', title: 'The solar system in the street', eye: [-993.8, 270, 1463.7], look: [-303.0, 6, 617.2], when: { hour: 9.4 },
      text: [
        'In the 1970s the engineer Hugh Harleston Jr. measured the city and saw the solar system. Put the Sun at the Feathered Serpent, walk north, and the planets fall on the buildings, all the way out past the Moon pyramid.',
        'It would mean somebody here knew of Uranus, Neptune and Pluto, which nobody saw through a telescope until 1781, 1846 and 1930.',
        'So try it. Slide Earth’s distance until the planets land on something. Then read the last line: how often a street with its marks strewn at random does as well. The workshop called Pi in the pyramid, and in the shed plays the same game with a garden shed.',
      ],
      claims: ['solar-street', 'orion', 'unit'],
    },
    {
      id: 'fire', title: 'The burning', eye: [-364.4, 5.5, 392.7], look: [-332.5, 6, 297.8], when: { hour: 19.25, day: 20, year: 550 },
      text: [
        'About AD 550 the temples of this street burned. Somebody went from shrine to shrine, smashed the images and set the roofs alight.',
        'It was not everywhere. About half of the temples that were checked had burned, against one in seven of the homes. That does not look like an accident.',
        'Centuries later the Aztecs walked among the ruins. They gave the place the name we use: where the gods were made.',
      ],
      claims: ['burning', 'earlier', 'name', 'language'],
    },
  ],
  claims: [
    { id: 'lean', label: 'measured', text: 'The Street of the Dead runs about 15.5 degrees east of true north, and most of the city was built to the same grid.', why: 'Surveyed many times. Ivan Šprajc found two families of lines, near 15.5 and 16.5 degrees, set by the Pyramid of the Sun and by the Ciudadela.', sources: [sprajc] },
    { id: 'homes', label: 'accepted', text: 'Most people lived in some 2,000 walled blocks of flats, each about 60 metres on a side, in a city of 125,000 or more.', why: 'The whole city was mapped on foot and many blocks have been dug. The head count is worked out from rooms, so it could be well off either way.', sources: [metCity] },
    { id: 'name', label: 'accepted', text: 'The Aztecs gave the city its name, often put as “the place where the gods were made”, centuries after it fell. What its own people called it is not known.', why: 'The name is Nahuatl, and so are the names of the street and the pyramids. Maya texts seem to call the city Place of Reeds. Some scholars now read the Aztec name as City of the Sun.', sources: [{ title: 'Teotihuacan', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Teotihuacan' }] },
    { id: 'cerro-gordo', label: 'accepted', text: 'The Pyramid of the Moon was set where it would stand against the mountain Cerro Gordo, and echo its shape.', why: 'You can see it from the street, and Šprajc finds that the Pyramid of the Sun also points at the mountain. No text says so.', sources: [{ title: 'Pyramid of the Moon', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Pyramid_of_the_Moon' }, sprajc] },
    { id: 'size', label: 'measured', text: 'The Pyramid of the Sun is about 224 metres along its foot and about 65 metres high.', why: 'Those are today’s measurements. In 1905 Leopoldo Batres stripped metres of earth and stone off its faces and rebuilt parts, so its first shape is partly lost.', sources: [metPyramids, { title: 'Leopoldo Batres', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Leopoldo_Batres' }] },
    { id: 'cave', label: 'accepted', text: 'The tunnel under the Pyramid of the Sun was cut by people. It is not a natural cave.', why: 'The team that worked inside from 2008 to 2011 found it artificial, and thought it was made for burials or offerings. It had been emptied long ago. The pyramid itself dates to about AD 170 to 310.', sources: [inside] },
    { id: 'mica', label: 'measured', text: 'More than nine-tenths of the city’s mica was found in two compounds near the Pyramid of the Sun, and it came from the Valley of Oaxaca.', why: 'Linda Manzanilla’s team compared its chemistry with that of known deposits. Oaxaca is several hundred kilometres away, with no animals to carry loads.', by: 'Linda Manzanilla and others', sources: [mica] },
    { id: 'mica-brazil', label: 'against', text: 'The mica came from Brazil, more than 3,000 kilometres away, and hints at lost voyages or a lost technology.', why: 'A striking claim, and Hancock was right that the mica was odd and hidden. But the study made since then matches it to Oaxaca, and no study we found supports Brazil.', by: 'Graham Hancock', sources: [hancock, mica] },
    { id: 'mica-why', label: 'speculative', text: 'The mica sheets were put under the floor for what they did or meant, and never for show.', why: 'Mica splits into clear sheets and stands great heat, which is why some people think of a machine. No wires, heat marks or fittings are reported with it. Mirrors and shining things mattered here, so an offering is the plainer guess. Nobody knows.', sources: [hancock, mica] },
    { id: 'unit', label: 'debated', text: 'The city was planned in a unit of about 83 centimetres, and its biggest buildings count out calendar numbers: 260 units along the Pyramid of the Sun.', why: 'Saburo Sugiyama finds 52, 73, 260 and 584 in the main distances. Others have proposed other units, from 80.5 centimetres to 1.059 metres. 260 of his units make 216 metres, a little less than the foot today.', by: 'Saburo Sugiyama', sources: [unit, asuPlan] },
    { id: 'square', label: 'measured', text: 'The Sun sets square to the street twice a year, near 29 April and 13 August. The longer gap between them is about 260 days.', why: 'Any straight street this far south does something like it, on some pair of dates. These are the dates for this one. Published figures differ by a day or two with the angle and the skyline used, and so do ours: 257 to 260 days.', sources: [sprajc, { title: 'A mathematical construction of the 260 day mesoamerican calendar based on archaeoastronomical alignments', by: 'arXiv', url: 'https://arxiv.org/pdf/2309.00598', year: 2023 }] },
    { id: 'calendar', label: 'debated', text: 'The city was turned this way on purpose, to split the year into 260 days and the rest.', why: 'Many specialists accept a link with the Sun. They differ on which dates mattered. Šprajc finds two sets, spaced by multiples of 20 days as well as 260, and thinks they timed farming and its rites.', by: 'Anthony Aveni, Ivan Šprajc and others', sources: [sprajc, asuPlan] },
    { id: 'creation', label: 'speculative', text: 'The August evening was chosen because the present world began on that day, 13 August 3114 BC in the Maya count.', why: 'The date falls out neatly. But that count is known from the Maya, far away, and nothing written at Teotihuacan mentions it. The match depends on which day you take for each.', by: 'Vincent Malmström', sources: [{ title: 'Teotihuacan Astronomical Alignments', by: 'Satyori', url: 'https://satyori.com/ancient-mysteries/articles/teotihuacan-astronomical-alignments/' }, sprajc] },
    { id: 'sacrifice', label: 'measured', text: 'At least 137 people were killed and buried when the Feathered Serpent pyramid was built. The full number is put at 200 to 260.', why: '137 were dug up and recorded. The rest is an estimate from the pattern of the graves. They were laid down about AD 200.', sources: [metCitadel] },
    { id: 'victims', label: 'debated', text: 'Many of the dead had come from far away.', why: 'A first study of oxygen in their bones said some soldiers came from several foreign places. A later one, with strontium as well, put most or all of them in the central highlands, near the city.', sources: [{ title: 'Geographic Identities of the Sacrificial Victims from the Feathered Serpent Pyramid, Teotihuacan: Implications for the Nature of State Power', by: 'Latin American Antiquity', url: 'https://www.cambridge.org/core/journals/latin-american-antiquity/article/geographic-identities-of-the-sacrificial-victims-from-the-feathered-serpent-pyramid-teotihuacan-implications-for-the-nature-of-state-power/ECB0B7849433E30281CEE651468B4446' }, { title: 'Temple of Quetzalcoatl, Teotihuacan: New Data on the Origins of the Sacrificial Victims', by: 'Ancient Mesoamerica', url: 'https://www.cambridge.org/core/journals/ancient-mesoamerica/article/abs/temple-of-quetzalcoatl-teotihuacan-new-data-on-the-origins-of-the-sacrificial-victims/121FD0B95C329D624E9417D91123135E' }] },
    { id: 'mask', label: 'debated', text: 'The square head beside each serpent is Cipactli, the crocodile from which the world was made, so the front shows the start of time.', why: 'Other scholars see a fire serpent of war, or a headdress carried on the snake’s back. Older books call it Tlaloc, the rain god.', sources: [metCitadel] },
    { id: 'no-king', label: 'debated', text: 'The city was run by a council, perhaps four lords, and not by a king.', why: 'No royal tomb and no named portrait of a ruler has been found, which is strange for a city this rich. Linda Manzanilla argues for four rulers together. Others think a few strong kings must have raised the pyramids.', by: 'Linda Manzanilla', sources: [council] },
    { id: 'owl', label: 'debated', text: 'One ruler may be known after all: Spearthrower Owl, named on Maya stones, whose men reached Tikal in January 378.', why: 'David Stuart reads the texts this way. Other Maya scholars question what the arrival was, and whether the name is a man, a title or a god.', by: 'David Stuart', sources: [{ title: 'Spearthrower Owl', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Spearthrower_Owl' }, { title: 'Spearthrower Owl Hill: A Toponym at Atetelco, Teotihuacan', by: 'Latin American Antiquity', url: 'https://cambridge.org/core/journals/latin-american-antiquity/article/spearthrower-owl-hill-a-toponym-at-atetelco-teotihuacan/13009C148EC9CB7B97DA7151C7CE3271' }] },
    { id: 'tunnel', label: 'measured', text: 'A tunnel about 100 metres long runs under the Feathered Serpent, its walls dusted with pyrite, with liquid mercury in the chambers at its end.', why: 'Found in 2003 by Sergio Gómez and dug over the years that followed. It held many thousands of objects, among them jade, shells, rubber balls and four figures of green stone, two of them still standing.', by: 'Sergio Gómez', sources: [pool, mercury, secret] },
    { id: 'underworld', label: 'speculative', text: 'It was a model of the underworld, with a sky of pyrite over mountains, rivers and lakes of mercury.', why: 'It fits what later peoples of Mexico believed about a watery world below. As one report put it, there is no evidence to confirm or deny it, because the builders left no words about it.', by: 'Sergio Gómez', sources: [pool, { title: 'Liquid mercury found beneath Teotihuacan temple', by: 'ASU News', url: 'https://news.asu.edu/content/liquid-mercury-found-beneath-teotihuacan-temple', year: 2015 }] },
    { id: 'tomb', label: 'speculative', text: 'A ruler was once laid at the end of this tunnel, or still lies close by.', why: 'Gómez hoped so when the mercury turned up. No royal burial has been reported from it.', by: 'Sergio Gómez', sources: [mercury, pool] },
    { id: 'solar-street', label: 'against', text: 'The street is a scale model of the solar system, out to planets that cannot be seen without a telescope.', why: 'Fix the scale so that Uranus lands on the Pyramid of the Moon and it lands well, but Saturn falls more than 100 metres short of the nearest side of the Pyramid of the Sun. Harleston used many more marks than our nine, and the more marks you allow, the easier it gets.', by: 'Hugh Harleston Jr., taken up by Graham Hancock', sources: [tompkins, colavito, hancock] },
    { id: 'orion', label: 'against', text: 'The three great pyramids copy the three stars of Orion’s Belt, as has been said of Giza.', why: 'In the Belt the two gaps are almost equal. Here one is about one and a half times the other, and the line bends twice as much. Three points in a loose row are easy to find.', by: 'Roberto Volterri and others', sources: [{ title: 'Orion: Archaeoastronomy Inspiration for the Pyramids of Giza and the Pyramids of Teotihuacan', by: 'Ancient Origins', url: 'https://www.ancient-origins.net/history/pyramids-teotihuacan-0011880' }, { title: 'The Teotihuacan Solar System Revisited', by: 'Jason Colavito', url: 'https://www.jasoncolavito.com/blog/the-teotihuacan-solar-system-revisited' }] },
    { id: 'burning', label: 'accepted', text: 'The temples and palaces of the centre were burned on purpose about AD 550, perhaps by the city’s own people.', why: 'About 53 percent of the temples checked had burned, and 14 percent of the homes. Images were smashed and scattered. No foreign army has left a clear trace, but who did it is still open.', sources: [images, metCity] },
    { id: 'earlier', label: 'debated', text: 'Some of the fires were a century or two earlier.', why: 'Burnt clay and plaster keep a record of the Earth’s magnetic field. A study of a few walls near the Plaza of the Moon gave dates between about 325 and 440, and a survey published in 2025 of six buildings also points earlier.', sources: [{ title: 'Fire Along the Street of the Dead: New Comprehensive Archaeomagnetic Survey in Teotihuacan (Central Mesoamerica)', by: 'Quaternary', url: 'https://www.mdpi.com/2571-550X/8/4/63', year: 2025 }] },
    { id: 'language', label: 'debated', text: 'The signs painted in the city are real writing, in an early relative of Nahuatl.', why: 'A proposal from 2025, with new readings of several signs. It is young, and other specialists have yet to weigh it fully.', by: 'Magnus Pharao Hansen and Christophe Helmke', sources: [{ title: 'The Language of Teotihuacan Writing', by: 'Current Anthropology', url: 'https://www.journals.uchicago.edu/doi/10.1086/737863', year: 2025 }] },
  ],
  idea: {
    title: 'A map of the heavens, built at walking pace', by: 'Hugh Harleston Jr., Graham Hancock',
    text: [
      'Come at the city as an engineer would. Harleston did, in the 1970s. He found one length that kept coming back, 1.059 metres, and named it the hunab.',
      'With that measure in hand, he said, the street stopped being a street. Stand at the Feathered Serpent and call it the Sun. Go north, and the walls and platforms stand where the planets should: the near four close together, then the asteroids, then Jupiter, then Saturn at the great pyramid, Uranus at the Moon, and two mounds beyond for Neptune and Pluto.',
      'Hancock took it further. A people who could do that had inherited it. They had been handed a book of the sky and wrote it down in stone, so large that nobody could lose it.',
      'And under the temple that stands for the Sun, sealed up for eighteen centuries, somebody had made a night sky of glittering dust above lakes of living metal. Whatever else they were doing here, they were building the cosmos.',
    ],
    claims: ['solar-street', 'orion', 'underworld', 'mica-brazil'],
  },
  settle: [
    'Write down the list of marks and the unit before measuring, then test the planets on a street nobody has looked at. A real plan would beat chance without help.',
    'Look inside the pyramids. Detectors of cosmic rays spent years under the Pyramid of the Sun without a reported chamber. A royal tomb anywhere here would change the argument about who ruled.',
    'Take DNA and chemistry from the people buried at the Feathered Serpent, and compare them with families across Mexico.',
    'If the 2025 reading of the signs is right, it should make sense of signs it has never seen. A single ruler’s name would do.',
  ],
  rebuilt: 'The land, the bearing and the places and sizes of the three pyramids and the Ciudadela are real, good to about ten metres. The number, size and order of the street’s platforms, the homes, the temples, the painted bands and the crowd are ours, and the side of the street shown as it is today has those same platforms in bare stone. The serpent’s front is cleared of the platform that covers much of it, and shown bare by default; its painted colours are partly our guess. The chamber underground is a simple version of the real ones, and its hills, pools and lamps are placed by us.',
  threads: ['pyramids', 'serpents', 'sky-watchers', 'underground'],
};
export default place;
