import type { Place } from '../types';

const wiki = { title: 'El Castillo, Chichen Itza', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/El_Castillo,_Chichen_Itza' };
const sun = { title: 'El Sol en Chichén Itzá y Dzibilchaltún: la supuesta importancia de los equinoccios en Mesoamérica', by: 'Ivan Šprajc and Pedro Francisco Sánchez Nava, Arqueología Mexicana', url: 'https://iaps.zrc-sazu.si/sites/default/files/sprajcsol_chichen_dzibilchaltun_am149.pdf', year: 2018 };
const factFiction = { title: 'Equinoctial Sun and Astronomical Alignments in Mesoamerican Architecture: Fiction and Fact', by: 'Ivan Šprajc, Ancient Mesoamerica', url: 'https://www.cambridge.org/core/journals/ancient-mesoamerica/article/abs/equinoctial-sun-and-astronomical-alignments-in-mesoamerican-architecture-fiction-and-fact/4DFE69BA5460E3984774283E601066D5', year: 2021 };
const eyes = { title: 'Seeing with Maya Eyes', by: 'Andrew L. Slayman, Archaeology', url: 'https://archive.archaeology.org/9607/abstracts/chichen.html', year: 1996 };
const patterns = { title: 'Temporal patterns in light and shadow at El Castillo: Implications for Maya archaeoastronomy', by: 'HeritageDaily', url: 'https://www.heritagedaily.com/2026/04/temporal-patterns-in-light-and-shadow-at-el-castillo-implications-for-maya-archaeoastronomy/157941', year: 2026 };
const explore = { title: 'Ancient Observatories: Chichén Itzá', by: 'Exploratorium', url: 'https://annex.exploratorium.edu/ancientobs/chichen/HTML/castillo.html' };
const milbrath = { title: 'Astronomical Images and Orientations in the Architecture of Chichen Itza', by: 'Susan Milbrath', url: 'https://www.academia.edu/4033478/Astronomical_Images_and_Orientations_in_the_Architecture_of_Chichen_Itza' };
const bearing21 = { title: 'Chichen Itza’s Castillo, a radial pyramid with a 21° east of north orientation (figure)', by: 'Susan Milbrath', url: 'https://www.researchgate.net/figure/Chichen-Itzas-Castillo-a-radial-pyramid-with-a-21-east-of-north-orientation_fig9_231942957' };
const declercq = { title: 'A theoretical study of special acoustic effects caused by the staircase of the El Castillo pyramid at the Maya ruins of Chichen-Itza in Mexico', by: 'Nico Declercq and others, Journal of the Acoustical Society of America', url: 'https://www.semanticscholar.org/paper/A-theoretical-study-of-special-acoustic-effects-by-Declercq-Degrieck/a7d28e9f306cb809ca97ae82544822ccc3338825', year: 2004 };
const lubman = { title: 'Archaeological acoustic study of chirped echo from the Mayan pyramid at Chichén Itzá', by: 'David Lubman', url: 'https://www.semanticscholar.org/paper/Archaeological-acoustic-study-of-chirped-echo-from-Lubman/0f274f3973a12529d80d1022697a90767902e4c9', year: 1998 };
const nature = { title: 'Mystery of “chirping” pyramid decoded', by: 'Nature News', url: 'https://www.nature.com/news/2004/041213/full/news041213-5.html', year: 2004 };
const karst = { title: 'Karst Detection Beneath the Pyramid of El Castillo, Chichen Itza, Mexico, by Non-Invasive ERT-3D Methods', by: 'Scientific Reports', url: 'https://www.nature.com/articles/s41598-018-33888-9', year: 2018 };
const light = { title: '“Illuminating” the interior of Kukulkan’s Pyramid, Chichén Itzá, Mexico, by means of a non-conventional ERT geophysical survey', by: 'Journal of Archaeological Science', url: 'https://www.sciencedirect.com/science/article/abs/pii/S0305440317301863', year: 2018 };
const sub = { title: 'A Reexamination of the Substructure Inside the Castillo at Chichen Itza, Yucatan, Mexico', by: 'Dominique Rissolo, Scott McAvoy, Travis Stanton and others', url: 'https://isprs-archives.copernicus.org/articles/XLVIII-M-9-2025/1303/2025/', year: 2025 };
const guide = { title: 'Chichén Itzá: Archaeological & Historical Site Guide', by: 'mayan.org', url: 'https://mayan.org/ruins/chichen-itza/' };
const jaguarX = { title: 'Portable XRF analysis for the identification of raw materials of the Red Jaguar sculpture in Chichén Itzá, Mexico', by: 'Quaternary International', url: 'https://www.sciencedirect.com/science/article/abs/pii/S1040618217305906' };
const jaguarW = { title: 'Red Jaguar Throne', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Red_Jaguar_Throne' };
const shadows = { title: 'Chichén Itzá’s Shadows', by: 'Popular Archaeology', url: 'https://popular-archaeology.com/article/chichen-itzas-shadows/' };
const court = { title: 'Soundtrack for the Great Ball Court at Chichen Itza', by: 'David Lubman, Acoustical Society of America', url: 'https://acoustics.org/pressroom/httpdocs/152nd/lubman.html', year: 2006 };
const whisper = { title: 'Whispering gallery at Chichen Itza’s Great Ballcourt: Modern anomaly or original feature?', by: 'David Lubman', url: 'https://www.researchgate.net/publication/284504664_Whispering_gallery_at_Chichen_Itza%27s_Great_Ballcourt_Modern_anomaly_or_original_feature' };
const cenote = { title: 'Sacred Cenote', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Sacred_Cenote' };
const dna = { title: 'Ancient genomes reveal insights into ritual life at Chichén Itzá', by: 'Rodrigo Barquera and others, Nature', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11208145', year: 2024 };
const mpg = { title: 'Ritual sacrifice at Chichén Itzá', by: 'Max Planck Society', url: 'https://www.mpg.de/22037367/', year: 2024 };
const ngBoys = { title: 'Maya sacrifice and DNA at Chichén Itzá', by: 'National Geographic', url: 'https://www.nationalgeographic.com/history/article/maya-sacrifice-dna-chichen-itza-boys', year: 2024 };
const toltec = { title: 'Maya–Toltec controversy at Chichen Itza', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Maya%E2%80%93Toltec_controversy_at_Chichen_Itza' };
const landa = { title: 'Yucatan Before and After the Conquest: VI. Cuculcán. Foundation of Mayapán', by: 'Diego de Landa, translated by William Gates', url: 'https://sacred-texts.com/nam/maya/ybac/ybac10.htm', year: 1937 };
const hancock = { title: 'Fingerprints of the Gods', by: 'Graham Hancock', url: 'https://grahamhancock.com/fingerprints/', year: 1995 };
const whiteGods = { title: 'White gods', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/White_gods' };
const plongeon = { title: 'Augustus Le Plongeon', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Augustus_Le_Plongeon' };
const queen = { title: 'Queen Moo', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Queen_Moo' };
const caracol = { title: 'The Caracol Tower at Chichen Itza: An Ancient Astronomical Observatory?', by: 'Anthony Aveni, Sharon Gibbs and Horst Hartung, Science', url: 'https://www.latinamericanstudies.org/maya/Caracol.pdf', year: 1975 };
const doom = { title: 'The Calendar Inscriptions', by: 'Archaeology', url: 'https://archaeology.org/issues/november-december-2012/collection/calendar-inscriptions/', year: 2012 };
const muons = { title: 'Why are scientists going to scan the Chichén Itzá pyramid with cosmic rays?', by: 'Mexico News Daily', url: 'https://mexiconewsdaily.com/?p=306213', year: 2025 };

const place: Place = {
  id: 'chichen-itza', name: 'Chichén Itzá', where: 'Mexico', lat: 20.6829, lon: -88.5686, people: 'Maya', from: 600, to: 1100,
  hook: 'As the Sun goes down, a snake of light comes to life on the side of a pyramid, and it ends in a stone head with its mouth open.',
  question: 'Did somebody plan the serpent, or did the serpent find the pyramid?',
  when: { hour: 16.4, day: 0, year: 1000 },
  stops: [
    {
      id: 'serpent', title: 'The serpent of light', eye: [-12.9, 1.9, -58.5], look: [9.2, 8.5, -29.7], when: { hour: 17.28, day: 0 },
      text: [
        'Look along the side of the stair. The Sun is low behind your shoulder, and the corner of the pyramid throws its steps across the stone. What is left in the light is a snake, and it runs down to a stone head with its jaws open.',
        'This is not a picture we painted on. It is the real shape, the real bearing and the real Sun. Slide the minute, and watch seven triangles split, shrink and climb away.',
        'Then slide the day. Then do what nobody could do in the year 1000: turn the whole pyramid, and see how soon the snake dies.',
      ],
      claims: ['serpent-weeks', 'serpent-meant', 'serpent-equinox', 'bearing', 'zenith'],
    },
    {
      id: 'castillo', title: 'A mountain of days', eye: [-45.5, 46, -116], look: [0, 9, 0], when: { hour: 16 },
      text: [
        'Fifty-five metres along each foot. Nine terraces. Four stairs of 91 steps, and one step more to go in: 365. On each side, 52 raised panels, the number of years before the Maya and Aztec calendars come round together.',
        'The Spanish called it the Castle. The people here called the god of it Kukulcán, the feathered serpent.',
        'It stood in a city of plaster and paint. Put the colour back and see.',
      ],
      claims: ['size', 'steps', 'built', 'colour', 'doomsday'],
    },
    {
      id: 'clap', title: 'The pyramid that answers', eye: [26.2, 2.4, -48.8], look: [4.8, 8, -28.1], when: { hour: 9.5 },
      text: [
        'Stand at the foot of the stair and clap once. The pyramid chirps back.',
        'Each step returns a small copy of your clap, a moment after the step below it. Low down, the copies come quickly. High up, they come more slowly. Your ear joins them into one falling note, very like the call of the quetzal, the bird whose green tail feathers were worn by lords and gods.',
        'We made this one from the size of the steps alone. No recording. The picture on the stair is the sound itself, time running to the right.',
      ],
      claims: ['chirp', 'quetzal'],
    },
    {
      id: 'inside', title: 'A pyramid in a pyramid in a pyramid', eye: [-67.2, 27, -53.7], look: [-7.5, -1, -2.9], when: { hour: 15.4 },
      text: [
        'In the 1930s archaeologists tunnelled into the Castillo and met a wall. It was the face of another pyramid, whole, with its temple still standing on top.',
        'Then, in the last ten years or so, a team from Mexico’s national university laid electrodes round the foot and listened to how the ground carries a current. They reported a third, smaller pyramid inside the second.',
        'And underneath it all, in the limestone, something full of water. Cut it open.',
      ],
      claims: ['second', 'third', 'water', 'navel'],
    },
    {
      id: 'throne', title: 'The red jaguar', eye: [0.72, 1.05, 1.35], look: [-0.24, 0.36, -0.4], when: { hour: 12 },
      text: [
        'This is what the tunnellers found in the buried temple: a jaguar the red of fresh blood, with spots and eyes of green stone. It had been shut in the dark for perhaps a thousand years.',
        'On its back lay a disc of turquoise mosaic. The back is flat. It is a seat.',
        'It is still in there. The stair to it has been closed to visitors since 2006.',
      ],
      claims: ['jaguar', 'seat'],
    },
    {
      id: 'court', title: 'The court that keeps talking', eye: [-141.1, 1.9, -171.8], look: [-125.6, 4.6, -184.9], when: { hour: 10 },
      text: [
        'The Great Ball Court is 168 metres long, longer than a football pitch and far larger than any other the Maya built. The players struck a heavy rubber ball, most likely with the hip. High on each wall is a stone ring with two snakes wound about it.',
        'Clap here and the walls will not let it go. The sound crosses, comes back, crosses again, for two and a half seconds. And people in the temple at one end have talked quietly with people at the other, 140 metres off.',
        'Some modern Maya have said the voices are their ancestors’.',
      ],
      claims: ['flutter', 'whisper'],
    },
    {
      id: 'cenote', title: 'The well', eye: [60.0, 14, -503.0], look: [96.0, -13, -541.0], when: { hour: 12.6 },
      text: [
        'There are no rivers here. Rain sinks straight through the limestone, and the only water is below, where the roof of a cave has fallen in. The Maya word gave us ours: cenote.',
        'A white road runs from the pyramid to this one. Into it went gold, jade, incense, rubber, and people.',
        'Another pit, near by, held around a hundred children. In 2024 a team read the DNA of 64 of them. All were boys. Many were brothers or cousins, and among them were two pairs of twins. Today’s Maya were part of that study, and the boys are their kin.',
      ],
      claims: ['offerings', 'boys', 'boys-why', 'kin'],
    },
    {
      id: 'warriors', title: 'The twin, 1,100 kilometres away', eye: [134.1, 13.9, -42.2], look: [140.7, 13, -34.1], when: { hour: 15.2 },
      text: [
        'A stone man lies back on his elbows with a dish on his belly, waiting. Behind him two feathered serpents hold up a door that has gone.',
        'Now the odd part. At Tula, far away in the highlands of central Mexico, there is a smaller temple with the same halls of pillars, the same warriors, and the same reclining men. One of these cities was looking hard at the other.',
        'Who was copying whom? And who was Kukulcán: a god, a king, or a stranger who came from somewhere else?',
      ],
      claims: ['tula', 'tula-first', 'kukulcan', 'teacher', 'atlantis'],
    },
    {
      id: 'caracol', title: 'The tower and the evening star', eye: [-178.9, 14, 422.4], look: [-218.2, 14, 407.0], when: { hour: 18.6, day: 40, year: 1000 },
      text: [
        'The Maya wrote about Venus with more care than anyone else we know of before the telescope. In one of their few surviving books, five of its cycles of 584 days are laid against eight years.',
        'This round tower, the Caracol, is turned away from everything round it. Its stair looks out to the north-west. The upright bar of light on the horizon marks where it points.',
        'Each gold speck is one evening on which Venus went down, over eight years from AD 1000. Slide through them and see how far north it goes.',
      ],
      claims: ['venus-stair', 'windows', 'venus-book'],
    },
  ],
  claims: [
    { id: 'serpent-weeks', label: 'measured', text: 'The serpent of light can be seen for weeks round each equinox, and not on one day only.', why: 'Observers say so, and so does our model, which shows seven or more triangles for at least a quarter of an hour on 54 evenings a year. A 2026 study by Orlando Casares Contreras and others follows the pattern from a first faint triangle about 12 February.', sources: [sun, patterns, wiki] },
    { id: 'serpent-meant', label: 'debated', text: 'The builders planned it: they set the pyramid at the one bearing, and carved the heads at the one stair, that would make a snake of light.', why: 'For it: turn our model by ten degrees and the snake is broken or gone, and the only heads are at the lit stair. Against it: that is also the main stair, no Maya text or early visitor is known to mention the light, and the nearby Osario has serpent stairs too, but faces where the equinox Sun cannot do this, as Edwin Krupp pointed out.', sources: [eyes, explore, sun] },
    { id: 'serpent-equinox', label: 'against', text: 'The pyramid is a precise marker of the equinox.', why: 'One evening looks nearly the same as the next for weeks, so it cannot pick out a day. Ivan Šprajc finds that the equinox mattered much less in ancient Mexico than people now believe.', sources: [factFiction, sun] },
    { id: 'bearing', label: 'measured', text: 'The Castillo is turned about 21 degrees east of north.', why: 'That is the figure given by Susan Milbrath, who works on the site’s astronomy. Popular books and websites say anything from 17 to 22.', sources: [bearing21, milbrath] },
    { id: 'zenith', label: 'debated', text: 'Its west side was aimed at the sunset on the days when the Sun passes straight overhead, in late May and in July.', why: 'With the bearing above, our sky puts that sunset within about a degree and a half of square to the west face. But one aim among four sides is not hard to find, and nobody wrote the reason down.', sources: [explore, milbrath] },
    { id: 'size', label: 'measured', text: 'The Castillo is about 55 metres along each side and 24 metres high, or 30 with its temple.', why: 'Those are the usual survey figures. The outer pyramid covers at least one older one completely.', sources: [wiki] },
    { id: 'steps', label: 'debated', text: 'The steps were made to count the days of the year: four times 91, and one.', why: 'The sum works and the Maya year had 365 days. But much of the stairs was rebuilt in the last century, one study counts 92 treads on a stair, and we found no text that says it was meant. It is a good fit, and still a reading.', sources: [wiki, { title: 'Convolution-scattering model for staircase echoes at the temple of Kukulkan', by: 'Acoustics 2008', url: 'https://www.researchgate.net/publication/5325209_Convolution-scattering_model_for_staircase_echoes_at_the_temple_of_Kukulkan', year: 2008 }] },
    { id: 'built', label: 'accepted', text: 'The outer pyramid was built between about AD 900 and 1000, over an older one put up a century or more before.', why: 'The dates rest on carbon, pottery and style, and they are still argued over. The oldest pyramid inside has no secure date.', sources: [karst, sub] },
    { id: 'colour', label: 'speculative', text: 'The whole pyramid was plastered and painted, mostly red.', why: 'Traces of red, green and yellow are reported on a doorway of its temple, and Maya cities were painted. We found no study that gives the colour of the terraces.', sources: [{ title: 'El Castillo', by: 'mayaruins.com', url: 'https://mayaruins.com/chichen/ElCastillo.html' }, wiki] },
    { id: 'doomsday', label: 'against', text: 'The Maya foretold that the world would end in December 2012.', why: 'A great cycle of their long count did turn over then. Only two old texts are known to mention it, and one of them, from Tortuguero, speaks of a god coming down. Neither describes an end of the world, and Maya people never stopped being here.', sources: [doom, { title: 'The Doomsday Prophecy', by: 'National Geographic', url: 'https://www.nationalgeographic.com/travel/article/the-doomsday-prophecy' }] },
    { id: 'chirp', label: 'measured', text: 'A clap before the stair comes back as a chirp that falls from about 796 to 471 hertz in under a fifth of a second.', why: 'David Lubman recorded it and explained it by the row of steps. A team led by Nico Declercq worked it out from the shape of the stair and got those figures. Our own sum, from steps of 26.3 centimetres, agrees within two parts in a hundred.', by: 'David Lubman; Nico Declercq and others', sources: [lubman, declercq] },
    { id: 'quetzal', label: 'debated', text: 'The stair was built to answer in the voice of the quetzal.', why: 'Lubman set recordings side by side and they are strikingly alike. But quetzals live in mountain forests far to the south, nobody wrote it down, and Declercq came to doubt it after hearing much the same from stairs at other holy places. Any long, even stair will do it.', by: 'David Lubman', sources: [nature, lubman] },
    { id: 'second', label: 'measured', text: 'Inside the Castillo stands a whole older pyramid, 33 metres on a side and 17 metres high, with its temple on top.', why: 'Archaeologists tunnelled to it in the 1930s and you could once climb its stair inside the outer one. It has lately been scanned in three dimensions.', sources: [sub, wiki] },
    { id: 'third', label: 'accepted', text: 'Inside that one is a third, about 10 metres high.', why: 'Reported in 2016 from an electrical survey, which sees differences in how well things carry a current. Nobody has dug to it, so its shape in our cutaway is a guess. A scan with cosmic rays was being set up in late 2025.', sources: [light, guide, muons] },
    { id: 'water', label: 'accepted', text: 'A flooded hollow lies in the rock under the pyramid, about 20 metres by 16.', why: 'The survey found a body that carries current as water-soaked ground does. It is a reading of instruments: nobody has been in. How deep it is and what its walls look like are our guess.', sources: [karst] },
    { id: 'navel', label: 'speculative', text: 'The pyramid was set there because of the hidden water: a mountain standing on a door to the world below.', why: 'It suits all we know of how the Maya saw caves and wells. But this whole country is full of holes, and nothing shows that the builders knew of this one. Explorers under Guillermo de Anda have looked for a way in through caves near by.', sources: [karst, { title: 'Cave full of untouched Maya artifacts found at Chichén Itzá', by: 'Smithsonian Magazine', url: 'https://www.smithsonianmag.com/smart-news/cave-full-untouched-maya-artifacts-found-chichen-itza-180971622/', year: 2019 }] },
    { id: 'jaguar', label: 'measured', text: 'The jaguar is painted with a red that contains cinnabar, an ore of mercury, and set with more than 70 discs of green stone.', why: 'Researchers read its chemistry with a hand-held X-ray device. Counts of the discs differ by one, and so do accounts of what its teeth are made of.', sources: [jaguarX, jaguarW] },
    { id: 'seat', label: 'speculative', text: 'It was a throne, and rulers sat on it.', why: 'Jaguar seats are common in Maya pictures of kings, which makes it a fair guess. A disc of turquoise lay on its back, so by the end it may have been an altar, or kept a place for someone who was not coming back.', sources: [jaguarW, shadows] },
    { id: 'flutter', label: 'measured', text: 'A clap between the walls of the ball court flutters a little over four times a second for about two and a half seconds.', why: 'Lubman measured it. The walls are about 82 metres long, 8.5 high and 36 apart, and hard and parallel, which is all it takes.', by: 'David Lubman', sources: [court] },
    { id: 'whisper', label: 'debated', text: 'The court was designed so that quiet voices would carry from the temple at one end to the temple at the other.', why: 'That voices carry about 140 metres is well reported, and the walls seem to guide them. The conductor Leopold Stokowski tried to find the secret in the 1930s and failed. Lubman himself asks in a title whether this is an original feature or a modern accident.', sources: [whisper, court] },
    { id: 'offerings', label: 'measured', text: 'The Sacred Cenote held gold, jade, incense, rubber, cloth and the bones of about 200 people.', why: 'Edward Thompson began dredging it in 1904, and others followed. The bones are of men, women and children. Not all show signs of a violent death.', sources: [cenote, { title: 'Chichén Itzá’s Sacred Cenote', by: 'Historical MX', url: 'https://historicalmx.org/items/show/18' }] },
    { id: 'boys', label: 'measured', text: 'Of 64 children from an underground store near the cenote whose DNA was read, every one was a boy, and there were two pairs of twins.', why: 'The remains were found in 1967. Many of the boys were close relations. The study dates them to about AD 500 to 900; the team’s press office says some were laid there later than that.', by: 'Rodrigo Barquera and others', sources: [dna, mpg] },
    { id: 'boys-why', label: 'speculative', text: 'They were killed in rites for rain and maize, and chosen in pairs to recall the Hero Twins of Maya story.', why: 'The researchers raise it, and the twins are hard to pass over. But no marks of a blade are reported on the bones, so how they died is not known, and nobody left a word about why.', sources: [mpg, ngBoys, dna] },
    { id: 'kin', label: 'measured', text: 'The boys’ people never vanished. Maya living in the area today carry on the same line.', why: 'The study compared the old DNA with that of people who live there now. The main change is in genes that fight infection, which fits the diseases that came with the Spanish.', sources: [dna] },
    { id: 'tula', label: 'debated', text: 'Toltec warriors from Tula conquered Chichén Itzá and rebuilt it in their own style.', why: 'This was the standard story for much of the last century, argued by J. Eric Thompson among others. No battle has been found, and most who work there now think of trade, marriage and shared fashion instead.', sources: [toltec] },
    { id: 'tula-first', label: 'debated', text: 'It went the other way: Chichén Itzá had these buildings first, and Tula copied them.', why: 'The Temple of the Warriors is far bigger and finer than its twin, and newer dates put the rise of Chichén Itzá before Tula’s best years. The dates of the key buildings are not firm enough to settle it.', sources: [toltec, { title: 'Alternative Narratives and Missing Data: Refining the Chronology of Chichen Itza', url: 'https://www.academia.edu/5092076/_2014d_Alternative_Narratives_and_Missing_Data_Refining_the_Chronology_of_Chichen_Itza', year: 2014 }] },
    { id: 'kukulcan', label: 'debated', text: 'Kukulcán was a real man as well as a god: a lord who ruled here, founded the city of Mayapán, and went back to Mexico.', why: 'The friar Diego de Landa wrote this down in the 1560s from what Maya people told him. He wrote centuries after the event, and he was the same man who burned their books.', sources: [landa, { title: 'Burning the Maya Books: The 1562 Tragedy at Mani', by: 'Popular Archaeology', url: 'https://popular-archaeology.com/article/burning-the-maya-books-the-1562-tragedy-at-mani/' }, { title: 'Kukulkan', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Kukulkan' }] },
    { id: 'teacher', label: 'against', text: 'Kukulcán was a pale, bearded teacher from across the sea, a survivor of a lost civilisation who brought its knowledge to the Maya.', why: 'The feathered serpent is far older than the Spanish. The pale skin is not: it turns up in accounts written after the conquest, and most historians now think it was made then. Everything dug up here grew out of older Maya and Mexican work.', by: 'Graham Hancock and others', sources: [hancock, whiteGods] },
    { id: 'atlantis', label: 'against', text: 'The Maya founded Egypt, by way of Atlantis, and the walls of Chichén Itzá tell the love story of their Queen Móo.', why: 'Augustus and Alice Le Plongeon dug here in the 1870s, took superb photographs, and unearthed and named the chacmool. The story they read on the walls was their own. Nobody could then read Maya writing. Now that we can, there is no Queen Móo.', by: 'Augustus Le Plongeon', sources: [plongeon, queen] },
    { id: 'venus-stair', label: 'debated', text: 'The Caracol’s stair faces the place where Venus sets at its farthest north.', why: 'The stair is given as 27.5 degrees north of west. Our own orbit for Venus puts its farthest setting from AD 1000 to 1008 at 29.6, about two degrees on. Close, for a naked eye and a rough stone edge. The tower has many lines to choose from, though, and some point at nothing.', by: 'Anthony Aveni, Sharon Gibbs and Horst Hartung', sources: [caracol, milbrath] },
    { id: 'windows', label: 'debated', text: 'The three windows left in the broken turret are sight-lines for watching the sky.', why: 'They are said to look towards sunset at the equinox and Venus at its farthest north and south. Accounts differ on which does what, and half the turret has fallen, so nobody can test the rest.', sources: [caracol, { title: 'Ancient Observatories: Chichén Itzá, the Caracol', by: 'Exploratorium', url: 'https://annex.exploratorium.edu/ancientobs/chichen/HTML/caracol2.html' }, { title: 'El Caracol, Chichen Itza', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/El_Caracol,_Chichen_Itza' }] },
    { id: 'venus-book', label: 'measured', text: 'A Maya book, the Dresden Codex, holds a table of Venus: five rounds of 584 days, which come to eight years of 365.', why: 'Anyone can do the sum: both make 2,920 days. The true round of Venus is 583.92 days. The book is not from Chichén Itzá for certain, and was copied later.', sources: [{ title: 'Maya astronomy', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Maya_astronomy' }] },
  ],
  idea: {
    title: 'The one who came from the sea', by: 'Graham Hancock',
    text: [
      'All over ancient America, Hancock says, people remembered the same man. In central Mexico he was Quetzalcoatl. Here he was Kukulcán. The names mean one thing: the serpent with feathers. He arrived from elsewhere. He taught laws, farming, building and the calendar, and he hated killing. Then he went away.',
      'Suppose the memory is true. Suppose that long before the Maya, at the end of the Ice Age, a people who knew the sky and the sea lost their home, and the few who lived went out to teach.',
      'Then look again at the Castillo. A year written in steps. A building that catches the Sun at the turning of the seasons and sends the teacher himself down the stair, in light, twice a year, for a thousand years. Outside, a stone that speaks when you clap. Inside, an older pyramid. Inside that, an older one still. And under them all, dark water.',
      'If you wanted to send a message to people not yet born, you might build something very like this.',
    ],
    claims: ['teacher', 'kukulcan', 'serpent-meant', 'atlantis', 'navel'],
  },
  settle: [
    'Look at the second pyramid’s stair. If its bearing and terraces would also have thrown a serpent of light, somebody was refining an idea. If not, the first snake may have been luck.',
    'A Maya text or drawing that shows light on a stair, or a friar’s note of a crowd at sunset. One line would do.',
    'Detectors of cosmic rays were being made ready in late 2025, to look through the Castillo from its own tunnels. They could show the third pyramid, or a room nobody knows about.',
    'Carbon dates from the wooden beams of the Temple of the Warriors, set beside dates from Tula, would show which twin is the elder.',
    'A diver or a camera in the water under the pyramid. Offerings there would mean that the builders knew.',
  ],
  rebuilt: 'The bearing, foot, height, terraces and steps of the Castillo are published figures. The width of its top, the lean of its walls and the height of the stair’s side are ours, from photographs; changing them still gives seven or eight triangles at the equinox. Buildings are placed from satellite pictures, good to about ten metres, and the Warriors, the Caracol, the ball court’s temples and the small platforms are simplified. The colours are partly guesses. The second pyramid is built to its published size with simplified carving. The third, and the flooded cave, are known only from instruments, and their shapes are invented. The land is levelled, since satellite heights here mostly measure treetops.',
  threads: ['serpents', 'pyramids', 'sky-watchers', 'seven-sages', 'underground'],
};
export default place;
