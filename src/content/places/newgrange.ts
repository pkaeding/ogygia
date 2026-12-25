import { onPlan } from '../../core/newgrange';
import type { Place, V3 } from '../types';

/** A point in the tomb: metres in from the slit, metres to the right, metres above the ground at the door. */
const T = (s: number, t: number, y: number): V3 => { const [x, z] = onPlan(s, t); return [x, y, z]; };

const wiki = { title: 'Newgrange', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Newgrange' };
const about = { title: 'Description of Newgrange', by: 'newgrange.com', url: 'https://www.newgrange.com/description.htm' };
const plans = { title: 'Newgrange Plans by Michael J. O’Kelly', by: 'newgrange.com', url: 'https://www.newgrange.com/newgrange-plans.htm' };
const roofbox = { title: 'The Roof-Box at Newgrange', by: 'newgrange.com', url: 'https://www.newgrange.com/newgrange-roof-box.htm' };
const ray = { title: 'The winter solstice phenomenon at Newgrange, Ireland: accident or design?', by: 'T. P. Ray, Nature 337', url: 'https://ui.adsabs.harvard.edu/abs/1989Natur.337..343R/abstract', year: 1989 };
const patrick = { title: 'Midwinter sunrise at Newgrange', by: 'J. Patrick, Nature 249', url: 'https://www.nature.com/articles/249517a0', year: 1974 };
const ritual = { title: 'The Ritual Origins of the Roof-Box at Newgrange', by: 'Laura E. Freeman Marr', url: 'https://www.newgrange.com/pdf/newgrange-ritual-roofbox.pdf' };
const hensey = { title: 'Rediscovering the Winter Solstice Alignment at Newgrange, Ireland', by: 'Robert Hensey', url: 'https://academic.oup.com/edited-volume/40712/chapter/348457140', year: 2017 };
const dates = { title: 'Radiocarbon dates for the Newgrange passage grave, Co. Meath', by: 'Antiquity', url: 'https://cambridge.org/core/services/aop-cambridge-core/content/view/6785507F4897417849AAF1B9EB11FC7C/S0003598X00107690a.pdf/radiocarbon_dates_for_the_newgrange_passage_grave_co_meath.pdf' };
const platform = { title: 'Newgrange: A View from the Platform', by: 'about Gabriel Cooney’s paper, Antiquity 2006', url: 'https://www.newgrange.com/newgrange-view-from-the-platform.htm' };
const restored = { title: 'Restorations at Newgrange', by: 'Carrowkeel.com', url: 'https://www.carrowkeel.com/sites/boyne/newgrange2d.html' };
const quartz = { title: 'The source of the quartz at Newgrange', by: 'Tim Daw, Sarsen.org', url: 'https://www.sarsen.org/2025/02/the-source-of-quartz-at-newgrange.html', year: 2025 };
const clogher = { title: 'Clogherhead’s fascinating archaeological and geological secrets', by: 'Mythical Ireland', url: 'https://mythicalireland.com/blogs/news/clogherheads-fascinating-archaeological-and-geological-secrets' };
const history = { title: 'Newgrange', by: 'World History Encyclopedia', url: 'https://www.worldhistory.org/Newgrange/' };
const k1 = { title: 'Newgrange Kerbstone K1', by: 'newgrange.com', url: 'https://www.newgrange.com/kerbstone-k1.htm' };
const k1b = { title: 'Entrance Stone at Newgrange', by: 'Carrowkeel.com', url: 'https://www.carrowkeel.com/sites/boyne/newgrange4a.html' };
const stoneMad = { title: 'Stone Mad: Review of The Stars and the Stones', by: 'newgrange.com', url: 'https://www.newgrange.com/stonelight57.htm' };
const time = { title: 'The Stones of Time by Martin Brennan', by: 'Knowth.com', url: 'https://www.knowth.com/stones_of_time.htm' };
const centre = { title: 'Ireland was at the Centre of Megalithic Civilisation', by: 'newgrange.com', url: 'https://www.newgrange.com/stonelight40.htm' };
const ring = { title: 'Stone Circles', by: 'Monumental Ireland', url: 'https://monumentalireland.ie/stone-circles/' };
const mind = { title: 'Inside the Neolithic Mind', by: 'Wikipedia, on David Lewis-Williams and David Pearce', url: 'https://en.wikipedia.org/wiki/Inside_the_Neolithic_Mind' };
const entoptic = { title: 'Entoptic phenomena (archaeology)', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Entoptic_phenomena_(archaeology)' };
const fake = { title: 'Newgrange’s winter solstice is only 50 years old? No way, says OPW', by: 'TheJournal.ie', url: 'https://www.thejournal.ie/neolithic-showdown-3155424-Dec2016/', year: 2016 };
const raising = { title: 'Raising the Roof: Comments on the recent Newgrange ‘roof-box’ controversy', by: 'Shadows and Stone', url: 'https://blog.shadowsandstone.com/2016/12/27/raising-the-roof-comments-on-the-recent-newgrange-roofbox-controversy/', year: 2016 };
const museum = { title: 'The Winter solstice at Newgrange', by: 'National Museum of Ireland', url: 'https://www.museum.ie/en-ie/collections-research/irish-antiquities-division-collections/irish-antiquities-articles/the-winter-solstice-at-newgrange' };
const little = { title: 'Eschewing the little people, one archaeologist dismissed folklore about Newgrange, folklore that later proved true', by: 'Mythical Ireland', url: 'https://mythicalireland.blogspot.com/2017/07/eschewing-little-people-one.html', year: 2017 };
const carey = { title: 'Time, memory and the Boyne necropolis', by: 'John Carey, Proceedings of the Harvard Celtic Colloquium 10', url: 'https://bill.celt.dias.ie/vol4/displayObject.php?TreeID=4913' };
const insight = { title: 'Do the myths about Newgrange and the Boyne Valley mounds offer an insight into their function?', by: 'Mythical Ireland', url: 'https://mythicalireland.com/blogs/news/do-the-myths-about-newgrange-and-the-boyne-valley-mounds-offer-an-insight-into-their-function' };
const boann = { title: 'Boann', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Boann' };
const bresal = { title: 'Bresal Bó-Díbad', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Bresal_B%C3%B3-D%C3%ADbad' };
const metrical = { title: 'The Metrical Dindshenchas, volume 3', by: 'Mythical Ireland', url: 'https://mythicalireland.com/blogs/myths-legends/the-metrical-dindshenchas-volume-3' };
const cassidy = { title: 'A dynastic elite in monumental Neolithic society', by: 'Lara Cassidy and others, Nature 582', url: 'https://www.nature.com/articles/s41586-020-2378-6', year: 2020 };
const king = { title: 'The ‘king’ of Newgrange? A critical analysis of a Neolithic petrous fragment from the passage tomb chamber', by: 'Jessica Smyth, Neil Carlin and others, Antiquity 99', url: 'https://www.cambridge.org/core/journals/antiquity/article/king-of-newgrange-a-critical-analysis-of-a-neolithic-petrous-fragment-from-the-passage-tomb-chamber/B620E34459D3FC0012D83A35D07AFFCF', year: 2025 };
const kin = { title: 'Social and Genetic Relations in Neolithic Ireland: Re-evaluating Kinship', by: 'White Rose Research Online', url: 'https://eprints.whiterose.ac.uk/id/eprint/225172/1/social-and-genetic-relations-in-neolithic-ireland-re-evaluating-kinship.pdf', year: 2025 };
const interior = { title: 'Newgrange Interior Images: Passage and Chamber Art', by: 'Knowth.com', url: 'https://www.knowth.com/newgrange-interior.htm' };
const corbel = { title: 'The Corbelled Roof at Newgrange', by: 'newgrange.com', url: 'https://www.newgrange.com/newgrange-corbelled-roof.htm' };
const jahn = { title: 'Acoustical resonances of assorted ancient structures', by: 'R. G. Jahn, P. Devereux and M. Ibison, Journal of the Acoustical Society of America 99', url: 'https://ui.adsabs.harvard.edu/abs/1996ASAJ...99..649J/abstract', year: 1996 };
const brain = { title: 'Ancient Architectural Acoustic Resonance Patterns and Regional Brain Activity', by: 'Time and Mind 1', url: 'https://icrl.org/wp-content/uploads/2020/02/Brain-Activity-And-Acoustic-Resonance.pdf', year: 2008 };
const rhythm = { title: 'The Acoustics Don’t Work. But the Rhythm Does.', by: 'Deep Time Lab', url: 'https://deeptimelab.substack.com/p/the-acoustics-dont-work-but-the-rhythm' };
const sunsets = { title: 'Dowth Winter Sunsets', by: 'Knowth.com, on Anne-Marie Moroney’s work', url: 'https://knowth.com/dowth-sunsets.htm' };
const vallancey = { title: 'Vallancey: The Collectanea 4 and 5 and Conclusion', by: 'Roaringwater Journal', url: 'https://roaringwaterjournal.com/2024/12/08/vallancey-the-collectanea-4-and-5-and-conclusion/', year: 2024 };
const atlantis = { title: 'The Surprising Location of Atlantis', by: 'F. Cameron Lister', url: 'https://medium.com/@fcameronlister/the-surprising-location-of-atlantis-aa75937356e2' };
const drifted = { title: 'Discover How Newgrange’s 5,000-Year-Old Tomb Captures Winter Solstice Sunlight', by: 'Yahoo Travel, on Frank Prendergast’s work', url: 'https://travel.yahoo.com/guides/articles/discover-newgranges-5-000-old-104500175.html' };

const place: Place = {
  id: 'newgrange', name: 'Newgrange', where: 'Boyne valley, Ireland', lat: 53.6947, lon: -6.4755, people: 'Farmers of Neolithic Ireland', from: -3199, to: -2499,
  hook: 'At midwinter, for seventeen minutes, a blade of sunlight crosses the dark at the heart of this hill. The appointment was made five thousand years ago.',
  question: 'Who did they build it for, if the only people inside were the dead?',
  when: { hour: 9.3, day: 276, year: -3199 }, threads: ['sky-watchers', 'underground'],
  stops: [
    {
      id: 'front', title: 'The white wall', eye: T(-31, -15, 3), look: T(0, -1, 3), when: { hour: 9.9 },
      text: [
        'Five thousand years ago somebody built a hill. It is 85 metres across and 13 high, ringed with 97 great stones, and it holds one narrow passage and one small room.',
        'It was some six hundred years old when the pyramids of Giza went up.',
        'The white is quartz, carried from mountains to the south. In winter light you can see it from across the valley. Whether it ever stood up like this is another matter. Lay it down and see.',
      ],
      claims: ['size', 'age', 'tonnes', 'white-wall', 'quartz'],
    },
    {
      id: 'entrance-stone', title: 'The stone in the way', eye: T(-8.2, -0.7, 1.5), look: T(-3.6, 0.1, 0.95), when: { hour: 9.6 },
      text: [
        'You cannot walk straight in. This lies across the door: three metres of hard grey rock, covered with spirals, lozenges and lines, all pecked out with stone on stone.',
        'Nobody can read it. That has never stopped anyone. Pick a reading and see how well it fits, then pick another.',
        'Now look up, over the door. There is a second opening, a stone box about the size of a kitchen cupboard. It has no use that anyone could think of, until one winter morning in 1967.',
      ],
      claims: ['entrance', 'map', 'sundials', 'trance'],
    },
    {
      id: 'slice', title: 'How the trick works', eye: T(12.3, -24, 3.6), look: T(12.3, 0, 3.6), when: { hour: 9.2 },
      text: [
        'Here the mound is cut in two. Follow the floor. It climbs two metres from the door to the chamber, so the room inside is level with that box over the door.',
        'The door can never light the room. The box can, when the Sun is low enough and in just the right place on the hill across the river.',
        'So the builders needed the hill, the slope, the length and the angle all to agree. Slide the morning along and watch the line of light.',
      ],
      claims: ['climb', 'on-purpose', 'longer', 'modern-fake'],
    },
    {
      id: 'dawn', title: 'Seventeen minutes', eye: T(15.15, -0.05, 3.95), look: T(18.75, 0.02, 2.5), stay: true,
      text: [
        'It is midwinter, 3200 BC. You are 24 metres inside a hill, and it is dark. The longest night of the year is behind you. You cannot see your hand.',
        'Then a thread of light lies down on the floor.',
        'It starts deep in, near the back stone. It widens to a band, swings to the right, and draws back towards the door. The whole room glows from it. Then it goes, and will not come again until next midwinter.',
        'Michael O’Kelly sat here on 21 December 1967, and saw it. As far as anyone can tell, he was the first in thousands of years.',
      ],
      claims: ['first-light', 'at-sunrise', 'leaning', 'tilt', 'folklore'],
    },
    {
      id: 'sun', title: 'Look up the beam', eye: T(20.1, -0.03, 2.5), look: T(16, 0.02, 2.62), stay: true,
      text: [
        'Lie on the floor where the light falls, and look back along it. At the far end, small as a coin, is the Sun.',
        'Old Irish stories say this house belonged to the Dagda, the good god. He slept here with Boann, who is the river. To hide it he made the Sun stand still for nine months, and their son was carried and born in a single day.',
        'Those stories were written down by monks, some four thousand years after this passage was built. At midwinter the Sun does seem to stand still. The Irish word for the solstice means just that. Coincidence?',
      ],
      claims: ['dagda', 'dowth-tale', 'memory'],
    },
    {
      id: 'triple', title: 'Three spirals', eye: T(20.55, -0.18, 3.62), look: T(20.72, 0.77, 3.52), stay: true,
      text: [
        'This is on a side wall of the innermost recess, about 30 centimetres across. You may have seen it on jewellery and pub signs. It comes from this hill: here, and on the stone outside the door.',
        'Move the lamp. The lines are shallow, and they come and go with the light.',
        'In the recess on your right as you walk in, the richest of the three, lay a piece of a man’s skull. In 2020 his DNA was read. His parents were brother and sister, or parent and child.',
      ],
      claims: ['spiral', 'incest', 'god-king', 'not-king', 'tale-dna'],
    },
    {
      id: 'vault', title: 'A roof with no arch', eye: T(16.9, -0.5, 3.3), look: T(18.6, 0.3, 6.2), stay: true,
      text: [
        'Look up. Rings of slabs, each reaching a little farther in than the one below, close under a single stone nearly six metres above the floor. No mortar. It has stood for five thousand years.',
        'On the passage roof the builders cut grooves to carry off the rain, and packed the joints with sea sand and burnt soil.',
        'Now hum, low down, and slide until the stones answer.',
      ],
      claims: ['roof', 'caulked', 'resonance', 'sound-meant'],
    },
    {
      id: 'valley', title: 'The bend in the river', eye: [112, 34, -6], look: [-30, -9, 22], when: { hour: 10 },
      text: [
        'The Boyne wraps three sides of this ridge. On it stand three giant mounds: Newgrange here, Knowth to the north-west, Dowth to the north-east.',
        'On the shortest day Newgrange takes the Sun as it rises. A few hours later Dowth takes it as it sets.',
        'People have given this place to Danes, Phoenicians, Egyptians and Atlantis. The people who farmed this ground needed no help to notice when winter turned.',
      ],
      claims: ['kerb-river', 'dowth-sunset', 'moon', 'egypt', 'atlantis'],
    },
  ],
  claims: [
    { id: 'size', label: 'measured', text: 'The mound is about 85 metres across and 13 metres high, with 97 stones round its foot. The passage is about 19 metres long.', why: 'Measured, though books differ by a metre or two because the mound is not a true circle.', sources: [about, plans, wiki] },
    { id: 'age', label: 'accepted', text: 'Newgrange was built around 3200 BC, some six hundred years before the Great Pyramid.', why: 'Two carbon dates come from burnt soil packed into the passage roof while it was being built. They could only go in then, so they date the building well.', sources: [dates, wiki] },
    { id: 'tonnes', label: 'accepted', text: 'The mound holds about 200,000 tonnes of stone.', why: 'It is Michael O’Kelly’s estimate from his digging, not a weighing.', by: 'Michael O’Kelly', sources: [history] },
    { id: 'white-wall', label: 'debated', text: 'The quartz once stood as a steep white wall, three metres high.', why: 'O’Kelly worked it out from how the stones had fallen, and rebuilt it with concrete behind. Others say that no loose wall so steep could stand, and that the quartz was laid on the ground as a platform.', by: 'Michael O’Kelly; against him Flemming Kaul, Palle Eriksen, Gabriel Cooney', sources: [platform, restored] },
    { id: 'quartz', label: 'accepted', text: 'The quartz came from the Wicklow Mountains, about 70 kilometres south, and the grey cobbles from the Mournes or nearby shores to the north.', why: 'The rock types match. Rockabill, an island off Skerries, has lately been put forward for the quartz instead. Either way, somebody carried it here by choice.', sources: [quartz, platform] },
    { id: 'entrance', label: 'accepted', text: 'The entrance stone is about 3 metres long and 1.2 high, and weighs about five tonnes.', why: 'The size is measured. The weight is worked out from it.', sources: [wiki, k1] },
    { id: 'map', label: 'speculative', text: 'The entrance stone is a map: three spirals for the three great mounds, and wavy lines below for the Boyne.', why: 'It fits, and it is easy to like. It would be one of the oldest maps anywhere. But spirals and waves turn up on stones with no three mounds and no river, and there is no key.', sources: [k1b, k1] },
    { id: 'sundials', label: 'speculative', text: 'Many carved kerbstones are sundials and calendars. On midwinter morning, shadows of the standing stones fall on chosen carvings.', why: 'The shadows are real and people have followed them. The trouble is the date: the standing stones are thought to be a few centuries younger than the carvings. Claire O’Kelly, who recorded the art here, found errors in the book.', by: 'Martin Brennan', sources: [time, stoneMad, ring] },
    { id: 'trance', label: 'debated', text: 'The spirals, lozenges and zigzags are shapes that people saw in trance, and the dark passage helped to bring it on.', why: 'The nervous system does make such shapes. Jeremy Dronfield tested Irish tomb art against them and found a match. Critics answer that simple shapes are simple shapes, and that no single key opens every tomb.', by: 'David Lewis-Williams and David Pearce; Jeremy Dronfield', sources: [mind, entoptic] },
    { id: 'climb', label: 'measured', text: 'The floor of the chamber is about two metres above the floor at the door, and about 15 centimetres below the opening of the roof-box.', why: 'From O’Kelly’s plans and Jon Patrick’s survey. The room and the box are almost level, which is why low sunlight can cross from one to the other.', sources: [about, ritual, patrick] },
    { id: 'on-purpose', label: 'accepted', text: 'The roof-box was built to let in the midwinter Sun.', why: 'Tom Ray showed that when it was new, first light came in at the very moment of sunrise and cut the chamber in two. The aim is good, and the box has no other known use. A few doubt how exact it was meant to be.', by: 'Tom Ray', sources: [ray, patrick] },
    { id: 'longer', label: 'speculative', text: 'An earlier, shorter passage caught the sunrise through its door. When the mound grew, the roof-box was invented to save the effect.', why: 'It would explain why the box is such an odd idea. It rests on reading the building stages of the mound.', by: 'Robert Hensey', sources: [hensey, museum] },
    { id: 'modern-fake', label: 'against', text: 'The roof-box was made up during the rebuilding of the 1960s.', why: 'Michael Gibbons said it had not a shred of authenticity. It was taken apart and put back, that is true. But photographs from 1935 and 1954 show it in place, and the excavation archive holds a plan of it.', by: 'Michael Gibbons', sources: [fake, raising] },
    { id: 'first-light', label: 'measured', text: 'In 1967 the Sun showed at 8.54. At 8.58 the first light crossed the chamber floor. It widened to a band 17 centimetres across, and at 9.15 it was gone.', why: 'Michael O’Kelly timed it from inside. Every clear midwinter since has been the same. Our model, built from the plan and the sky, gives 4¾ minutes after sunrise, and 17 minutes of light.', by: 'Michael O’Kelly', sources: [ritual, roofbox] },
    { id: 'at-sunrise', label: 'accepted', text: 'When Newgrange was new, the light came in exactly at sunrise and reached the back stone.', why: 'Tom Ray worked it out from a survey. In our model it only just touches the foot of the back stone, and that turns on a centimetre or two in the height of the slit.', by: 'Tom Ray', sources: [ray] },
    { id: 'leaning', label: 'accepted', text: 'The band was once about 40 centimetres wide, more than twice what it is now.', why: 'Some passage stones have leaned inwards and pinch the light. The first width is Jon Patrick’s estimate.', by: 'Jon Patrick', sources: [ritual, patrick] },
    { id: 'tilt', label: 'measured', text: 'Since 3200 BC the midwinter sunrise has moved along the horizon by about two widths of the Sun.', why: 'The Earth’s axis is slightly more upright now. The number comes from the motions of the planets, and our own sum gives 2.4 widths.', sources: [drifted, ray] },
    { id: 'folklore', label: 'debated', text: 'Local people already said that the Sun lit the tomb at midwinter, before anyone had checked.', why: 'O’Kelly was told so, and it is why he went to look. It had been written off as muddle with Stonehenge. What nobody can say is how old the saying was, or if somebody had once simply seen it.', sources: [museum, little] },
    { id: 'dagda', label: 'speculative', text: 'The tale of the Dagda holding the Sun still at Newgrange is a memory of the midwinter light.', why: 'The Sun enters the house of the river, and a child is born. It fits so well that it raises the hair. But the oldest copies are medieval, and Ireland changed its people and its language in between.', sources: [boann, insight, carey] },
    { id: 'dowth-tale', label: 'accepted', text: 'Next door, at Dowth, a tale says a king set the men of Ireland to build a tower to the sky. His sister stopped the Sun so that it could be done in a day, until he slept with her and darkness fell.', why: 'That is in the medieval lore of places, and gives Dowth its name, from the word for dark. That the tale exists is certain. How old it is, nobody knows.', sources: [bresal, metrical] },
    { id: 'memory', label: 'speculative', text: 'Both tales go back to the builders, by word of mouth, over some four thousand years.', why: 'John Carey pointed out that he knew no other Irish legends that tie sacred places to the bending of time. It is only these mounds, and these mounds do have to do with the Sun and time. No other proof exists.', by: 'John Carey', sources: [carey, insight] },
    { id: 'spiral', label: 'measured', text: 'The triple spiral is about 30 by 28 centimetres. It is far older than anything we call Celtic.', why: 'The size is measured. The three spirals on the entrance stone are its only close kin.', sources: [interior, wiki] },
    { id: 'incest', label: 'measured', text: 'A man whose skull fragment lay in this chamber was the child of a brother and sister, or of a parent and child.', why: 'It shows plainly in his DNA, where the two copies are nearly alike. Such unions are banned almost everywhere, except in a few royal families.', by: 'Lara Cassidy and others', sources: [cassidy] },
    { id: 'god-king', label: 'debated', text: 'Ireland was ruled by a dynasty that built the tombs, and whose kings, like the pharaohs, married their own sisters.', why: 'That was the first reading, helped by finding distant relatives of this man in tombs on the other side of the island.', by: 'Lara Cassidy and others', sources: [cassidy] },
    { id: 'not-king', label: 'debated', text: 'There was no king. One case of incest is one case, and we do not know when or how that bone reached the chamber.', why: 'Remains of only five people have been identified here, and the tomb stood open for centuries. The authors read the wider links as a loose network, not a line of rulers.', by: 'Jessica Smyth, Neil Carlin and others', sources: [king, kin] },
    { id: 'tale-dna', label: 'speculative', text: 'The Dowth tale, of a king who slept with his sister to start the Sun again, remembers something real.', why: 'The DNA team pointed it out themselves. An old name for Dowth can be read as Hill of Sin, or of Incest. One man and one story make a shiver, and do not yet make a proof.', by: 'Lara Cassidy and others', sources: [cassidy, metrical] },
    { id: 'roof', label: 'measured', text: 'The chamber roof is a dry stone vault nearly six metres high, closed by one slab. It is the builders’ own work.', why: 'The front was rebuilt in the 1970s. The vault was found standing.', sources: [corbel, plans] },
    { id: 'caulked', label: 'measured', text: 'The passage roof was made watertight with grooves cut in the slabs, and with sea sand and burnt soil in the joints.', why: 'Found in the digging. The sand matches the shore some 20 kilometres downriver.', sources: [dates] },
    { id: 'resonance', label: 'measured', text: 'The chamber rings at about 110 hertz, a low note that a deep voice can reach.', why: 'Robert Jahn and Paul Devereux tested six ancient chambers here and in Britain. All answered strongly between 95 and 120.', by: 'Robert Jahn, Paul Devereux and Michael Ibison', sources: [jahn, brain] },
    { id: 'sound-meant', label: 'speculative', text: 'The room was tuned, so that chanting would shake the body and shift the mind.', why: 'A small study found that sound near 110 hertz changed brain activity. But almost any stone room of this size rings somewhere near there. A tomb tuned on purpose looks the same as one that is simply that big.', by: 'Paul Devereux and others', sources: [brain, rhythm] },
    { id: 'kerb-river', label: 'accepted', text: 'The great slabs of the kerb and passage, more than 500 of them, came from the coast near Clogherhead, about 20 kilometres away.', why: 'It is the same rock. They may have come by sea and up the Boyne, slung under boats or rafts at high tide. That is a fair guess, and no boat has been found.', sources: [clogher, wiki] },
    { id: 'dowth-sunset', label: 'measured', text: 'At midwinter the setting Sun lights a chamber inside Dowth.', why: 'Anne-Marie Moroney has photographed it since 1997. The light comes in on many evenings from October to February, so it is a looser fit than Newgrange.', by: 'Anne-Marie Moroney', sources: [sunsets] },
    { id: 'moon', label: 'speculative', text: 'Every 19 years or so the Moon shines down the passage of Newgrange too.', why: 'The Moon does swing out past the Sun’s limits and back in cycles of 18.6 years, so it must sometimes cross the same patch of sky. Whether anybody built for it is another thing.', by: 'Martin Brennan', sources: [centre, time] },
    { id: 'egypt', label: 'against', text: 'Colonists from Egypt or the east built Newgrange as a cave of the Sun.', why: 'Charles Vallancey said so in the 1700s, and took the carvings for writing. He was laughed at for it. He was wrong about Egypt, whose pyramids are younger. But a cave of the Sun? He was nearer than those who laughed.', by: 'Charles Vallancey', sources: [vallancey, wiki] },
    { id: 'atlantis', label: 'against', text: 'Ireland was Atlantis, and Newgrange is what is left.', why: 'The case leans on likeness between names. The digging shows farmers with stone tools and pottery, building in a style shared along the Atlantic coast from Brittany. No drowned city is needed. It would not have been a better story.', by: 'F. Cameron Lister and others', sources: [atlantis, wiki] },
  ],
  idea: {
    title: 'Four thousand years of not forgetting', by: 'John Carey, and Lara Cassidy’s team',
    text: [
      'Take the stories seriously for a moment. A god lives in Newgrange. He stops the Sun there, and lies with the river, and a son is born in a day that lasts nine months.',
      'Next door a king builds a tower to heaven. His sister stops the Sun. They sleep together, the spell breaks, and darkness falls. The place is called Darkness still.',
      'Monks wrote these down. They could not have seen the light: the roof-box was buried. As far as we know, no one saw it until 1967. Yet of all the old mounds of Ireland, these are the two with tales about stopping the Sun, and these are the two that catch it at midwinter.',
      'Then in 2020 a laboratory reads the bones. The man in the chamber was a child of incest. That was in the story too.',
      'How long can people remember a thing they no longer understand? If the answer is four thousand years, then a great many old stories need reading again.',
    ],
    claims: ['dagda', 'dowth-tale', 'memory', 'incest', 'tale-dna', 'not-king'],
  },
  settle: [
    'Read DNA from the other bones of the Boyne tombs. If close kin turn up again and again, there was a royal line. If not, the king of Newgrange was one unlucky man.',
    'Search the medieval manuscripts for an earlier version of the Dagda’s tale, and other mounds for tales of stopped time. If every hill has one, the link to midwinter melts away.',
    'Dig a stretch of the kerb that nobody has touched, and see how the quartz lies.',
    'Survey the passage again to the millimetre, and work out where the stones stood before they leaned. That would fix the first light to the minute.',
  ],
  rebuilt: 'The land is measured, and the river is drawn in along its real course. We painted out greenhouses and ploughed fields, but the field edges are modern. In 3200 BC there was more wood. The size of the mound, the count of the kerb, and the length and rise of the passage follow the published plans. The mound’s exact outline, each single stone, the shape of the recesses, the bowls and the inner layers are ours. The standing stones are placed roughly, and may be younger than the mound. The carvings are our sketches, not copies. The light is worked out, not painted: each point asks how much of the Sun it can see through the slit, past two leaning stones, over a hill 51 minutes of arc high. We set the slit’s width, its exact bearing and the place of those two stones so that today’s light keeps O’Kelly’s times. The year 3200 BC then follows by itself. It looks brighter here than it would to a camera, as it does to eyes that have sat an hour in the dark. The rings of sound are a sketch.',
};
export default place;
