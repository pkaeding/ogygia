import type { Place, V3 } from '../types';

const walk25 = { title: 'The walking moai hypothesis: archaeological evidence, experimental validation, and response to critics', by: 'Carl Lipo and Terry Hunt, Journal of Archaeological Science', url: 'https://experts.arizona.edu/en/publications/the-walking-moai-hypothesis-archaeological-evidence-experimental-/', year: 2025 };
const walkNews = { title: 'Easter Island’s statues actually ‘walked,’ and physics backs it up', by: 'Binghamton University', url: 'https://www.binghamton.edu/news/story/5830/easter-islands-statues-actually-walked-and-physics-backs-it-up', year: 2025 };
const walkCritic = { title: 'Easter Island statues may have ‘walked’ thanks to ‘pendulum dynamics’ and with as few as 15 people, study finds', by: 'Live Science', url: 'https://www.livescience.com/archaeology/easter-island-statues-may-have-walked-thanks-to-pendulum-dynamics-and-with-as-few-as-15-people-study-finds', year: 2025 };
const walkPress = { title: 'Did the giant heads of Easter Island once walk?', by: 'Hawaii Tribune-Herald', url: 'https://www.hawaiitribune-herald.com/2025/12/12/nation-world-news/did-the-giant-heads-of-easter-island-once-walk/', year: 2025 };
const novaMove = { title: 'Secrets of Easter Island: dispatch, 30 April 1998', by: 'NOVA', url: 'https://www.pbs.org/wgbh/nova/easter/dispatches/19980430.html', year: 1998 };
const novaSize = { title: 'Stone Giants', by: 'NOVA, from Jo Anne Van Tilburg’s survey', url: 'https://dipsy.pbs.org/wgbh/nova/easter/civilization/giants.html' };
const novaVinapu = { title: 'Secrets of Easter Island: Ahu Vinapu', by: 'NOVA', url: 'https://www.pbs.org/wgbh/nova/easter/explore/ahuvinapu.html' };
const novaTongariki = { title: 'Secrets of Easter Island: Ahu Tongariki', by: 'NOVA', url: 'https://dipsy.pbs.org/wgbh/nova/easter/explore/ahutongariki.html' };
const tongariki = { title: 'Ahu Tongariki', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Ahu_Tongariki' };
const quarry25 = { title: 'Megalithic statue (moai) production on Rapa Nui (Easter Island, Chile)', by: 'Lipo, Hunt, Pakarati and others, PLOS One', url: 'https://doi.org/10.1371/journal.pone.0336251', year: 2025 };
const food = { title: 'Unearthing the mystery of the meaning of Easter Island’s Moai', by: 'UCLA Newsroom, on work by Jo Anne Van Tilburg and Sarah Sherwood', url: 'https://newsroom.ucla.edu/releases/moai-easter-island-meaning-food', year: 2019 };
const tilburg = { title: 'Written in Stone', by: 'UCLA Magazine', url: 'https://newsroom.ucla.edu/magazine/jo-anne-van-tilburg-archaeology-rapa-nui-easter-island-moai-statues' };
const dna24 = { title: 'Ancient Rapanui genomes reveal resilience and pre-European contact with the Americas', by: 'Moreno-Mayar and others, Nature', url: 'https://ideas.repec.org/a/nat/nature/v633y2024i8029d10.1038_s41586-024-07881-4.html', year: 2024 };
const dna20 = { title: 'Native American gene flow into Polynesia predating Easter Island settlement', by: 'Ioannidis and others, Nature', url: 'https://pubmed.ncbi.nlm.nih.gov/32641827/', year: 2020 };
const tempo = { title: 'A model-based approach to the tempo of “collapse”: the case of Rapa Nui (Easter Island)', by: 'DiNapoli, Rieth, Lipo and Hunt, Journal of Archaeological Science', url: 'https://experts.arizona.edu/en/publications/a-model-based-approach-to-the-tempo-of-collapse-the-case-of-rapa-/', year: 2020 };
const gardens = { title: 'Island-wide characterization of agricultural production challenges the demographic collapse hypothesis for Rapa Nui (Easter Island)', by: 'Davis, DiNapoli, Pakarati, Hunt and Lipo, Science Advances', url: 'https://experts.arizona.edu/en/publications/island-wide-characterization-of-agricultural-production-challenge/', year: 2024 };
const rats = { title: 'Reassessing the role of Polynesian rats (Rattus exulans) in Rapa Nui (Easter Island) deforestation', by: 'Hunt and Lipo, Journal of Archaeological Science', url: 'https://experts.arizona.edu/en/publications/reassessing-the-role-of-polynesian-rats-rattus-exulans-in-rapa-nu/', year: 2025 };
const aeon = { title: 'The Easter Island controversy has no single, simple answer', by: 'Aeon', url: 'https://aeon.co/opinions/the-easter-island-controversy-has-no-single-simple-answer' };
const raids = { title: 'What Happened to the People of Easter Island?', by: 'History.com', url: 'https://www.history.com/articles/easter-island-people-rapanui' };
const rongo = { title: 'The invention of writing on Rapa Nui (Easter Island). New radiocarbon dates on the Rongorongo script', by: 'Ferrara, Tassoni, Kromer and others, Scientific Reports', url: 'https://doi.org/10.1038/s41598-024-53063-7', year: 2024 };
const board = { title: 'Kōhau Roŋoroŋo: Talking Tablet', by: 'Australian Museum', url: 'https://australian.museum/learn/cultures/pasifika-collections/rapa-nui-collections/kohau-rongorongo-talking-tablet/' };
const schoch = { title: 'Forgotten Civilization', by: 'Robert Schoch', url: 'https://www.simonandschuster.net/books/Forgotten-Civilization/Robert-M-Schoch/9781644112922' };
const hancock = { title: 'Easter Island Statues Built in 10,000 BC, Author Graham Hancock Says', by: 'Ancient Origins', url: 'https://www.ancient-origins.net/news-history-archaeology-unexplained-phenomena/easter-island-10000-bc-0021844' };
const hotu = { title: 'Hotu Matua', by: 'Polynesian voyaging traditions, University of Hawaiʻi', url: 'https://www2.hawaii.edu/~dennisk/voyaging_chiefs/hotu_matua.html' };
const bm = { title: 'Moai', by: 'British Museum', url: 'https://www.britishmuseum.org/about-us/british-museum-story/objects-news/moai' };
const coral = { title: 'Moai', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Moai' };
const thomson = { title: 'Te Pito te Henua, or Easter Island', by: 'William J. Thomson', url: 'https://sacred-texts.com/pac/ei/ei04.htm', year: 1891 };
const bird = { title: 'Tangata manu', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Tangata_manu' };
const stars = { title: 'Consolidation of the Rapanui Astronomy Concept Inventory and Re-appraisal of Applied Astronomic Observation at Papa Ui Hetu’u, Rapa Nui', by: 'Alexandra Edwards, Barthelemy d’Ans and Edmundo Edwards, Mediterranean Archaeology and Archaeometry', url: 'https://www.maajournal.com/index.php/maa/article/download/678/614', year: 2018 };

/** Metres along the platform (plus is to the right as you face the statues), height, and metres inland of it. */
const RAD = Math.PI / 180, NX = Math.sin(303 * RAD), NZ = -Math.cos(303 * RAD);
const at = (u: number, y: number, n: number): V3 => [28 + NZ * u + NX * n, y, -17 - NX * u + NZ * n];

const place: Place = {
  id: 'rapa-nui', name: 'Rapa Nui', where: 'Easter Island, Chile', lat: -27.1258, lon: -109.2769, people: 'Rapa Nui', from: 1200, to: 1700,
  hook: 'Fifteen giants stand with their backs to the sea. The people whose ancestors made them say they walked here.',
  question: 'How do you make a mountain walk?',
  when: { hour: 16.4, day: 300, year: 1650 },
  stops: [
    {
      id: 'fifteen', title: 'The living faces', eye: at(50, 4.8, 31), look: at(25.5, 4.8, 0),
      text: [
        'This is Ahu Tongariki. The Rapa Nui call the statues aringa ora, the living faces. Each one stands for an ancestor, and they look in over the land where the family lived.',
        'No two are alike. The heaviest is put at 86 tonnes, more than a dozen elephants. One still has its pukao, a topknot of red stone from another volcano.',
        'Give them back their eyes and see what changes. Then see what the sea did here in 1960.',
      ],
      claims: ['ancestors', 'heaviest', 'coral-eyes', 'wave'],
    },
    {
      id: 'walk', title: 'Walk a moai', eye: at(8.6, 1.7, 80.6), look: at(7.2, 1.75, 91), when: { hour: 8.4, day: 274 },
      text: [
        'Ask how the statues came from the quarry, a kilometre behind this one, and the island’s own answer is short: they walked.',
        'In 2012 a crew tried it with a copy as heavy as three family cars. Eighteen people, three ropes, no wheels, no logs. Rock it, and at every rock it swings a hip forward.',
        'Your turn. One pull will not tip it. Pull with the swing and it grows. Pull too often and you will have four tonnes of ancestor on the grass.',
      ],
      claims: ['they-walked', 'trial', 'lying-down', 'road-statues'],
    },
    {
      id: 'dawn', title: 'With their backs to the sunrise', eye: at(-4.7, 1.8, 36), look: at(-7.3, 7, 0), when: { hour: 5.42, day: 274 },
      text: [
        'Late December, first light. In the longest days of the southern year the Sun comes up out of the sea almost straight behind the row.',
        'Half a year later it sets almost straight in front of their faces. Slide the days along and watch it wander off.',
        'The line is good to within ten degrees. That is close enough to make you wonder, and loose enough to be the shape of the bay.',
      ],
      claims: ['solstice-row'],
    },
    {
      id: 'quarry', title: 'They were never heads', eye: [-977.5, 2.4, 78.5], look: [-989.5, 3.3, 56], when: { hour: 7, day: 274 },
      text: [
        'Rano Raraku, an old volcano of soft, tough tuff. Nearly every statue on the island was cut from it, and about 400 never left.',
        'Soil has washed down over them for centuries. Make the ground clear.',
        'The parts that were buried are as finely carved as the faces. Digs here found the soil rich enough to farm, and traces of banana, taro and sweet potato. A factory and a garden, on one slope.',
      ],
      claims: ['bodies', 'garden', 'clans', 'schoch-old'],
    },
    {
      id: 'giant', title: 'The one that was too big', eye: [-1062, 2.4, 57], look: [-1072, 8, 16], when: { hour: 7.2, day: 274 },
      text: [
        'Still lying in the rock: a statue about 21 metres long, twice as tall as any that was ever put up.',
        'Perhaps they meant to raise it. Perhaps it was always going to stay part of the mountain. Nobody knows why they stopped.',
        'Raise it, and look at the people by its feet.',
      ],
      claims: ['largest'],
    },
    {
      id: 'forest', title: 'The forest, and what came after', eye: [-958, 13, 74], look: [-560, 0, 62], when: { hour: 16.2, day: 280 },
      text: [
        'Tongariki is that small line by the bay. When the first canoes came, some 15 million palms may have stood on this island. Slide the years, and they go.',
        'For a long time this was told as a warning: they cut down every tree to move their gods, then starved. Newer work finds rats eating the seeds, gardens under broken rock, and no crash in numbers before Europeans came.',
        'The crash came afterwards, and people did it on purpose. In 1862 and 1863 slave ships from Peru took about 1,500 men and women. The few who were sent home brought smallpox. By 1877 about 110 people were left, and they are why the language, the songs and these stories are still here.',
      ],
      claims: ['palms', 'ecocide', 'no-crash', 'slave-raids', 'birdman'],
    },
    {
      id: 'vinapu', title: 'A wall that looks like Peru', eye: [-120.4, 1.75, 206.6], look: [-126.2, 1.15, 213.6], when: { hour: 10.4, day: 60 },
      text: [
        'We have carried this wall here. It really stands at Vinapu, 14 kilometres away near the airport, and it faces the sea.',
        'Slabs of basalt, slightly swollen like cushions, meeting in joints as fine as a hair. Thor Heyerdahl looked at it, thought of Cusco, and set out to show that Peru had come to Polynesia.',
        'Now look at the end of the wall, and compare. DNA says the two peoples did meet. Who sailed to whom is a better question than he knew.',
      ],
      claims: ['vinapu-peru', 'vinapu-skin', 'met'],
    },
    {
      id: 'tablet', title: 'Words nobody can read', eye: at(39.69, 1.64, 47.95), look: at(39.93, 1.33, 47.2), when: { hour: 15.2, day: 300 },
      text: [
        'Rongorongo: lines of small birds, fish, people and moons, cut in wood. Only about two dozen pieces are left, none of them on the island.',
        'Every second line is upside down. You read one, turn the board, and read the next.',
        'Most of those who knew it were taken or died in the 1860s. In 1886 a man named Ure Vaʻe Iko sang for an American officer as if reading, and we still cannot match his words to the signs. If this is true writing, this is one of the few places on Earth where somebody thought of writing from nothing.',
      ],
      claims: ['rongorongo-date', 'unread', 'schoch-plasma'],
    },
    {
      id: 'stars', title: 'Eyes that look to the sky', eye: at(3.7, 2.5, -40), look: at(3.2, 20, 2), when: { hour: 20.5, day: 346, year: 1500 },
      text: [
        'You are behind them now, with the surf at your back. Orion is standing on his head: this is the southern sky.',
        'Voyagers steered east by stars like these, over some 2,000 kilometres of empty sea from the nearest people. The Rapa Nui watched for Matariki, the Pleiades, to begin their year.',
        'One old name for the island is Mata ki te rangi, eyes that look to the sky. Another is Te pito o te henua, the navel of the world, or the end of the land. The word can mean both.',
      ],
      claims: ['towers', 'navel', 'hiva'],
    },
  ],
  claims: [
    { id: 'ancestors', label: 'accepted', text: 'The statues are the living faces of ancestors, and held their power, mana, for the family.', why: 'This is what Rapa Nui people say, and other Polynesian peoples honour ancestors in a like way. In 2018 their Council of Elders asked the British Museum to give back Hoa Hakananai’a, taken in 1868. For them this is about a relative.', by: 'The people of Rapa Nui', sources: [bm] },
    { id: 'heaviest', label: 'accepted', text: 'Tongariki has the heaviest statue ever set up on the island, at about 86 tonnes.', why: 'A figure worked out from its size. Nobody has put it on a scale. The tallest ever raised, called Paro, is elsewhere and nearly ten metres high.', sources: [tongariki, novaSize] },
    { id: 'coral-eyes', label: 'measured', text: 'Statues on their platforms had eyes of white coral with pupils of red stone or obsidian.', why: 'Pieces of an eye turned up in 1978 at Ahu Nau Nau, and they fit the sockets. Statues in the quarry have no sockets, so the eyes came last. Whether they stayed in, or were brought out for ceremonies, is not known.', by: 'Found in digs led by Sergio Rapu Haoa', sources: [coral] },
    { id: 'wave', label: 'measured', text: 'In 1960 a wave from the great earthquake in Chile threw the fallen statues far inland. They were set up again in the 1990s.', why: 'People on the island saw what it did. Claudio Cristino and Patricia Vargas led the repair, with a crane given by the Japanese firm Tadano.', sources: [novaTongariki, tongariki] },
    { id: 'they-walked', label: 'debated', text: 'The statues were moved standing up, rocked from side to side with ropes.', why: 'For it: the island’s own tradition, a base shaped to rock, a forward lean on statues left by the roads, and a working trial. Against: a trial shows that it could be done, and other experts still favour sledges. Carl Lipo himself does not rule those out on steep ground.', by: 'Rapa Nui tradition; Carl Lipo and Terry Hunt', sources: [walk25, walkPress] },
    { id: 'trial', label: 'measured', text: 'Eighteen people with three ropes walked a copy of 4.35 tonnes for 100 metres in 40 minutes.', why: 'It was filmed and published. The copy is a small statue. The average is about three times as heavy, and the largest nearly twenty times.', by: 'Carl Lipo and Terry Hunt', sources: [walkNews, walk25] },
    { id: 'lying-down', label: 'debated', text: 'The statues were hauled lying down, on a wooden sledge over logs or rails.', why: 'In 1998 a team of 60 Rapa Nui people pulled a copy of about nine tonnes almost 100 metres, sliding it over rails after the rollers jammed. So this works too. It needs far more people and wood, and does not explain why the statues by the roads lean forward.', by: 'Jo Anne Van Tilburg', sources: [novaMove, { title: 'Engineers of Easter Island', by: 'Jo Anne Van Tilburg and Ted Ralston, Archaeology Magazine', url: 'https://archive.archaeology.org/9911/abstracts/easter.html', year: 1999 }] },
    { id: 'road-statues', label: 'debated', text: 'The 62 statues lying along the old roads fell over while walking.', why: 'About half lie within two kilometres of the quarry, as you would expect if most accidents come early. Others think some were set up beside the roads on purpose, and stood there for decades.', by: 'Carl Lipo and Terry Hunt; doubted by Nicolas Cauwe and Sue Hamilton', sources: [walk25, walkPress, walkCritic] },
    { id: 'solstice-row', label: 'speculative', text: 'The row at Tongariki was set out to face the June solstice sunset.', why: 'We read the direction off a satellite picture: about 303 degrees. The June Sun sets near 297. The coast runs the same way, and platforms nearly always have their backs to the sea, so the fit may be luck.', sources: [stars, tongariki] },
    { id: 'bodies', label: 'measured', text: 'The famous heads have whole bodies under the ground, as finely carved as the faces.', why: 'Jo Anne Van Tilburg’s team dug two of them out over years, down to the base, and found carvings on the torso and a canoe cut on a stone beneath.', sources: [tilburg, food] },
    { id: 'garden', label: 'accepted', text: 'The quarry was also a garden, and some of its statues were always meant to stand there.', why: 'The soil is unusually rich and holds traces of banana, taro and sweet potato. One dug-out statue stands on a pedestal and another in a cut pit, so they were placed. They are dated to before AD 1510 to 1645.', by: 'Jo Anne Van Tilburg and Sarah Sherwood', sources: [food] },
    { id: 'clans', label: 'debated', text: 'No king ran the quarry. Many families worked side by side, each in its own workshop.', why: 'A 3D model made from over 11,000 drone pictures shows 30 separate work areas with their own habits. That such patches match families is a reading of the map.', by: 'Carl Lipo and others', sources: [quarry25] },
    { id: 'schoch-old', label: 'against', text: 'The oldest statues are thousands of years older than the Rapa Nui settlement, as their deep burial shows.', why: 'Soil can bury a slope fast, above all below a working quarry: carving waste and slumping did much of it. Material round the dug statues dates to the last 600 years or so, and no older settlement has been found.', by: 'Robert Schoch', sources: [schoch, food, tempo] },
    { id: 'largest', label: 'measured', text: 'The largest statue ever begun, still in the rock, is about 21 metres long. The largest raised is under 10.', why: 'You can put a tape along it. Its weight is a guess, because much of it is still joined to the hill: figures run from 145 tonnes to 270.', sources: [novaSize] },
    { id: 'palms', label: 'accepted', text: 'Millions of palms covered the island, and nearly all were gone by about AD 1650.', why: 'Old pollen in the crater lakes shows the forest. The count, 15 to 20 million trees, is an estimate.', sources: [rats] },
    { id: 'ecocide', label: 'debated', text: 'The islanders felled their forest to move statues, and their society fell with it.', why: 'The trees did go after people came, and Jared Diamond made it the best-known warning in ecology. But rats, which arrived with the canoes, could have stopped the palms from growing back, and dated platforms show building going on after 1722. Many specialists still see hard times before then.', by: 'Jared Diamond', sources: [aeon, rats, tempo] },
    { id: 'no-crash', label: 'accepted', text: 'There was no great crash in numbers in the 1600s.', why: 'The DNA of 15 islanders who lived before or soon after the raids shows a small population growing steadily until the 1860s. A satellite count of rock gardens suggests about 3,000 people, near what the first Europeans saw.', by: 'Moreno-Mayar and others; Davis and others', sources: [dna24, gardens] },
    { id: 'slave-raids', label: 'accepted', text: 'Slave raids in 1862 and 1863, and the smallpox that followed, left about 110 Rapa Nui on the island by 1877.', why: 'Ships’ papers, missionaries and the islanders’ families all tell it. The number taken is given as between 1,000 and 1,500. Some of the later loss was people leaving for Tahiti and Mangareva.', sources: [raids, { title: 'Rapa Nui: summary', by: 'eHRAF World Cultures, Yale', url: 'https://ehrafworldcultures.yale.edu/cultures/oy02/summary' }] },
    { id: 'birdman', label: 'accepted', text: 'After the statues, leadership was won each year by a race for the first egg of a sea bird.', why: 'Men climbed down the cliff at Orongo, swam to the islet of Motu Nui and brought the egg back whole. The winner’s patron became tangata manu, the birdman. It is usually said to have been last held in 1866 or 1867. How it took over from the statues is less clear.', sources: [bird] },
    { id: 'vinapu-peru', label: 'against', text: 'Masons from Peru built, or taught, the wall at Vinapu.', why: 'NOVA’s experts agree that the work is finer than any other on the island. The question is whether that shows a visitor or years of practice. The DNA of early islanders is about nine tenths Polynesian, and no document or dig that we could find puts a Peruvian mason here.', by: 'Thor Heyerdahl', sources: [novaVinapu, dna24] },
    { id: 'vinapu-skin', label: 'accepted', text: 'Behind the fitted slabs is loose rubble, as in other platforms on the island.', why: 'It is a Polynesian plan with a very fine face. We have this from a general account and not from the digging report, so check it if it matters to you.', sources: [{ title: 'Vinapū walls: Rapa Nui’s Inca-like stone fitting', by: 'The Archaeologist', url: 'https://www.thearchaeologist.org/blog/vinap-walls-rapa-nuis-inca-like-stone-fitting' }] },
    { id: 'met', label: 'accepted', text: 'People from Polynesia and from South America met and had children, long before any European came.', why: 'Two teams found it in DNA. In 2024 it was seen in Rapa Nui people who died long ago: about a tenth of their ancestry, mixed in around 1250 to 1430. The bones do not say who made the voyage.', sources: [dna20, dna24] },
    { id: 'rongorongo-date', label: 'debated', text: 'Rongorongo was invented on the island before Europeans arrived.', why: 'One board in Rome is of wood from a tree felled between 1493 and 1509. Three others are from the 1700s or 1800s. The date is for the tree. Somebody could have carved old driftwood much later, as the authors say themselves.', by: 'Silvia Ferrara and others', sources: [rongo] },
    { id: 'unread', label: 'measured', text: 'Nobody can read rongorongo. About 26 genuine pieces are known, and none is on Rapa Nui.', why: 'Many have claimed to read it, and none has convinced the others. Ure Vaʻe Iko’s chants of 1886 were written down, but with Tahitian words mixed in. It may be full writing, or signs to jog the memory of a chanter.', sources: [board, { title: 'Decipherment of rongorongo', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Decipherment_of_rongorongo' }] },
    { id: 'schoch-plasma', label: 'speculative', text: 'The signs copy shapes seen in the sky when a great burst from the Sun hit the Earth at the end of the ice age.', why: 'Anthony Peratt noted that glowing plasma in a laboratory makes stick figures much like old rock art. Robert Schoch carries this over to rongorongo. No ancient outburst of that strength has been shown, and the signs also look like birds, fish and people.', by: 'Robert Schoch, after Anthony Peratt', sources: [schoch] },
    { id: 'towers', label: 'debated', text: 'Many of the island’s stone towers and platforms point to where Matariki and Orion’s Belt rise or set.', why: 'A 2018 study counted 58 such lines. With hundreds of platforms, some will point at something by luck, and much star lore was lost in the 1800s.', sources: [stars] },
    { id: 'navel', label: 'debated', text: 'Te pito o te henua means the navel of the world, and was the island’s first name.', why: 'Pito can mean navel or end. William Thomson was given the name in 1886. Others were told that there were three such places, the three capes where the land ends.', sources: [thomson, { title: 'Easter Island name', by: 'Imagina Rapa Nui', url: 'https://imaginarapanui.com/en/easter-island-name/' }] },
    { id: 'hiva', label: 'speculative', text: 'The story of Hiva, the homeland that sank beneath the sea, remembers a real drowned land.', why: 'Rapa Nui tradition says that Hotu Matu’a left Hiva because it was sinking, and that Haumaka saw the new island in a dream. Great waves and sinking coasts are real in the Pacific. No drowned land has been found that fits, and most scholars look for Hiva in the Marquesas.', by: 'Rapa Nui tradition', sources: [hotu, { title: 'The Dream of Haumaka', by: 'EBSCO Research Starters', url: 'https://ebsco.com/research-starters/religion-and-philosophy/dream-haumaka' }] },
    { id: 'hancock-older', label: 'against', text: 'The statues are more than 11,000 years old, the work of a people from before the flood. The platforms came later.', why: 'It rests on banana traces in a crater, read as about 3,000 years old, and on the difference in style between statue and platform. Some dates from sediment here have come out too old, and both statues and platforms are dated within the last 800 years.', by: 'Graham Hancock', sources: [hancock, tempo] },
  ],
  idea: {
    title: 'The mountain top of a drowned land', by: 'Graham Hancock and Robert Schoch',
    text: [
      'Look at a map of the sea floor. This island is the tip of a volcano, on a chain of mountains 2,700 kilometres long. When the ice was deep, the ocean stood 120 metres lower, and more of those peaks stood clear.',
      'Now listen to the island. Its founder came from Hiva, a land the sea was swallowing. Its oldest name calls it the navel of the world, the kind of name that ancient surveyors gave to Delphi and to Cusco.',
      'Add a script that appears from nowhere, walls that echo Peru, and statues with metres of soil about their necks. Perhaps the canoes of 1200 found the giants already standing, by then very old, and honoured them as ancestors.',
      'On this view Rapa Nui is a last lookout post of a seafaring people who mapped the world before the sea rose, and whose survivors turn up in stories as the ones who came from the water.',
      'What speaks against it is the ground: every dated layer with people in it is less than about a thousand years old. And the living islanders have never called the statues anybody’s but their own.',
    ],
    claims: ['hancock-older', 'schoch-old', 'hiva', 'navel', 'vinapu-peru'],
  },
  settle: [
    'Date the soil grain by grain, from the surface down to the base of a buried statue. The deepest undisturbed layer would say when it was set up.',
    'Walk a full-size copy of ten tonnes or more over a real kilometre of old road, slopes and all.',
    'Find a rongorongo sign on something that cannot be old wood carved late, such as bone, or stone sealed under a dated floor.',
    'Find one person in South America, buried before 1500, with Polynesian ancestry. Then we would know that somebody sailed home.',
  ],
  rebuilt: 'The land is measured, and the platform stands where a satellite sees it. The statues are ours, each one different: their heights, wear and faces are invented within the range of real ones, and so is the place of each head in the quarry. The giant’s spot is approximate. The wall of Vinapu has been moved here. The signs on the board are made up and say nothing. The palms are drawn after their nearest living cousin, and the dates of their loss are smoothed. The walking sum is a simple one, a weight on a rounded foot, with real sizes and a likely pull for each person.',
  threads: ['fitted-stones', 'crossings', 'drowned-lands', 'sky-watchers'],
};
export default place;
