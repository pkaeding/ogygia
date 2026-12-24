import type { Place } from '../types';

const wiki = 'https://en.wikipedia.org/wiki/';
const nickell = { title: 'The Nazca Drawings Revisited: Creation of a Full-Sized Duplicate', by: 'Joe Nickell, The Skeptical Inquirer', url: 'https://centerforinquiry.s3.amazonaws.com/wp-content/uploads/sites/29/1983/04/22165402/p38.pdf', year: 1983 };
const sakai = { title: 'AI-accelerated Nazca survey nearly doubles the number of known figurative geoglyphs and sheds light on their purpose', by: 'Masato Sakai and others, PNAS', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11459208', year: 2024 };
const lines = { title: 'Nazca lines', by: 'Wikipedia', url: `${wiki}Nazca_lines` };
const natgeo = { title: 'Nazca lines in Peru', by: 'National Geographic', url: 'https://www.nationalgeographic.com/history/article/nasca-lines' };
const ebsco = { title: 'Nasca Lines', by: 'EBSCO Research Starters', url: 'https://ebsco.com/research-starters/anthropology/nasca-lines' };
const spaceport = { title: 'Nazca "Spaceport"', by: 'Encyclopedia.com', url: 'https://www.encyclopedia.com/science/encyclopedias-almanacs-transcripts-and-maps/nazca-spaceport' };
const nott = { title: 'Julian Nott (balloonist)', by: 'Wikipedia', url: `${wiki}Julian_Nott_(balloonist)` };
const dates = { title: 'Dating the geometric Nasca lines in the Peruvian desert', by: 'Jack Rink and Jeff Bartoll, Antiquity', url: 'https://core.ac.uk/works/166443160', year: 2005 };
const labyrinth = { title: 'Desert labyrinth: lines, landscape and meaning at Nazca, Peru', by: 'Clive Ruggles and Nicholas Saunders, Antiquity', url: 'https://www.cambridge.org/core/product/6CFD0AC5DDA25CABB21DBF0837C06BBC', year: 2012 };
const palpa = { title: 'A fresh view on the Nasca lines: investigating geoglyph visibility in Palpa', by: 'Karsten Lambers and Martin Sauerbier', url: 'https://www.research-collection.ethz.ch/handle/20.500.11850/11983?show=full', year: 2007 };
const live = { title: 'Nazca Lines: Mysterious geoglyphs in Peru', by: 'Live Science', url: 'https://livescience.com/22370-nazca-lines.html' };
const reiche = { title: 'Maria Reiche', by: 'Wikipedia', url: `${wiki}Maria_Reiche` };

const place: Place = {
  id: 'nazca', name: 'The Nazca lines', where: 'Peru', lat: -14.698, lon: -75.134, people: 'Nazca', from: -199, to: 650,
  hook: 'From the ground it is a scuff in the gravel. From the sky it is a hummingbird, 93 metres long.',
  question: 'Who was meant to see them?',
  when: { hour: 8, day: 80, year: 500 },
  stops: [
    {
      id: 'ground', title: 'A scuff in the gravel', eye: [-1554.2, 1.7, -642.4], look: [-1574, 0.7, -649], when: { hour: 7.7 },
      text: [
        'You are standing on one of the most famous pictures on Earth. You cannot tell. There is a strip of pale dirt, two low rows of dark stones, and a great deal of nothing.',
        'It almost never rains here. The stones have baked to the colour of rust. Pick them up, and the ground beneath is the colour of cream. That is the whole trick.',
        'Now rise.',
      ],
      claims: ['made', 'bird', 'only-air'],
    },
    {
      id: 'air', title: 'The desert as a drawing board', eye: [1760, 122, 900], look: [1180, 0, 520], when: { hour: 16.4, day: 253, year: 1975 },
      text: [
        'Lines run for kilometres without a bend. They climb over ridges and carry on. Between them lie clearings as long as an airfield and as bare.',
        'In the 1960s Erich von Däniken looked down on this and saw a landing ground. In 1975 Jim Woodman asked a different question: what if the Nazca flew? He and the balloonist Julian Nott sewed a bag of cotton, filled it with smoke, hung a reed boat under it, and went up.',
        'The broad lines you see are where they really are. We traced them from a satellite.',
      ],
      claims: ['runways', 'balloon', 'dated'],
    },
    {
      id: 'make', title: 'Make a condor', eye: [905, 88, 78], look: [832, 0, -72], when: { hour: 9 },
      text: [
        'In August 1982 Joe Nickell took his father, three cousins and an eleven-year-old nephew to a field in Kentucky. They had a small drawing of this condor, some string, a pile of stakes, and a wooden T to keep the corners square.',
        'Nine hours later, 165 stakes stood in the grass, and the bird was there, 134 metres long. They did it without leaving the ground.',
        'Try it. Then make it twice the size, and watch what does not change.',
      ],
      claims: ['nickell', 'sketches'],
    },
    {
      id: 'sunset', title: 'The end of the line', eye: [238, 2.3, -290.5], look: [166, 2, -255.9], when: { hour: 18.35, day: 275 },
      text: [
        'On 22 June 1941, the day after the shortest day, Paul Kosok had been working beside a line. He looked up, and the Sun was going down exactly at the end of it.',
        'He called the desert the largest astronomy book in the world. A young German teacher, Maria Reiche, stayed to read it. She stayed for the rest of her life.',
        'This is another line, and the longest day of the year. Move the date, and see how long the Sun stays true.',
      ],
      claims: ['calendar'],
    },
    {
      id: 'spider', title: 'A spider and three stars', eye: [1170, 28, -436], look: [1370, 0, -443], when: { hour: 18.95, day: 245 },
      text: [
        'The spider is 46 metres long, and it is the neatest thing on the pampa. Straight lines run past its narrow waist.',
        'Phyllis Pitluga, an astronomer who had learned from Reiche, saw Orion in it. The waist is the belt. The lines beside it, she said, followed the three stars of the belt as they drifted, century by century.',
        'Orion is rising in front of you now, as it did in AD 500. It lies on its side here. Lay it on the spider, and see if you feel it too.',
      ],
      claims: ['orion'],
    },
    {
      id: 'stars', title: 'How lucky is a line?', eye: [230, 430, 760], look: [-100, 0, -230], when: { hour: 18.15, day: 92 },
      text: [
        'Here is Kosok’s idea, put on trial. These are 32 real lines. The wheel shows where the Sun rises and sets at the turning days, as it did around AD 500.',
        'Add the Moon. Then add stars. Every light you allow makes another wedge that a line can fall into, and soon a stick thrown over your shoulder would point at something holy.',
        'Gerald Hawkins did this in 1968 with 186 directions and a computer. He was the man who had argued that Stonehenge was a computer itself, so he was hardly set against the idea.',
      ],
      claims: ['hawkins', 'rays'],
    },
    {
      id: 'tower', title: 'Maria Reiche’s tower', eye: [2122.4, 13.7, -470.6], look: [2064, 0, -476], when: { hour: 16.2, day: 60, year: 1990 },
      text: [
        'Twelve metres up, and the scratches turn into two hands. One of them has four fingers. Beyond them stands a tree.',
        'Reiche measured the lines for some fifty years, first alone, then with half the world watching. The road behind you had already cut a lizard in two. Without her there might be less to argue about.',
        'She thought it was a calendar. Hardly anybody does now. Being wrong about the answer, she saved the question.',
      ],
      claims: ['reiche', 'hills'],
    },
    {
      id: 'walk', title: 'Walk the monkey', eye: [-491, 73, 1138], look: [-528, 0, 1043], when: { hour: 18.2, day: 92 },
      text: [
        'Start in the heart of the tail. Follow the line out, along the back, round every finger and every toe, and you come out at the other side. You have been everywhere, and you have not crossed your own path once.',
        'Most of the great figures are like this: one line, one way through. A picture does not need that. A procession does.',
        'Perhaps nobody was meant to see the monkey. Perhaps you were meant to be the monkey.',
      ],
      claims: ['walked', 'maze', 'mountains'],
    },
    {
      id: 'water', title: 'The eye in the ground', eye: [434.5, 17.5, -1945], look: [420, 5.5, -1961.5], when: { hour: 9.6 },
      text: [
        'Drought here can last for years. There is still water, deep under the gravel, and the people of Nazca went down to get it.',
        'You walk down a spiral, between walls of river stones, to a dark stream in a stone-lined gallery. They call these wells ojos: eyes. Some of the galleries still feed the fields.',
        'This row is borrowed. The best-known one, Cantalloc, lies nearly 30 kilometres away, just outside the town of Nazca.',
      ],
      claims: ['wells', 'wind', 'map'],
    },
    {
      id: 'hidden', title: 'The ones you walk past', eye: [421, 29, -1160], look: [470, 0, -1200], when: { hour: 14.6, year: 2024 },
      text: [
        'This is a drone’s view of a slope beside a footpath. In 2024 Masato Sakai’s team taught a machine to search pictures like it, over the whole pampa. In six months on foot they confirmed 303 new figures.',
        'These are small, about nine metres. They show people, llamas, cut-off heads, a killer whale with a knife. They sit beside old trails, where a walker would see them.',
        'So there were two kinds of picture: small ones to look at, and huge ones that you could not see. Whatever the huge ones were for, it was something else.',
      ],
      claims: ['ai', 'billboards', 'skulls', 'mummies'],
    },
  ],
  claims: [
    { id: 'made', label: 'measured', text: 'The lines were made by lifting dark, rust-coated stones off paler ground and piling them at the sides, to a depth of 10 to 15 centimetres.', why: 'You can see the stones, and the ground they came from. The great dryness has kept them.', sources: [lines] },
    { id: 'bird', label: 'debated', text: 'The hummingbird is a hermit, a kind of hummingbird that lives in the rainforest on the far side of the Andes.', why: 'Three Japanese researchers compared bills, toes and tails. In Peru, only hermits have a long tail with its longest feathers in the middle. It is a drawing, though, and other birds here mix the parts of several.', by: 'Masaki Eda, Takeshi Yamasaki and Masato Sakai', sources: [{ title: 'Fresh look at mysterious Nasca lines in Peru', by: 'Hokkaido University', url: 'https://www.global.hokudai.ac.jp/blog/fresh-look-at-mysterious-nasca-lines-in-peru', year: 2019 }] },
    { id: 'only-air', label: 'against', text: 'The Nazca drawings can only be seen from the air.', why: 'Toribio Mejía Xesspe noticed lines while walking in the foothills in the 1920s. A study of the drawings near Palpa found that every one there could be seen from somewhere on the ground. For the great animals out on the flat it is nearly true: you can see a piece, and very little shape.', sources: [live, palpa, lines] },
    { id: 'dated', label: 'measured', text: 'Two stone lines near Palpa were laid between about AD 400 and 650.', why: 'Grains of quartz under the stones keep a clock that stops when the light goes. A wooden post at the end of another line gave a carbon date of about AD 525. Most lines have no date of their own, and are placed by the pottery on them and the style of the drawing.', by: 'Jack Rink and Jeff Bartoll', sources: [dates, nickell] },
    { id: 'runways', label: 'against', text: 'The great clearings were landing strips, laid out for visitors from elsewhere or on their orders.', why: 'They are the right shape, and that is where it ends. The ground is soft: Maria Reiche said that the spacemen would have got stuck. Many clearings run into hills or across gullies. No scrap of anything unearthly has been found, and there is plenty of Nazca pottery.', by: 'Erich von Däniken', sources: [spaceport, nickell] },
    { id: 'balloon', label: 'speculative', text: 'Nazca people rose over the desert in balloons filled with smoke.', why: 'Condor I, made of cloth, rope and reeds, carried two people to about 90 metres in 1975. So it can be done. Nott, who flew it, said he saw no evidence that they had. No picture, no burnt pit and no piece of balloon has been shown to be one.', by: 'Jim Woodman', sources: [nott, spaceport] },
    { id: 'nickell', label: 'measured', text: 'Six people with stakes, cord and a small drawing can set out a 134-metre condor in one day, without seeing it from above.', why: 'They did. The rain then held them up for a week, and two of them marked the lines with white lime in most of a day. They did not have to clear any stones, which would have been the longer job.', by: 'Joe Nickell', sources: [nickell] },
    { id: 'sketches', label: 'debated', text: 'The makers worked from small sketches on the ground, scaled up with cords from fixed points.', why: 'Maria Reiche reported sketches about two metres across beside many of the great figures, and stones or holes at the centres of curves. Others have scaled figures up in other ways that also work, so the exact method is open.', by: 'Maria Reiche', sources: [nickell] },
    { id: 'calendar', label: 'debated', text: 'Some of the lines were aimed at the Sun on the longest and shortest days.', why: 'A few do meet it well. With hundreds of lines pointing every way, some would by luck. The test needs a reason to pick one line before looking at the sky, such as a mound, an offering or a mate that points to the other solstice.', by: 'Paul Kosok and Maria Reiche', sources: [natgeo, ebsco] },
    { id: 'orion', label: 'speculative', text: 'The spider is a picture of Orion, and straight lines beside it followed the stars of the belt as they drifted over the centuries.', why: 'Phyllis Pitluga, an astronomer in Chicago and a pupil of Reiche, worked it out with a computer. Anthony Aveni answered that she had not said why she chose those lines and left out a dozen others. Nobody has shown a Nazca pot or cloth that links the two.', by: 'Phyllis Pitluga', sources: [lines, { title: 'Nazca Lines - Alternative Explanations', by: 'Liquisearch', url: 'https://www.liquisearch.com/nazca_lines/alternative_explanations' }] },
    { id: 'hawkins', label: 'measured', text: 'Of 186 directions tested by computer, 39 matched the Sun or Moon, about twice what luck would give. Stars and planets did no better than that, and most lines matched nothing.', why: 'Gerald Hawkins ran the numbers in 1968 and concluded that the sky could not explain most of the lines. Our small test gives a similar picture for the Sun and Moon, but many lines run side by side, and one good direction can count many times.', by: 'Gerald Hawkins', sources: [ebsco] },
    { id: 'rays', label: 'accepted', text: 'Many straight lines spread like spokes from about 62 meeting points, most of them on low hills at the edge of the desert or by the rivers.', why: 'Anthony Aveni and his colleagues walked and mapped them in the 1980s. It suggests paths that led somewhere, like the lines of shrines that the Inca later ran out from Cusco. The likeness to Cusco is an argument, since a thousand years lie between.', by: 'Anthony Aveni', sources: [{ title: 'Nazca Lines', by: 'World History Encyclopedia', url: 'https://www.worldhistory.org/article/665/nazca-lines/.md' }, { title: 'Between the Lines: The Mystery of the Giant Ground Drawings of Ancient Nasca, Peru', by: 'Anthony F. Aveni', url: 'https://www.goodreads.com/book/show/7912114', year: 2000 }] },
    { id: 'reiche', label: 'accepted', text: 'Maria Reiche did more than anyone to save the lines.', why: 'She mapped them, cleaned them, and paid for guards out of her book, from the 1940s until her death in 1998. The Pan-American Highway had already gone through the lizard, in about 1939. A lorry drove over some lines as late as 2018.', sources: [reiche, { title: 'The Nazca Lines: A Life\'s Work', by: 'World History Encyclopedia', url: 'https://www.worldhistory.org/article/1395/the-nazca-lines-a-lifes-work/' }, { title: 'Truck Driver Plows Over Peru’s 2,000-Year-Old Nazca Lines, Leaving ‘Deep Scars’', by: 'NPR', url: 'https://www.npr.org/sections/thetwo-way/2018/01/31/582269403/truck-driver-plows-over-perus-2-000-year-old-nazca-lines-leaving-deep-scars', year: 2018 }] },
    { id: 'hills', label: 'accepted', text: 'The habit began on hillsides, where villages below could see the pictures.', why: 'Near Palpa, slopes carry figures of people thought to be from the Paracas culture, between about 500 BC and AD 200. The dates come mostly from style. If they are right, the drawings started out easy to see, and moved to where they were not.', by: 'Johny Isla and Luis Jaime Castillo', sources: [{ title: 'Geoglyphs Found in Southern Peru', by: 'Archaeology Magazine', url: 'https://archaeology.org/news/2018/04/06/180406-peru-paracas-glyphs/', year: 2018 }] },
    { id: 'walked', label: 'debated', text: 'The great figures were made to be walked, as a ritual, along their single line.', why: 'Most are one line that never crosses itself, and it is hard to think why a picture would need that. But a single line is also the easy way to draw with a cord, and footprints from so long ago cannot be told from later ones.', by: 'Alan Sawyer and others', sources: [nickell] },
    { id: 'maze', label: 'debated', text: 'One of the line drawings is a labyrinth, meant to be walked and never seen as a whole.', why: 'It runs for more than four kilometres with fifteen sharp corners, and ends about 60 metres from where it began. Clive Ruggles walked it. From the ground you cannot tell where it will take you next. What it meant is a guess.', by: 'Clive Ruggles and Nicholas Saunders', sources: [labyrinth, { title: 'Some Nazca Lines are a Labyrinth, New Study Shows', by: 'Sci.News', url: 'https://www.sci.news/archaeology/article00768.html', year: 2012 }] },
    { id: 'mountains', label: 'debated', text: 'The lines led to places where people asked the mountains for water.', why: 'Johan Reinhard explored the top of Cerro Blanco, the great dune mountain near Nazca, and reported cotton plants and river stones left there as offerings. Mountain gods who send rain are well known in the Andes. The step from customs of recent centuries to those of AD 500 is a long one.', by: 'Johan Reinhard', sources: [natgeo, { title: 'The Nazca Lines: A New Perspective on Their Origin and Meaning', by: 'Johan Reinhard; reviewed in American Antiquity', url: 'https://cambridge.org/core/journals/american-antiquity/article/abs/nazca-lines-a-new-perspective-on-their-origin-and-meaning-johan-reinhard-editorial-los-pinos-lima-peru-1985-64-pp-illustrations-biblio-first-edition-no-price-given-paper/38749AC473C15414870A266DFEC2E035', year: 1985 }] },
    { id: 'wells', label: 'debated', text: 'The spiral wells and their galleries were dug by the Nazca, around AD 500.', why: 'Katharina Schreiber and Josué Lancho Rojas argue it from the villages that needed them and the dates of those villages. The galleries have been cleaned and rebuilt ever since, so their stones are hard to date, and doubts remain.', by: 'Katharina Schreiber and Josué Lancho Rojas', sources: [{ title: 'Puquios: The Nasca Response to Water Shortage', by: 'Katharina Schreiber and Josué Lancho Rojas', url: 'https://link.springer.com/chapter/10.1007/978-3-319-47052-8_13' }, { title: 'Nasca Puquios and Aqueducts', by: 'Donald A. Proulx', url: 'https://people.umass.edu/proulx/online_pubs/Zurich_Puquios_revised_small.pdf' }] },
    { id: 'wind', label: 'speculative', text: 'The spirals are wind pumps: they catch the desert wind and press the water along.', why: 'Rosa Lasaponara’s team mapped the wells from space, and proposed this. We have not found a measurement of the push. The slope of the gallery alone would move the water, and a spiral is also a good way to walk down and clean it.', by: 'Rosa Lasaponara', sources: [{ title: 'Ancient Peruvian Mystery Solved From Space', by: 'Space.com', url: 'https://www.space.com/32604-ancient-peruvian-mystery-solved-from-space.html', year: 2016 }] },
    { id: 'map', label: 'debated', text: 'The lines are a map of underground water.', why: 'David Johnson and geologists from Massachusetts found faults that carry good water, and some clearings lie over them. He also used dowsing, which does no better than guessing in fair tests. Aveni sees water in the lines too, but as something to pray for and not as something to find.', by: 'David Johnson', sources: [{ title: 'The Nasca Lines Solution', by: 'Discover', url: 'https://www.discovermagazine.com/planet-earth/the-nasca-lines-solution' }, natgeo] },
    { id: 'ai', label: 'measured', text: 'With the help of a trained machine, a team confirmed 303 new figures in six months of fieldwork, nearly doubling the number known.', why: 'The machine marked 1,309 promising spots. People walked to about a quarter of them and looked. More have been announced since: by 2025 the count had reached 893.', by: 'Masato Sakai and others', sources: [sakai, { title: 'How an algorithm found what a century of fieldwork missed', by: 'Futura Sciences', url: 'https://www.futura-sciences.com/en/heres-why-it-took-an-ai-to-spot-what-a-century-of-researchers-never-saw_22705/' }] },
    { id: 'billboards', label: 'debated', text: 'The small figures were for walkers on the trails. The huge ones belonged to ceremonies held by whole communities.', why: 'The small ones lie on average 43 metres from a winding footpath, and show mostly people and tame animals. The huge ones show mostly wild animals and keep company with the straight lines and clearings. The pattern is measured. The reason is Sakai’s reading of it.', by: 'Masato Sakai', sources: [sakai] },
    { id: 'skulls', label: 'against', text: 'The long skulls of Paracas belonged to a people who were not quite like us, or who came from far away.', why: 'They are the dead of a real community, and were shaped by binding a baby’s head, a custom known on several continents. Brien Foerster announced odd DNA, but in no journal. The types he named are ordinary human ones, best explained by the hands of modern people. Tests in a specialist laboratory tie Paracas and Nazca people closely to each other.', by: 'Brien Foerster', sources: [{ title: 'New DNA Testing on 2,000-Year-Old Elongated Paracas Skulls Changes Known History', by: 'Ancient Origins', url: 'https://www.ancient-origins.net/node/6330' }, { title: 'Garbage in, garbage out: Foerster misinterprets the Paracas skulls, again', by: 'PZ Myers', url: 'https://freethoughtblogs.com/pharyngula/2018/02/18/garbage-in-garbage-out-foerster-misinterprets-the-paracas-skulls-again', year: 2018 }, { title: 'mtDNA from pre-Columbian Peru', by: 'Dienekes, on Lars Fehren-Schmitz and others', url: 'https://dienekes.blogspot.com/2009/07/mtdna-from-pre-columbian-peru.html', year: 2009 }] },
    { id: 'mummies', label: 'against', text: 'Three-fingered mummies from Nazca are the bodies of beings from another world.', why: 'Peru’s forensic experts examined dolls seized at Lima airport and found human and animal bones held together with modern glue. A prosecutor’s report on the first ones, in 2017, said much the same. Real graves seem to have been robbed to make them.', by: 'Jaime Maussan', sources: [{ title: '"Aliens" found in Peru are actually dolls made of bones, forensic experts declare', by: 'CBS News', url: 'https://www.cbsnews.com/news/peru-dolls-are-not-aliens-forensic-experts-say', year: 2024 }, { title: 'These \'Alien\' Mummies Appear to Be a Mix of Looted Body Parts', by: 'Live Science', url: 'https://www.livescience.com/62045-alien-mummies-explained.html' }] },
  ],
  idea: {
    title: 'Pictures for somebody above', by: 'Erich von Däniken, Jim Woodman',
    text: [
      'Begin with the plain fact. People spent weeks on pictures that they could not see. Nobody does that by accident, and nobody does it for nothing. The pictures face up. So who was up there?',
      'Erich von Däniken gave the boldest answer: visitors came down here, and when they left, people swept signs into the desert to call them back.',
      'Jim Woodman kept his feet closer to the ground, and then left it. Nazca weavers made cloth as fine as any on Earth. They had rope, reeds, smoke, and a steady desert wind. He built the balloon they could have built, and it flew. If a chief once rose over the pampa at dawn, every line below makes sense in a moment.',
      'And there is a third answer, which needs no craft at all. People all over the Andes speak to the sky and to the mountains, and expect to be seen. If you believed that somebody was looking, you would write large.',
    ],
    claims: ['runways', 'balloon', 'only-air', 'mountains', 'walked'],
  },
  settle: [
    'Date twenty figures by the last light on the stones in their banks. We would learn whether the animals came before the straight lines, and whether the small pictures came before the great ones.',
    'Study the soil inside the monkey and beside it. A line walked by thousands of feet should be packed harder than one that was swept once and left.',
    'Choose lines first, by their mounds and offerings, and only then ask where they point. If those lines meet the Sun and the rest do not, Kosok was right after all.',
    'Find soot on a Nazca cloth with a weave tight enough to hold smoke. It would make Jim Woodman the happiest man in archaeology.',
  ],
  rebuilt: 'The land is measured, and the broad lines and clearings lie where a satellite shows them, to within about ten metres. The hummingbird, condor, spider and monkey stand at their published positions and lengths. Their shapes are our own drawings after the originals, and which way they face is partly a guess. The hands, the tree, the thin spokes, the tower, the three small figures and the row of wells are placed by us. The time to make a figure comes from two small modern trials, and we take one team’s “one morning” as four hours. Lines are drawn a little wider when you are far off, so that a screen can show them. The horizon is taken as flat when we work out sunsets.',
  threads: ['sky-watchers'],
};
export default place;
