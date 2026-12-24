import type { Place } from '../types';

const wiki = { title: 'Angkor Wat', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Angkor_Wat' };
const wheeler = { title: 'Temple occupation and the tempo of collapse at Angkor Wat, Cambodia', by: 'Alison Carter and others, PNAS', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6589680', year: 2019 };
const canals = { title: 'Mystery of Angkor Wat Temple’s huge stones solved', by: 'NBC News, on Etsuo Uchida and Ichita Shimoda’s survey', url: 'https://www.nbcnews.com/id/wbna49642111', year: 2012 };
const colours = { title: 'Study on the pigments in the cruciform gallery of Angkor Wat, Cambodia', by: 'ResearchGate', url: 'https://www.researchgate.net/publication/262867940_Study_on_the_pigments_in_the_cruciform_gallery_of_Angkor_Wat_Cambodia' };
const looked = { title: 'Imagining Angkor: how ancient civilisation looked', by: 'Phnom Penh Post', url: 'https://phnompenhpost.com/lifestyle/imagining-angkor-how-ancient-civilisation-looked' };
const stencel = { title: 'Astronomy and Cosmology at Angkor Wat', by: 'Robert Stencel, Fred Gifford and Eleanor Morón, Science 193', url: 'https://doi.org/10.1126/science.193.4250.281', year: 1976 };
const kak = { title: 'The Solar Numbers in Angkor Wat', by: 'Subhash Kak', url: 'https://arxiv.org/pdf/physics/9811040', year: 1998 };
const kakTime = { title: 'Time, Space, and Astronomy in Angkor Wat', by: 'Subhash Kak', url: 'https://www.ece.lsu.edu/kak/ang3.pdf', year: 2001 };
const cubit = { title: 'Bloodshed and bravery by the cubit, for the Gods', by: 'Phnom Penh Post, on Eleanor Mannikka’s measurements', url: 'https://phnompenhpost.com/national/bloodshed-and-bravery-cubit-gods/' };
const magli = { title: 'Archaeoastronomy in the Khmer Heartland', by: 'Giulio Magli', url: 'https://arxiv.org/pdf/1604.05674', year: 2016 };
const axis = { title: 'Numerology and Archeoastronomy, Borobudur and Angkor Wat', by: 'ResearchGate', url: 'https://www.researchgate.net/publication/388109512_Numerology_and_Archeoastronomy_Borobudur_and_Angkor_Wat' };
const milk = { title: 'Churning of the Ocean of Milk Gallery Conservation Project', by: 'World Monuments Fund', url: 'https://wmf.org/node/13852' };
const milkCount = { title: 'Churning of the Ocean of Milk', by: 'Lonely Planet, for the count', url: 'https://www.lonelyplanet.com/points-of-interest/churning-of-the-ocean-of-milk/1468974' };
const celestial = { title: 'Angkor, the city of the Celestial Dragon, part II', by: 'Uncharted Ruins, setting out Hancock’s argument', url: 'https://unchartedruins.blogspot.com/2013/01/angkor-city-of-celestial-dragon-part-ii.html', year: 2013 };
const mill = { title: 'Hamlet’s Mill', by: 'Wikipedia, on Giorgio de Santillana and Hertha von Dechend', url: 'https://en.wikipedia.org/wiki/Hamlet%27s_Mill' };
const tan = { title: 'The hidden paintings of Angkor Wat', by: 'Noel Hidalgo Tan and others, Antiquity 88', url: 'https://researchportalplus.anu.edu.au/en/publications/the-hidden-paintings-of-angkor-wat/', year: 2014 };
const tanNews = { title: 'Angkor Wat’s Hidden Paintings Revealed with Digital Technique', by: 'Scientific American', url: 'https://www.scientificamerican.com/article/angkor-wat-s-hidden-paintings-revealed-with-digital-technique/', year: 2014 };
const bakheng = { title: 'Phnom Bakheng', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Phnom_Bakheng' };
const bakhengLP = { title: 'Phnom Bakheng', by: 'Lonely Planet, for the count by levels', url: 'https://www.lonelyplanet.com/points-of-interest/phnom-bakheng/500574' };
const penn = { title: 'The Angkorean Temple-Mountain', by: 'Expedition Magazine, Penn Museum', url: 'https://penn.museum/sites/expedition/the-angkorean-temple-mountain' };
const draco = { title: 'Revisiting Graham Hancock’s “Draco Correlation”', by: 'Jason Colavito', url: 'https://www.jasoncolavito.com/blog/revisiting-graham-hancocks-draco-correlation' };
const heaven = { title: 'Heaven’s Mirror: Quest for the Lost Civilization', by: 'Graham Hancock and Santha Faiia', year: 1998 };
const letter = { title: 'Letter of complaint from Graham Hancock to the BBC', by: 'Graham Hancock', url: 'https://grahamhancock.com/horizon-letter/' };
const carlotto = { title: 'As Above, So Below: Testing Archaeo-Astronomical Correlations', by: 'Mark Carlotto', url: 'https://www.researchgate.net/publication/351311235_As_Above_So_Below_Testing_Archaeo-Astronomical_Correlations', year: 2021 };
const checked = { title: 'Do the Temples of Angkor Mirror the Draco Constellation, as Graham Hancock Claims?', by: 'Ancient Origins', url: 'https://www.ancient-origins.net/news-history-archaeology/angkor-draco-constellation-hancock-fact-check-00128419' };
const bayon = { title: 'Bayon', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Bayon' };
const bayonSmart = { title: 'The Bayon: a temple with many faces', by: 'Smarthistory', url: 'https://smarthistory.org/bayon-temple-angkor-thom' };
const zhou = { title: 'Power and Place', by: 'Virtual Angkor, quoting Zhou Daguan', url: 'https://www.virtualangkor.com/powerplace' };
const prohm = { title: 'Ta Prohm', by: 'Atlas Obscura', url: 'https://www.atlasobscura.com/places/ta-prohm' };
const prohmWiki = { title: 'Ta Prohm', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Ta_Prohm' };
const dino = { title: 'Dinosaur of Ta Prohm', by: 'Wikipedia', url: 'https://www.wikipedia.org/wiki/Dinosaur_of_Ta_Prohm' };
const dinoSI = { title: 'A stegosaur carving on the ruins of Ta Prohm? Think again', by: 'Skeptical Inquirer', url: 'https://pocketmags.com/skeptical-inquirer-magazine/july-august-2019/articles/601279/a-stegosaur-carving-on-the-ruins-of-ta-prohm-think-again', year: 2019 };
const dinoSmith = { title: 'Stegosaurus, Rhinoceros, or Hoax?', by: 'Smithsonian Magazine', url: 'https://www.smithsonianmag.com/science-nature/stegosaurus-rhinoceros-or-hoax-40387948/?no-ist' };
const redefined = { title: 'The landscape of Angkor Wat redefined', by: 'Damian Evans and Roland Fletcher, Antiquity 89', url: 'https://www.cambridge.org/core/journals/antiquity/article/landscape-of-angkor-wat-redefined/F3F0731A514E338A76DA8A906458A890', year: 2015 };
const lidar = { title: 'Lidar maps vast network of Cambodia’s hidden cities', by: 'Science News', url: 'https://www.sciencenews.org/article/lidar-maps-vast-network-cambodias-hidden-cities', year: 2016 };
const sprawl = { title: 'Angkor, Cambodia', by: 'NASA Earth Observatory, on the 2007 map by Evans and others', url: 'https://science.nasa.gov/earth/earth-observatory/angkor-cambodia-8170' };
const map2007 = { title: 'A comprehensive archaeological map of the world’s largest preindustrial settlement complex at Angkor, Cambodia', by: 'Damian Evans and others, PNAS', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1964867', year: 2007 };
const people = { title: 'Diachronic modeling of the population within the medieval Greater Angkor Region settlement complex', by: 'Sarah Klassen and others, Science Advances 7', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8104873', year: 2021 };
const rings = { title: 'Climate as a contributing factor in the demise of Angkor, Cambodia', by: 'Brendan Buckley and others, PNAS 107', url: 'https://ui.adsabs.harvard.edu/abs/2010PNAS..107.6748B', year: 2010 };
const ringsNews = { title: 'Did Climate Influence Angkor’s Collapse?', by: 'Columbia Climate School', url: 'https://news.climate.columbia.edu/2010/03/29/did-climate-influence-angkors-collapse/', year: 2010 };
const network = { title: 'The water system that helped Angkor rise may have also brought its fall', by: 'Science News, on Dan Penny and others', url: 'https://www.sciencenews.org/article/water-system-helped-angkor-rise-may-have-also-brought-its-fall', year: 2018 };
const gradual = { title: 'Geoarchaeological evidence from Angkor, Cambodia, reveals a gradual decline rather than a catastrophic 15th-century collapse', by: 'Dan Penny and others, PNAS', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6421400', year: 2019 };
const ours = { title: 'Worked out for this site from the star catalogue and the temples’ positions; the code is tested', by: 'Ogygia' };

const place: Place = {
  id: 'angkor', name: 'Angkor', where: 'Cambodia', lat: 13.4125, lon: 103.867, people: 'Khmer', from: 900, to: 1220,
  hook: 'A stone mountain in a square sea, 65 metres tall. A laser has shown that it stood in the middle of a city, and that the forest had swallowed the rest.',
  question: 'Were they building a temple, a map of the heavens, or a clock for the ages of the world?',
  when: { hour: 16.6, day: 270, year: 2026 },
  stops: [
    {
      id: 'mountain', title: 'The mountain in the sea', eye: [-291, 2.2, -101], look: [-8, 27, -4], when: { hour: 16.7, day: 262 },
      text: [
        'Five towers, shaped like lotus buds: the five peaks of Mount Meru, where the gods live. Round them, a moat for the ocean. You are looking at a model of the universe, and it is 1.5 kilometres wide.',
        'It was made in the 1100s, for the king Suryavarman II and the god Vishnu. There is no mortar in it. The stone came by water, in millions of blocks.',
        'Now put the colour back.',
      ],
      claims: ['built', 'meru', 'canal', 'paint'],
    },
    {
      id: 'equinox', title: 'The Sun on the tip', eye: [-541, 3.2, -7.1], look: [0, 33, 0], when: { hour: 6.62, day: 2 },
      text: [
        'You are at the western gate, soon after sunrise, a day or two past the spring equinox. Walk your eye along the serpent rails to the middle tower.',
        'The Sun has just come up behind it and is standing on the very tip. It does this twice a year, and only for someone standing about here.',
        'Move the day. The Sun swings away by most of its own width every day. A temple half a kilometre long is a very good pointer.',
      ],
      claims: ['equinox', 'axis', 'chance-sun'],
    },
    {
      id: 'ages', title: 'Walking back through time', eye: [-560, 205, 345], look: [-372, 2, 0], when: { hour: 9.2, day: 280 },
      text: [
        'Hindu time runs in four ages: 1,728,000 years, then 1,296,000, then 864,000, then ours, the last and worst, of 432,000. In thousands: 1,728, 1,296, 864, 432.',
        'Subhash Kak set out four lengths on the way in, measured in the Khmer cubit. They are 1,734, 1,296, 867 and 440. Gold is the stone. Blue is what the ages ask for.',
        'So a pilgrim walking to the middle would be walking back to the golden age. Change the cubit, and see if you can break it.',
      ],
      claims: ['yugas', 'ratio'],
    },
    {
      id: 'milk', title: 'The great tug of war', eye: [91.1, 1.75, 35.8], look: [85.9, 2.35, 33.6], when: { hour: 6.95, day: 20 },
      text: [
        'Forty-nine metres of carving. Eighty-eight demons and ninety-two gods hold a serpent wound round a mountain, and pull in turn. The mountain spins, the sea turns to milk, and out of it comes the drink of never dying.',
        'Two teams, one axle, back and forth for a thousand years. Graham Hancock, following the authors of Hamlet’s Mill, saw the sky in it: the axis of the Earth, slowly turning.',
        'Pull, and see how far the heavens go.',
      ],
      claims: ['relief', 'mill', 'gates'],
    },
    {
      id: 'paintings', title: 'Two hundred ghosts', eye: [91.6, 1.75, -34.6], look: [85.9, 1.85, -34.1], when: { hour: 6.95, day: 20 },
      text: [
        'A bare wall. Look as long as you like.',
        'In 2010 the archaeologist Noel Hidalgo Tan noticed faint red smudges on the stone, and took photographs. Then he ran them through a trick made for rock art, which stretches small differences of colour until they shout.',
        'Elephants came out. Boats, buildings, gods, an orchestra. More than 200 paintings, which millions of people had walked past.',
      ],
      claims: ['hidden', 'when-painted'],
    },
    {
      id: 'bakheng', title: 'One hundred and eight', eye: [-1262, 24, -1362], look: [-1178, 8, -1276], when: { hour: 17.1, day: 250 },
      text: [
        'The hill of Bakheng is older than Angkor Wat by more than 200 years. The king Yasovarman put his temple on top of it, and his city round it. Look past it, and Angkor Wat is on the skyline.',
        'Count the towers round the middle one: 108. It is a holy number in India, and four turns of the Moon at 27 days each. It is also 72 and half of 72, and 72 years is how long the stars take to slip by one degree.',
        'Jean Filliozat noticed that from the middle of any side you could see only 33: the number of the gods.',
      ],
      claims: ['towers', 'precession108', 'calendar'],
    },
    {
      id: 'dragon', title: 'A dragon on the ground', eye: [2350, 9300, 1900], look: [2350, 0, -2900], when: { hour: 17.8, day: 262 },
      text: [
        'From nine kilometres up, the gold rings are sixteen of the great temples, over three centuries of building. In Heaven’s Mirror, Graham Hancock and John Grigsby drew a line through them and saw Draco, the dragon that coils round the pole, as it stood in 10,500 BC.',
        'Here is their dragon in blue, laid down as kindly as arithmetic can. The red lines show how far each star is from its temple.',
        'Then try the Scorpion. Then try stars nobody ever gave a name to.',
      ],
      claims: ['draco', 'draco-test', 'draco-year', 'giza72'],
    },
    {
      id: 'faces', title: 'The ones who smile', eye: [-893.9, 9.1, -3167.6], look: [-898.6, 11.2, -3174.6], when: { hour: 8.6, day: 285 },
      text: [
        'We have moved. This is the Bayon, three kilometres north, in the middle of the later walled city of Angkor Thom. It has 37 towers left, and nearly all of them have faces, looking all ways at once.',
        'Eyes shut, or nearly. The same slow smile, about 200 times. Nobody wrote down whose it is.',
        'In 1296 a Chinese envoy, Zhou Daguan, stood here and wrote of a tower of gold. Switch to his time.',
      ],
      claims: ['faces', 'gold-tower'],
    },
    {
      id: 'roots', title: 'What the forest does', eye: [2398.6, 2.4, -2439.5], look: [2392, 6.6, -2456], when: { hour: 9.4, day: 280 },
      text: [
        'Ta Prohm, two and a half kilometres to the north-east. A bird drops a seed on a roof. The seed sends down a thread to find the soil. Some centuries later, this.',
        'The roots prise the stones apart, and they are also what holds them up. Take the tree away and the gallery may fall. Leave it, and one day the gallery will fall.',
        'All of Angkor looked like this once, apart from the great temple, where monks went on sweeping.',
      ],
      claims: ['fig', 'never-left'],
    },
    {
      id: 'beast', title: 'The stegosaurus at the door', eye: [2411.25, 2.75, -2449.55], look: [2410.9, 2.56, -2450.65], when: { hour: 10.2, day: 285 },
      text: [
        'On a doorway at Ta Prohm, among swans and monkeys and buffalo, there is this. It is about the size of your hand. Say what you see first.',
        'Did somebody in the 1100s find a skeleton and work out what it had been? People do find fossils. It is a lovely thought, and it is not silly to have it.',
        'Now look at the roundels above and below it, and at what fills the space behind the animals.',
      ],
      claims: ['dinosaur', 'lobes', 'fossil'],
    },
    {
      id: 'lidar', title: 'Lift off the forest', eye: [-1080, 900, 1370], look: [-20, 0, 130], when: { hour: 8.8, day: 285 },
      text: [
        'In April 2012 a helicopter flew over Angkor, firing a laser at the trees. Most of the light hit leaves. A little of it slipped through and came back from the ground.',
        'Damian Evans and his colleagues threw the leaves away. Under them lay streets, in a grid, with mounds for houses and a pond for each few families.',
        'South of the moat was something else: banks of earth that coil in squares, a kilometre and a half long. Nobody has seen the like at Angkor, and nobody knows what it was for.',
      ],
      claims: ['grid', 'spirals', 'sprawl', 'population'],
    },
    {
      id: 'water', title: 'The city that ran on water', eye: [-806, 2.4, 262], look: [-60, 25, -5], when: { hour: 17.35, day: 262 },
      text: [
        'A thousand square kilometres of canals, banks and basins, some of them kilometres long, caught the monsoon and saved it for the dry months. It worked for five centuries.',
        'Tree rings in Vietnam remember what came next. Thirty years of drought in the middle of the 1300s. Then floods. Then drought again, worse, in the early 1400s.',
        'Move the water, and think about running a city on it.',
      ],
      claims: ['drought', 'cascade', 'drift'],
    },
  ],
  claims: [
    { id: 'built', label: 'accepted', text: 'Angkor Wat was built in the first half of the 1100s, under King Suryavarman II.', why: 'His reign, about 1113 to 1150, the style and the inscriptions agree. The exact years of building are not recorded. Radiocarbon from the enclosure shows that people were already living here in the century before.', sources: [wheeler, wiki] },
    { id: 'meru', label: 'accepted', text: 'The temple stands for Mount Meru, with its five peaks, its ranges and the ocean round them.', why: 'This is how Khmer temple-mountains are generally read, from Indian texts and the shape of the buildings. The middle tower rises 65 metres above the ground.', sources: [wiki, penn] },
    { id: 'canal', label: 'accepted', text: 'The sandstone came from the foot of Mount Kulen along some 34 kilometres of canals.', why: 'Etsuo Uchida and Ichita Shimoda followed the canals on satellite pictures and then on foot, and found more than 50 quarries by the way. The older idea was a 90-kilometre trip by lake and river. Counts run from 5 to 10 million blocks, many of about a tonne and a half.', by: 'Etsuo Uchida and Ichita Shimoda', sources: [canals] },
    { id: 'paint', label: 'debated', text: 'Angkor Wat was once bright with paint and gold.', why: 'Red, white, orange and black paint survive in places, some in many layers, and an artist who reconstructs the temple reports traces of gilding. How much belongs to the first builders, and how much of the outside was covered, is not settled. What you see here is a guess.', sources: [colours, looked] },
    { id: 'equinox', label: 'accepted', text: 'At the equinox, someone at the western gate sees the Sun rise over the middle tower.', why: 'It was reported in Science in 1976 and people gather to watch it every March. In our own sums the best view from the gate falls about two days after the equinox in spring, and as much before it in autumn.', by: 'Robert Stencel, Fred Gifford and Eleanor Morón', sources: [stencel, ours] },
    { id: 'axis', label: 'debated', text: 'The temple was turned slightly off true east on purpose, so that the Sun would clear the tower on the right day.', why: 'One study puts the turn at three quarters of a degree, another at half a degree. A small turn to the south does suit a Sun that moves south as it climbs. A small error would look the same.', sources: [axis, magli] },
    { id: 'chance-sun', label: 'accepted', text: 'Nearly every large temple at Angkor lies along the points of the compass, so nearly every one faces an equinox sunrise.', why: 'Giulio Magli checked them. That makes the alignment real and common at once. What is special at Angkor Wat is the long level approach and the tall sharp tip. They make it possible to see it.', by: 'Giulio Magli', sources: [magli] },
    { id: 'yugas', label: 'speculative', text: 'Distances on the way in, counted in Khmer cubits, were set to the lengths of the four ages of the world.', why: 'Three of the four come within half a percent, and the moat is off by nearly two. The cubit of 43.5 cm was worked out from the building itself, and there are a great many distances to choose from. No inscription mentions it.', by: 'Eleanor Mannikka (then Morón), Robert Stencel, Subhash Kak', sources: [kak, kakTime, cubit] },
    { id: 'ratio', label: 'measured', text: 'The four lengths stand very nearly as 1, 2, 3 and 4.', why: 'From Kak’s figures they are 1.01, 2, 2.99 and 4. That is true with any cubit, as you can check with the slider. The ages of the world also go 1, 2, 3, 4. So may a plan paced out in four equal squares, by somebody with a rope and no theology.', sources: [kak, ours] },
    { id: 'relief', label: 'measured', text: 'The relief is 49 metres long and shows 88 demons and 92 gods pulling the serpent Vasuki.', why: 'You can count them. The demons have the head, with the fiery breath, and the gods have the tail.', sources: [milk, milkCount] },
    { id: 'mill', label: 'speculative', text: 'The churning is a picture of the slow turning of the sky, in which the pole drifts and the ages change.', why: 'An axle, two opposite pulls and a very long time make a fine picture of it. The drift of the sky goes only one way, though, and the rope goes back and forth. The poems tell a story of how the world was made, and no Khmer text is known that ties it to the stars’ drift.', by: 'Graham Hancock, after Giorgio de Santillana and Hertha von Dechend', sources: [celestial, mill] },
    { id: 'gates', label: 'accepted', text: 'The scene was built again, larger than life, at the gates of Angkor Thom: 54 gods and 54 demons, 108 in all.', why: 'The figures line the causeways, holding serpents. Whether those serpents are the one from the story is the usual reading.', sources: [celestial, bayon] },
    { id: 'hidden', label: 'measured', text: 'More than 200 paintings, too faint to see, have been found on the walls of Angkor Wat.', why: 'Published in Antiquity in 2014. The method is called decorrelation stretch, and anyone with the photographs can repeat it.', by: 'Noel Hidalgo Tan and others', sources: [tan, tanNews] },
    { id: 'when-painted', label: 'debated', text: 'The finest of the paintings belong to the 1500s, when the temple was turned over to Buddhism.', why: 'The paper points to a restoration in the 16th century. Many others look like the scribbles of pilgrims. None has been dated directly.', by: 'Noel Hidalgo Tan', sources: [tan, tanNews] },
    { id: 'towers', label: 'accepted', text: 'Phnom Bakheng had 108 lesser towers: 44 round the foot, 60 on the steps and 4 on top.', why: 'Many have fallen, and not every guide adds them up the same way. The plan is clear enough to count.', sources: [bakhengLP, bakheng] },
    { id: 'precession108', label: 'speculative', text: 'The 108 of Bakheng and of the gates of Angkor Thom stands for the slow drift of the stars: 72, and half of 72.', why: 'The sum is right, and the drift is one degree in 71.6 years. But 108 is also four times 27, and twelve times nine, and it was holy in India for reasons of its own. One number with many fathers proves little.', by: 'Graham Hancock and others', sources: [celestial, bakheng] },
    { id: 'calendar', label: 'debated', text: 'Bakheng is a calendar in stone: 4 times 27 for the Moon, 12 on each step for the years of Jupiter, and 33 seen at once for the gods.', why: 'Jean Filliozat was a leading scholar of Indian astronomy, and the counts do fit. It is a reading of the building. The builders left no key to it.', by: 'Jean Filliozat', sources: [bakheng, penn] },
    { id: 'draco', label: 'against', text: 'The main temples of Angkor were laid out as a map of the constellation Draco.', why: 'The best fit we can find leaves its stars more than a kilometre from their temples on average, when many temples stand only a kilometre or two apart. Critics add that some stars have no temple, some temples have no star, and nobody has said which temples count.', by: 'John Grigsby and Graham Hancock', sources: [heaven, draco, checked, ours] },
    { id: 'draco-test', label: 'measured', text: 'Of 300 patches of sky picked blind, more than half fit the temples as well as Draco does, or better.', why: 'We laid fifteen stars at a time on sixteen temples, each star with a temple to itself, free to turn, flip, grow and shift. The temples are our choice of the large ones, because we have not seen the book’s own list set out. Another list would change the number.', sources: [ours, carlotto] },
    { id: 'draco-year', label: 'against', text: 'The pattern on the ground points to the sky of 10,500 BC.', why: 'A constellation keeps its shape for tens of thousands of years, so only its tilt can give a date. Held as you would see it facing north, the dragon fits worse in 10,500 BC than in about 8000 BC, and it is a poor fit in both.', by: 'Graham Hancock', sources: [letter, checked, ours] },
    { id: 'giza72', label: 'speculative', text: 'Angkor was placed 72 degrees east of Giza, as part of a net of holy places round the world.', why: 'The real figure is 72.7 degrees, so the miss is about 80 kilometres. With hundreds of ancient sites and a long list of special numbers, some pairs must come close. The kings of Angkor had good local reasons to build here: rice, a lake and a river.', by: 'Graham Hancock', sources: [heaven, ours] },
    { id: 'faces', label: 'debated', text: 'The faces of the Bayon are the king Jayavarman VII, shown as the compassionate Buddha-to-be, Lokeshvara.', why: 'They look rather like his portraits. Others see Lokeshvara alone, or Brahma, who has four faces. Nothing carved on them says. There are about 200, and some are too worn to count.', sources: [bayon, bayonSmart] },
    { id: 'gold-tower', label: 'accepted', text: 'When Zhou Daguan came in 1296, there was a tower of gold in the middle of the city, and it was the Bayon.', why: 'His report survives, in part. He puts a gold tower at the centre, with some twenty stone towers round it, and to the north a taller tower of bronze, thought to be the Baphuon. He says nothing of faces.', sources: [zhou] },
    { id: 'fig', label: 'accepted', text: 'The trees of Ta Prohm both wreck the temple and hold it together.', why: 'Figs and silk-cotton trees took root in joints without mortar. The French school that cleared Angkor chose to leave this temple much as it was found, and engineers still have to prop it.', sources: [prohm, prohmWiki] },
    { id: 'never-left', label: 'measured', text: 'Angkor Wat itself was never wholly abandoned.', why: 'Charcoal from the house mounds round it shows a gap, and then people again from about 1400 until the 1600s or 1700s. The “lost city” found by Europeans had monks living in it.', by: 'Alison Carter and others', sources: [wheeler] },
    { id: 'dinosaur', label: 'against', text: 'The carving shows a living stegosaurus, or the memory of one.', why: 'Stegosaurus died out some 150 million years ago. The head here is big, with ears or horns, the neck is short, the feet are wrong, and there are no spikes on the tail. It could be a boar, a rhinoceros or a beast from a story.', sources: [dino, dinoSI, dinoSmith] },
    { id: 'lobes', label: 'accepted', text: 'The “plates” are leaves or rays that fill the background, as they do in the other roundels.', why: 'The same lobes stand round a bird and what seems to be a buffalo at the same temple. Without them the animal has a plain round back.', sources: [dinoSI, dino] },
    { id: 'fossil', label: 'speculative', text: 'A Khmer carver had seen the bones of some great extinct beast.', why: 'People everywhere have found fossils and told stories about them, so it is not absurd. No such bones have turned up at a Khmer site, and nothing in this animal needs them.', sources: [dinoSmith] },
    { id: 'grid', label: 'measured', text: 'The ground inside the moat of Angkor Wat was a town of streets, mounds and 250 to 300 ponds.', why: 'Lasers mapped it, and digging has confirmed that people lived on the mounds. Perhaps 4,500 of them. The houses were wood and thatch, and nothing of them stands.', by: 'Damian Evans, Roland Fletcher and others', sources: [redefined, lidar] },
    { id: 'spirals', label: 'measured', text: 'South of the moat lies a coiled pattern of straight banks, more than 1,500 by 600 metres, with no known equal at Angkor.', why: 'It was unknown until the laser survey. Its purpose is not known. We have drawn its general idea, and its banks do not lie exactly where ours do.', by: 'Damian Evans and Roland Fletcher', sources: [redefined] },
    { id: 'sprawl', label: 'accepted', text: 'Angkor was the most spread-out city of the world before industry, covering about 1,000 square kilometres.', why: 'Mapped from the air, from space and on foot. It was a city of gardens and rice fields, with houses strung along banks and canals. Where such a city ends is a matter of opinion.', sources: [map2007, sprawl] },
    { id: 'population', label: 'debated', text: 'Between 700,000 and 900,000 people lived in greater Angkor in the 1200s.', why: 'It is a model, built from the laser maps, digs and radiocarbon. London at the time had a small fraction of that. The number leans on guesses about how many people shared a house.', by: 'Sarah Klassen and others', sources: [people] },
    { id: 'drought', label: 'measured', text: 'Two long droughts struck, in the middle of the 1300s and early in the 1400s, with violent rains between.', why: 'The rings of old cypress trees in southern Vietnam give the years. The authors say that climate was one cause among several.', by: 'Brendan Buckley and others', sources: [rings, ringsNews] },
    { id: 'cascade', label: 'debated', text: 'Floods broke the canals one after another, until the whole water system failed.', why: 'A computer model of the network does this once the flow passes a certain point, and some old channels really are deeply cut or choked with sand. It shows that it could have happened. It does not show that it did.', by: 'Dan Penny and others', sources: [network] },
    { id: 'drift', label: 'debated', text: 'Angkor was not struck down in 1431. Its rich had been leaving for a hundred years.', why: 'Mud from the moat of Angkor Thom records less burning, digging and clearing from the 1300s on. Trade by sea, war with Ayutthaya and a change of faith may all have pulled. No Khmer record says why.', by: 'Dan Penny and others', sources: [gradual] },
  ],
  idea: {
    title: 'The dragon, the mill and the great clock', by: 'Graham Hancock, John Grigsby, Santha Faiia',
    text: [
      'Look at a map of Angkor with a star chart beside it. In 1996 John Grigsby did, and he saw Draco. The dragon coils round the pole, the one part of the sky that never sets. At Angkor there are serpents on every bridge.',
      'Each king built his own temple, over three hundred years. So this cannot be one man’s plan. On this view it is older than any of them: a design kept by priests, handed down, and finished bit by bit, of the sky as it stood in 10,500 BC. The same date as Giza’s belt of Orion.',
      'Then listen to the numbers. The towers of Bakheng, 108. The gods and demons at the gate, 108. The ages of the world, counted out on the causeway. All of them keep company with 72, the years in which the stars slip by one degree. And on the wall of the great temple, two teams turn the axle of the world.',
      'If somebody wanted to send a message about time to people who had forgotten how to read it, would stone serpents and holy numbers not be a good way?',
      'We tested the dragon as hard and as kindly as we could, and it does not hold. The clock is another matter. The builders of Angkor were soaked in Indian star lore, in which numbers like these really do count the ages. That part of the dream needs no lost civilisation at all.',
    ],
    claims: ['draco', 'draco-test', 'draco-year', 'precession108', 'yugas', 'mill'],
  },
  settle: [
    'Find a Khmer inscription that gives a building’s measurements and says what they stand for. More than a thousand inscriptions are known, and new ones still turn up.',
    'Say beforehand which temples count and which stars, and only then lay down the dragon. A pattern named in advance is worth a hundred found afterwards.',
    'Dig the square spirals south of the moat. Pollen from the channels would say whether they were gardens, and what grew there.',
    'Date the mud in the broken canals. If they failed before the city emptied, water killed Angkor. If after, it was only the mark of neglect.',
  ],
  rebuilt: 'The land far off is measured. Near by we took the treetops out of the height data and laid the ground flat. The moat, walls, galleries, towers, causeway, libraries and ponds of Angkor Wat stand at their real places and sizes, from the satellite picture and published figures, but the carving is ours and much is simplified. The trees grow where the satellite sees forest. The houses, the paint and the gold of the 1100s are guesses. Bakheng has its true number of towers, at our spacing. The Bayon and Ta Prohm are close-ups that show the kind of thing that stands there, at their true positions; the fig, the faces, the beast and the painted wall are sculpted by eye. The laser view follows the published pattern, not each real mound.',
  threads: ['great-year', 'sky-watchers', 'serpents', 'fitted-stones'],
};
export default place;
