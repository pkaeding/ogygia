import { QUARRY, at } from '../../core/baalbek';
import type { Place, V3 } from '../types';

/** A point in the sanctuary: u towards the temple's front, v to its south side, and metres above the ground there. */
const S = (u: number, v: number, y: number): V3 => { const [x, z] = at(u, v); return [x, y, z]; };
/** A point in the quarry: p along the great stones, q uphill across them. */
const Q = (p: number, q: number, y: number): V3 => { const a = 38.5 * Math.PI / 180, s = Math.sin(a), c = Math.cos(a); return [QUARRY.x + p * s + q * c, y, QUARRY.z - p * c + q * s]; };

const adam = { title: 'À propos du trilithon de Baalbek: Le transport et la mise en œuvre des mégalithes', by: 'Jean-Pierre Adam, Syria 54', year: 1977 };
const heiser = { title: 'Transporting the Trilithon Stones of Baalbek: It’s About Applied Physics, Not Ancient Aliens', by: 'Michael Heiser, quoting Adam', url: 'https://drmsh.com/transporting-trilithon-stones-baalbek-applied-physics-ancient-aliens/' };
const check = { title: 'Did the Romans Really Move Baalbek’s Great Stones?', by: 'Ancient Origins', url: 'https://www.ancient-origins.net/news-history-archaeology/baalbek-romans-move-great-stones-00128374' };
const stones = { title: 'Baalbek Stones', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Baalbek_Stones' };
const jupiter = { title: 'Temple of Jupiter (Baalbek)', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Temple_of_Jupiter_(Baalbek)' };
const master = { title: '‘Master, look at the size of those stones! Look at the size of those buildings!’ Analogies in Construction Techniques Between the Temples at Heliopolis (Baalbek) and Jerusalem', by: 'Andreas Kropp and Daniel Lohmann, Levant 43', url: 'https://www.tandfonline.com/doi/abs/10.1179/007589111X12966443320819', year: 2011 };
const strides = { title: 'Giant Strides towards Monumentality: The Architecture of the Jupiter Sanctuary in Baalbek/Heliopolis', by: 'Daniel Lohmann, Bollettino di Archeologia', year: 2010 };
const sector = { title: 'The Megalithic Quarry of Baalbek: Sector III the Megaliths of Ḥajjar al-Ḥibla', by: 'Jeanine Abdul Massih', url: 'https://www.researchgate.net/publication/291042198_The_Megalithic_Quarry_of_Baalbek_Sector_III_the_Megaliths_of_Hajjar_al-Hibla', year: 2015 };
const boulder = { title: '“Biggest Boulder” Unearthed in Lebanon', by: 'Archaeology Magazine', url: 'https://archaeology.org/news/2014/12/02/141202-baalbek-biggest-boulder/', year: 2014 };
const wiki2014 = { title: 'Biggest ancient stone block in Baalbek/ancient Heliopolis', by: 'Archaeology Wiki', url: 'https://www.archaeology.wiki/blog/2014/11/24/biggest-ancient-stone-block-baalbekancient-heliopolis/', year: 2014 };
const kalayan = { title: 'The engraved drawing of the Trilithon and the related problems about the constructional history of Baalbek temples', by: 'Haroutune Kalayan, Bulletin du Musée de Beyrouth 22', url: 'https://zenon.dainst.org/Record/000492644/Details', year: 1969 };
const drafting = { title: 'Drafting and Designing', by: 'Daniel Lohmann', url: 'https://www.academia.edu/1154792/Drafting_and_Designing' };
const enigma = { title: 'The Baalbek Enigma', by: 'Marco Vigato, preprint', url: 'https://www.researchgate.net/publication/400602590_The_Baalbek_Enigma', year: 2026 };
const magli = { title: 'Archaeoastronomy and the chronology of the Temple of Jupiter at Baalbek', by: 'Giulio Magli', url: 'https://arxiv.org/abs/1606.05888', year: 2016 };
const magicians = { title: 'Magicians of the Gods', by: 'Graham Hancock', year: 2015 };
const colavito = { title: 'Magicians of the Gods Review', by: 'Jason Colavito', url: 'https://www.jasoncolavito.com/magicians-of-the-gods-review.html' };
const rocket = { title: 'Why Ancient Astronaut Theorists Think Gilgamesh Visited a Rocket Launch Pad at Baalbek', by: 'Jason Colavito', url: 'https://www.jasoncolavito.com/blog/why-ancient-astronaut-theorists-think-gilgamesh-visited-a-rocket-launch-pad-at-baalbek' };
const settled = { title: 'Die neolithische bis eisenzeitliche Besiedlung in Baalbek', by: 'German Archaeological Institute', url: 'https://www.dainst.org/forschung/projekte/noslug/5713' };
const nimrod = { title: 'Did Nimrod Build Baalbek? Ancient Astronaut Theorists and Gigantologists Both Think So', by: 'Jason Colavito, quoting Michel Alouf', url: 'https://www.jasoncolavito.com/blog/did-nimrod-build-baalbek-ancient-astronaut-theorists-and-gigantologists-both-think-so' };
const wilson = { title: 'Picturesque Palestine, Sinai and Egypt', by: 'Charles Wilson (editor)', url: 'https://digi.ub.uni-heidelberg.de/diglit/wilson1881bd1/0512', year: 1881 };
const twain = { title: 'The Innocents Abroad, chapter 43', by: 'Mark Twain', url: 'https://standardebooks.org/ebooks/mark-twain/the-innocents-abroad/text/chapter-43', year: 1869 };
const thunder = { title: 'Bronze Horseman', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Bronze_Horseman' };
const iso = { title: 'ISO 1181:2004, Fibre ropes, Manila and sisal, 3-, 4- and 8-strand ropes', by: 'International Organization for Standardization', url: 'https://www.iso.org/standard/36582.html', year: 2004 };
const bacchus = { title: 'Temple of Bacchus', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Temple_of_Bacchus' };

const place: Place = {
  id: 'baalbek', name: 'Baalbek', where: 'Lebanon', lat: 34.0069, lon: 36.2039, people: 'Phoenician and Roman Heliopolis', from: -15, to: 250,
  hook: 'Three stones of 800 tonnes each lie end to end in a wall, seven metres off the ground. A bigger one never left the quarry.',
  question: 'Who looked at a stone as heavy as 130 elephants and thought: yes, let us use that one?',
  when: { hour: 9.4, day: 350, year: 2020 }, threads: ['fitted-stones', 'sky-watchers'],
  stops: [
    {
      id: 'columns', title: 'Six left standing', eye: S(48, 45, 18.5), look: S(-1, 16, 12), when: { hour: 10.2 },
      text: [
        'Look up. Each column is 20 metres tall, about the height of a six-storey house, and it stands on a platform as high as another four.',
        'There were 54. This was the Temple of Jupiter at Heliopolis, the City of the Sun, and it had the tallest columns of any temple in the Greek and Roman world.',
        'They are the famous part. The strange part is round the back, holding things up.',
      ],
      claims: ['columns', 'aloft', 'ad60'],
    },
    {
      id: 'trilithon', title: 'The three stones', eye: S(-83, 33, 1.9), look: S(-50, 6, 12.6), when: { hour: 13.9 },
      text: [
        'Find the people. Now find the long pale stones above their heads. There are only three: 19.6, 19.3 and 19.1 metres long, more than four metres high, about 800 tonnes each.',
        'They rest on six blocks of some 350 tonnes, and those rest on ordinary masonry. The joints are so close that you have to hunt for them.',
        'Mark Twain came by in 1867. The best he could do was to picture three street cars end to end, and even then the stone was wider and taller.',
      ],
      claims: ['trilithon', 'street-cars', 'roman-wall', 'older-wall', 'giants'],
    },
    {
      id: 'drawing', title: 'A builder’s sketch', eye: S(-73, 38, 21), look: S(-49, 17, 11.5), when: { hour: 15 },
      text: [
        'Somebody drew on one of the giants. On the upper face of a stone in the great wall, fine lines set out a corner of the temple’s gable, close to full size.',
        'Masons did this to work out their cuts. A flat stone 19 metres long makes a fine drawing board.',
        'So the stones were lying here, faces bare, before the roof went on. How long before? The drawing does not say. Lift it into place and see what it was for.',
      ],
      claims: ['sketch', 'sketch-date'],
    },
    {
      id: 'capstans', title: 'Heave', eye: [-184, 7, 100], look: [-169, 4.6, 134], when: { hour: 15 },
      text: [
        'A capstan is a drum with bars. Walk round it and the rope winds in, eight times stronger than you push. Run the rope four times through pulleys and it is 32 times.',
        'In 1977 the architect Jean-Pierre Adam worked out that six of them, with 24 people each, could draw an 800 tonne stone along on rollers. That is 144 people: a village, not a nation.',
        'Try it. Take away a capstan. Swap the rollers for greased beams. Then use thin rope, and stand well back.',
      ],
      claims: ['adam', 'rope', 'thunder'],
    },
    {
      id: 'quarry', title: 'The Stone of the Pregnant Woman', eye: Q(-24, -17, 4.6), look: Q(2, 4, 1.4), when: { hour: 15.4 },
      text: [
        'The quarry is about 800 metres from the temple, and a little higher. One block still lies there at a slant, as if somebody had only gone for more rope: some 20 metres long and 1,000 tonnes.',
        'Its name is Hajar al-Hibla, the Stone of the Pregnant Woman. A second, to the right, was found in the 1990s, and is reckoned at 1,242 tonnes.',
        'Then in 2014 a team dug beside the first one.',
      ],
      claims: ['hibla', 'coins', 'second-course'],
    },
    {
      id: 'giant', title: 'Under it, a bigger one', eye: Q(-18, -30, 14), look: Q(3, 9, 1), when: { hour: 15 },
      text: [
        'Jeanine Abdul Massih and her German and Lebanese colleagues found this: 19.6 metres long, 6 wide, at least 5.5 high. About 1,650 tonnes, and the largest block known from the ancient world.',
        'It has a flaw at one corner. That may be why it stayed.',
        'Numbers like this slide off the mind. So weigh it in something you can picture.',
      ],
      claims: ['third', 'flaw'],
    },
    {
      id: 'order', title: 'Which came first?', eye: S(-135, 88, 40), look: S(-2, 4, 4), when: { hour: 14.6 },
      text: [
        'Here is the whole argument in one picture. Both sides agree that Rome finished a temple here. They disagree about what Rome found.',
        'Daniel Lohmann, an architect who has studied it closely, puts the wall of giants late. It wraps round an older podium, and was never finished. Graham Hancock puts the wall first, by ten thousand years.',
        'Pick a storyteller, then slide from the first step to the last.',
      ],
      claims: ['mound', 'podium-one', 'hancock', 'drum', 'sitchin'],
    },
    {
      id: 'bacchus', title: 'The small temple', eye: S(88, 118, 3), look: S(28, 80, 13), when: { hour: 10.6 },
      text: [
        'This is the little one next door, the Temple of Bacchus. It is as big as the Parthenon, and among the best kept Roman temples anywhere.',
        'Beyond it is the snow on the Lebanon range. The cedars that Gilgamesh went to cut down grew on mountains like those.',
        'People have come here with questions for a very long time. The emperor Trajan is said to have tested the oracle by sending it a sealed letter with nothing written inside. A blank sheet came back.',
      ],
      claims: ['bacchus', 'oracle', 'pleiades'],
    },
  ],
  claims: [
    { id: 'columns', label: 'measured', text: 'The Temple of Jupiter had 54 columns about 19.9 metres tall. Six still stand, on the south side.', why: 'Ten across the ends and nineteen down each side, from the plan. The six can be measured. Others fell in the earthquakes of the 1700s.', sources: [jupiter] },
    { id: 'aloft', label: 'measured', text: 'The builders raised beam blocks of about 60 tonnes, and one corner block of over 100 tonnes, to 19 metres above the ground.', why: 'Worked out from the size of the blocks. Whoever moved the three stones below, somebody here could do remarkable things with ropes.', sources: [jupiter] },
    { id: 'ad60', label: 'accepted', text: 'The temple was nearly up to its column tops by AD 60.', why: 'A dated scribble was found on top of one of the column shafts. It dates the columns. It says nothing direct about the great wall.', sources: [jupiter, master] },
    { id: 'trilithon', label: 'measured', text: 'The three stones are 19.6, 19.3 and 19.1 metres long, 4.34 high and 3.65 deep, and weigh close to 800 tonnes each.', why: 'The faces are measured. The depth and so the weight are worked out, and some give 750 tonnes.', sources: [adam, check, stones] },
    { id: 'street-cars', label: 'accepted', text: 'Mark Twain measured the three stones against street cars: about three of them, end to end, for one stone.', why: 'It is in his travel book of 1869. He also admitted that he could not think how such blocks were ever hauled here. He has had plenty of company since.', by: 'Mark Twain', sources: [twain] },
    { id: 'roman-wall', label: 'accepted', text: 'The wall of giant stones was built in the early first century AD, round an older podium, and never finished.', why: 'Lohmann reads this from how the parts meet: the great wall wraps the temple’s podium and was planned with it. No carbon date from under the three stones has been published, as far as we could find.', by: 'Daniel Lohmann', sources: [strides, check] },
    { id: 'older-wall', label: 'speculative', text: 'The great stones were already ancient when Rome arrived, and the temple was built to use them.', why: 'The stones look more worn than those above, and nobody has dated them directly. But the quarry was busy around the time of Christ, the drawing on top is of the Roman temple, and no tools or rubbish of an earlier giant-builder have turned up.', by: 'Graham Hancock, Marco Vigato and others', sources: [magicians, enigma, sector] },
    { id: 'giants', label: 'against', text: 'Giants or spirits built it, for Cain, for Nimrod after the Flood, or for King Solomon.', why: 'These are the stories people here told, and they are good ones. In 1881 a writer found the Solomon story among every faith in the country. They tell us how the stones feel to stand beside. Bones of giants have not been found.', by: 'Local tradition', sources: [nimrod, wilson] },
    { id: 'sketch', label: 'measured', text: 'A drawing cut into the top of one of the three stones shows part of the temple’s gable, close to full size.', why: 'Haroutune Kalayan published it in 1969. It is badly worn, and Lohmann warns that its exact purpose is hard to be sure of.', sources: [kalayan, drafting, enigma] },
    { id: 'sketch-date', label: 'debated', text: 'The drawing shows that the great wall and the temple belong to one building campaign.', why: 'It shows that the stones were in reach, with bare tops, while the gable was being planned. Marco Vigato answers that a stone can be drawn on at any age. Both are right about that.', sources: [enigma, kalayan] },
    { id: 'adam', label: 'debated', text: 'Six capstans and 144 people could draw one of the three stones along on rollers.', why: 'Adam’s sum gives 78,336 kg of pull, a tenth of the weight. The tools are all in Vitruvius. But it is a sum: rollers crush and jam, pulleys lose force, and nobody has tried it with a stone of 800 tonnes. We know his figures from people who quote them.', by: 'Jean-Pierre Adam', sources: [adam, heiser, check] },
    { id: 'rope', label: 'measured', text: 'A new manila rope 48 mm thick holds at least 162 kilonewtons, about 16 tonnes, before it breaks.', why: 'The figure is from the standard for such ropes. We gave the ropes in our toy half the strength for their size, a guess at what hand-laid rope can take.', sources: [iso] },
    { id: 'thunder', label: 'accepted', text: 'People have moved a bigger stone by muscle alone: the Thunder Stone, 1,250 tonnes or more, for Peter the Great’s statue in St Petersburg around 1770.', why: 'About 400 people took nine months over 6 kilometres, on bronze balls in metal tracks. So it can be done. It is not proof of how Baalbek did it.', sources: [thunder] },
    { id: 'hibla', label: 'measured', text: 'The Stone of the Pregnant Woman is over 20 metres long, 4 wide and 4.3 high, and weighs about 1,000 tonnes.', why: 'Surveyed by a team from Linz in 1996. Part of it is buried, so the weight is worked out. The same team put the second stone at 1,242 tonnes.', sources: [stones] },
    { id: 'coins', label: 'accepted', text: 'The great stones were cut around the time of Christ.', why: 'Digging in the quarry gave two Roman coins and one carbon date, and Jeanine Abdul Massih moved the main work there to that time. That is good evidence for the quarry’s busiest years. It does not date each block by itself.', by: 'Jeanine Abdul Massih', sources: [sector] },
    { id: 'second-course', label: 'debated', text: 'The stones left in the quarry were meant for another layer, on top of the three.', why: 'Lohmann links them to a layer that was never laid. They are the right length. Nobody wrote the plan down.', by: 'Daniel Lohmann', sources: [enigma, stones] },
    { id: 'third', label: 'measured', text: 'The stone found in 2014 is 19.6 metres long, 6 wide and at least 5.5 high, and weighs about 1,650 tonnes.', why: 'Measured by the team that dug it out. The bottom was not reached, so it may be larger. Wikipedia gives about 1,500 tonnes in one place.', sources: [boulder, wiki2014] },
    { id: 'flaw', label: 'debated', text: 'The biggest stone was left behind because it would have cracked on the way.', why: 'The team saw poor stone at one corner. That is a fair reason to stop. So is running out of money, or of patience.', sources: [boulder, wiki2014] },
    { id: 'mound', label: 'measured', text: 'People lived on this spot from about 8000 BC, on a mound that now lies under the temple court.', why: 'The German Archaeological Institute reports layers from before pottery. They may not have stayed without a break. It is a real, very old beginning, and it comes with houses, not giant walls.', sources: [settled] },
    { id: 'podium-one', label: 'debated', text: 'The older podium under the temple was started in the time of Herod the Great, with help from his masons.', why: 'Its edged blocks look like those of the Temple Mount in Jerusalem, and Kropp and Lohmann date it by that likeness. Lohmann also reports walls beneath from before Rome, with no firm date.', by: 'Andreas Kropp and Daniel Lohmann', sources: [master, check] },
    { id: 'hancock', label: 'speculative', text: 'The great wall is 12,000 years old or more, a work of survivors of a lost civilisation.', why: 'Hancock grants that Romans could have moved the stones. His case rests on their wear and on how the parts meet. Lohmann, who wrote to him about it at length, reads the same joints the other way. A date from under the wall would decide it.', by: 'Graham Hancock', sources: [magicians, colavito] },
    { id: 'drum', label: 'debated', text: 'A piece of a column drum built into the lower part of the great wall shows that the wall is younger than some classical temple.', why: 'The piece is there. It is too small for the great columns. Giulio Magli thinks it may come from a temple of Herod’s time, or from a later Arab repair, in which case it tells us nothing.', by: 'Giulio Magli', sources: [magli] },
    { id: 'sitchin', label: 'against', text: 'Baalbek was the Landing Place, a pad for the rockets of the gods, and Gilgamesh came here to board one.', why: 'Zecharia Sitchin told it well in The Stairway to Heaven. The epic has a cedar forest and a great journey. It has no landing place and no rocket, and a Roman temple’s wall is an odd thing to launch from.', by: 'Zecharia Sitchin', sources: [rocket] },
    { id: 'bacchus', label: 'accepted', text: 'The Temple of Bacchus was 66 by 35 metres, with 42 columns about 19 metres high. Nineteen still stand.', why: 'Size and count are from surveys. Its name is a modern guess from the carvings of vines.', sources: [bacchus, { title: 'Baalbek: Temple of Bacchus plan', by: 'Athena Review', url: 'https://athenapub.com/aria1/_Baalbek/baalbek-tmpbacchus-plan.html' }] },
    { id: 'oracle', label: 'debated', text: 'Trajan then asked if he would come home from war. The god sent back a centurion’s staff, broken in pieces and wrapped in cloth. Trajan died on the campaign, and his bones went home.', why: 'Macrobius tells it, about three hundred years later. That Trajan died in the east in AD 117 is sure. A good story about an oracle often gets its ending afterwards.', by: 'Macrobius', sources: [{ title: 'Zeus: A Study in Ancient Religion, volume 1', by: 'Arthur Bernard Cook', url: 'https://digi.ub.uni-heidelberg.de/diglit/cook1914bd1/0635', year: 1914 }, { title: 'Jupiter Heliopolitanus', by: 'Livius', url: 'https://www.livius.org/articles/religion/jupiter-heliopolitanus/' }] },
    { id: 'pleiades', label: 'speculative', text: 'The temple was turned to face the Pleiades, the Seven Sisters, as they rose in Herod’s day.', why: 'Giulio Magli found that they came up in line with its axis at that time. He allows that it could be chance: with many bright stars and one building, something will often fit.', by: 'Giulio Magli', sources: [magli] },
  ],
  idea: {
    title: 'The wall was here first', by: 'Graham Hancock, with Marco Vigato’s newer case',
    text: [
      'Stand at the back of the temple and ask the question plainly. Rome was a practical power. It built whole cities from blocks that a crane could lift. Why, here and almost nowhere else, would it reach for 800?',
      'Look at the wear. The giant stones are pitted and rounded. The Roman work above is crisper. If they are of one age, why do they not look it?',
      'Then look at the join. The wall of giants makes a great U, open to the east. It does not carry the temple. It stands round it, like an old rampart round a new house.',
      'Now add that people were already living on this mound ten thousand years ago. On this view they had come to live beside something. Rome did what Rome did everywhere: it found a holy place, admired it, and put its own temple in the middle.',
      'It is a clean idea, and one trench could sink it or make it.',
    ],
    claims: ['older-wall', 'hancock', 'mound', 'coins', 'sketch-date'],
  },
  settle: [
    'Dig under the footing of the great wall, and carbon-date charcoal or bone sealed beneath it.',
    'Measure when sand grains under a great stone last saw daylight. The method, called luminescence dating, has worked on buried stones elsewhere, though limestone makes it hard.',
    'Measure the wear. Compare the giant stones with dated Roman blocks from the same quarry, facing the same weather.',
    'Try it. One block of concrete of 800 tonnes, six wooden capstans, 144 volunteers, and a great deal of rope.',
  ],
  rebuilt: 'The ground is measured, with the modern town painted out as fields. The snow is from March 2023. The plan, the number and height of the columns, and the sizes of the three stones and of the quarry blocks follow published figures. We guessed the heights of the court and platform to the nearest metre or so, the smaller masonry, the carving, the roofs, the court and the later wall. In the quarry the stones are true to size, but we set them closer together, and their tilt is by eye. The lines of the drawing are our sketch of a gable corner, not a copy. The capstans, the crew and the road are a reconstruction, and the toy leaves out the force lost in the pulleys. How Adam’s total splits between people, bars and pulleys there is our own guess, and so is the drag of greased and dry beams. Elephants at 6 tonnes, lorries at 44 and airliners at 575 are round figures.',
};
export default place;
