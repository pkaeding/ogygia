import { HALL, PLINTH } from '../../core/kailasa';
import type { Place } from '../types';

const britannica = { title: '1911 Encyclopædia Britannica/Ellora', by: 'Wikisource', url: 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Ellora', year: 1911 };
const blog = { title: 'Ellora', by: 'India That Was, giving the old description of the pit', url: 'https://www.indiathatwas.com/2012/12/ellora-cave-16-the-kailas-part-1/', year: 2012 };
const wiki = { title: 'Kailasa Temple, Ellora', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Kailasa_Temple,_Ellora' };
const culture = { title: 'Kailasa: The Majestic Temple of Ellora', by: 'Indian Culture, Government of India', url: 'https://indianculture.gov.in/stories/kailasa-majestic-temple-ellora' };
const imp = { title: 'Kailasanatha Temple', by: 'MAP Academy Encyclopedia of Art', url: 'https://imp-art.org/articles/kailasanatha-temple-ellora/' };
const million = { title: 'The Mystery of Kailasa: How Did the Ancients Remove Three million cubic Feet of Stone?', by: 'Curiosmos', url: 'https://curiosmos.com/the-mystery-of-kailasa-how-did-the-ancients-remove-three-million-cubic-feet-of-stone' };
const eighteen = { title: 'Did Kailasa Temple Really Take 18 Years to Carve?', by: 'Altbollywood', url: 'https://www.altbollywood.com/post/kailasa-temple-ellora-18-years-carved' };
const vanish = { title: 'The 400,000-Ton Basalt Mystery: Ellora’s Kailasa Temple Engineering', by: 'Altbollywood', url: 'https://www.altbollywood.com/post/the-400-000-ton-basalt-vanishing-act-the-top-down-math-behind-ellora-s-kailasa-temple' };
const mohan = { title: 'Kailasa Temple in Ellora Caves - Built with Alien Technology?', by: 'Praveen Mohan, by way of DocumentaryTube', url: 'https://www.documentarytube.com/videos/kailasa-temple-in-ellora-caves-built-with-alien-technology/' };
const nexus = { title: 'Prototype of Kailasa temple at Ellora Caves discovered!', by: 'Nexus Newsfeed', url: 'https://www.nexusnewsfeed.com/article/phenomenal-travel-videos/prototype-of-kailasa-temple-at-ellora-caves-discovered/' };
const tomb = { title: 'On the daily amount of excavation for the construction of the rock-cut tomb during the New Kingdom Period of Ancient Egypt', by: 'Takaharu Endo', url: 'https://www.academia.edu/68894570/On_the_daily_amount_of_excavation_for_the_construction_of_the_rock_cut_tomb_during_the_New_Kingdom_Period_of_Ancient_Egypt' };
const mortar = { title: 'An experimental approach to ground stone tool manufacture', by: 'Andrea Squitieri and David Eitam', url: 'https://epub.ub.uni-muenchen.de/32181/1/Squitieri_Eitam_2016_An_Experimental_Approach_to_Ground_Stone_Tool_Manufacture.pdf', year: 2016 };
const dense = { title: 'Mechanical Characterization of Compact Basalt by Using SHPB Device', by: 'Sunita Mishra, Tanusree Chakraborty and Vasant Matsagar', url: 'https://www.mdpi.com/2504-3900/2/8/383', year: 2018 };
const plates = { title: 'Indian Antiquary Vol 12', by: 'J. F. Fleet on the Baroda grant of Karka II', url: 'https://jainqq.org/pagetext/Indian_Antiquary_Vol_12/032504/180', year: 1883 };
const swarajya = { title: 'Kailāsanātha — The World’s Grandest Artistic Conception', by: 'Swarajya', url: 'https://swarajyamag.com/culture/kailsantha-the-worlds-grandest-artistic-conception' };
const lhi = { title: 'Ellora’s Kailasa Temple: Built from the Top', by: 'Live History India', url: 'https://livehistoryindia.com/story/amazing-india/ellora-kailasa-temple' };
const print = { title: 'What you don’t know about Aurangzeb’s tomb', by: 'Anirudh Kanisetti, ThePrint', url: 'https://theprint.in/opinion/what-you-dont-know-about-aurangzebs-tomb-shahuji-sufi-ellora-temples/2556603' };
const cosmo = { title: 'EGU2019-16307, an abstract on dating rock cuttings in northern Lebanon', by: 'European Geosciences Union', url: 'https://meetingorganizer.copernicus.org/EGU2019/EGU2019-16307.pdf', year: 2019 };
const manifest = { title: 'Manifestation of the Unmanifested: Shiva Sculptures of Kailash Temple, Ellora', by: 'Sahapedia', url: 'https://www.sahapedia.org/manifestation-unmanifested-shiva-sculptures-kailash-temple-ellora' };
const riddle = { title: 'A Riddle called Ellora', by: 'Deepak Kannal, Sahapedia', url: 'https://www.sahapedia.org/riddle-called-ellora' };
const organiser = { title: 'Exploring the Magnificent Kailasa Mandir: A gem of Maharashtra’s Ellora caves', by: 'Organiser', url: 'https://organiser.org/2024/08/18/251695/bharat/exploring-the-magnificent-kailasa-mandir-a-gem-of-maharashtras-ellora-caves/', year: 2024 };
const scroll = { title: 'Even the unfinished Buddhist, Hindu and Jain temple caves in Ellora have stories to tell', by: 'Scroll.in', url: 'https://scroll.in/article/1091640/even-the-unfinished-buddhist-hindu-and-jain-temple-caves-in-ellora-have-stories-to-tell' };
const smart = { title: 'The multireligious caves at Ellora', by: 'Smarthistory', url: 'https://smarthistory.org/ellora-caves' };
const unesco = { title: 'Ellora Caves', by: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/243/' };
const caves = { title: 'Ellora Caves', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Ellora_Caves' };
const demon = { title: 'Ravananugraha', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Ravananugraha' };
const meru = { title: 'Mount Meru', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Mount_Meru' };
const shikhara = { title: 'Temple: Hindu Temples', by: 'Encyclopedia.com', url: 'https://encyclopedia.com/environment/encyclopedias-almanacs-transcripts-and-maps/temple-hindu-temples' };
const older = { title: 'Is the Kailasa temple at Ellora far older than its eighth-century date?', by: 'Historical Christian Faith', url: 'https://historicalchristian.faith/doctrine/doctrines/primeval-evidence/arguments/kailasa-ellora-dating.html' };
const wisdom = { title: 'Wisdom Quarterly, Tuesday, May 28, 2024', by: 'quoting a post by Graham Hancock', url: 'https://wisdomquarterly.blogspot.com/2024/05/graham-hancock-on-buddhist-cave-temple.html', year: 2024 };
const guide = { title: 'Kailasa Temple, Ellora: Visitor Guide and Tickets', by: 'kailasatemple.com', url: 'https://kailasatemple.com/places/kailasa-temple/' };

const place: Place = {
  id: 'kailasa', name: 'The Kailasa', where: 'Ellora, India', lat: 20.0239, lon: 75.1792, people: 'The Rashtrakutas and their stonecutters', from: 756, to: 850,
  hook: 'Nobody built this temple. Somebody took away a mountain, from the top down, and stopped when only the temple was left.',
  question: 'How do you carve a building 30 metres tall when the first cut is the roof, and no mistake can ever be put back?',
  when: { hour: 10.5, day: 45, year: 2026 },
  stops: [
    {
      id: 'hill', title: 'A hill with a cord round it', eye: [-88, 15, 52], look: [-6, 11, 4], when: { hour: 16.3, day: 300, year: 756 },
      text: [
        'About the year 756. A long cliff of black lava runs north and south, and faces the evening. People have been cutting caves in it for some two hundred years: Hindu halls, it seems, then Buddhist ones, and now Hindu again.',
        'Today a few men are walking about on top with pegs and cord. They are marking out a pit 84 metres long and 47 wide.',
        'Look hard at that slope. Everything you are about to see is already in there: a tower, a gate, two tall pillars, a herd of elephants. All it needs is for the rest of the hill to go away.',
      ],
      claims: ['neighbours', 'king', 'older'],
    },
    {
      id: 'carve', title: 'Take away the mountain', eye: [49, 19, 40], look: [2, 3, -2], when: { hour: 14.6, day: 330, year: 770 },
      text: [
        'Pull the slider. Three great trenches go down first and leave an island of rock. Then the island is carved from its top: the tower, the roof of the hall, the court, and last the elephants.',
        'You have probably met the shocking sum: 400,000 tonnes in 18 years, so five tonnes an hour, day and night. Test it. Change the years and the pace, and watch the crowd grow or shrink.',
        'We were surprised twice. The whole hill that once filled this pit weighed less than 300,000 tonnes, by our model. And at the pace a leading scholar assumed, 18 years takes only a few hundred people.',
      ],
      claims: ['tonnes', 'four-hundred', 'eighteen', 'dhavalikar', 'iron-rate', 'stone-hammers', 'spoil'],
    },
    {
      id: 'rim', title: 'On the edge', eye: [42, 5.5, 27.5], look: [8, 6, -3], when: { hour: 13.1, day: 342 },
      text: [
        'Now stand where they began. The ground stops at your feet. The top of the tower is level with your eyes, and people down there are the size of a grain of rice.',
        'Why downwards? You never need a scaffold, because the hill is your scaffold. You stand on the next piece of work. And broken rock falls away from you.',
        'But the price is terrible. A builder who spoils a stone fetches another. Here the sculptor of the roof had to know, to a hand’s breadth, where a floor would be that lay under 20 metres of solid rock.',
      ],
      claims: ['size', 'trenches', 'no-mistakes', 'kokasa'],
    },
    {
      id: 'court', title: 'Down in the court', eye: [-35.5, 1.8, 18.2], look: [-14, 7.6, 2], when: { hour: 14.9, day: 40 },
      text: [
        'Walk in under the gate and the hill closes round you. The cliffs lean over, 30 metres of them at the far end. You are standing on the floor of a hole, and it feels like the foot of a mountain.',
        'An elephant as big as life waits here, with its trunk broken off. Behind it is a pillar more than 15 metres tall. Nobody ever lifted it. They walked down around it.',
        'A copper plate of AD 812 says that even the gods passing in their chariots stopped to stare, and took it for something nobody had made. It gives a voice to the maker, too: “Oh, how was it that I built it!”',
      ],
      claims: ['copper-plate', 'pillars', 'krishna', 'pattadakal'],
    },
    {
      id: 'bearers', title: 'The herd that holds it up', eye: [27.5, 1.9, 21.4], look: [9.5, 3.6, 10], stay: true, when: { hour: 11.6, day: 2 },
      text: [
        'The temple proper starts above your head. Under it stands a row of elephants and lions, shoulder to shoulder, bearing the whole weight on their backs.',
        'They bear nothing, of course. It is all one stone. But the carver wants you to feel the load, and you do.',
        'These were cut last. By then some of the people who marked out the hill may have been dead. Would you have liked to be the one with the chisel on the final elephant?',
      ],
      claims: ['elephants', 'one-king', 'aurangzeb'],
    },
    {
      id: 'ravana', title: 'The king who shook the mountain', eye: [2.6, 2.7, 19.9], look: [1.5, 2.75, 13], stay: true, when: { hour: 12.1, day: 359 },
      text: [
        'Ravana has ten heads and twenty arms, and a very high opinion of himself. He has crawled under Mount Kailash, the home of Shiva, and means to carry it off. The mountain shakes. Parvati leans to her husband in alarm.',
        'Shiva does not get up. He presses down with one toe. The mountain settles, and Ravana is caught.',
        'Now think where you are. This is carved under a temple that was itself called Mount Kailash. The whole mountain is on top of him.',
      ],
      claims: ['shaking', 'relief-later'],
    },
    {
      id: 'hall', title: 'Inside the statue', eye: [HALL.x + HALL.eye[0], HALL.eye[1] + PLINTH, HALL.eye[2]], look: [HALL.x + HALL.look[0], HALL.look[1] + PLINTH, HALL.look[2]], stay: true, when: { hour: 10.5, day: 45 },
      text: [
        'Go through a doorway in the carving, and there is a room. Sixteen pillars stand in four groups of four, under a roof that was once the inside of a hill.',
        'Past them, two lamps mark the way into the dark. At the end is the linga, the plain upright stone that stands for Shiva. This is still a sacred place to many millions of people. Go softly.',
        'It is worth asking which came first in the maker’s mind: the mountain outside, or the cave in the middle of it.',
      ],
      claims: ['sixteen', 'axis', 'tunnels'],
    },
    {
      id: 'snow', title: 'Mount Kailash', eye: [-72, 22, 22], look: [6, 11, -1], when: { hour: 17.1, day: 325 },
      text: [
        'Far to the north, past the plains, there is a real Mount Kailash: a white pyramid of snow, where Shiva sits in thought. Pilgrims walk round it, and nobody is known to have climbed it.',
        'This black rock was once plastered white. Press the button. For a moment, in the evening light, a mountain of snow stands in the middle of the Deccan, where it never snows.',
        'So perhaps the strangest thing was not to turn a mountain into a temple. It was to turn it into another mountain.',
      ],
      claims: ['white', 'axis', 'name'],
    },
  ],
  claims: [
    { id: 'size', label: 'measured', text: 'The pit is about 84 metres long and 47 wide at its floor, and the cliff at the back stands about 33 metres high.', why: 'Old surveys give 276 by 154 feet at the base with a scarp of 107 feet, and later books repeat them. Other guides say 300 by 175 feet, perhaps measured at the rim. The same 107 feet is also given as the height of the tower, while another source says 96. Somebody has mixed up two numbers.', sources: [britannica, blog, culture] },
    { id: 'trenches', label: 'accepted', text: 'The makers cut three deep trenches into the hillside, left an island of rock standing between them, and carved it from the top down.', why: 'The work itself shows it: temple, court and cliffs are one piece of rock, with no joints. The order of the finer steps is worked out from the carving and from unfinished caves. No written plan survives.', sources: [culture, wiki, smart] },
    { id: 'king', label: 'accepted', text: 'Most of the Kailasa was cut under the Rashtrakuta king Krishna I, who reigned from about 756 to 773.', why: 'Two copper-plate grants credit a great temple of Shiva to a Krishnaraja. But the plates were found far from Ellora, the temple has no founder’s inscription, and nothing in it has been dated by science.', sources: [wiki, plates] },
    { id: 'krishna', label: 'debated', by: 'Hermann Goetz and others', text: 'The work began earlier, under Krishna’s nephew Dantidurga, and the first temple was much smaller than this one.', why: 'Goetz argued it from style, and from Dantidurga’s inscription in the cave next door. Dhavalikar answered that the main parts belong together and to Krishna. No find has settled it.', sources: [wiki, culture] },
    { id: 'one-king', label: 'debated', by: 'M. K. Dhavalikar', text: 'Krishna I finished the main shrine, the gate, the bull’s pavilion and the elephants in his own lifetime. Later kings added side halls and shrines.', why: 'Dhavalikar judged it by style, and by a sum that shows one reign was long enough. Others doubt that so much could be done in some 17 years, and see work running on for a century.', sources: [imp, wiki, eighteen] },
    { id: 'tonnes', label: 'debated', text: 'About 200,000 tonnes of basalt were cut away.', why: 'The number is everywhere, and we found no survey behind it. Published volumes run from 1.5 to 3 million cubic feet, or about 120,000 to 250,000 tonnes. Our own model gives about 227,000, but we had to guess the shape of the lost hill.', sources: [culture, million, dense] },
    { id: 'four-hundred', label: 'against', text: 'As much as 400,000 tonnes of rock came out of the pit.', why: 'This is simple geometry. A box as long, as wide and as deep as the pit at its deepest would hold about 377,000 tonnes of solid basalt. The hill sloped, and the temple is still there. It cannot have been 400,000.', sources: [vanish, britannica, dense] },
    { id: 'eighteen', label: 'debated', text: 'The temple was finished in 18 years.', why: 'It is close to the length of Krishna’s reign, and seems to come from there. No inscription gives a building time. Writers have offered everything from five and a half years to 150. Recent studies of the sculpture settle on about two decades, under Dantidurga and Krishna.', sources: [eighteen, wiki, million, manifest] },
    { id: 'dhavalikar', label: 'speculative', by: 'M. K. Dhavalikar', text: '250 people could have cut the Kailasa in five and a half years, if each freed four cubic feet of rock a day.', why: 'We checked the sum, and it works for two million cubic feet. The weak point is the four cubic feet. It is an assumption, and we could not find a test with iron chisels in Deccan basalt to back it up.', sources: [wiki] },
    { id: 'iron-rate', label: 'measured', text: 'Egyptian tomb cutters at Luxor each cleared about 0.07 to 0.14 cubic metres of rock a day. Dhavalikar’s guess for Ellora, 0.11, falls in the same range.', why: 'The Egyptian figure is worked out from dated marks on the walls of tomb TT32. But that rock is limestone, far softer than basalt, so for Ellora it may be too kind.', sources: [tomb] },
    { id: 'stone-hammers', label: 'measured', text: 'Pounding basalt with a basalt hammer frees only about 17 cubic centimetres an hour. At that pace the Kailasa would need more people than its pit could hold.', why: 'The rate comes from an experiment in making a stone mortar. The crowd is our own sum. So whatever happened here, it took iron, and a way of splitting off large pieces instead of grinding every one to dust.', sources: [mortar] },
    { id: 'spoil', label: 'debated', text: 'Nobody has shown where the rock went.', why: 'We found no survey of the waste, and no agreed answer. It would make a heap nearly 40 metres high. Roads, walls, fields and later houses eat up good stone in a thousand years. That is a fair guess, and nobody has tested it.', sources: [vanish] },
    { id: 'no-mistakes', label: 'accepted', text: 'In rock-cut work nothing can be put back, so the plan of the whole temple had to be settled before the first trench was dug.', why: 'It follows from the method. But caves elsewhere at Ellora were left unfinished, and carvers could shift a figure or shrink a pillar as they went. How they set out their lines here is unknown: no drawing or model has been found.', sources: [scroll, smart] },
    { id: 'kokasa', label: 'speculative', text: 'Queen Manikavati vowed to eat nothing until she saw the top of a new temple. An architect called Kokasa showed it to her within a week, by starting with the top.', why: 'It is the best explanation of carving downwards ever told. The oldest known version is in the Katha-Kalpataru, written some 700 years later. Dhavalikar thought that Kokasa may have been real. There is nothing from the time to prove it.', sources: [wiki, culture] },
    { id: 'copper-plate', label: 'measured', text: 'A copper plate of AD 812 praises a temple at Elapura so fine that the gods thought it had made itself, and its own maker could not believe it.', why: 'The Baroda grant of Karka II exists and is dated. Reading Elapura as Ellora was argued over in the 1880s, when Fleet placed it elsewhere. Bhandarkar’s reading, that it is the Kailasa, is now the usual one.', sources: [plates, swarajya, wiki] },
    { id: 'pillars', label: 'accepted', text: 'The two free-standing pillars in the court are more than 15 metres tall and were never raised. The rock round them was cut away.', why: 'They are part of the same stone as the floor. The height is a guidebook figure, and we have not seen a survey of them.', sources: [guide, imp] },
    { id: 'pattadakal', label: 'accepted', text: 'The plan follows the Virupaksha temple at Pattadakal, built of blocks about 740, which itself looked back to Kanchipuram in the far south.', why: 'Tower, hall, porches and bull pavilion match in kind and order, at a much larger size. It is said that the makers came north with the new kings. That is likely, but nobody has found their names.', sources: [wiki, lhi] },
    { id: 'elephants', label: 'measured', text: 'A row of carved elephants and lions runs round the base, so that the animals seem to carry the temple.', why: 'You can see it. Many are badly broken. Ours are simpler than the real ones, which feed, fight and turn their heads, and we have guessed how many there are. Goetz even gave the row to Bhoja, a king of the 1000s. Dhavalikar gave it to Krishna.', sources: [guide, imp, wiki] },
    { id: 'aurangzeb', label: 'debated', text: 'In 1682 Aurangzeb sent a thousand men to destroy the temple, and after three years they gave up.', why: 'The story is told in magazines and by guides. We found no record from the time behind it. We did find that a letter of his praises the place as a wonder of the true divine Artisan. The breakage is real, but who did it, and when, is not known.', sources: [organiser, print] },
    { id: 'shaking', label: 'measured', text: 'The great panel under the south porch shows Ravana shaking Mount Kailash while Shiva holds it down with his toe.', why: 'The story is told in the Ramayana, and carved in many places. This is one of the most admired versions. Ours is a rough copy of its layout, with simpler figures.', sources: [demon, wiki] },
    { id: 'relief-later', label: 'debated', by: 'M. K. Dhavalikar', text: 'The Ravana panel was cut 30 or 40 years after the main temple was done.', why: 'Dhavalikar saw its likeness to a dancing Shiva in the Lankeshvara cave, up in the cliff here. Goetz put it later still, under Krishna III. Without a date from the rock itself, style is all there is to go on.', sources: [wiki] },
    { id: 'sixteen', label: 'measured', text: 'The hall is held by sixteen pillars in groups of four, and leads to a shrine with a linga.', why: 'This is plain to see. We found no survey of the hall that we could check, so the size of ours is a guess.', sources: [culture, wiki] },
    { id: 'tunnels', label: 'speculative', by: 'Praveen Mohan and others', text: 'Shafts and tunnels at Ellora are too narrow for grown people, and lead to something underneath.', why: 'Narrow holes are shown in videos, and people love them. We found no survey of where they go. Caves here have cisterns and channels cut for rain, and that would explain a hole nobody fits in. A camera on a cable would tell us.', sources: [nexus] },
    { id: 'axis', label: 'accepted', text: 'A Hindu temple is also a mountain. Its tower is called shikhara, the peak, and the line through its heart is the axis of the world.', why: 'Indian building texts name temples after Meru and Kailash, and the word is plain. How far any one maker had it in mind is harder to say.', sources: [shikhara, meru] },
    { id: 'white', label: 'accepted', text: 'The temple was once coated with white plaster, and may have been meant to look like snow-covered Mount Kailash.', why: 'Scraps of plaster are still there. It is unclear how much was left white, since parts were painted, and an old name for it was the Painted Palace. The likeness to snow is a common idea and a good one, not a recorded plan.', sources: [culture] },
    { id: 'name', label: 'debated', text: 'It was called Kailasa from the start.', why: 'One early name seems to be Krishneshvara, after the king. The legend calls it Manikeshvara, after the queen. The mountain may have been in the makers’ minds all along, or have come with the plaster.', sources: [wiki, culture] },
    { id: 'neighbours', label: 'measured', text: 'Buddhist, Hindu and Jain caves stand side by side along two kilometres of this cliff: 12, 17 and 5 of them.', why: 'You can walk from one to the next. Most scholars put some Hindu caves first, then the Buddhist ones, then Hindu and Jain work. The order is argued over, because the styles overlap. Whether that means friendship or only good rock and good patrons is still asked.', sources: [unesco, caves, riddle] },
    { id: 'older', label: 'speculative', text: 'The Kailasa is far older than the eighth century, and the Rashtrakutas took over something that was already there.', why: 'No inscription in the temple says who began it, and cut rock cannot be dated by carbon. Newer methods have hardly been tried on cut rock. That leaves room. But its style fits the temples of the 700s step by step, and we found no report of anything older with it.', sources: [older, wiki, cosmo] },
    { id: 'machines', label: 'against', by: 'Praveen Mohan', text: 'The rock was melted, sliced or turned to dust by a machine that we have lost.', why: 'Chisel marks cover unfinished work all over Ellora, and show how it was done stage by stage. We found no report of melted rock. The sum does not call for a machine either: iron, a few hundred people and a long time will do.', sources: [mohan, smart, eighteen] },
    { id: 'skill', label: 'speculative', text: 'The makers had a way of seeing and setting out a whole building inside solid rock that has since been forgotten.', why: 'Something like it must have existed. Cutters at Ellora had been at it for some two centuries, and passed it on by hand. No manual for it is known. That is a lost skill in the plainest sense, with no lost civilisation needed.', sources: [scroll, wisdom] },
  ],
  idea: {
    title: 'Who takes away a mountain?', by: 'Praveen Mohan, and others after him',
    text: [
      'Begin with the rock. Hundreds of thousands of tonnes of basalt, some of the hardest stone there is, went out of this pit. History books give it to one king who reigned some 17 years. Do the sum, says the film-maker Praveen Mohan: people would have to free, lift and carry tonnes of it every hour, day and night, without one slip. And they would have to do it upside down.',
      'Then ask what is missing. There is no inscription in the temple to say who made it. There is no heap of broken rock. There is no drawing or model. A copper plate from only a few generations later speaks as if even its maker could not say how it was done.',
      'To him it looks like the mark of a technology we no longer have: a tool that turned rock to powder, perhaps, and narrow shafts leading down to whatever lies below. Graham Hancock, who has written much about forgotten skill in the ancient world, came here too, and is quoted as calling it one of the most mysterious and beautiful places that he saw in India.',
      'Here is what we find when we lean on it. The tonnes shrink, because the hill was never that big. The people needed come to hundreds, not armies. But two things do not shrink at all. We cannot say where the rock went. And we do not know how anybody held the whole of this in their head, and handed it on, for as long as it took. If that is not a lost technology, what is it?',
    ],
    claims: ['machines', 'four-hundred', 'tunnels', 'older', 'skill', 'spoil'],
  },
  settle: [
    'Give a few good masons iron chisels made the old way and a fresh face of Ellora basalt. Weigh what they free in a month. The whole argument hangs on that one number.',
    'Look for the lost rock. Laser mapping and small trenches on the plain below the cliff could find buried heaps of chips, and charcoal or pottery among them would date the digging.',
    'Date the cut faces. Chlorine-36 builds up in rock from the day it is laid bare. It has been proposed for old quarries in Lebanon. Samples from the rim and the floor might show when the work began and how long it took to reach the bottom, if the errors can be made small enough.',
    'Send a small camera down the narrow holes, publish a plan, and see whether they are drains.',
  ],
  rebuilt: 'The land is measured, except for the hill close round the temple. That we drew: its height at the back is published, and the rest of its slope is our guess. The pit follows the published length, width and depth, and the tower the figure of 96 feet. The places and sizes of the hall, porches, shrines, pillars, galleries and pavilion are our own, set out from descriptions, not from a surveyed plan. The carving is far plainer than the real thing. Figures, elephants, lions, the lotus and lions on the hall roof, and the Ravana panel are ours, and so are all colours, plaster scraps, birds and people. A bridge from the hall to the southern cliff has fallen, and we leave it out. In the slider, the order of work follows the usual reading, and the timing is a guess. The heap of lost rock is a sum, not something anybody has found. The neighbouring caves are only sketched.',
  threads: ['underground'],
};
export default place;
