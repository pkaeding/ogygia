import { inRoom } from '../../core/derinkuyu';
import type { Place } from '../types';

const wiki = { title: 'Derinkuyu underground city', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Derinkuyu_underground_city' };
const town = { title: 'Derinkuyu', by: 'Wikipedia, quoting R. M. Dawkins', url: 'https://en.wikipedia.org/wiki/Derinkuyu' };
const engineers = { title: 'World’s largest underground city at Derinkuyu shows off genius of ancient urban planning', by: 'Engineers Ireland', url: 'https://www.engineersireland.ie/Engineers-Journal/Civil/worlds-largest-underground-city-at-derinkuyu-shows-off-genius-of-ancient-urban-planning' };
const snopes = { title: 'Man unearths underground city in Turkey', by: 'Snopes fact check, quoting the BBC', url: 'https://www.snopes.com/fact-check/man-unearths-underground-city-turkey/' };
const refuge = { title: 'Derinkuyu Underground City: A Multilevel Refuge in Turkey', by: 'Ancient History Sites', url: 'https://www.ancient-history-sites.com/sites/derinkuyu-underground-city/' };
const kaymakli = { title: 'Kaymaklı Underground City: A Cappadocian Refuge and Settlement', by: 'Ancient History Sites', url: 'https://www.ancient-history-sites.com/?p=196759' };
const modern = { title: 'Massive Ancient Underground City Once Housed 20,000 People', by: 'My Modern Met', url: 'https://mymodernmet.com/derinkuyu-underground-city/' };
const well = { title: 'The Intriguing Ancient Underground City of Derinkuyu', by: 'Today I Found Out', url: 'https://www.todayifoundout.com/index.php/2013/09/intriguing-ancient-underground-city-derinkuyu/', year: 2013 };
const xenophon = { title: 'Anabasis 4.5', by: 'Xenophon', url: 'https://cts.perseids.org/read/greekLit/tlg0032/tlg006/perseus-eng2/4.5.21-4.5.36' };
const vendidad = { title: 'Vendidad, Fargard 2', by: 'translated by James Darmesteter', url: 'https://www.avesta.org/vendidad/vd2sbe.htm', year: 1880 };
const iceAge = { title: 'Is Derinkuyu 10,000 Years Old, Built to Survive an Ice Age Disaster?', by: 'Ancient Origins', url: 'https://www.ancient-origins.net/news-history-archaeology/derinkuyu-10000-years-old-ice-age-fact-check-00128388' };
const fatal = { title: 'Ancient Apocalypse, episode 7: A Fatal Winter', by: 'Graham Hancock, Netflix', url: 'https://www.tvmaze.com/episodes/2424686/ancient-apocalypse-1x07-a-fatal-winter', year: 2022 };
const down = { title: 'Down with Derinkuyu and the Scablands Scuttle-a review of Ancient Apocalypse 7 and 8', by: 'A Hot Cup of Joe', url: 'https://ahotcupofjoe.net/2022/12/down-with-derinkuyu-and-the-scablands-scuttle-a-review-of-ancient-apocalypse-7-and-8/', year: 2022 };
const holliday = { title: 'Comprehensive refutation of the Younger Dryas Impact Hypothesis (YDIH)', by: 'Vance Holliday and others, Earth-Science Reviews', url: 'https://ui.adsabs.harvard.edu/abs/2023ESRv..24704502H', year: 2023 };
const rebuttal = { title: 'Rebuttal of Holliday et al.’s comprehensive Gish gallop of the Younger Dryas impact hypothesis', by: 'Martin Sweatman, James Powell, Allen West and Marc Young', url: 'https://www.research.ed.ac.uk/en/publications/rebuttal-of-holliday-et-als-comprehensive-gish-gallop-of-the-youn/', year: 2024 };
const daniken = { title: 'Däniken visits massive underground city in Nevşehir', by: 'Hürriyet Daily News', url: 'https://www.hurriyetdailynews.com/dniken-visits-massive-underground-city-in-nevsehir-89087' };
const trt = { title: 'Aliens and priests: The many myths of Cappadocia’s hidden world', by: 'TRT World', url: 'https://www.trtworld.com/article/18199105' };
const cave = { title: 'The Cave Dwellers', by: 'Archaeology Odyssey', url: 'https://library.biblicalarchaeology.org/article/the-cave-dwellers/' };
const yamac = { title: 'Some Interesting Underground Cities and Peculiar Underground Structures of Kayseri', by: 'Ali Yamaç', url: 'https://jjar.huji.ac.il/publications/some-interesting-underground-cities-and-peculiar-underground-structures-kayseri', year: 2022 };
const duke = { title: 'Cappadocia and the 1923 Population Exchange/Mübadele/Ἀνταλλαγή', by: 'Duke University Libraries', url: 'https://blogs.library.duke.edu/?p=32623' };
const nevsehir = { title: 'Massive ancient underground city discovered in Turkey’s Nevşehir', by: 'Hürriyet Daily News', url: 'https://www.hurriyetdailynews.com/massive-ancient-underground-city-discovered-in-turkeys-nevsehir--76196', year: 2014 };
const natgeo = { title: 'Massive Underground City Found in Cappadocia Region of Turkey', by: 'Jennifer Pinkowski, National Geographic', url: 'https://www.nationalgeographic.com/history/article/150325-underground-city-cappadocia-turkey-archaeology', year: 2015 };
const matiate = { title: 'Matiate', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Matiate' };
const chimneys = { title: 'Fairy Chimneys: The stone spires in Turkey that form ‘the world’s most unusual high-rise neighborhood’', by: 'Live Science', url: 'https://www.livescience.com/planet-earth/geology/fairy-chimneys-the-stone-spires-in-turkey-that-form-the-worlds-most-unusual-high-rise-neighborhood' };
const tuff = { title: 'Escape to Turkey’s otherworldly landscape', by: 'National Geographic', url: 'https://travel.nationalgeographic.com/travel/world-heritage/cappadocia/' };
const breath = { title: 'Carbon dioxide generation rates for building occupants', by: 'Andrew Persily and Lilian de Jonge', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5666301', year: 2017 };
const niosh = { title: 'Carbon dioxide', by: 'NIOSH, Immediately Dangerous to Life or Health values', url: 'https://www.cdc.gov/niosh/idlh/124389.html' };
const stack = { title: 'Stack effect', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Stack_effect' };
const bigThink = { title: 'Derinkuyu: Mysterious underground city in Turkey found in man’s basement', by: 'Frank Jacobs, Big Think', url: 'https://bigthink.com/strange-maps/derinkuyu-underground-city/' };
const asikli = { title: 'Aşıklı Höyük', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/A%C5%9F%C4%B1kl%C4%B1_H%C3%B6y%C3%BCk' };
const straw = { title: 'Radiocarbon dating of straw fragments in the plasters of St. Philip Church in archaeological site Hierapolis of Phrygia (Denizli, Turkey)', by: 'Sara Calandra and others, Radiocarbon 65', url: 'https://www.cambridge.org/core/product/ECAC7D662722FD6F2091CD4191EB3F59/core-reader', year: 2023 };

const room = (id: string) => ({ eye: inRoom(id, 'eye'), look: inRoom(id, 'look'), stay: true, when: { hour: 12 } });

const place: Place = {
  id: 'derinkuyu', name: 'Derinkuyu', where: 'Cappadocia, Türkiye', lat: 38.3735, lon: 34.7345, people: 'Diggers unknown; Cappadocian Greeks at the end', from: -699, to: 1923,
  hook: 'Under a quiet farming town lies a second town, cut from solid rock, going down as deep as a 25-storey building is high.',
  question: 'What makes thousands of people decide that the safest place in the world is down?',
  when: { hour: 9.5, day: 60, year: 900 },
  stops: [
    {
      id: 'chimneys', title: 'A land like cheese', eye: [2600, 3.4, -2600], look: [2560, 4, -2578], stay: true, when: { hour: 9.5, day: 60 },
      text: [
        'Volcanoes buried this country in ash. The ash set into tuff, a rock so soft that you can cut it with hand tools. Rain cut it too, and left these cones, each under a hat of harder stone.',
        'Fresh tuff is easy to carve, and then the air hardens it. So people here have never needed to build a house when they could dig one.',
        'Look for a small white tip on the skyline between the cones. That is Mount Hasan, one of the volcanoes. We borrowed the cones from the valleys to the north. Derinkuyu itself stands on a flat plain, and gives nothing away.',
      ],
      claims: ['tuff', 'cones'],
    },
    {
      id: 'wall', title: 'The house with an extra room', ...room('wall'),
      text: [
        'It is 1963. A man is doing up his house. He knocks through a wall and finds a room that should not be there. Behind the room is a passage, and the passage goes down.',
        'One telling says he was chasing his chickens, which kept walking into a crack and not coming back. Nobody seems to have written down his name.',
        'The town had forgotten what was under its floors. It had taken 40 years.',
      ],
      claims: ['found', 'chickens'],
    },
    {
      id: 'nest', title: 'The ground, cut open', eye: [118, 16, -64], look: [0, -36, 0], when: { hour: 16.75, day: 276 },
      text: [
        'If you could slice the plain like a cake, you would see this: an ants’ nest, full of small lamps.',
        'It is usually said to go down 85 metres on eighteen levels, with room for 20,000 people and their animals. Visitors see about eight levels. No full survey has been published, so the lower part of our picture is a guess.',
        'Every room began as solid rock. Somebody loosened it with a pick, put it in a basket and carried it up.',
      ],
      claims: ['depth', 'twenty', 'phrygian', 'hittite', 'undated'],
    },
    {
      id: 'stable', title: 'Animals first', ...room('stable'),
      text: [
        'The first floor down belongs to the animals. An ox will not take a narrow stair, and nobody wants to sleep below the smell.',
        'Look for the mangers cut into the walls. The upper floors also had basins for treading grapes, with a hole for the juice.',
        'The Greek soldier Xenophon walked through a country like this in 401 BC. He describes houses with a mouth like a well, roomy below, where goats, sheep, cattle and fowl lived beside the family. That was in Armenia, far to the east.',
      ],
      claims: ['stables', 'xenophon'],
    },
    {
      id: 'kitchen', title: 'Smoke is the enemy', ...room('kitchen'),
      text: [
        'Bread bakes on the wall of a clay oven sunk in the floor. Above it, the ceiling is black.',
        'Smoke eats good air, and smoke seen above ground tells a raider where to dig. It had to go up a shaft and come out somewhere. How did they keep it from giving them away? Cook at night, perhaps, or let it leave by many small holes.',
        'We found no study of it. Somebody could make one, with a small fire and an afternoon.',
      ],
      claims: ['smoke', 'stables'],
    },
    {
      id: 'door', title: 'A door like a wheel', ...room('door'),
      text: [
        'The passage is narrow and low. You must bend, and you must come one at a time. Then somebody rolls this across.',
        'The stones are up to a metre and a half wide and can weigh half a tonne. They shut from the inside only. The hole in the middle is said to be for a pole, or a spear, or an eye.',
        'Each level could be shut off from the next. Lose one floor, and you still had the one below. Roll it, then look through.',
      ],
      claims: ['doors', 'inside'],
    },
    {
      id: 'shaft', title: 'The deep well', ...room('shaft'),
      text: [
        'Derinkuyu means “deep well”, and this may be the one. The shaft drops about 55 metres. It gave water at the bottom and air to every floor on the way.',
        'Notice what that means. Whoever held the surface could drop poison down a well. It is said that some wells were never opened to the surface for just that reason.',
        'Let a pebble go.',
      ],
      claims: ['shaft', 'poison'],
    },
    {
      id: 'church', title: 'A cross in the rock', ...room('church'),
      text: [
        'On one of the lowest open floors is a room 20 metres long and nine across, in the shape of a cross. It is a church, and it was not built. Everything that is not church was taken away.',
        'When Arab and Byzantine armies fought over this land, for nearly four centuries, villages went to ground. A Byzantine writer said the people here went under in “holes, clefts, and labyrinths”.',
        'Cappadocian Greeks were still using rooms like these in 1909. In a nearby village many slept below for some nights when they heard news of the killings at Adana. In 1923 a treaty sent them to Greece, a country many had never seen.',
      ],
      claims: ['church', 'raids', 'dawkins', 'exchange'],
    },
    {
      id: 'breathe', title: 'Can it breathe?', eye: [104, 10, -56.5], look: [0, -40, 0], when: { hour: 16.9, day: 276 },
      text: [
        'Now fill it. Every person, ox and lamp uses up the air and gives off carbon dioxide. The number beside each floor is how much has gathered there. Ordinary air has 0.04%. Above 4% you must get out.',
        'Warm air rises up some shafts and cold air sinks down others. No fans, no fire: only the difference between the rock and the weather. Try a mild day. Then block the shafts.',
        'This is our own sum, on guessed room sizes. Trust the pattern more than the figures.',
      ],
      claims: ['air', 'fifty'],
    },
    {
      id: 'winter', title: 'The long winter', eye: [27, 7, 176], look: [32, 8.5, 100], when: { hour: 21, day: 290 },
      text: [
        'Snow on the plain, and warm breath rising from the ground. The rock below stays near 13 °C all year. On a night like this, down is the comfortable direction.',
        'About 12,900 years ago winter came back to the northern world and stayed for 1,200 years. Some say a broken comet brought it. If you had to sit out such an age, would you dig?',
        'A tunnel is said to run from here to Kaymaklı, some nine kilometres north, where there is another city. Switch it on.',
      ],
      claims: ['kaymakli', 'comet', 'yima', 'sky-war', 'nevsehir', 'matiate'],
    },
  ],
  claims: [
    { id: 'tuff', label: 'accepted', text: 'Cappadocia’s tuff is soft enough to carve with hand tools when fresh, and grows harder once it is open to the air.', why: 'It is the usual explanation, and thousands of carved rooms fit it. We did not find measurements made at Derinkuyu itself.', sources: [tuff] },
    { id: 'cones', label: 'accepted', text: 'The fairy chimneys, up to about 40 metres tall, were left by rain and wind cutting volcanic ash that is capped in places by harder rock.', why: 'Every stage can be seen side by side in the valleys today, from flat beds to lone spires that have lost their caps.', sources: [chimneys] },
    { id: 'found', label: 'accepted', text: 'The modern rediscovery came in 1963, when a resident broke through a wall of his house into a hidden room. Part of the city opened to visitors in 1969.', why: 'All accounts agree on the year and the wall. The man is never named, and we found no report from the time.', sources: [wiki, snopes, engineers, bigThink] },
    { id: 'chickens', label: 'debated', text: 'It was missing chickens that led him to the wall.', why: 'A good story that turns up in some modern retellings, the BBC’s among them, and not in others. We found no first-hand source.', sources: [snopes] },
    { id: 'depth', label: 'debated', text: 'The city reaches 85 metres down, on eighteen levels.', why: 'The figure is repeated everywhere, but we found no published plan that shows it, and some guides give far smaller depths. Visitors reach about eight levels.', sources: [engineers, wiki] },
    { id: 'twenty', label: 'debated', text: 'It could shelter 20,000 people, with their livestock and food.', why: 'An estimate that nobody seems to show the working for. It depends on the floor area, which is not published, and on how long they stayed.', sources: [wiki, modern] },
    { id: 'phrygian', label: 'debated', text: 'The first rooms may have been cut by the Phrygians, in the 8th or 7th century BC.', why: 'This is the usual story, and it is thinner than it sounds. It rests on what the Phrygians dug elsewhere. No find from the first digging has been dated.', by: 'Turkish Department of Culture, as Wikipedia quotes it', sources: [wiki, iceAge] },
    { id: 'hittite', label: 'speculative', text: 'The Hittites began the city, centuries before the Phrygians.', why: 'A few Hittite things, a stone lion among them, are said to have been found here. Objects can be carried in, and the reports give no details of where they lay.', sources: [well] },
    { id: 'undated', label: 'accepted', text: 'Nobody can say from the rock alone when these rooms were cut.', why: 'Cutting removes stone and leaves nothing to date. The rock is millions of years old, and later people widened the rooms and swept out the traces of earlier ones.', sources: [down, yamac] },
    { id: 'stables', label: 'accepted', text: 'The upper levels held stables and presses for wine or oil, with stores, kitchens, wells and chapels further down.', why: 'The mangers, basins and soot are there to see. When each was cut is not known.', sources: [wiki, refuge] },
    { id: 'xenophon', label: 'measured', text: 'In 401 BC Xenophon saw houses underground “with a mouth like that of a well, but spacious below”, where animals and people lived together.', why: 'We can read his own account. It is often said to describe Cappadocia, but his army was in Armenia at the time, several hundred kilometres east.', by: 'Xenophon', sources: [xenophon] },
    { id: 'smoke', label: 'debated', text: 'The air shafts also carried off the smoke of the kitchens.', why: 'The soot is there and the smoke went somewhere. We found this said, and no survey or trial with a real fire to show which shafts drew it, or how visible it was above.', sources: [well, bigThink] },
    { id: 'doors', label: 'measured', text: 'The rolling stones are roughly 1 to 1.7 metres across and weigh some 200 to 500 kilograms. At Kaymaklı they are of harder rock, brought in from outside.', why: 'They still stand in their slots and can be measured. Writers give a spread of sizes, so ours is a middling one.', sources: [kaymakli, modern] },
    { id: 'inside', label: 'accepted', text: 'The doors were made to be shut from within, so these were places to hide, and not prisons or tombs.', why: 'The slots and the space to work a pole are on the inner side. Church tunnels nearby have such doors too, and may also have been used in peaceful times.', sources: [wiki, yamac] },
    { id: 'shaft', label: 'accepted', text: 'A shaft some 55 metres deep brought air, and seems to have been a well as well.', why: 'The shaft is open today and the depth is widely given. Its use as a well is read from its shape and the water below.', sources: [wiki] },
    { id: 'poison', label: 'speculative', text: 'Some wells were kept closed at the surface so that enemies could not poison the water.', why: 'It makes sense, and some wells do stop short of the surface. The reason is a guess: a well you mean to use from below never needs a top.', sources: [well] },
    { id: 'church', label: 'accepted', text: 'The lower church is about 20 metres by 9 and has the plan of a cross. It was cut by Christians in Byzantine times.', why: 'The plan is clear and the size is published. The date comes from its form, since no dated material has been reported.', sources: [refuge, wiki] },
    { id: 'raids', label: 'accepted', text: 'Most of the city as we see it served people hiding from raids in the Arab and Byzantine wars, between about 780 and 1180.', why: 'Written sources speak of Cappadocians going underground, and the chapels and doors fit. The city may be older and only enlarged then.', sources: [wiki, cave] },
    { id: 'dawkins', label: 'measured', text: 'In 1909 people at nearby Axo “took refuge in these underground chambers, and for some nights did not venture to sleep above ground”.', why: 'The Cambridge scholar R. M. Dawkins was in the region studying its Greek dialects, and wrote it down at the time.', by: 'R. M. Dawkins', sources: [town] },
    { id: 'exchange', label: 'measured', text: 'The treaty signed at Lausanne in January 1923 moved the region’s Orthodox Christians to Greece, and Greece’s Muslims to Turkey.', why: 'The treaty survives, with the records and memories of those who were made to leave. After it the tunnels stood empty.', sources: [duke, town] },
    { id: 'air', label: 'debated', text: 'With its shafts open and a cold day outside, a city this size could stay fresh for ten thousand people. With them blocked it could not last a day.', why: 'This is our own model. Breath and danger levels are published figures. The room sizes, shaft sizes and leaks are guesses, and nobody has published a test on site.', by: 'Ogygia', sources: [breath, niosh, stack] },
    { id: 'fifty', label: 'debated', text: 'More than fifty air shafts serve the city, and thousands of small holes only ten centimetres wide join its floors.', why: 'Both numbers are repeated without a plan to count them on. The open floors are fresh enough for crowds of visitors, so the shafts plainly work.', sources: [engineers, bigThink] },
    { id: 'kaymakli', label: 'debated', text: 'A tunnel eight or nine kilometres long joins Derinkuyu to the underground city of Kaymaklı.', why: 'It is in every guidebook. We found no survey, and nobody we can name has described walking it from end to end.', sources: [wiki] },
    { id: 'comet', label: 'speculative', text: 'The first shelters were dug about 12,800 years ago, against cold and fire from the sky after a comet broke up.', why: 'Nothing found here is anywhere near that old, and whether any comet struck is fiercely argued. The rock cannot rule the date out.', by: 'Graham Hancock', sources: [fatal, holliday, rebuttal, iceAge] },
    { id: 'asikli', label: 'measured', text: 'People were living at Aşıklı Höyük, in the west of Cappadocia, by about 8350 BC.', why: 'Houses, hearths and bones there have been excavated and dated by radiocarbon. Their homes were of mud brick, above ground, and later than the great cold.', sources: [asikli] },
    { id: 'straw', label: 'measured', text: 'Straw mixed into old wall plaster can be dated by radiocarbon. It has been done at a church in Hierapolis, in western Turkey.', why: 'Seven samples were tried and most of the results made sense, though pieces so small are easily spoilt. We found no such test at Derinkuyu.', sources: [straw] },
    { id: 'yima', label: 'speculative', text: 'The Persian tale of Yima, told to make a sealed enclosure against a deadly winter, remembers places like this.', why: 'The likeness is striking: streets on three levels, people and animals inside, its own light. But the text has Yima build with trodden earth, and names no place in Cappadocia.', by: 'Graham Hancock and others', sources: [vendidad, iceAge] },
    { id: 'sky-war', label: 'against', text: 'The cities were shelters from attack by visitors from the sky.', why: 'The doors stop people on foot in a passage. The upper floors lie a few metres down with open shafts. That suits raiders on horses, and the written sources name such raiders.', by: 'Erich von Däniken', sources: [daniken, trt] },
    { id: 'nevsehir', label: 'debated', text: 'The city reported under Nevşehir castle in 2014 is larger than Derinkuyu.', why: 'Early estimates were enormous, and the mayor said the others would not even be its kitchen. Only a small part has been cleared, so the size is a forecast.', sources: [nevsehir, natgeo] },
    { id: 'matiate', label: 'debated', text: 'At Midyat, in the south-east, the Matiate complex may have held 60,000 people or more.', why: 'Digging since 2020 has opened only a few per cent of it, with finds of the 2nd and 3rd centuries AD. The rest is an estimate.', sources: [matiate] },
  ],
  idea: {
    title: 'The ark that went down', by: 'Graham Hancock, with the Vendidad',
    text: [
      'Nobody digs a city in a hurry. With raiders on the horizon you have days. This took generations. So ask what threat lasts for generations.',
      'Here is one. About 12,900 years ago the world was warming out of the ice, and then it stopped. Cold came back within a lifetime or so, and held for 1,200 years. A group of scientists argues that the Earth had crossed the trail of a broken comet. If so, the sky itself had become dangerous, year after year, whenever the trail came round.',
      'Now read the old Persian book. The god warns Yima, first king of men, of a winter that will kill everything. He must make a place and shut himself in with the seeds of men and women, of cattle, of plants. It has nine streets in the largest part, six in the middle, three in the smallest. It has a door, and a window that shines from within. It sounds like a description of a visit.',
      'There were people near enough to do it. Villagers were living at Aşıklı Höyük, a day or two’s walk away, more than 10,000 years ago, and the obsidian of these mountains was already travelling hundreds of kilometres. The rock is soft. It stays 13 °C while the plain freezes. And the last people to use a room always sweep out the first.',
      'What it needs is one old thing in the right place: a lamp, a hearth, a bone under a fallen roof on a floor nobody cleared. So far there is none. The doors and shafts we see suit human enemies very well. Yet no date for the first digging rules this out, because there is no date at all.',
    ],
    claims: ['comet', 'yima', 'asikli', 'undated', 'straw'],
  },
  settle: [
    'Charcoal or seeds from a sealed floor in a level that was never cleared, dated by radiocarbon.',
    'The straw in old wall plaster. It has been dated at a church in Hierapolis, in western Turkey, and would show the latest that a room can have been cut.',
    'A full laser scan of every open passage, published for all, to give the first honest figure for depth, volume and people.',
    'Somebody walking, or sending a small robot, the whole way to Kaymaklı.',
  ],
  rebuilt: 'Heights are measured, and so are the two volcanoes beyond them. The village is invented, and stands where the modern town is. The fairy chimneys are borrowed from the valleys to the north. The cut-open city follows the usual figures of eighteen levels, 85 metres and some fifty shafts, but its rooms and passages are made up. The six rooms you stand in are typical ones, not copies, except that the church keeps its published size. The tunnel is drawn as a straight line because its true path is not known.',
  threads: ['underground'],
};
export default place;
