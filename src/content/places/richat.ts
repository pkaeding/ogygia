import type { Place } from '../types';

const wiki = { title: 'Richat Structure', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Richat_Structure' };
const matton = { title: 'Resolving the Richat enigma: Doming and hydrothermal karstification above an alkaline complex', by: 'Guillaume Matton, Michel Jébrak and James Lee, Geology', url: 'https://archipel.uqam.ca/272', year: 2005 };
const iugs = { title: 'Richat Structure, a Cretaceous Alkaline Complex', by: 'IUGS Geoheritage', url: 'https://iugs-geoheritage.org/geoheritage_sites/richat-structure-a-cretaceous-alkaline-complex/' };
const old = { title: 'How old is the Eye of Africa? A polyphase history for the igneous Richat Structure, Mauritania', by: 'Lithos, by way of Ifremer', url: 'https://archimer.ifremer.fr/doc/00937/104938', year: 2024 };
const nasa = { title: 'The Eye of Sahara', by: 'NASA Earth Observatory', url: 'https://earthobservatory.nasa.gov/images/150060/the-eye-of-sahara' };
const debrief = { title: 'The mysterious Eye of the Sahara is one of Earth’s strangest marvels', by: 'The Debrief', url: 'https://thedebrief.org/the-mysterious-eye-of-the-sahara-is-one-of-earths-strangest-marvels/' };
const cnes = { title: 'Mauritanie: Guelb er Richat, l’oasis de Ouadane, massif de l’Adrar', by: 'CNES Géoimage', url: 'https://cnes.fr/geoimage/mauritanie-guelb-er-richat-loasis-de-ouadane-massif-de-ladrar' };
const critias = { title: 'Critias', by: 'Plato, translated by Benjamin Jowett', url: 'https://classics.mit.edu/Plato/critias.html' };
const timaeus = { title: 'Timaeus, on Atlantis', by: 'Plato, translated by Benjamin Jowett', url: 'https://sourcebooks.web.fordham.edu/ancient/plato-timeaus-atlantis.asp' };
const myth = { title: 'Designer history: Plato’s Atlantis story and fourth-century ideology', by: 'Journal of Hellenic Studies', url: 'https://www.cambridge.org/core/journals/journal-of-hellenic-studies/article/abs/designer-history-platos-atlantis-story-and-fourthcentury-ideology/828B7BB540EB710BF9F9D6E3840F2456' };
const greek = { title: 'Is the Eye of the Sahara the Real Location of Lost Atlantis?', by: 'Greek Reporter', url: 'https://greekreporter.com/2025/01/05/eye-sahara-lost-atlantis/', year: 2025 };
const pedia = { title: 'An A-Z Guide To The Search For Plato’s Atlantis: George Sarantitis', by: 'Atlantipedia', url: 'https://atlantipedia.ie/samples/sarantitis-george/' };
const pediaBright = { title: 'An A-Z Guide To The Search For Plato’s Atlantis: Bright Insight', by: 'Atlantipedia', url: 'https://atlantipedia.ie/samples/tag/bright-insight/' };
const newshub = { title: 'Is this Atlantis, hiding in plain sight in the Sahara?', by: 'Newshub', url: 'https://newshub.co.nz/home/world/2018/09/is-this-atlantis-hiding-in-plain-sight-in-the-sahara.html', year: 2018 };
const novella = { title: 'No – Atlantis Has Not Been Discovered in North Africa', by: 'Steven Novella', url: 'https://theness.com/neurologicablog/?p=11120', year: 2018 };
const stadion = { title: 'Stadion (unit)', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Stadion_(unit)' };
const hancock = { title: 'Magicians of the Gods', by: 'Graham Hancock', url: 'https://us.macmillan.com/books/9781466846067', year: 2015 };
const holocene = { title: 'GSSP for Holocene Stage', by: 'International Commission on Stratigraphy', url: 'https://stratigraphy.org/gssps/holocene' };
const wet = { title: 'African humid period', by: 'Wikipedia', url: 'https://www.wikipedia.org/wiki/Wet_Sahara' };
const chem = { title: 'Across an early Holocene humid phase in western Sahara: Pollen and isotope stratigraphy', by: 'Study of the Chemchane salt flat, Mauritania', url: 'https://hal.archives-ouvertes.fr/hal-00908396' };
const mega = { title: 'Megalakes in the Sahara? A Review', by: 'Quaternary Research', url: 'https://www.cambridge.org/core/journals/quaternary-research/article/abs/megalakes-in-the-sahara-a-review/7515BC9AAFE40606D3FC30C9D0C7D9D7' };
const river = { title: 'African humid periods triggered the reactivation of a large river system in Western Sahara', by: 'Charlotte Skonieczny and others, Nature Communications', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4659928', year: 2015 };
const wadis = { title: 'Sedimentary environments of pre-Acheulian and Acheulian sites of Akerdil and Bamouere wadis', by: 'L’Anthropologie, by way of a library catalogue', url: 'https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_miscellaneous_36866088', year: 2008 };
const heritage = { title: 'The Eye of the Sahara', by: 'Heritage Daily', url: 'https://www.heritagedaily.com/2023/02/the-eye-of-the-sahara/146129', year: 2023 };
const casa = { title: 'Our north African ancestors were making handaxes earlier than previously thought', by: 'The Conversation', url: 'https://theconversation.com/our-north-african-ancestors-were-making-handaxes-earlier-than-previously-thought-169647', year: 2021 };
const agrour = { title: 'Agrour Amogjar', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Agrour_Amogjar' };
const swim = { title: 'Cave of Swimmers', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Cave_of_Swimmers' };
const ice = { title: 'How would sea level change if all glaciers melted?', by: 'US Geological Survey', url: 'https://www.usgs.gov/faqs/how-would-sea-level-change-if-all-glaciers-melted' };
const dem = { title: 'Copernicus DEM GLO-30, measured from orbit', by: 'European Space Agency and Airbus', url: 'https://registry.opendata.aws/copernicus-dem/' };
const where = { title: 'Location hypotheses of Atlantis', by: 'Wikipedia', url: 'https://www.wikiwand.com/en/articles/Location_hypotheses_of_Atlantis' };
const popsci = { title: 'Atlantis isn’t real, but here are all the places it could have been', by: 'Popular Science', url: 'https://www.popsci.com/story/science/where-atlantis-might-lie/' };
const ksour = { title: 'Ancient Ksour of Ouadane, Chinguetti, Tichitt and Oualata', by: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/750' };
const ouadane = { title: 'Ouadane', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Ouadane' };

const place: Place = {
  id: 'richat', name: 'The Eye of the Sahara', where: 'Richat Structure, near Ouadane, Mauritania', lat: 21.124, lon: -11.402, people: 'Makers of hand axes, and much later the people of Ouadane', from: -499999, to: 1600,
  hook: 'From space, an eye is looking back at you. On the ground, nobody can see it.',
  question: 'What would you have to find here to believe that this was Atlantis?',
  when: { hour: 8.6, day: 300, year: 2024 }, threads: ['drowned-lands', 'floods'],
  stops: [
    {
      id: 'eye', title: 'It looks back', eye: [6000, 40000, 54000], look: [500, 0, -21000],
      text: [
        'Rings inside rings inside rings, 40 kilometres from side to side. The city of Paris would fit inside the iris.',
        'In June 1965 the crew of Gemini 4 were asked to look out for large circles on the Earth, which might be the scars of meteorites. This one is hard to miss. Astronauts have used it to find their place in the desert ever since.',
        'Nobody built it. Or that is what the geologists say. First, go down and stand on it.',
      ],
      claims: ['size', 'gemini', 'meteorite'],
    },
    {
      id: 'ground', title: 'Nobody here sees a circle', eye: [4960, 4.2, -5066], look: [5140, -8, -4850], when: { hour: 15.9 }, stay: true,
      text: [
        'You are standing on the largest ring. It is a stony ridge, about 55 metres above the hollow on its inner side. It runs off dead ahead of you, and you would say that it was straight.',
        'Théodore Monod came here on 7 July 1934, by land, and saw that the ridges curved. He kept coming back until 1998, when he was 96.',
        'Mark the ridge. Then go straight up, and see how high you must climb before it opens its eye.',
      ],
      claims: ['monod', 'size'],
    },
    {
      id: 'dome', title: 'How to make an eye', eye: [15000, 15500, 37000], look: [500, -900, 1500], when: { hour: 10.6 },
      text: [
        'Take a stack of blankets. Push up from below with your fist. Now slice the bump off flat. You will see rings.',
        'That is the geologists’ answer. Melted rock rose under here and lifted the beds above it into a dome. Wind and water planed it down. Hard beds were left standing as ridges, and soft ones became the hollows between.',
        'We have cut out a slice, so that you can watch. Wear it down.',
      ],
      claims: ['dome', 'age', 'meteorite'],
    },
    {
      id: 'city', title: 'What Plato described', eye: [538, 104, 1415], look: [503, 76, 300], when: { hour: 16.4, year: -9600 }, stay: true,
      text: [
        'Here is the city in Plato’s Critias, at its true size, set down in the middle of the Eye. "The island in which the palace was situated had a diameter of five stadia." Round it lie rings of water and land, one stade wide, then two and two, then three and three.',
        'The walls were clad in brass, in tin, and round the citadel in a metal that shone red, orichalcum. The stone they cut from the island itself: "One kind was white, another black, and a third red." There were two springs, one warm and one cold, and a great number of elephants.',
        'The temple of Poseidon alone was a stade long: 185 metres. Look for its silver roof, and for two people on the gate tower.',
      ],
      claims: ['text', 'colours', 'myth'],
    },
    {
      id: 'fit', title: 'Lay it over the rings', eye: [500, 35000, 15500], look: [500, 0, 900], when: { hour: 9.4 },
      text: [
        'Jimmy Corsetti, of the channel Bright Insight, says it fits. The number people quote is 127 stades across, or 23.5 kilometres. That is the outer wall: the red line. See how close it runs to the last strong ridge.',
        'Now look at the rings of water and land inside. At true size the whole ringed city is 5 kilometres across, lost in the middle of the pupil.',
        'So stretch it. The bars show by how far each of Plato’s rings misses the nearest real one. Green is less than half a kilometre.',
      ],
      claims: ['fits', 'any-city', 'stade', 'corsetti'],
    },
    {
      id: 'sea', title: 'Where was the sea?', eye: [-190000, 960000, 420000], look: [-205000, 0, 5000], when: { hour: 11 },
      text: [
        'Plato’s Atlantis had a harbour. Its canal to the sea was 50 stades long, which is about 9 kilometres. The gold ring marks the Eye. The Atlantic is some 500 kilometres away.',
        'The Eye also stands about 400 metres above the sea. Raise the water and watch who drowns first.',
        'Plato says that Atlantis lay in front of the Pillars of Heracles, was "larger than Libya and Asia put together", and sank. The Eye never sank. If this is the place, then the story was changed on its way to us.',
      ],
      claims: ['high', 'pillars', 'salt', 'plain'],
    },
    {
      id: 'lake', title: 'Now let it rain', eye: [12000, 17500, 29500], look: [2200, 0, 1200], when: { hour: 9.6 },
      text: [
        'Forget the sea. Between about 14,500 and 5,000 years ago the monsoon reached much farther north, and the Sahara was green. Radar has found a lost river under the sand that ran to the Atlantic coast of Mauritania.',
        'So we took the real heights and filled every hollow until it ran over. We did not expect this. Slide it to the top.',
        'Rings of water, rings of land, and an island in the middle. Nobody has shown that the lake was ever this deep. Today’s dunes help to hold it in, and they may be young. But the shape is real, and it is waiting for rain.',
      ],
      claims: ['brimful', 'green', 'chemchane', 'river'],
    },
    {
      id: 'shore', title: 'The same ridge, when it was green', eye: [4520, 3.6, -4530], look: [4592, 5, -4461], when: { hour: 15.9, year: -6000 }, stay: true,
      text: [
        'About 8,000 years ago. This is the slope below the ridge where you stood before. We have made it as wet as it could be, with a full lake.',
        'People in the Sahara painted what they saw. At Agrour Amogjar, on this same plateau, there are giraffes, crocodiles, herds of cattle and a line of dancers. Far away in Egypt, in the driest desert on Earth, small painted people seem to be swimming.',
        'If you want a lost world here, this is one, and it was real. It had no walls of brass.',
      ],
      claims: ['paintings', 'swimmers', 'green', 'date'],
    },
    {
      id: 'axe', title: 'Somebody put this down', eye: [-9600, 0.56, -9200], look: [-9598.9, 0.02, -9200.86], when: { hour: 8 }, stay: true,
      text: [
        'Listen. There is nothing.',
        'The north-west side of the outer ring is scattered with hand axes. The makers were not quite us. They came here because the ridges are quartzite, which breaks with a good edge, and because there was water.',
        'In the middle of the Eye, hardly anything has been found: no walls, no rubbish heaps, no pots by the thousand. People came to make tools and to hunt, and went on. Pick it up.',
      ],
      claims: ['axes', 'empty', 'axe-age'],
    },
    {
      id: 'ouadane', title: 'The city that was really here', eye: [-22676, 2.2, 21549], look: [-22604, 8, 21470], when: { hour: 16.6 }, stay: true,
      text: [
        'There is a lost city at the Eye. It is called Ouadane, and it stands on the rim, 30 kilometres from the centre.',
        'Tradition says that three holy men founded it in 1141 or 1142. Camel trains stopped here with slabs of salt from the mines at Idjil. In 1487 the Portuguese set up a trading post, hoping for gold. Old families of these desert towns still keep libraries of handwritten books.',
        'Nobody needs to stretch it to make it fit.',
      ],
      claims: ['ouadane', 'portuguese', 'others'],
    },
  ],
  claims: [
    { id: 'size', label: 'measured', text: 'The Eye is a slightly oval set of rings, about 40 kilometres across.', why: 'Measured on the ground and from orbit. Some sources give 45 or 50 km, because the outermost ring fades into the plateau. That matters later: the answer to "does it fit?" depends on which ring you call the edge.', sources: [wiki, nasa] },
    { id: 'gemini', label: 'accepted', text: 'The crew of Gemini 4, James McDivitt and Ed White, photographed the Eye in June 1965 and made it famous.', why: 'They had been asked to look for large round features that might be the roots of impact craters. The rings themselves had been known to geologists on the ground since the 1930s.', sources: [debrief, nasa] },
    { id: 'meteorite', label: 'against', text: 'The Eye is the scar of a meteorite.', why: 'It was a fair first guess. In the 1960s somebody reported coesite, a mineral made by huge shocks. In 1969 it was found to be barite, which is common. No shocked rock has been found, and the beds in the middle were lifted, not smashed.', sources: [wiki, matton] },
    { id: 'monod', label: 'accepted', text: 'Théodore Monod first described the Eye on 7 July 1934, and made more journeys to it than anyone else, up to 1998.', why: 'Given by the French space agency’s page on the site. He also led an expedition in 1952 that listed four round features in the region, and he found the old stone tools here in 1974.', sources: [cnes, wiki] },
    { id: 'dome', label: 'accepted', text: 'The Eye is a dome of rock, pushed up from below by magma and then worn flat.', why: 'The beds lean outwards on every side, by 10 to 20 degrees, and get older towards the middle. Dykes of dark volcanic rock run round it in rings. Hot water then ate out the core, which fell in. How exactly the pieces fit is still being worked on.', by: 'Guillaume Matton and Michel Jébrak', sources: [matton, iugs, wiki] },
    { id: 'age', label: 'debated', text: 'It all happened about 100 million years ago, when dinosaurs were alive.', why: 'The last hot rocks here cooled 85 to 104 million years ago, by several dates. A study of 2024 says that the dark gabbro rings came 100 million years before that, as Africa and America split. So the Eye may have been made in two goes.', sources: [iugs, old] },
    { id: 'text', label: 'measured', text: 'Plato gives the city in numbers: an island 5 stades across, rings of 1, 2, 2, 3 and 3 stades, a canal of 50 stades, and a wall 50 stades out from the last ring.', why: 'Anybody can read it, in Critias 115 to 117. The two outer rings are water and land of 3 stades each, the next two are 2 each, and 1 stade of water lies round the island. The outer wall is disputed: some, on Graham Hancock’s site too, think that Jowett’s words put it in the wrong place.', sources: [critias, { title: 'An article on Plato’s text', by: 'grahamhancock.com', url: 'https://grahamhancock.com/?p=4171' }] },
    { id: 'colours', label: 'debated', text: 'Plato’s white, black and red stone matches the rock of the Eye.', why: 'There is pale quartzite, dark gabbro and red sandstone here, so the match is fair. But plenty of places have three colours of stone. The island of Thera is one that people often name.', by: 'Jimmy Corsetti and others', sources: [critias, { title: 'Jimmy Corsetti’s Theory on the Lost City of Atlantis', by: 'Notes on The Joe Rogan Experience', url: 'https://glasp.co/youtube/o_R1zoY9kWs' }, iugs] },
    { id: 'myth', label: 'accepted', text: 'Plato made Atlantis up, to show how a proud empire falls.', why: 'It is what nearly all classicists think. Nobody mentions Atlantis before him, and the story does just the work that his argument needs. He does say, more than once, that it is true. That is hard to disprove, and impossible to prove.', sources: [myth, timaeus] },
    { id: 'corsetti', label: 'speculative', text: 'The Eye of the Sahara is the capital of Atlantis.', why: 'George Sarantitis argued it in 2008 from his own reading of Plato’s Greek, and Charles Giuliani published it in the same year. Jimmy Corsetti’s film of September 2018 made it famous. It has rings, a plausible coast and a green past on its side. No wall, pot or street has been found.', by: 'George Sarantitis, Charles Giuliani, Jimmy Corsetti', sources: [pedia, pediaBright, newshub] },
    { id: 'fits', label: 'debated', text: 'The size matches: Plato’s 127 stades are 23.5 kilometres, the width of the Eye’s clear rings.', why: 'On our measured heights the wall of 127 stades falls 0.4 km from the ridge at 11.3 km. That is a real match, for one circle. But it is the wall, not the rings of water. Those lie within 2.5 km of the middle, and match nothing here unless you stretch them nearly four times.', by: 'Jimmy Corsetti', sources: [greek, critias, dem] },
    { id: 'any-city', label: 'measured', text: 'Plato’s rings can be stretched to fit the Eye well. So can about four in five sets of rings drawn at random.', why: 'This is our own sum, and the code is open. We measured four ridges and five hollows on the real heights, and let each of Plato’s rings match the nearest. Then we did the same for 2,000 invented cities. With so many real rings to land on, a good fit is easy to get.', sources: [{ title: 'Our own test: src/core/richat.ts and tests/richat.test.ts', by: 'Ogygia' }, dem] },
    { id: 'stade', label: 'debated', text: 'One stade was 185 metres.', why: 'It is the usual choice for Athens, but no one length was used everywhere. Proposals run from 157 to 209 metres. The slider covers them all, and none of them makes the ringed city more than 6 km wide.', sources: [stadion] },
    { id: 'high', label: 'measured', text: 'The sea would have to rise by about 420 metres to reach the middle of the Eye.', why: 'We let the sea in from the coast over the measured heights, cell by cell. If all the ice on Earth melted, the sea would rise about 70 metres. Our map averages heights over 3.6 km, so a narrow gorge could change the answer by some tens of metres.', sources: [dem, ice] },
    { id: 'pillars', label: 'accepted', text: 'Plato puts Atlantis in the Atlantic, outside the Strait of Gibraltar, and says that it is now under the sea.', why: 'He says that an earthquake sank it and left "an impassable barrier of mud". Sarantitis and others read the Greek differently, or say that "island" could mean a land among waters. The Pillars of Heracles nearly always mean Gibraltar in other Greek writers, though not in every one.', sources: [timaeus, critias] },
    { id: 'salt', label: 'against', text: 'Salt at the Eye proves that the ocean once washed over it.', why: 'You can see the salt from orbit, and Corsetti is right that it needs water. But it lies in the lowest hollows, where rain and ground water gather and dry out, and the French space agency’s page explains the crusts in just that way. The sea would have left shells and a shoreline, and we found no report of either.', by: 'Jimmy Corsetti', sources: [cnes, pediaBright, novella] },
    { id: 'plain', label: 'measured', text: 'Plato’s plain, 3,000 by 2,000 stades, would be 555 by 370 kilometres, about four fifths of Italy’s area without its islands.', why: 'Simple arithmetic with the usual stade. There is a great deal of flat desert south and east of here. Where the plain should lie is our choice: Plato says that it lay round the city, open to the south, with mountains to the north.', sources: [critias, stadion] },
    { id: 'green', label: 'measured', text: 'Between about 14,500 and 5,000 years ago much of the Sahara was grassland with lakes and rivers.', why: 'It shows in lake mud, pollen, bones of hippos and fish, and dust in the sea bed. How far north the grass went, and how large the lakes were, is still argued over. One review thinks many "megalakes" were really wetlands.', sources: [wet, mega] },
    { id: 'chemchane', label: 'measured', text: 'About 90 kilometres from here, the salt flat of Chemchane was a lake, at its largest between about 8,300 and 6,500 years ago.', why: 'Read from cores of mud, pollen, and a belt of stone made by microbes at the old shore. It lies at the same latitude as the Eye, so rain fell here too.', sources: [chem] },
    { id: 'brimful', label: 'speculative', text: 'In the wettest years the hollows of the Eye held rings of water.', why: 'Our lake is only arithmetic: today’s heights, filled to the lip. Mud up to 4 metres thick lies along the outer wadis, and small deltas are reported there up to the last wet time. That means streams and some standing water. It does not show a lake 50 metres deep, and today’s dunes may not have been there to dam it.', by: 'Ogygia, as a question', sources: [wadis, wiki, dem] },
    { id: 'river', label: 'measured', text: 'Radar from orbit found an ancient river bed under the sand of the Mauritanian coast.', why: 'It lines up with a canyon in the sea floor off Cap Timiris. The authors link it to a great river system, the Tamanrasett, that ran in wet times. They could trace only its last part, about a fifth of the whole, because the dunes inland are too thick.', by: 'Charlotte Skonieczny and others', sources: [river] },
    { id: 'date', label: 'debated', text: 'Plato’s date for the end of Atlantis, about 9600 BC, is the end of the last great cold snap, and that cannot be luck.', why: 'The match is real: ice cores put the end of the Younger Dryas at about 9700 BC. It is Hancock’s strongest card. But here it cuts the other way. In West Africa the cold snap was dry. The Sahara turned green again when it ended, so the Eye would have come to life at the very date when Atlantis died.', by: 'Graham Hancock', sources: [hancock, holocene, wet] },
    { id: 'paintings', label: 'measured', text: 'Rock paintings at Agrour Amogjar, on the same plateau, show giraffe, lion, crocodile, cattle and a frieze of dancers.', why: 'They are there to be seen, though damaged. Their age is not well fixed. Paintings of cattle in the Sahara are mostly put between about 5500 and 2000 BC.', sources: [agrour, { title: 'Saharan rock art', by: 'EBSCO Research Starters', url: 'https://ebsco.com/research-starters/visual-arts/saharan-rock-art' }] },
    { id: 'swimmers', label: 'debated', text: 'The Cave of Swimmers in Egypt shows people swimming in the Sahara.', why: 'László Almásy found it in 1933 and said so. The figures are smaller than your hand and do look afloat. Some scholars think that they are spirits, or souls of the dead. The paintings are roughly 6,000 to 9,000 years old.', by: 'László Almásy', sources: [swim, { title: 'Gilf Kebir, Cave of Swimmers', by: 'Bradshaw Foundation', url: 'https://www.bradshawfoundation.com/africa/gilf_kebir_cave_of_swimmers' }] },
    { id: 'axes', label: 'measured', text: 'The outer hollow of the Eye is unusually rich in hand axes, above all in the north-west.', why: 'Théodore Monod found the sites in 1974. They follow the wadis Akerdil and Bamouere, beside outcrops of the quartzite that the tools were made from.', sources: [wadis, wiki, heritage] },
    { id: 'axe-age', label: 'debated', text: 'The hand axes here are about half a million years old.', why: 'We found no published date for them, so take our number as a guess at the middle of a long time. Tools of this kind were made in north Africa from about 1.3 million years ago, and they went out of use a few hundred thousand years ago.', sources: [casa, wadis] },
    { id: 'empty', label: 'measured', text: 'Hardly any tools, no rubbish heaps and no buildings have been reported from the inner rings.', why: 'The finds have been mapped, and a few Neolithic spear points turn up here and there. Tool-making and short hunts explain that better than a city does. But sand and washed-down mud cover much of the hollows, and we know of no large dig there.', sources: [wiki, heritage] },
    { id: 'ouadane', label: 'accepted', text: 'Ouadane was founded in the 1140s, grew on the caravan trade, and was largely in ruins centuries later.', why: 'The founding by three holy men is a tradition, on the remains of older settlements. The town, its trade and its family libraries are well recorded. The old mosque and the lower town are ruins, and people live next to them today.', sources: [ksour, ouadane, { title: 'The Book and the Sand: Restoring and Preserving the Ancient Desert Libraries of Mauritania, Part 1', by: 'World Libraries', url: 'https://worldlibraries.dom.edu/index.php/worldlib/article/download/159/114?inline=1' }] },
    { id: 'portuguese', label: 'accepted', text: 'In 1487 the Portuguese opened a trading post at Ouadane, to get at the gold, salt and slave trade of the Sahara.', why: 'It is known from Portuguese records and did not last. So a real caravan city, with a real mosque, stood within a day or two’s walk of the rings, and its people left us no story of a drowned one that we could find.', sources: [ouadane] },
    { id: 'others', label: 'debated', text: 'If something real lies behind Atlantis, there are nearer places to look: Thera, Tartessos, or Doggerland.', why: 'Thera blew up about 1600 BC and shook the Minoan world. Tartessos in Spain was rich and lay just outside Gibraltar. Doggerland in the North Sea truly drowned, about 6200 BC. Each fits one part of Plato and misses the others, just like the Eye.', sources: [where, popsci] },
  ],
  idea: {
    title: 'The Eye is what is left of Atlantis', by: 'George Sarantitis, Jimmy Corsetti and others',
    text: [
      'Plato did not write "a large round city". He gave the plan. Water, land, water, land, water, round an island in the middle. There is one place on Earth that looks like that, and it lies on the Atlantic side of Africa.',
      'Go down his list. Mountains shelter it from the north. It is open to the south. There is red stone, black stone and white stone. Africa has elephants, and once had them here. Herodotus and others knew a people by Mount Atlas, on this side of the continent. The first king of Atlantis was called Atlas.',
      'His wall is 127 stades across: 23.5 kilometres. So are the strong rings of the Eye. His date falls within about a century of the end of the ice age’s last cold snap, when the world’s climate changed in a lifetime.',
      'And the Sahara was green. There were rivers, and lakes, and people. If a great flood of water came through, or if the rain simply stopped, sand would bury what was left. Hardly anybody has dug here. An argument from silence is only as good as the search.',
      'You have the sliders. Fill it with rain, and look again at what you have made.',
    ],
    claims: ['corsetti', 'fits', 'colours', 'date', 'brimful', 'empty', 'pillars', 'high'],
  },
  settle: [
    'Take cores of mud from the hollows between the rings. Mud keeps time. It would show how deep the water was, when it came, whether it was ever salt, and whether anyone was burning wood or growing food beside it.',
    'Dig. A few trenches through the sand in the inner hollows, down to rock, at spots chosen by ground radar. A city of rings would leave millions of broken pots. One would do.',
    'Date the hand axes, from the sand grains or the buried stones around them. We do not know when the longest chapter of this place began or ended.',
    'Find any mention of Atlantis older than Plato. One line in Egypt would change everything.',
  ],
  rebuilt: 'The land is real: heights and colours come from satellites, out to the Atlantic coast, with the round Earth beneath. Slits between satellite strips are painted in on the widest maps, and the colours are a little stronger than in life. The dome is a simple model: its height of 3.2 km, the colours and number of its beds, the glow and the pace of wear are ours, fitted so that hard beds come out at the measured ridges; the lean of the beds, up to 13 degrees, is within the measured range. Dykes are drawn wider than they are. Plato’s city uses his numbers and a stade of 185 metres. Its houses, streets, towers, hill, ships and heights are invented, and it stands on a level floor that is not there. The lake is today’s land filled to the lip, not an old shoreline. The grass, trees, animals and people of 8,000 years ago are ours, as is their number. The hand axe is not a real find; it is an ordinary one, 18 cm long, and the stones lying about it and along the ridge are ours too. So is the place we chose for Plato’s plain. Ouadane stands on its real slope, but the plan, the houses and the minaret are invented, and so are the camels, the palms and the lamplit town of 1450.',
};
export default place;
