import { GAVRINIS, LANNIC, LAT, STONE, TOMB, backsight, field, moonDec, moonSets } from '../../core/carnac';
import { sunriseHour } from '../../core/sky';
import { DEG } from '../../core/vec';
import type { Place, V3 } from '../types';

/** A point among the rows: metres along from the west end, metres to the right, metres up. */
const R = (along: number, across: number, y: number): V3 => { const [x, z] = field(along, across); return [x, y, z]; };
/** A point before the door of Gavrinis (metres out from the middle of the mound, metres to the side), or in it (metres in from the door). */
const out = (d: number, side: number, y: number): V3 => { const a = GAVRINIS.out * DEG; return [GAVRINIS.x + Math.sin(a) * d - Math.cos(a) * side, y, GAVRINIS.z - Math.cos(a) * d - Math.sin(a) * side]; };
const deep = (s: number, x: number, y: number): V3 => { const p = out(17 - s, x, y); return p; };
const S = (x: number, y: number, z: number): V3 => [STONE.x + x, y, STONE.z + z];
const L = (x: number, y: number, z: number): V3 => [LANNIC.x + x, y, LANNIC.z + z];
const [mx, mz] = backsight(moonSets(moonDec(0, -4699)));
const dawn = sunriseHour(93, -4599, LAT)!, IN = TOMB.long + 0.1 + TOMB.room / 2;

