import type { Place } from '../types';

const petrie = { title: 'The Pyramids and Temples of Gizeh', by: 'W. M. Flinders Petrie', url: 'https://gizamedia.rc.fas.harvard.edu/images/MFA-images/Giza/GizaImage/full/library/petrie_gizeh.pdf', year: 1883 };
const dashSides = { title: 'The Great Parallelogram', by: 'Archaeology magazine, on Glen Dash’s survey', url: 'https://archaeology.org/issues/september-october-2016/digs-discoveries/trenches-egypt-pyramid-measurement/', year: 2016 };
const nell = { title: 'The orientations of the Giza pyramids and associated structures', by: 'arXiv 1302.5622, with Dash’s figures', url: 'https://arxiv.org/pdf/1302.5622' };
const dashSun = { title: 'Occam’s Egyptian razor: the equinox and the alignment of the pyramids', by: 'Glen Dash, Journal of Ancient Egyptian Architecture 2', url: 'https://mqtrinh.github.io/other/egyptian/dash_occam-s-egyptian-razor.pdf', year: 2017 };
const spence = { title: 'Ancient Egyptian chronology and the astronomical orientation of pyramids', by: 'Kate Spence, Nature 408', url: 'https://ideas.repec.org/a/nat/nature/v408y2000i6810d10.1038_35042510.html', year: 2000 };
const rawlins = { title: 'Astronomical orientation of the pyramids', by: 'Dennis Rawlins and Keith Pickering, Nature 412, with Spence’s reply', url: 'https://www.nature.com/articles/35089138', year: 2001 };
const orion = { title: 'Orion correlation theory', by: 'Wikipedia, with the critics’ angles', url: 'https://en.wikipedia.org/wiki/Orion_correlation_theory' };
const message = { title: 'The Message of the Sphinx (Keeper of Genesis)', by: 'Graham Hancock and Robert Bauval', url: 'https://books.google.com/books/about/The_Message_of_the_Sphinx.html?id=BuGNEAAAQBAJ', year: 1996 };
const legon = { title: 'The Orion Correlation and Air-Shaft Theories', by: 'John Legon, Discussions in Egyptology 33', url: 'https://www.hallofmaat.com/?p=648', year: 1995 };
const starShafts = { title: 'Are the Egyptian pyramids aligned with the stars?', by: 'Astronomy magazine', url: 'https://www.astronomy.com/science/are-the-egyptian-pyramids-aligned-with-the-stars/' };
const seismic = { title: 'Seismic investigations in the vicinity of the Great Sphinx of Giza, Egypt', by: 'Thomas Dobecki and Robert Schoch, Geoarchaeology 7', url: 'https://zendy.io/title/10.1002/gea.3340070603', year: 1992 };
const redating = { title: 'Redating the Sphinx (Schoch’s argument, as told on a readers’ page)', url: 'https://www.oocities.org/Area51/Cavern/5309/sphinx1.html' };
const harrell = { title: 'Comments on the Geological Evidence for the Sphinx’s Age', by: 'James Harrell', url: 'https://hallofmaat.com/author/harrell' };
const reader = { title: 'A Geomorphological Study of the Giza Necropolis', by: 'Colin Reader, Archaeometry 43', url: 'https://scholarhub.vn/publication/A-Geomorphological-Study-of-the-Giza-Necropolis-with-Implications-for-the-Development-of-the-Site/df7c913c-f047-4766-a193-07d206877549', year: 2001 };
const whoSphinx = { title: 'Who Built the Sphinx?', by: 'Ancient Egypt Research Associates', url: 'https://aeraweb.org/who-built-the-sphinx/' };
const sphinxStone = { title: 'Geology of the Sphinx', by: 'Ancient Egypt Research Associates', url: 'https://aeraweb.org/geology-of-the-sphinx/' };
const lehner = { title: 'The Sphinx, in The Treasures of the Pyramids', by: 'Mark Lehner', url: 'https://gizamedia.rc.fas.harvard.edu/documents/lehner_treasures_172-189.pdf' };
const sah = { title: 'Sah, the god in Orion', by: 'Wikipedia', url: 'https://Www.Wikipedia.org/wiki/Sah_(god)' };
const muons = { title: 'Discovery of a big void in Khufu’s Pyramid by observation of cosmic-ray muons', by: 'Morishima, Tayoubi and others, Nature 552', url: 'https://arxiv.org/abs/1711.01576', year: 2017 };
const corridor = { title: 'Precise characterization of a corridor-shaped structure in Khufu’s Pyramid by observation of cosmic-ray muons', by: 'Procureur, Morishima and others, Nature Communications 14', url: 'https://doaj.org/article/e66f8c98ed7e459ca848a366b07c735d', year: 2023 };
const radar = { title: 'Experts clash over “hidden city” beneath Egypt pyramids', by: 'Euronews', url: 'https://euronews.com/culture/2025/03/26/going-underground-experts-clash-over-hidden-city-beneath-egypt-pyramids', year: 2025 };
const retract = { title: 'Journal retracts paper claiming network of corridors inside the Great Pyramid of Giza', by: 'Retraction Watch', url: 'https://retractionwatch.com/2026/08/31/retraction-corridors-inside-great-pyramid-giza/', year: 2026 };
const merer = { title: 'The Red Sea Scrolls: how ancient papyri reveal the secrets of the pyramids', by: 'National Geographic, on Pierre Tallet’s finds', url: 'https://www.nationalgeographic.com/premium/article/red-sea-scrolls-pyramids-egypt' };
const mererTime = { title: 'Timekeeping at Akhet Khufu, as shown by the Diary of Merer', by: 'arXiv 2411.08061', url: 'https://arxiv.org/abs/2411.08061v2', year: 2024 };
const nile = { title: 'Nile waterscapes facilitated the construction of the Giza pyramids during the 3rd millennium BCE', by: 'Sheisha and others, PNAS', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9477388', year: 2022 };
const fed = { title: 'How 10,000 Pyramid Builders Got Fed', by: 'Live Science, on Richard Redding’s work', url: 'https://www.livescience.com/28961-ancient-giza-pyramid-builders-camp-unearthed.html', year: 2013 };
const mortar = { title: 'Radiocarbon Dates of Old and Middle Kingdom Monuments in Egypt', by: 'Bonani, Haas, Hawass, Lehner and others, Radiocarbon 43', url: 'https://journals.uair.arizona.edu/index.php/radiocarbon/article/download/3874/3299', year: 2001 };
const howOld = { title: 'How Old Are the Pyramids?', by: 'Ancient Egypt Research Associates', url: 'https://aeraweb.org/how-old-are-the-pyramids/' };
const rhind = { title: 'Seked', by: 'Wikipedia, on the Rhind papyrus', url: 'https://en.wikipedia.org/wiki/Seked' };
const piPage = { title: 'Pi and the Great Pyramid', by: 'Ralph Greenberg, University of Washington', url: 'https://sites.math.washington.edu/%7Egreenber/PiPyr.html' };
const greatPyramid = { title: 'Great Pyramid of Giza', by: 'Wikipedia', url: 'https://wikipedia.com/wiki/Great_Pyramid' };
const light = { title: 'The Great Pyramid of Giza and the Speed of Light', by: 'John D. Cook', url: 'https://www.johndcook.com/blog/2026/04/09/pyramid-speed-of-light/', year: 2026 };
const ramps = { title: 'Egyptian pyramid construction techniques', by: 'Wikipedia', url: 'https://www.Wikipedia.com/wiki/Egyptian_pyramid_construction_techniques' };
const ours = { title: 'Worked out for this site, from Petrie’s plan and the published turn of the sky; the code is tested', by: 'Ogygia' };

const place: Place = {
  id: 'giza', name: 'Giza', where: 'Egypt', lat: 29.9792, lon: 31.1342, people: 'Old Kingdom Egyptians', from: -2599, to: -2499,
  hook: 'Its sides are 230 metres long and point north to within a fifteenth of a degree. We are still arguing about how.',
  question: 'What did the people who built this know that we have forgotten to ask about?',
  when: { hour: 15.6, day: 20, year: 2026 },
  stops: [
    {
      id: 'plateau', title: 'Three mountains, made by hand', eye: [-438, 4.2, 962], look: [-428, 76, 480], when: { hour: 15.5, day: 285 },
      text: [
        'Nearest is Menkaure’s, then Khafre’s with a scrap of its white skin still on, then Khufu’s, the largest. Until about AD 1300 nothing people built stood much taller.',
        'We have lifted modern Cairo off the land. In its place lie the fields and flood water that were here.',
        'What you are looking at is the inside. The outside was smooth, white, and shone.',
      ],
      claims: ['dates', 'mortar', 'when'],
    },
    {
      id: 'blocks', title: 'One stone, then two million more', eye: [66.5, 1.9, -127.5], look: [47, 7.5, -108], when: { hour: 6.9, day: 92 },
      text: [
        'Stand at the foot of Khufu’s. The bottom course comes up to your chin. There are about 200 more above it.',
        'Something like 2.3 million blocks went in, most of them around two and a half tonnes. Over 20 years that is one every two minutes or so, ten hours a day, every day.',
        'And yet the base is square to within a hand’s length or so. Put the casing back and watch it climb.',
      ],
      claims: ['square', 'blocks', 'lift'],
    },
    {
      id: 'harbour', title: 'The boat with the white stone', eye: [606, 2.3, 683], look: [567.6, 15.9, 634.1], when: { hour: 8.2, day: 100, year: -2559 },
      text: [
        'The Nile came to the pyramids. An arm of it, long since dry, filled a harbour here at the foot of the plateau.',
        'A man called Merer brought boats in. We have his logbook, the oldest inked papyrus known: limestone from Tura, across the river, a few days there and back, month after month.',
        'It is the closest anyone has come to a voice from the building site. He writes about loads and rations, and never says how the stones went up.',
      ],
      claims: ['merer', 'nile', 'fed'],
    },
    {
      id: 'north', title: 'The point that does not move', eye: [5, 1.8, 296], look: [0, 118, 20], when: { hour: 0, day: 127.65, year: -2466 },
      text: [
        'You are due south of Khufu’s pyramid at midnight. Behind its tip is the one still point of the sky, and there was no bright star on it.',
        'Khufu’s four sides miss true north by 3 to 5 arcminutes. The far end of a 230 metre side is about 24 centimetres out.',
        'Kate Spence’s idea needs only a string. Wait until one of these two stars stands straight above the other, and the string hangs north. The stars drift, so it works for a few years only. Find them.',
      ],
      claims: ['north', 'spence', 'gnomon'],
    },
    {
      id: 'numbers', title: 'Pi in the stones', eye: [-296, 9, 158], look: [12, 52, 0], when: { hour: 16.4, day: 40 },
      text: [
        'Walk once round the foot, divide by the height, and you get twice pi, to within one part in two thousand. Take the slope against half the base and you get the golden ratio too.',
        'Either somebody knew something, or one number is hiding behind both. The Egyptians wrote a slope as the palms you go in for every cubit you go up.',
        'Change the slope by a finger’s breadth and see what happens to pi.',
      ],
      claims: ['pi', 'phi', 'earth', 'light'],
    },
    {
      id: 'inside', title: 'Cut it open', eye: [322, 62, -46], look: [0, 48, -8], when: { hour: 17.9, day: 80 },
      text: [
        'Here is everything we know to be inside: a way down to an unfinished pit nearly 30 metres under the ground, a way up to a gallery 47 metres long, and two chambers. The rest, as far as anyone has seen, is stone.',
        'Then in 2017 physicists put detectors in and counted particles falling from the sky. There is something above the gallery at least 30 metres long. Nobody has been in it. Nobody knows what it is for.',
      ],
      claims: ['void', 'corridor', 'shafts'],
    },
    {
      id: 'beams', title: 'Eighty tonnes, forty metres up', eye: [44, 55, 22], look: [7, 53, 9.5], when: { hour: 17.9, day: 80 },
      text: [
        'The King’s Chamber is red granite: floor, walls and roof. The stone came from Aswan, about 900 kilometres up the Nile. The person inside is standing on the floor.',
        'Over the roof are five low spaces, one above another, each roofed with beams. The heaviest are put at up to 80 tonnes. Nobody was meant to see them again.',
        'We can guess at sledges, wet sand, ropes and ramps. Nobody has shown how a beam like that got here.',
      ],
      claims: ['beams', 'names', 'lift'],
    },
    {
      id: 'beneath', title: 'What the radar claimed', eye: [470, 150, 1540], look: [-300, -215, 350], when: { hour: 18.55, day: 80 },
      text: [
        'In March 2025 three Italian researchers said that satellite radar had shown them something under Khafre’s pyramid: eight shafts wound with spirals, going down 648 metres to two cubes, each 80 or 90 metres across.',
        'Here it is, drawn to that size. If it were real it would be the greatest find in history. Look at it for a minute, and enjoy it.',
        'Then ask what a radar beam can do. It bounces off the ground. The team say they read tiny tremors in the echo instead.',
      ],
      claims: ['radar', 'retracted'],
    },
    {
      id: 'sphinx', title: 'The one who watches', eye: [377, 14.5, 420], look: [333, 13.6, 438], when: { hour: 8.1, day: 75 },
      text: [
        'It is 73 metres long and 20 high, and it was never built. It is what was left when the rock round it was cut away.',
        'Blocks from the pit went into the temple in front, some of them up to 100 tonnes. You can match the layers in the temple walls to the layers in the lion.',
        'No text of its own time says who made it, or what it was called. See how small the head is for the body, and how much sharper.',
      ],
      claims: ['khafre', 'lion-first', 'temple'],
    },
    {
      id: 'rain', title: 'Rain on the lion', eye: [291, 3.2, 450.6], look: [276.5, 4.6, 440], when: { hour: 8.8, day: 80 },
      text: [
        'Now turn your back on the famous face and look at the wall of the pit it stands in. The rock is rounded, and split from top to bottom by smooth clefts.',
        'John Anthony West took the geologist Robert Schoch to see it. Schoch saw the work of rain, centuries of it. This desert has been dry for most of the time since the pharaohs.',
        'Look at the layers, then at the gullies. They do not tell quite the same story.',
      ],
      claims: ['rain', 'salt', 'reader'],
    },
    {
      id: 'lion', title: 'The lion looks at the lion', eye: [296, 25.5, 426], look: [420, 20.5, 440], when: { hour: 5.35, day: 0, year: -10499 },
      text: [
        'The Sphinx faces due east, to where the Sun comes up at the equinox. This is the spring equinox of 10,500 BC, forty minutes before dawn. The figure climbing ahead of the Sun is Leo.',
        'A lion on the ground, looking at a lion in the sky, at the one time in 26,000 years when that would be so. Graham Hancock and Robert Bauval built a book on this moment.',
        'Move the years and see who else the Sphinx has looked at.',
      ],
      claims: ['leo', 'lion-first'],
    },
    {
      id: 'belt', title: 'The belt on the ground', eye: [-140, 390, -960], look: [-200, 322, 0], when: { hour: 0, day: 93.834, year: -10499 },
      text: [
        'Look south. Three pyramids, the third one smaller and a little out of line. Above them, three stars, the third one fainter and a little out of line. Robert Bauval saw it on a night in the desert in 1983.',
        'We have laid the belt of Orion over the plan, its first star pinned to Khufu’s. Now move the years and let the sky turn.',
        'Watch for the best fit. It is startling, and it is not where the books put it.',
      ],
      claims: ['orion', 'lean', 'fit', 'upside'],
    },
  ],
  claims: [
    { id: 'dates', label: 'accepted', text: 'The three pyramids were built for Khufu, Khafre and Menkaure, between about 2600 and 2500 BC.', why: 'Gangs’ names, the tombs round them, the workers’ town and the boatman’s logbook agree. The exact years hang on king lists, and scholars differ by decades.', sources: [howOld, mererTime] },
    { id: 'mortar', label: 'measured', text: 'Charcoal in the mortar dates one to two centuries older than the history books say.', why: 'Samples taken in 1995 came out 100 to 200 years older than the usual dates, and an earlier set, from 1984, older still. Burning old wood explains some of it. No sample from the Great Pyramid points to anything like 10,000 BC, though mortar dates the building of what we see, and not what may have stood here before.', sources: [mortar, howOld] },
    { id: 'when', label: 'speculative', text: 'The plan of Giza is far older than the pyramids, which finished a design laid out thousands of years before.', why: 'Robert Bauval and Graham Hancock separate the plan from the building, which gets round the mortar dates. Nothing dug up at Giza so far belongs to such a first builder.', by: 'Robert Bauval and Graham Hancock', sources: [message, orion] },
    { id: 'square', label: 'measured', text: 'The sides of the Great Pyramid average 230.33 metres. The longest and shortest differ by less than a hand’s length.', why: 'Glen Dash worked it out from marks left by the casing. The west side is about 7 cm longer than the east.', sources: [dashSides] },
    { id: 'blocks', label: 'accepted', text: 'The Great Pyramid holds about 2.3 million blocks, averaging about two and a half tonnes.', why: 'Nobody has counted. It is the volume divided by a typical block, so take it as a good guess.', sources: [greatPyramid, ramps] },
    { id: 'lift', label: 'debated', text: 'The blocks went up on earth or stone ramps.', why: 'Ramps are known at other pyramids and quarries. Which shape was used here, straight, zigzag, spiral or inside the walls, is unsettled, and none explains the heaviest granite comfortably.', sources: [ramps] },
    { id: 'merer', label: 'measured', text: 'An inspector named Merer shipped limestone from Tura to Giza in the last years of Khufu’s reign.', why: 'His logbook was found in 2013 at Wadi al-Jarf on the Red Sea, by a team under Pierre Tallet. It names the pyramid: Akhet-Khufu, the horizon of Khufu. Tallet thinks the stone was for the white casing.', sources: [merer, mererTime] },
    { id: 'nile', label: 'accepted', text: 'An arm of the Nile reached Giza, and stood high enough for boats while the pyramids were built.', why: 'Pollen in cores drilled from the old riverbed tracks 8,000 years of water level. The timing is good to within centuries, not years.', sources: [nile] },
    { id: 'fed', label: 'accepted', text: 'Thousands of builders lived in a planned town to the south, on bread, beer and a great deal of meat.', why: 'Bones, bread moulds and barracks were dug up there. From the bones, Richard Redding worked out about 4,000 pounds of meat a day for 10,000 people. The town belongs mostly to the two later pyramids.', sources: [fed] },
    { id: 'north', label: 'measured', text: 'The Great Pyramid is turned from true north by only 3 to 5 arcminutes, a fifteenth of a degree or less.', why: 'Dash’s working of a 1984 survey gives 2.9, 3.4, 3.7 and 4.6 arcminutes for the four sides, all turned the same way. Khafre’s pyramid is nearly as good.', sources: [nell, dashSides] },
    { id: 'spence', label: 'debated', text: 'The builders found north by the moment when the stars Kochab and Mizar stood one above the other.', why: 'It explains why the small errors of successive pyramids seem to drift, and would date Khufu’s to about 2480 BC. Rawlins and Pickering answered in Nature that another pair of stars fits as well and gives an earlier date. No text describes it.', by: 'Kate Spence', sources: [spence, rawlins] },
    { id: 'gnomon', label: 'debated', text: 'The builders found north with a stick and its shadow on the day of the equinox.', why: 'Glen Dash tried it in Connecticut in 2016. The tip of the shadow drew a line good to a few arcminutes, and off in the same direction as the pyramids. He says himself that there is no evidence they did it.', by: 'Glen Dash, after Martin Isler', sources: [dashSun] },
    { id: 'pi', label: 'debated', text: 'The Great Pyramid was designed so that its perimeter is twice pi times its height.', why: 'The match is real, to about 0.04 percent. But the plain Egyptian slope of 5 palms 2 fingers gives it for nothing, because 22/7 is close to pi. The older pyramid at Meidum has the same slope. Whether they had noticed is another matter.', by: 'John Taylor, 1859', sources: [piPage, rhind, petrie] },
    { id: 'phi', label: 'debated', text: 'It was designed on the golden ratio.', why: 'The slant height over half the base comes within a tenth of a percent of 1.618. The same slope that gives pi gives this too, so at most one of them can have been the aim. No Egyptian text mentions the ratio.', sources: [piPage, rhind] },
    { id: 'earth', label: 'speculative', text: 'The pyramid is a model of the northern half of the Earth, at a scale of 1 to 43,200.', why: 'Multiply up, and the height gives the distance from pole to centre to 0.4 percent, and the perimeter gives the equator to 0.7. The scale is chosen as 600 times 72, the years the sky takes to turn one degree. With the scale free to choose, one match is easy. The second follows from pi. A builder who could fix north to 0.06 of a degree could have come closer.', by: 'Graham Hancock and others', sources: [message, ours] },
    { id: 'light', label: 'against', text: 'The latitude of the pyramid, 29.9792458 degrees north, encodes the speed of light, 299,792,458 metres a second.', why: 'That line really does cross the pyramid. So do thousands of other numbers of that length. The metre dates from the 1790s and the second is no older than clocks. A coincidence, and a glorious one.', sources: [light] },
    { id: 'void', label: 'measured', text: 'There is an unexplored space at least 30 metres long above the Grand Gallery.', why: 'Three teams with three kinds of detector found it, and it was published in Nature. Whether it is a room, a second gallery or a gap left by building is unknown.', by: 'The ScanPyramids team', sources: [muons] },
    { id: 'corridor', label: 'measured', text: 'A corridor 9 metres long lies just behind the original entrance.', why: 'First seen with cosmic rays, then measured closely, then looked into with a thin camera through a joint. It seems to be empty. Its purpose is unknown.', by: 'The ScanPyramids team', sources: [corridor] },
    { id: 'shafts', label: 'debated', text: 'The narrow shafts from the King’s Chamber were aimed at stars: Orion’s belt to the south, and Thuban by the pole to the north.', why: 'When the pyramid was built the belt crossed the south at about 45 degrees, and the southern shaft rises at about 45. But the shafts bend, and start out level, so no star was ever seen through them. John Legon showed that their angles also fall out of simple geometry.', by: 'Alexander Badawy and Virginia Trimble, 1964', sources: [starShafts, legon] },
    { id: 'beams', label: 'accepted', text: 'The heaviest granite in the King’s Chamber and above it weighs 50 to 80 tonnes, and came from Aswan.', why: 'The granite matches Aswan’s, and the quarry is still there. The weights are worked out from the visible sizes, and published figures range from 40 to 80.', sources: [greatPyramid, petrie] },
    { id: 'names', label: 'accepted', text: 'Work gangs left their names in the sealed spaces above the chamber, with Khufu’s among them.', why: 'Four of the five spaces were shut until Howard Vyse tunnelled in, in 1837. Zecharia Sitchin, and later Scott Creighton, said that his party forged the marks. Egyptologists read them as the ordinary paint of real work gangs, put on at the quarry.', sources: [greatPyramid, { title: 'The Great Pyramid Hoax', by: 'Scott Creighton, for the forgery', url: 'https://www.simonandschuster.com/books/The-Great-Pyramid-Hoax/Scott-Creighton/9781591437901' }] },
    { id: 'radar', label: 'against', text: 'Huge shafts and chambers lie more than 600 metres beneath Khafre’s pyramid.', why: 'Announced at a press event, not published in a reviewed journal. The radar specialist Lawrence Conyers said that such radar cannot see so deep, and called an underground city a huge exaggeration. Nobody has repeated the result.', by: 'Corrado Malanga, Filippo Biondi and Armando Mei', sources: [radar, retract] },
    { id: 'retracted', label: 'measured', text: 'The team’s earlier paper, which used the method on the Great Pyramid, was withdrawn by its journal in August 2026.', why: 'The journal, Remote Sensing, cited serious flaws of method and errors in the statistics. The authors disagree. The ruling covers the 2022 paper only. It does not test the Khafre claim, but it leaves the method with nothing to stand on for now.', sources: [retract] },
    { id: 'rain', label: 'debated', text: 'The walls round the Sphinx were worn by long ages of rain, which makes them older than Khafre, perhaps 5000 BC or earlier.', why: 'The rounded profile and the vertical clefts do look like the work of running water, and the seismic lines found rock weathered deep below the floor. Few geologists accept the date. Rain did fall in the Old Kingdom, and nobody has a clock for how fast this rock wears.', by: 'Robert Schoch, with John Anthony West', sources: [seismic, redating, harrell] },
    { id: 'salt', label: 'debated', text: 'Salt, damp sand and old cracks in the rock are enough to explain the walls.', why: 'Salt can be seen flaking the rock today, and the clefts follow joints that run all through this limestone. It explains the hollowed layers well. It explains less well why the wear is worst in the west, where water would run in.', by: 'James Harrell, K. Lal Gauri and others', sources: [harrell, sphinxStone] },
    { id: 'reader', label: 'debated', text: 'The Sphinx is a few centuries older than the pyramids, and was worn by storm water running off the plateau.', why: 'A geologist’s middle way. Khufu’s quarry, once dug, would have cut off the run-off, so the wear should come before it. Few Egyptologists have taken it up.', by: 'Colin Reader', sources: [reader] },
    { id: 'khafre', label: 'accepted', text: 'The Sphinx was carved for Khafre, about 2500 BC.', why: 'It sits in his building scheme, beside his causeway, and the huge blocks of the temple in front came out of this very pit. But no text of the time names its maker, so the case is one of layout and stone.', sources: [whoSphinx, sphinxStone] },
    { id: 'temple', label: 'accepted', text: 'The core blocks of the Sphinx Temple weigh up to 100 tonnes, and were cut from the pit round the Sphinx.', why: 'Mark Lehner and the geologist Thomas Aigner matched the beds in the blocks to the beds in the pit walls. Weights are worked out from size. The Valley Temple next door is mostly of other stone, from higher up.', sources: [sphinxStone, lehner] },
    { id: 'leo', label: 'debated', text: 'At the spring equinox of 10,500 BC, Leo rose ahead of the Sun, due east, straight in front of the Sphinx.', why: 'Our sky says yes: by today’s borders the Sun stood just inside Leo. The critics Ed Krupp and Tony Fairall put it in Virgo, across a border that is a modern line. That the Egyptians of any early age saw a lion there is not shown.', by: 'Graham Hancock and Robert Bauval', sources: [message, orion, ours] },
    { id: 'lion-first', label: 'speculative', text: 'The Sphinx began as a whole lion, thousands of years older, and a pharaoh had the head recarved.', why: 'The head is small for the body and far less worn. It is also cut from a harder layer, which would explain the wear. No trace of an older head has been found.', by: 'Robert Schoch and others', sources: [redating, sphinxStone] },
    { id: 'orion', label: 'speculative', text: 'The three pyramids are a picture of Orion’s belt, which the Egyptians tied to Osiris.', why: 'The sizes and the bend in the row do match, and pyramid texts send the king to join Orion. The texts are about two centuries later, and nobody wrote that the layout meant stars. The three belong to three reigns, and one king skipped Giza.', by: 'Robert Bauval', sources: [orion, sah] },
    { id: 'lean', label: 'against', text: 'The angle of the belt matched the pyramids in 10,500 BC.', why: 'The pyramids lean 38 degrees from north and south. The belt that year leaned about 50. Fairall and Krupp measured 47 to 50 in planetariums, and our own sum gives 51. Use the slider and see.', by: 'Robert Bauval and Graham Hancock', sources: [orion, ours] },
    { id: 'fit', label: 'speculative', text: 'The belt fits the plan best about 12,000 BC, when all three stars fall within 25 metres of the three centres.', why: 'We worked this out for this site, and the fit is real: two ends pinned over nearly a kilometre, and the middle one lands. But we turned the sky until it fitted, and three points are not many. It is something to wonder at, and it is not evidence of a date.', sources: [ours, petrie] },
    { id: 'upside', label: 'debated', text: 'The match is upside down: the northernmost pyramid stands for the southernmost star.', why: 'True on a map with north at the top, as Ed Krupp pointed out. Stand north of Khufu’s and look south, though, and sky and ground run the same way. Try both with the switch.', by: 'Ed Krupp', sources: [orion] },
  ],
  idea: {
    title: 'A clock set to 10,500 BC', by: 'Robert Bauval, Graham Hancock, Robert Schoch, John Anthony West',
    text: [
      'Suppose you wanted to leave a date for people thousands of years away who did not share your language or your calendar. You could use the sky. The stars drift in a circle that takes about 26,000 years, so every arrangement of them is a date.',
      'Then you would build something that nobody could move. Three great markers for the three stars of the belt, beside a river that matches the river in the sky. A lion, facing the sunrise.',
      'Now turn the sky back and look for the moment when everything clicks. Orion sinks to the lowest point of its long swing. On the spring equinox the lion on the ground faces a lion in the sky. Both happen near 10,500 BC, at the end of the ice age, as the seas were rising.',
      'And the walls round the lion look as if they have stood in the rain. The long wet age of the Sahara was already fading before the first pharaoh.',
      'On this view Khufu’s people were not beginning something. They were finishing it, on ground that had been holy for longer than anybody could remember.',
    ],
    claims: ['when', 'orion', 'lean', 'fit', 'leo', 'rain', 'mortar'],
  },
  settle: [
    'Get a camera into the big void. A sealed space nobody has entered since it was closed could hold marks, tools, or simply the reason it is there.',
    'Date the moment sunlight last touched the back of the core blocks in the Sphinx temple. They came out of the Sphinx’s pit, so they would date the digging.',
    'Test the wear: put slabs of the same limestone under measured rain, salt and sand, and see how many years make a gully.',
    'Drill the harbour mud for anything people left before 5000 BC.',
    'For the radar claim, look at something already known. If the method can find the rooms we have walked in, without being told, then listen.',
  ],
  rebuilt: 'The land is measured, but we levelled the ground under the monuments and took modern Cairo away. The pyramids stand in their surveyed places at their real sizes. Their courses are the right number and about the right heights, and single blocks are invented. The passages follow published surveys to within a metre or so. The big void’s shape, the gold tips, the harbour’s outline, the boats and the streets of tombs are our guesses. The Sphinx is our own carving, with the nose already gone. Star sums leave out the slight oval of the Earth’s orbit.',
  threads: ['sky-watchers', 'fitted-stones', 'pyramids'],
};
export default place;
