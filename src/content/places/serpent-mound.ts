import type { Place } from '../types';

const lidar = { title: '1 meter Digital Elevation Models (DEMs), 3DEP: Ohio, flown for the 2021 release', by: 'US Geological Survey', url: 'https://catalog.data.gov/dataset/1-meter-digital-elevation-models-dems-usgs-national-map-3dep-downloadable-data-collection', year: 2021 };
const burks = { title: 'Ohio’s Great Serpent Mound Surveyed', by: 'Jarrod Burks', url: 'https://www.academia.edu/11784690/Ohios_Great_Serpent_Mound_Surveyed' };
const herrmann = { title: 'A new multistage construction chronology for the Great Serpent Mound, USA', by: 'Edward Herrmann, G. William Monaghan, William Romain and others', url: 'https://www.researchgate.net/publication/264161570_A_new_multistage_construction_chronology_for_the_Great_Serpent_Mound_USA', year: 2014 };
const lepper = { title: 'Arguments for the Age of Serpent Mound', by: 'Bradley Lepper, James Duncan, Carol Diaz-Granados and Tod Frolking, Cambridge Archaeological Journal', url: 'https://www.cambridge.org/core/journals/cambridge-archaeological-journal/article/abs/arguments-for-the-age-of-serpent-mound/52318DAD1CF14EA426D1B6D286A91930', year: 2018 };
const bulk = { title: 'Why Radiocarbon Dates on Bulk Sediment from Serpent Mound Are Problematic', url: 'https://www.researchgate.net/publication/348199662_Why_Radiocarbon_Dates_on_Bulk_Sediment_from_Serpent_Mound_Are_Problematic' };
const redating = { title: 'Redating Serpent Mound', by: 'Archaeology Magazine', url: 'https://archive.archaeology.org/9611/newsbriefs/serpentmound.html', year: 1996 };
const secrets = { title: 'Who Built Ohio’s Serpent Mound?', by: 'Archaeology Magazine', url: 'https://archaeology.org/issues/july-august-2026/features/secrets-of-the-serpent/', year: 2026 };
const cook = { title: 'Uncoiling Serpent Mound’s “Slithery Vibe”: Refuting Modern Manifestations of the Moundbuilder Myth', by: 'Cook and Lepper, Journal of Ohio Archaeology 11', url: 'https://ohioarchaeology.org/file_download/inline/8c49d928-ac3e-482d-bab1-c43fbc6831a3', year: 2025 };
const vatican = { title: 'Astronomy in Art and Architecture: Serpent Mound, Ohio', by: 'Vatican Observatory', url: 'https://www.vaticanobservatory.org/sacred-space-astronomy/astronomy-in-art-and-architecture-serpent-mound-ohio/' };
const hardman = { title: 'The Great Serpent and the Sun', by: 'Clark and Marjorie Hardman, Ohio Archaeologist 37 (3)', year: 1987 };
const romain = { title: 'Archaeoastronomy and Landscape Archaeology at Serpent Mound', by: 'William Romain, Journal of Astronomy in Culture', url: 'https://escholarship.org/uc/item/05g0f6f9', year: 2026 };
const sacred = { title: 'Serpent Mound Part II: Sacred Serpent', by: 'Mysterious World', year: 2003 };
const collins = { title: 'Graham Hancock, America Before: a review', by: 'Andrew Collins', url: 'https://www.andrewcollins.com/page/news/Graham_Hancock_America_Before.htm' };
const hancock = { title: 'America Before: The Key to Earth’s Lost Civilization', by: 'Graham Hancock', year: 2019 };
const citybeat = { title: 'News: History Mystery', by: 'CityBeat, on Ross Hamilton', url: 'https://www.citybeat.com/news/news-history-mystery-12219047/' };
const starmyth = { title: 'Does the Serpent Mound of Ohio indicate astonishing knowledge of the phenomenon of precession?', by: 'Star Myths of the World', url: 'https://www.starmythworld.com/mathisencorollary/2012/05/does-serpent-mound-of-ohio-indicate.html', year: 2012 };
const milam = { title: 'A Revised Diameter for the Serpent Mound Impact Crater in Southern Ohio', by: 'Keith Milam', url: 'https://www.lpi.usra.edu/meetings/lpsc2011/pdf/2797.pdf', year: 2011 };
const impact = { title: 'Serpent Mound', by: 'Impact Earth Database', url: 'https://impact.uwo.ca/map//?crater_id=142' };
const worldhist = { title: 'Serpent Mound', by: 'World History Encyclopedia', url: 'https://www.worldhistory.org/Serpent_Mound/' };
const story = { title: 'Ohio’s Serpent Mound: An American Indian Story Written in the Earth', by: 'Ben Barnes and Brad Lepper, Ohio History Connection', url: 'https://www.ohiohistory.org/ohios-serpent-mound-an-american-indian-story-written-in-the-earth/', year: 2021 };
const reclaim = { title: 'Shawnee reclaim the great Serpent Mound', by: 'ICT', url: 'https://ictnews.org/news/shawnee-relcaim-great-serpent-mound/' };
const crazy = { title: 'Crazy Theories Threaten Serpent Mound, Demean Native Heritage', by: 'ICT', url: 'https://ictnews.org/archive/crazy-theories-threaten-serpent-mound-demean-native-heritage/' };
const giants = { title: 'Giant human skeletons', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Giant_human_skeletons' };
const lost = { title: 'The Moundbuilder Myth', by: 'Ohio History Connection', url: 'https://www.ohiohistory.org/the-moundbuilder-myth/' };
const history = { title: 'Serpent Mound', by: 'History', url: 'https://www.history.com/articles/serpent-mound' };
const erasmus = { title: 'Monument Building: Some Field Experiments', by: 'Charles Erasmus, Southwestern Journal of Anthropology 21', year: 1965 };
const newark = { title: 'Octagon Earthworks alignment with Moon likely is no accident', by: 'Ohio History Connection', url: 'https://www.ohiohistory.org/octagon-earthworks-alignment-with-moon-likely-is-no-accident/' };
const hively = { title: 'The Evidence for Intentional Geometry and Astronomy at the Newark Earthworks', by: 'Journal of Skyscape Archaeology', url: 'https://journal.equinoxpub.com/JSA/article/view/33986' };
const golf = { title: 'Two years after designation, UNESCO site sheds its golf course trappings', by: 'WOSU', url: 'https://www.wosu.org/2025-09-19/two-years-after-designation-unesco-site-sheds-its-golf-course-trappings', year: 2025 };
const retracted = { title: 'Retraction Note: The Hopewell airburst event, 1699–1567 years ago (252–383 CE)', by: 'Scientific Reports', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10468503/', year: 2023 };
const refute = { title: 'Refuting the sensational claim of a Hopewell-ending cosmic airburst', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10412550/', year: 2023 };
const effigies = { title: 'Animal Effigies and Indian Mounds', by: 'Beachcombing’s Bizarre History Blog', year: 2011 };

const place: Place = {
  id: 'serpent-mound', name: 'Serpent Mound', where: 'Ohio, USA', lat: 39.0253, lon: -83.4303, people: 'Adena or Fort Ancient', from: -319, to: 1070,
  hook: 'A snake of earth, 400 metres long, opens its mouth at the midsummer sunset. It lies on ground that fell from its place when something struck the Earth.',
  question: 'Did they know the ground was strange?',
  when: { hour: 8.9, day: 205, year: -319 },
  stops: [
    {
      id: 'bluff', title: 'The snake on the hill', eye: [34, 84, 98], look: [-18, 0, -52],
      text: [
        'The tail is wound into a spiral. The body swings through seven bends. At the far end, above the cliff, the jaws open round an oval.',
        'It is only about as high as your hip, and about as long as four football pitches. From the ground you never see all of it.',
        'So who was it for? Take the snake away, then raise it again. You may be surprised how little time it needs.',
      ],
      claims: ['size', 'work', 'who'],
    },
    {
      id: 'head', title: 'The open mouth', eye: [-14, 5.6, -92.5], look: [-66, 0.4, -122], when: { hour: 19.2, day: 91.3 },
      text: [
        'Stand on the neck at midsummer. The jaws part on either side of you, the oval lies between them, and the Sun goes down behind it.',
        'Is it an egg? A frog? An eye? The Sun itself, about to be swallowed? All of these have been said. The builders left no note.',
        'Now drag the year back to 11,000 BC. Graham Hancock says the match was better then. See how far the sunset really moves.',
      ],
      claims: ['sunset', 'older-sun', 'swallow'],
    },
    {
      id: 'bends', title: 'Seven bends, fourteen lights', eye: [-22, 290, 40], look: [-22, 0, -46], when: { hour: 15.5, day: 130 },
      text: [
        'From above it looks like handwriting. Some people think that it can be read: each bend points to a place where the Sun or the Moon turns back.',
        'Gold marks the Sun at midsummer, midwinter and the equinoxes. Blue marks the far and near limits of the Moon’s 18.6-year swing.',
        'Four bends of the seven find a light. That feels like proof. So pick the whole snake up, turn it any way you like, and count again.',
      ],
      claims: ['sun-bends', 'moon-bends', 'luck'],
    },
    {
      id: 'tail', title: 'Two clocks in one mound', eye: [-29, 21, 34], look: [-26, 0, 5], when: { hour: 8.3 },
      text: [
        'How old is it? One team drilled down and dated the buried soil: about 320 BC. Another dated two bits of charcoal: about AD 1070.',
        'That is a gap of fourteen centuries, from the same snake. Both teams know their work. Neither has given way.',
        'Lift out a slice, look at what lies in it, and decide which clock you would trust.',
      ],
      claims: ['early', 'late', 'repair'],
    },
    {
      id: 'below', title: 'The world below', eye: [-226, 3.8, -146], look: [-120, 8, -44], when: { hour: 16.2, day: 208 },
      text: [
        'Come down to the water. The snake is out of sight now, 35 metres up on the left, with its head at the edge of the cliff.',
        'Ben Barnes, chief of the Shawnee Tribe, has called the great serpent “our umbilical, our connection to the world below”. There is still a Snake Clan.',
        'The Shawnee were driven out of Ohio in the 1830s. In June 2021 their leaders came back to the mound at midsummer to tell its story themselves.',
      ],
      claims: ['below-world', 'shawnee'],
    },
    {
      id: 'elders', title: 'The older grave, and the giants', eye: [111, 1.7, 193], look: [115, 1.4, 168], when: { hour: 9, day: 212 },
      text: [
        'This low cone stands about 200 metres from the snake. People were buried in it, and it is older than the late date for the serpent. No burial has been found in the snake.',
        'In the 1800s newspapers filled mounds like this with giants. Others filled them with Israelites, Vikings or people from Atlantis: anyone but the people who lived here.',
        'That was a useful story. If a lost race had built the mounds, then the nations being marched away had no old claim to the land.',
      ],
      claims: ['cone', 'giants', 'myth'],
    },
    {
      id: 'crater', title: 'Where the sky fell', eye: [-1700, 5400, 5400], look: [2000, 0, -1100], when: { hour: 17, day: 120 },
      text: [
        'Now go up. The hills inside this ring are broken. Blocks of rock are tipped, dropped and pushed up, in a country where every layer should lie flat.',
        'Something hit here, probably about 300 million years ago. All that is left is the damage underground, and hills of an odd shape.',
        'And there, inside the ring, somebody built the largest snake of earth that we know. Did they pick the place because the ground was wrong?',
      ],
      claims: ['impact', 'chosen', 'comet'],
    },
    {
      id: 'dragon', title: 'The snake in the sky', eye: [4, 10, 50], look: [-14, 26, -56], when: { hour: 23.6, day: 290, year: -2799 },
      text: [
        'Midwinter, midnight, 2800 BC. The sky turns about one star, Thuban, and Thuban sits in the tail of the Dragon.',
        'Ross Hamilton laid the Dragon over the mound, with Thuban in a bend below the head. He read the match as a date: about 3000 BC.',
        'Try it. Then try the Scorpion, the Water Snake and the Swan. A wavy line is easy to please.',
      ],
      claims: ['draco', 'draco-fit', 'thuban'],
    },
    {
      id: 'octagon', title: 'The Moon through the gate', eye: [52, 5.4, 122.5], look: [64.5, 0.5, 110], when: { hour: 17.35, day: 200, year: 100 },
      text: [
        'If the snake leaves you unsure, look at this. It is a model of earthworks at Newark, 140 kilometres to the north-east, about 2,000 years old. The real ring is 321 metres across.',
        'Every 18.6 years the Moon reaches its farthest north. On those nights it rises straight down the passage from the ring to the octagon.',
        'So people in Ohio could do this. They watched the Moon for longer than a childhood, and wrote it down in earth.',
      ],
      claims: ['octagon-moon', 'octagon-luck', 'golf'],
    },
  ],
  claims: [
    { id: 'size', label: 'measured', text: 'From tail to oval, Serpent Mound is about 411 metres long. Most of it stands less than a metre high.', why: 'The usual figure is 1,348 feet, and a newer survey found about 415 metres. We followed the crest on the 2021 airborne laser survey and got 412. Its middle height there is 0.7 metres, after a restoration in the 1880s.', sources: [burks, lidar] },
    { id: 'work', label: 'speculative', text: 'Fifty people could have raised the whole snake in about three weeks.', why: 'Our own sum. The laser survey gives about 1,500 cubic metres of earth. In Charles Erasmus’s trials a person dug 2.6 cubic metres with a stick, or carried 3.17 over 50 metres, in a five-hour day. It leaves out planning, stones, ash and turf, so the true time was longer.', sources: [lidar, erasmus] },
    { id: 'who', label: 'accepted', text: 'Ancestors of American Indians built Serpent Mound.', why: 'Archaeologists who have worked on the site agree on this, whichever date they hold to. Which people, and when, is what the argument is about.', sources: [story, secrets] },
    { id: 'sunset', label: 'debated', text: 'The head was built to face the midsummer sunset.', why: 'The line really does run that way. We get 301° from neck to oval, and Cook and Lepper give 300° and 5 minutes; the Sun set at about 301°. But the line is short and the ends are broad: the oval’s own axis points to 297°. The ridge itself also runs this way.', by: 'Clark and Marjorie Hardman', sources: [hardman, cook, vatican] },
    { id: 'older-sun', label: 'against', text: 'The sunset fits the head best around 11,000 BC, so the design may be that old.', why: 'The tilt of the Earth does change. But our sum moves this sunset by about one degree in 13,000 years. That is about two widths of the Sun, along a mouth that can be read four degrees either way. A line this short cannot tell the time.', by: 'Graham Hancock', sources: [hancock, collins, vatican] },
    { id: 'swallow', label: 'speculative', text: 'The serpent is swallowing something: an egg, a frog, or the Sun.', why: 'Squier and Davis, who published the first survey in 1848, saw an egg. Others see an eye. No builder’s account survives, and the shape alone cannot settle it.', sources: [worldhist, cook] },
    { id: 'sun-bends', label: 'speculative', text: 'The bends of the body point to sunrise at the solstices and the equinoxes.', why: 'By our reading of the laser survey, three of the seven bends come within five degrees of a turning point of the Sun. If you lay the snake down at random, one way in six does as well.', by: 'Robert Fletcher and Terry Cameron', sources: [sacred, lidar] },
    { id: 'moon-bends', label: 'speculative', text: 'Six of the seven bends mark the far, middle and near risings and settings of the Moon.', why: 'William Romain has argued this for decades and returned to it in 2026. A bend is a broad curve with no sharp axis, so two people can measure one bend and differ by many degrees. We could not find his list of angles to test it bend by bend.', by: 'William Romain', sources: [sacred, romain] },
    { id: 'luck', label: 'measured', text: 'Counting Sun and Moon within five degrees, four bends of seven hit. More than one in five of all the ways to turn the snake would do as well.', why: 'You can repeat the count here. We take each bend to point from the middle of its open side to its tip. With fourteen targets, about a third of the horizon counts as a hit. The test cannot show that nobody meant it, only that the count does not prove it.', sources: [lidar] },
    { id: 'early', label: 'debated', text: 'The snake was first built around 320 BC, in the time of the Adena.', why: 'Carbon in soil from the base of the mound, cored in 2011, gives this age. The trouble is the soil. Its carbon can be much older than the day it was buried, so critics say the dates show only that the mound is younger than about 300 BC.', by: 'Edward Herrmann, William Monaghan, William Romain and others', sources: [herrmann, bulk] },
    { id: 'late', label: 'debated', text: 'The snake was built around AD 1070, by the Fort Ancient people.', why: 'Two pieces of charcoal from a reopened trench gave the same age, and snakes are common in art of that time. Halley’s Comet blazed in 1066, too. But the charcoal may date a repair, and only two pieces were dated.', by: 'Robert Fletcher, Terry Cameron, Bradley Lepper and others', sources: [redating, lepper] },
    { id: 'repair', label: 'debated', text: 'Both dates are right: an old snake, mended about 1,400 years later.', why: 'It would make this a place that people kept up, or came back to, for longer than most countries have existed. It explains both sets of dates. It has not been shown that the charcoal came from a repair.', by: 'Edward Herrmann and others', sources: [herrmann, secrets] },
    { id: 'below-world', label: 'accepted', text: 'A great serpent, lord of the waters and the world below, belongs to the living traditions of the Shawnee and other nations.', why: 'Shawnee leaders say so themselves, and the sign at the mound tells the story. How far back it goes, and whether the builders told it in the same way, cannot be read from the earth.', sources: [reclaim, { title: 'Welcome To Serpent Mound', by: 'Historical Marker Database', url: 'https://www.hmdb.org/m.asp?m=268307' }] },
    { id: 'shawnee', label: 'debated', text: 'Ancestors of the Shawnee built the serpent.', why: 'Ben Barnes says they “may well have built the serpent”. Glenna Wallace, chief of the Eastern Shawnee, has said that they do not claim to have built it, but that they respected and protected the mounds. No find ties the builders to one nation of today.', by: 'Ben Barnes', sources: [reclaim, crazy, secrets] },
    { id: 'cone', label: 'accepted', text: 'The cone about 200 metres south-east of the snake is a burial mound of the Adena, from over 2,000 years ago.', why: 'Frederic Putnam dug it in the 1880s and found burials, pots and points. Later archaeologists recognised them as Adena. A grave near the snake shows that Adena people were here. It does not show that they built the snake.', sources: [history, worldhist] },
    { id: 'giants', label: 'against', text: 'Giants seven to twenty feet tall were found in the mounds, and the bones were hidden away.', why: 'The newspaper stories are real, and there are many. No such skeleton has ever been there to measure. In 1934 Aleš Hrdlička of the Smithsonian put them down to amateurs and “the will to believe”. The tale that a court made the Smithsonian admit to destroying the bones comes from a joke article of 2014.', sources: [giants] },
    { id: 'myth', label: 'against', text: 'A lost race, not the ancestors of American Indians, built the mounds of Ohio.', why: 'In 1894 Cyrus Thomas published over 700 pages of evidence from digs that native peoples had built them. The lost race had been handy for taking their land. In Glenna Wallace’s words: “Serpent Mound was not built by aliens or lost tribes; it was built by American Indians.”', sources: [lost, giants, crazy] },
    { id: 'impact', label: 'measured', text: 'Serpent Mound lies inside a structure made by an impact from space.', why: 'The rocks hold shatter cones, shocked quartz and coesite, which only a blow like that makes. The age is loose: less than about 320 million years. The usual width is 8 kilometres. Keith Milam argues for 14, from a curved ridge to the east.', sources: [impact, milam] },
    { id: 'chosen', label: 'speculative', text: 'The builders chose this ridge because they could tell that the ground was strange.', why: 'Farmers and builders know their rocks, and here the layers stand on end. But nobody could have seen a crater: it had worn away long before. The ridge also has a cliff, a creek bend and a view to the sunset, and those would be reasons enough.', sources: [worldhist, milam] },
    { id: 'comet', label: 'against', text: 'A comet that burst over Ohio about 1,700 years ago ended the Hopewell world, and is remembered as a serpent in the sky.', why: 'Kenneth Tankersley and others published the airburst in 2022. The journal withdrew the paper in 2023, because the data did not support a burst or its effects. A snake made for Halley’s Comet in 1066 is another popular idea. It rests only on the late date.', by: 'Kenneth Tankersley and others, for the airburst', sources: [retracted, refute, effigies] },
    { id: 'draco', label: 'speculative', text: 'Serpent Mound is a picture of Draco, the Dragon, and so records the sky of about 3000 BC.', why: 'Many peoples saw a snake near the pole, and Thuban was the pole star then. But the Dragon comes to us from Greece. We know of no record that people here drew those stars as a snake, and no date from the mound is that old.', by: 'Ross Hamilton', sources: [citybeat, starmyth] },
    { id: 'draco-fit', label: 'measured', text: 'By our measure, 33 of 53 constellation figures can be laid on the snake more closely than Draco.', why: 'We space points evenly along each figure’s longest line, then turn, flip and stretch it to the best fit. Draco misses by 27 metres on average, Cygnus by 15. Lining up one chosen star by eye, as Hamilton did, is a different test, and could give another order.', sources: [{ title: 'Stellarium, modern sky culture', url: 'https://github.com/Stellarium/stellarium' }, lidar] },
    { id: 'thuban', label: 'measured', text: 'Around 2800 BC the northern sky turned about Thuban, in Draco.', why: 'The Earth’s axis wobbles once round in about 26,000 years. The path is well known, and you can run it back with the slider.', sources: [{ title: 'New precession expressions, valid for long time intervals', by: 'Vondrák, Capitaine and Wallace, Astronomy & Astrophysics', url: 'https://doi.org/10.1051/0004-6361/201117274', year: 2011 }] },
    { id: 'octagon-moon', label: 'accepted', text: 'The Octagon at Newark was laid out to face the Moon’s most northerly rising, which comes every 18.6 years.', why: 'Ray Hively and Robert Horn showed it in 1982. We measured the axis again on the laser survey and got 51.6°. Our sum for the moonrise of AD 100 gives 51.9°, over a skyline half a degree high.', by: 'Ray Hively and Robert Horn', sources: [newark, hively] },
    { id: 'octagon-luck', label: 'accepted', text: 'Chance is a poor explanation for the Moon lines at Newark.', why: 'Hively and Horn made up octagons at random by computer and counted how often they did as well. It was rare. This is the test that Serpent Mound still lacks: long, straight, sharp walls, against a fair count of luck.', by: 'Ray Hively and Robert Horn', sources: [newark, hively] },
    { id: 'golf', label: 'measured', text: 'The Octagon was a golf course until the end of 2024.', why: 'A country club had leased the ground since 1910. UNESCO listed the Hopewell Ceremonial Earthworks in September 2023, and the Octagon opened fully to the public on 1 January 2025.', sources: [golf] },
  ],
  idea: {
    title: 'As above, so below', by: 'Graham Hancock, Ross Hamilton, William Romain',
    text: [
      'Think of the world in three layers: sky, land, and the dark water beneath. In many traditions of this continent a great serpent moves between them.',
      'Now look for a spot where all three meet. A cliff over a creek, on ground broken by a blow from the sky, on a ridge that already points to where the Sun stops at midsummer. If you wanted to tie the layers together, you would build here.',
      'Hancock opens America Before with this place. He thinks that the ridge was a serpent before anyone touched it, and that people finished what the land had begun. He sees one piece of a system, older than any date we have, that joined ground to sky in many lands.',
      'You do not need a lost civilisation for the first half of that to be true. You need people who knew every bend of this creek, and who watched the sky for a very long time. Newark shows that they did.',
    ],
    claims: ['sunset', 'older-sun', 'chosen', 'draco', 'below-world'],
  },
  settle: [
    'Date single grains of sand from under the clay by the last time they saw light, or charcoal sealed below the first layer. Do it only if the nations whose place this is agree.',
    'Write down which bends point where before looking at the sky, have three teams measure them without being told, and then count the hits against snakes turned at random.',
    'Map the broken rocks beneath every mound inside the crater and outside it. If the builders were drawn to strange ground, the mounds should gather there.',
  ],
  rebuilt: 'The snake, the bluff and the creek are real: their shape comes from the laser survey that the US Geological Survey published in 2021, so this is the snake as mended in the 1880s. The visitor’s tower, path, roads and buildings are left out. We invented the woods, the clearing, the people, the boat, the ledges and the mist, and painted woods over modern fields. The paler grass on the snake is there to help you see it. Nobody knows in what order it was built: we start at the tail. In the slice, the order of the layers follows the diggers, but their thickness and the places of the samples are ours. Newark is a model at one to sixty with its walls three times too high, and its lines are read off the same kind of survey.',
  threads: ['serpents', 'sky-watchers', 'great-year'],
};
export default place;