const plasker = { title: 'Le Plasker in Plouharnel (fifth millennium cal BC): a newly discovered section of the megalithic complex of Carnac', by: 'Audrey Blanchard and others, Antiquity', url: 'https://www.cambridge.org/core/product/153CFCB514E2FFE47AA454DB6CF766AE', year: 2025 };
const gu = { title: 'New light on the stone alignments in the Carnac region', by: 'University of Gothenburg', url: 'https://www.gu.se/en/news/new-light-on-the-stone-alignments-in-the-carnac-region', year: 2025 };
const drones = { title: 'Newly discovered standing stones in France shed light on the ancient megalith builders', by: 'Garry Shaw, The Art Newspaper', url: 'https://www.theartnewspaper.com/2026/08/12/newly-discovered-standing-stones-in-france-shed-light-on-the-ancient-megalith-builders', year: 2026 };
const wiki = { title: 'Carnac stones', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Carnac_stones' };
const kermario = { title: 'Kermario and Le Manio', by: 'French Ministry of Culture', url: 'https://archeologie.culture.gouv.fr/megalithes/en/kermario-le-manio' };
const rouzic = { title: 'Zacharie Le Rouzic', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Zacharie_Le_Rouzic' };
const vikidia = { title: 'Alignements de Carnac', by: 'Vikidia', url: 'https://fr.vikidia.org/wiki/Alignements_de_Carnac' };
const shoreline = { title: 'Sea level and shoreline', by: 'French Ministry of Culture', url: 'https://archeologie.culture.gouv.fr/megalithes/en/sea-level-and-shoreline' };
const quaternaire = { title: 'Variations du niveau marin Holocène en Baie de Quiberon (Bretagne sud) : marqueurs archéologiques et sédimentologiques', by: 'Quaternaire', url: 'https://journals.openedition.org/quaternaire/7201' };
const drowned = { title: 'Architectures monumentales néolithiques submergées en Morbihan', by: 'Serge Cassen, Valentin Grimault and Christian Obeltz, Les Nouvelles de l’archéologie 156', url: 'https://doaj.org/article/90c06607ae0d4ea6b4c6b6db14afab07', year: 2019 };
const lannic = { title: 'Er Lannic', by: 'Megaliths of Morbihan', url: 'https://www.megalithes-morbihan.com/the-sites/er-lannic' };
const gulfToday = { title: 'Bretagne, golfe du Morbihan : un système exceptionnel entre fortes pressions, aménagement, développement', by: 'CNES', url: 'https://cnes.fr/geoimage/bretagne-golfe-morbihan-un-systeme-exceptionnel-entre-fortes-pressions-amenagement-developpement' };
const gavrinis = { title: 'Gavrinis', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Gavrinis' };
const inside = { title: 'Internal architecture', by: 'French Ministry of Culture', url: 'https://archeologie.culture.gouv.fr/megalithes/en/internal-architecture' };
const bigStele = { title: 'The large stele at the Table-des-Marchands and at Gavrinis', by: 'French Ministry of Culture', url: 'https://archeologie.culture.gouv.fr/megalithes/en/large-stele-table-des-marchands-and-gavrinis' };
const recycling = { title: 'Megalithic recycling', by: 'French Ministry of Culture', url: 'https://archeologie.culture.gouv.fr/megalithes/en/megalithic-recycling' };
const loc = { title: 'Locmariaquer megaliths', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Locmariaquer_megaliths' };
const grand = { title: 'The Grand Menhir and others', by: 'French Ministry of Culture', url: 'https://archeologie.culture.gouv.fr/megalithes/en/grand-menhir-and-others' };
const thom = { title: 'Megalithic astronomy', by: 'Alexander Thom', url: 'https://www.americanroads.us/thom_papers/Megalithic_astronomy_1977.pdf', year: 1977 };
const doubt = { title: 'The lunar observatory hypothesis at Carnac: a reconsideration', by: 'Antiquity', url: 'https://www.cambridge.org/core/product/80AEF694CEBAE329FF5C8B1B15B94803', year: 1981 };
const mereaux = { title: 'Alignements de Carnac: histoire, visite, signification', by: 'Futura, on Pierre Méreaux and others', url: 'https://www.futura-sciences.com/sciences/questions-reponses/histoire-alignements-carnac-visite-signification-5252/' };
const meta = { title: 'Neolithic stone settlements as locally resonant metasurfaces', by: 'S. Brûlé, B. Ungureanu, S. Enoch and S. Guenneau', url: 'https://arxiv.org/pdf/2206.10825', year: 2022 };
const odd = { title: 'Carnac Stones: lost knowledge and anomalies', by: 'Satyori', url: 'https://satyori.com/ancient-mysteries/articles/carnac-stones-lost-knowledge-and-anomalies/' };
const triangles = { title: 'Carnac stones enigma solved by ancient science', by: 'Ancient Origins, on Howard Crowhurst’s work', url: 'https://www.ancient-origins.net/ancient-places-europe/carnac-stones-enigma-solved-ancient-science-0010311' };
const pnas = { title: 'Radiocarbon dates and Bayesian modeling support maritime diffusion model for megaliths in Europe', by: 'Bettina Schulz Paulsson, PNAS', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6397522/', year: 2019 };
const viso = { title: 'The Neolithic quarries of Mont Viso, Piedmont, Italy: initial radiocarbon dates', by: 'Pierre Pétrequin and others', url: 'https://www.cambridge.org/core/product/63DCA8840AED6D5FBDBFC7D17150A9D1' };
const jades = { title: 'Alpine jades in the European Neolithic', by: 'HAL archive', url: 'https://hal.archives-ouvertes.fr/hal-03578478' };
const rohu = { title: 'Underwater axeheads at Petit Rohu, Saint-Pierre-Quiberon', by: 'Serge Cassen and others, Antiquity Project Gallery', url: 'https://antiquity.ac.uk/projgall/cassen316/' };
const michel = { title: 'Saint-Michel tumulus', by: 'French Ministry of Culture', url: 'https://archeologie.culture.gouv.fr/megalithes/en/saint-michel-tumulus' };
const michelWiki = { title: 'Saint-Michel tumulus', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Saint-Michel_tumulus' };
const connexion = { title: '39 ancient menhirs moved to make way for a Mr. Bricolage in Brittany', by: 'The Connexion', url: 'https://www.connexionfrance.com/article/French-news/39-ancient-menhirs-moved-to-make-way-for-a-Mr.-Bricolage-in-Brittany', year: 2023 };
const reporterre = { title: '39 menhirs détruits pour construire un Mr Bricolage', by: 'Reporterre', url: 'https://reporterre.net/39-menhirs-detruits-construire-Mr-Bricolage', year: 2023 };
const myths = { title: 'Traditional legends and modern myths', by: 'French Ministry of Culture', url: 'https://archeologie.culture.gouv.fr/megalithes/en/traditional-legends-and-modern-myths' };
const ys = { title: 'Ys, the drowned city', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Ys' };
const menhirs = { title: 'Menhirs', by: 'French Ministry of Culture', url: 'https://archeologie.culture.gouv.fr/megalithes/en/menhirs' };
const reading = { title: 'Possible interpretation', by: 'French Ministry of Culture', url: 'https://archeologie.culture.gouv.fr/megalithes/en/possible-interpretation' };
const signs = { title: 'A mythological culture of the engraved signs of megaliths in the Neolithic', by: 'Agence Bretagne Presse', url: 'https://www.abp.bzh/a-mythological-culture-of-the-engraved-signs-of-megaliths-in-the-neo-75365' };

const place: Place = {
  id: 'carnac', name: 'Carnac', where: 'Brittany, France', lat: LAT, lon: -3.0679, people: 'The first farmers of the Morbihan coast', from: -4599, to: -2999,
  hook: 'Some three thousand stones march over the heath in rows. They stood here well over a thousand years before the pyramids, and nobody knows what for.',
  question: 'What needs a thousand stones, when one would do for a marker?',
  when: { hour: 16.6, day: 60, year: -4599 }, threads: ['drowned-lands', 'sky-watchers', 'crossings'],
  stops: [
    {
      id: 'rows', title: 'They come out of the mist', eye: R(-13, 7, 1.7), look: R(40, -2, 1.9), when: { hour: dawn + 0.75, day: 93 }, stay: true,
      text: [
        'Midsummer, a little after sunrise. You are at the west end of the rows of Kermario, where the stones are tallest: twice your height and more.',
        'Walk on, and they shrink to your chest, then to your knee. Ten rows, more than a kilometre, 1,029 stones. And this is one field of several.',
        'No two are alike. They were levered out of the granite near by, hauled here and stood on end, one after another.',
      ],
      claims: ['count', 'dates', 'replanted', 'shop'],
    },
    {
      id: 'legion', title: 'The saint who ran out of land', eye: R(-13, 17, 2.1), look: R(14, -3, 1.3), when: { hour: 16.4 }, stay: true,
      text: [
        'Ask in the village. Pope Cornelius fled here from Rome with two oxen and a legion at his heels. When he reached the sea he could run no farther. So he turned round, and turned the soldiers to stone.',
        'That is why they stand in ranks. He is Saint Cornély now, he looks after the cattle, and his feast is still kept in September.',
        'It is wrong by four thousand years, and it is a very good look at the evidence.',
      ],
      claims: ['cornely', 'ancestors'],
    },
    {
      id: 'compass', title: 'Do they point at anything?', eye: [-120, 190, 265], look: [30, 0, -8], when: { hour: 16.2 },
      text: [
        'From up here the field looks like the needle of a compass. So we have drawn the dial: fourteen posts where the Sun and Moon rise and set at the ends of their swings, as they did in 4600 BC. Orange for the Sun, blue for the Moon.',
        'Turn the whole field and see what it hits. Then change how close a hit has to be. With a loose rule nearly any road, hedge or runway is an observatory.',
        'People often say that Kermario follows the midsummer sunrise. The line we measured from the satellite picture misses it by about five degrees, ten widths of the Sun.',
      ],
      claims: ['solstice', 'triangles'],
    },
    {
      id: 'tremor', title: 'A thousand needles', eye: R(20, 0, 1.5), look: R(50, 1, 1), when: { hour: 9.6 }, stay: true,
      text: [
        'Pierre Méreaux came with instruments. This part of Brittany trembles more than most of France, he argued. And what is a tall stone on a narrow foot? It is a needle that shakes when the ground does.',
        'So here is his idea at full size: a field of a thousand needles, to feel an earthquake come and to see which way it runs.',
        'In 2022 physicists did measure the ground here. The stones have a note of their own, between 25 and 50 shakes a second, and the soil about 20.',
      ],
      claims: ['quake', 'resonance', 'energy'],
    },
    {
      id: 'jade', title: 'Green stone from the Alps', eye: [-420.65, 1.09, 967.4], look: [-421, 1.0, 967], when: { hour: 17.1, day: 40 }, stay: true,
      text: [
        'You are on top of a mound 125 metres long, in view of the sea. Inside it lay a tomb with axes in it, some too thin and too fine ever to touch a tree.',
        'The rock is jade. It was quarried high on Mont Viso, in the Italian Alps, about 800 kilometres from here. With them lay beads of green variscite, which came up from Spain or Portugal.',
        'When the axes got here, the people of the Gulf ground them again into a shape of their own. Drag the slider to do their work.',
      ],
      claims: ['jade', 'michel', 'pairs'],
    },
    {
      id: 'gulf', title: 'A valley, not a sea', eye: [11300, 760, 5500], look: [10250, 0, 2500], when: { hour: 15.5, day: 80, year: 2026 },
      text: [
        'This is the Gulf of Morbihan: a sheet of water full of islands, where the tide races through the narrows. The lights stand over the monuments.',
        'Now turn back the sea. Go slowly. The islands reach out to one another, join hands and turn into hills. A river runs where the ferries go.',
        'This is the country the builders knew. Half of it is under water now, and some of their stones with it.',
      ],
      claims: ['sea', 'drowned', 'ys'],
    },
    {
      id: 'lannic', title: 'The ring that drowned', eye: L(20, 52, 120), look: L(4, 0, 40), when: { hour: 15.8, day: 80, year: 2026 },
      text: [
        'Er Lannic is a scrap of an island with a ring of stones on it. There is a second ring too. It touches the first, and it goes down into the sea.',
        'Nobody builds a stone circle under water. Turn back the sea and watch the shore walk away from it.',
        'This is one of the best measures we have of how far the water has come up.',
      ],
      claims: ['lannic', 'drowned'],
    },
    {
      id: 'giant', title: 'The largest stone they ever stood up', eye: S(4.6, 2.3, 17.5), look: S(5.6, 1.1, 1), when: { hour: 15.2 },
      text: [
        'Four pieces of one stone, lying where they fell at Locmariaquer. Together they are 20.6 metres long, and weigh something like 300 tonnes.',
        'The rock is not from here. It came from about ten kilometres away, across what is now water and was then a river valley. No wheel, no ox team that we know of, no metal.',
        'It stood at the end of a line of eighteen others. Then, before 4000 BC or so, they all came down.',
      ],
      claims: ['great', 'broke'],
    },
    {
      id: 'moon', title: 'Five kilometres from the Moon', eye: [mx, 1.7, mz], look: [STONE.x, 11, STONE.z], when: { hour: 7.05, day: 276, year: -4699 }, stay: true,
      text: [
        'You are looking through a spyglass from a headland 5.2 kilometres away. The splinter in the middle is the great stone, whole again. The Moon is setting behind it.',
        'Alexander Thom was an engineer, and he saw what a stone like that could do. It is a gunsight. Every night the Moon sets in a new spot. Walk along the shore until it goes down behind the stone, and drive in a stake.',
        'One night late is 140 metres along the shore. With a sight that long, he said, you could catch the smallest wobble of the Moon, and warn of eclipses.',
      ],
      claims: ['thom'],
    },
    {
      id: 'island', title: 'The island in the current', eye: out(36, 7, 1.9), look: out(16, -1.8, 2.4), when: { hour: 10.4, day: 45, year: 2026 },
      text: [
        'You land on Gavrinis from a small boat. The mound is fifty metres across, laid stone on stone without mortar, and there is one door in it, about as high as your chest.',
        'When it was built, around 4000 BC, there was no boat. You would have walked here over the fields. Try it: turn back the sea.',
        'At midwinter the rising Sun shines in at the door and down the passage.',
      ],
      claims: ['hill', 'winter'],
    },
    {
      id: 'passage', title: 'Every stone a fingerprint', eye: deep(7.2, 0.05, 1.22), look: deep(12, -0.1, 0.95), when: { hour: 10 }, stay: true,
      text: [
        'Fourteen metres of passage, and you have to stoop. Twenty-nine great slabs line it, and twenty-three are carved from top to bottom.',
        'Arch within arch within arch. Your lamp moves, and the lines move with it. There is nothing else like it in the world.',
        'Then one day around 3000 BC the wooden front was burned, the door was blocked, and it was left in the dark.',
      ],
      claims: ['slabs', 'shut'],
    },
    {
      id: 'carve', title: 'What were they drawing?', eye: deep(IN - 0.1, 0.72, 1.12), look: deep(IN + 0.03, -1.2, 0.98), when: { hour: 10 }, stay: true,
      text: [
        'Take the lines away and put them back in, from the heart of each arch outwards. The stone was picked away dot by dot, with another stone.',
        'So what is it? Waves on the shore, say some. Others see boats, or hair, or ploughed land. The axes are plain enough, and so are the snakes along the foot of some slabs. On the back of the roof slab there are horned beasts.',
        'And one big sign at the Gulf, long taken for an axe, has a square head, a small eye and a spout. Look again: is it a sperm whale?',
      ],
      claims: ['whale', 'axes'],
    },
    {
      id: 'puzzle', title: 'One stone, three roofs', eye: S(28.4, 3.2, 25.5), look: S(27.2, 4.6, 2), when: { hour: 13.6 },
      text: [
        'In 1983 archaeologists cleared the top of the great roof slab at Gavrinis, a side that no visitor had ever seen. It was carved. There were horns on it, and the horns had no head.',
        'The head is four kilometres away, on the roof of another tomb, the Table des Marchand. Put the two slabs together and the picture runs on across the break.',
        'So before there were tombs like these there was a stele 14 metres tall, with beasts and axes on it. Somebody took it down, broke it, and made it into roofs. A third piece may lie over a third tomb. We have brought the tombs close together, so that you can do the puzzle.',
      ],
      claims: ['jigsaw', 'reuse', 'seafolk'],
    },
  ],
  claims: [
    { id: 'count', label: 'measured', text: 'The rows of Kermario hold 1,029 stones in ten lines. Around Carnac some 3,000 stones still stand.', why: 'You can walk along and count. Counts differ a little: the Ministry of Culture gives over 980 for the same field. Many more have been carted off over the centuries.', sources: [wiki, kermario] },
    { id: 'dates', label: 'measured', text: 'Rows at Le Plasker, part of the Carnac group, went up between about 4600 and 4300 BC.', why: 'Forty-nine radiocarbon dates from pits and hearths, published in 2025. The stones there are gone; it is their pits that are dated. The famous fields have not been dated as well, and some rows may be younger.', by: 'Audrey Blanchard, Bettina Schulz Paulsson and others', sources: [plasker, gu, drones] },
    { id: 'replanted', label: 'accepted', text: 'Many of the stones you see were put back up in the last 150 years, and some of those are in the wrong place.', why: 'Zacharie Le Rouzic and others raised fallen stones by the hundred. That matters to anybody who measures angles between them.', sources: [rouzic, wiki] },
    { id: 'cornely', label: 'against', text: 'The stones are a Roman legion, turned to stone by Saint Cornély.', why: 'The stones were some four thousand years old when the Romans came. As a story it has lasted better than most theories.', by: 'The people of Carnac', sources: [myths, wiki] },
    { id: 'ancestors', label: 'speculative', text: 'Each stone stands for a person: an ancestor, or a family that came to the feast and set up its own.', why: 'It would explain why there are so many, all different, and added row by row. But no names, bones or gifts have been found at the foot of each stone, and we found no study that tests it. The Ministry of Culture says there is little solid ground for any meaning.', sources: [menhirs, wiki] },
    { id: 'solstice', label: 'debated', text: 'The rows of Kermario were laid out along the midsummer sunrise.', why: 'It is often repeated. On our measured line they miss it by about five degrees, and the rows bend on the way. A looser aim, at the Sun’s side of the sky, cannot be ruled out.', sources: [vikidia, wiki] },
    { id: 'triangles', label: 'speculative', text: 'The fields were laid out with 3-4-5 triangles and other exact figures, by people who loved geometry.', why: 'Howard Crowhurst finds many such figures between the sites. With thousands of stones there are millions of triangles to choose from, and many stones have been moved. It needs a test against random fields, like the one above.', by: 'Howard Crowhurst', sources: [triangles] },
    { id: 'quake', label: 'speculative', text: 'The rows were made to feel earthquakes: a field of stone needles that rock when the ground does.', why: 'The place does tremble, and the stones do have a natural shake. But most are thick, low and set in a packed pit, so a weak tremor would leave no mark that people could read. No sign of such a use has been found.', by: 'Pierre Méreaux', sources: [mereaux, meta] },
    { id: 'resonance', label: 'measured', text: 'Standing stones near Carnac shake by themselves at 25 to 50 beats a second, and change how waves pass through the ground.', why: 'Four physicists recorded the faint noise in the soil beside the stones and worked it through with models. They do not claim that anybody planned it.', by: 'Brûlé, Ungureanu, Enoch and Guenneau', sources: [meta] },
    { id: 'energy', label: 'speculative', text: 'The stones mark or draw up a force in the earth, along lines that dowsers can feel.', why: 'Plenty of visitors report it. We found no published measurement that others have repeated, and blind tests of dowsers at Carnac would be easy to do. Until somebody does one, this is a feeling and not a finding.', sources: [odd] },
    { id: 'jade', label: 'measured', text: 'Axes of Alpine jade reached the Gulf of Morbihan by the middle of the fifth millennium BC, from quarries about 800 km away.', why: 'The rock can be matched to outcrops on Mont Viso in Italy, and the quarries are dated. How they came, hand to hand or with travellers, is not known.', by: 'Pierre Pétrequin and others', sources: [viso, jades] },
    { id: 'michel', label: 'measured', text: 'The Saint-Michel mound at Carnac covered a tomb with large jade axes and beads of variscite from Iberia, about 4500 BC.', why: 'Dug in 1862, when eleven large axes and more than twenty small ones came out. They were kept, and can be studied today.', sources: [michel, michelWiki] },
    { id: 'pairs', label: 'measured', text: 'At Petit Rohu, near Quiberon, two pairs of jade axes stood upright in what is now the sea bed, with their blades to the sky.', why: 'Holidaymakers found them on the beach in 2007 and archaeologists published the place. Rows of stones lie under the water not far off.', by: 'Serge Cassen and others', sources: [rohu] },
    { id: 'sea', label: 'measured', text: 'When the first great stones went up, the sea here stood some 6 to 8 metres lower, and most of the Gulf of Morbihan was dry land.', why: 'Mud, peat and drowned monuments along the coast tell the same story. Give or take a metre or two, as the studies differ.', sources: [shoreline, quaternaire, gulfToday] },
    { id: 'drowned', label: 'measured', text: 'Just over 1,500 stones set up by people lie under the sea off this coast, at 34 sites.', why: 'Archaeologists have mapped them between the rivers Étel and Pénerf. Some are whole rows that walk out from the beach.', by: 'Serge Cassen, Valentin Grimault and Christian Obeltz', sources: [drowned, quaternaire] },
    { id: 'ys', label: 'speculative', text: 'Breton tales of drowned lands, such as the city of Ys, remember the sea that took these fields.', why: 'The land did drown, and people were there to see it. But it went a few millimetres a year, and Ys is first written down in the Middle Ages or later, more than four thousand years on.', sources: [ys, shoreline] },
    { id: 'lannic', label: 'measured', text: 'Er Lannic has two rings of stones side by side. The southern one is under water, and so was built when the sea was at least five metres lower.', why: 'Its lowest stones stand below the lowest tides. About sixty stones are known. Zacharie Le Rouzic dug here in the 1920s and set fallen ones up again.', sources: [lannic, shoreline] },
    { id: 'great', label: 'measured', text: 'The Grand Menhir was a single stone 20.6 metres long, of a rock found about ten kilometres away.', why: 'Its four pieces fit, and the rock is a banded gneiss from across the Gulf. The weight is worked out from its size: 270, 280 and 330 tonnes are all in print. A raft has been suggested, but nobody has found one.', sources: [grand, loc] },
    { id: 'broke', label: 'debated', text: 'The Grand Menhir was pulled down on purpose, like the row of stones beside it.', why: 'Its neighbours were taken down and used again at about the same time. But an earthquake has been modelled that fits how the pieces lie, and others think of lightning, or a fall while it was being raised.', sources: [loc, grand] },
    { id: 'thom', label: 'speculative', text: 'The Grand Menhir was the foresight of a great observatory, watched from eight places as the Moon set or rose behind it.', why: 'The sums work, as you can see. But a researcher who went to check the watching places with two archaeologists came back with serious doubt, and from 5 km all round some old stone will always lie on a useful line.', by: 'Alexander Thom', sources: [thom, doubt] },
    { id: 'hill', label: 'accepted', text: 'Gavrinis was built on a hill joined to the mainland. The sea made it an island afterwards.', why: 'It follows from the sea level of the time. Dates for the building run from about 4200 to 3500 BC, so it depends a little on which you take.', sources: [gavrinis, shoreline] },
    { id: 'winter', label: 'accepted', text: 'The passage of Gavrinis looks towards the midwinter sunrise.', why: 'The direction is right, and the light gets nearly to the chamber. It is a loose fit compared with Newgrange, and we do not know that anybody was meant to be inside to see it.', sources: [gavrinis, inside] },
    { id: 'slabs', label: 'measured', text: 'Twenty-nine slabs stand along the walls of Gavrinis, and twenty-three of them are carved.', why: 'You can count them. Generations of archaeologists have drawn them, slab by slab.', sources: [gavrinis, inside] },
    { id: 'shut', label: 'measured', text: 'Gavrinis was closed around 3000 BC, after a timber building at its front had burned.', why: 'It comes from the dig that Charles-Tanguy Le Roux led there between 1979 and 1984. Dates like this are good to a century or two.', by: 'Charles-Tanguy Le Roux', sources: [gavrinis] },
    { id: 'whale', label: 'debated', text: 'One of the great signs of the Gulf, long called an axe, is a sperm whale.', why: 'Whales do come ashore here, and the outline has the blunt head and the spout. Others still see an axe or a plough, and Serge Cassen now argues for a giant squid in another sign.', by: 'Serge Cassen and others', sources: [signs, gavrinis] },
    { id: 'axes', label: 'accepted', text: 'Some of the signs at Gavrinis are axe blades, of the same long kind as the jade ones.', why: 'The outlines match real axes from the mounds near by. What the nested arches show is open: water, fields, clothing and pure pattern have all been proposed.', sources: [reading, gavrinis] },
    { id: 'jigsaw', label: 'measured', text: 'The roof slabs of Gavrinis and of the Table des Marchand are two pieces of one carved stone, about 14 metres long.', why: 'The break fits, and so do the horned animal and the lines cut across it. Charles-Tanguy Le Roux showed it in the 1980s. That Er Grah holds the third piece is likely, but not sure.', by: 'Charles-Tanguy Le Roux', sources: [bigStele, gavrinis, loc] },
    { id: 'reuse', label: 'accepted', text: 'Around 4000 BC people here took down great standing stones and built them into tombs.', why: 'Pieces turn up in several tombs. Was it a revolt against old gods, thrift, or a way to keep an old power close? The stones do not say.', sources: [recycling, bigStele] },
    { id: 'seafolk', label: 'debated', text: 'Building with great stones began once, here in north-west France, and travelled by sea to Spain, Britain, Scandinavia and the Mediterranean.', why: 'It rests on 2,410 radiocarbon dates, and the earliest ones and the coastal pattern do point this way. Others think that several coasts hit on it separately. No boat from the time has been found here.', by: 'Bettina Schulz Paulsson', sources: [pnas] },
    { id: 'shop', label: 'debated', text: 'Thirty-nine old standing stones at Carnac were cleared for a hardware store in 2023.', why: 'A local researcher said so, from a date of about 5400 BC near by. The regional heritage office said the finds were uncertain and not of the great kind. The shop had its permit, and its owners said they were sorry. No dig was done, so nobody can now be sure.', by: 'Christian Obeltz', sources: [connexion, reporterre] },
  ],
  idea: {
    title: 'The observatory of the Moon', by: 'Alexander Thom',
    text: [
      'Alexander Thom was a professor of engineering at Oxford who spent his summers measuring stones. In the 1970s he surveyed Carnac. He asked an engineer’s question about the Grand Menhir: what is the use of a stone 20 metres high?',
      'His answer is beautiful. A stone that tall can be seen all round the bay. Stand far enough off, and it becomes the finest pointer in the ancient world. From eight places, he wrote, the Moon would rise or set behind it at the ends of its long swing, which takes 18.6 years to come round.',
      'Now think of the nights. The Moon stops at its farthest point for an instant, and that instant is hardly ever the moment it sets. So you would miss it, and have to work out by how much. For that you need stakes in the ground, and a way of doing sums. Thom thought the smaller fields of stones, laid out like fans, were the sums: graph paper in granite.',
      'With all this you could see the small shiver in the Moon’s path that comes round every 173 days, and that shiver tells you when eclipses can happen. If he was right, people here were doing exact science while the sea was still six metres down.',
      'The trouble is on the ground. When the watching places were checked, too many were doubtful, or natural, or from another time. The great stone may not have stood for long, either. But the question he asked has not gone away: why so tall?',
    ],
    claims: ['thom', 'great', 'broke'],
  },
  settle: [
    'Dig a few of the stone pits in the famous fields of Ménec and Kermario, and date them as well as Le Plasker has been dated. Were the rows built in a season, or a stone at a time over five hundred years?',
    'Survey the sea bed of the Gulf as closely as the land. If rows and rings go on down there, they will be in the places where people first put them, and nobody has straightened them since.',
    'Look for wear, post holes and hearths at Thom’s eight watching places. If people stood there on winter nights for a century, they left something.',
    'Find the third piece of the great stele, and see if the carving runs on.',
  ],
  rebuilt: 'The land is measured from space, with houses, roads and trees smoothed away. The rows of Kermario keep their published count, length and fall in height, but where each single stone stands is ours, and so is the shape of each stone. No free survey of the Gulf’s bed exists, so we guessed its depths from the colour of the water in satellite pictures, held them to the published greatest depth, and shaped the ground between the islands by hand to meet the published dates. Sea levels are good to a metre or two. The sizes of the rings at Er Lannic, the way each piece of the Grand Menhir lies, the boats, the clothes, the heath in flower and the Roman soldiers are our own. Inside Gavrinis the measurements are published ones, but the pattern on each slab is drawn by us in the style of the real ones, and is no copy. Which six slabs are plain, how the slabs stand, the outline of the jade axe and the smooth shapes of the two islands are ours as well. The great stele follows a museum drawing by eye. Its three tombs are drawn small and side by side; they are kilometres apart. The headland where you watch the Moon was picked by us to fit the sum, and we have not checked it against Thom’s own list.',
};
export default place;
