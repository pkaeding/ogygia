import { inRoom, OUT } from '../../core/hypogeum';
import type { Place } from '../types';

const till = { title: 'An archaeoacoustic study of the Ħal Saflieni Hypogeum on Malta', by: 'Rupert Till, Antiquity 91', url: 'https://eprints.hud.ac.uk/id/eprint/30678/', year: 2017 };
const debertolis = { title: 'Archaeoacoustic Analysis of the Ħal Saflieni Hypogeum in Malta', by: 'Paolo Debertolis, Fernando Coimbra and Linda Eneix', url: 'https://www.um.edu.mt/library/oar/handle/123456789/16630', year: 2015 };
const wolfe = { title: 'The Frequency Spectrum and Geometry of the Ħal Saflieni Hypogeum Appear Tuned', by: 'Kristina Wolfe, Douglas Swanson and Rupert Till', url: 'https://arxiv.org/abs/2010.13697', year: 2020 };
const cook = { title: 'Ancient Architectural Acoustic Resonance Patterns and Regional Brain Activity', by: 'Ian Cook, Sarah Pajot and Andrew Leuchter, Time and Mind 1', url: 'https://icrl.org/wp-content/uploads/2020/02/Brain-Activity-And-Acoustic-Resonance.pdf', year: 2008 };
const devereux = { title: 'A Ceiling Painting in the Hal-Saflieni Hypogeum as Acoustically-Related Imagery: A Preliminary Note', by: 'Paul Devereux, Time and Mind 2', url: 'https://www.researchgate.net/publication/233517380_A_Ceiling_Painting_in_the_Hal-Saflieni_Hypogeum_as_Acoustically-Related_Imagery_A_Preliminary_Note', year: 2009 };
const myths = { title: 'Debunking Urban Legends: The Hypogeum Myths', by: 'Heritage Malta', url: 'https://heritagemalta.mt/news/debunking-urban-legends-the-hypogeum-myths/' };
const unesco = { title: 'Ħal Saflieni Hypogeum', by: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/130/' };
const zammit = { title: 'Great Excavations: Zammit at the Ħal-Saflieni Hypogeum', by: 'World Archaeology', url: 'https://www.world-archaeology.com/great-discoveries/great-excavations-zammit-at-the-hal-saflieni-hypogeum/' };
const wiki = { title: 'Ħal Saflieni Hypogeum', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/%C4%A6al_Saflieni_Hypogeum' };
const magri = { title: 'Manuel Magri', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Manuel_Magri' };
const mifsud = { title: 'The Subterranean Sanctuary at Ħal Saflieni', by: 'Anton and Simon Mifsud', url: 'https://www.um.edu.mt/library/oar/bitstream/123456789/46938/1/The_subterranean_sanctuary_at_%C4%A6al_Saflieni_1999.pdf', year: 1999 };
const smithsonian = { title: 'Malta’s Hypogeum, One of the World’s Best Preserved Prehistoric Sites, Reopens to the Public', by: 'Smithsonian Magazine', url: 'https://www.smithsonianmag.com/travel/maltas-hypogeum-one-worlds-best-preserved-prehistoric-sites-reopens-public-180963397/' };
const google = { title: 'Unveiling an underground prehistoric cemetery', by: 'Google Arts & Culture', url: 'https://artsandculture.google.com/story/unveiling-an-underground-prehistoric-cemetery-hal-saflieni-hypogeum/VAWRqaDlq4nMIA?hl=en' };
const modern = { title: 'Hal Saflieni Hypogeum (Ancient Temple)', by: 'The Modern Antiquarian', url: 'https://www.themodernantiquarian.com/site/10617/hal-saflieni-hypogeum' };
const blue = { title: 'Hal Saflieni Hypogeum', by: 'Exploring the World in Blue Velvet of Sark', url: 'https://blue-velvet-exploring-the-world.blogspot.com/2017/05/hal-saflieni-hypogeum.html', year: 2017 };
const tarxien = { title: 'Tarxien Temples', by: 'Heritage Malta, Google Arts & Culture', url: 'https://artsandculture.google.com/partner/tarxien-temples' };
const fat = { title: 'The Death Cults of Prehistoric Malta', by: 'Scientific American', url: 'https://www.scientificamerican.com/article/the-death-cults-of-prehistoric-malt-2005-01/' };
const beauty = { title: 'Sleeping Beauty of the Underworld', by: 'Archaeotravel', url: 'https://archaeotravel.eu/sleeping-beauty-of-the-underworld/' };
const wikidata = { title: 'The Sleeping Lady of Ħal-Saflieni', by: 'Wikidata', url: 'https://www.wikidata.org/wiki/Q1809373' };
const lost = { title: 'Stranger things: the mystery of the lost children of Hal Saflieni Hypogeum', by: 'Guide Me Malta', url: 'https://www.guidememalta.com/stranger-things-the-mystery-of-the-lost-children-of-hal-saflieni-hypogeum/' };
const skulls = { title: 'Why are these elongated skulls at Hal Saflieni Hypogeum shrouded in mystery?', by: 'Guide Me Malta', url: 'https://www.guidememalta.com/en/why-are-these-elongated-skulls-at-hal-saflieni-hypogeum-shrouded-in-mystery' };
const lovin = { title: 'Mystery Of Malta’s Elongated Skulls Could Soon Be Solved', by: 'Lovin Malta', url: 'https://lovinmalta.com/news/mystery-of-maltas-elongated-skulls-could-soon-be-solved/' };
const collins = { title: 'Malta Skulls', by: 'Andrew Collins', url: 'https://www.andrewcollins.com/page/articles/maltaskulls.htm' };
const maat = { title: 'Review of Graham Hancock’s Underworld', by: 'The Hall of Ma’at', url: 'https://www.hallofmaat.com/lostciv/review-of-graham-hancocks-underworld/' };
const hancock = { title: 'Underworld Review', by: 'Graham Hancock’s own site', url: 'https://grahamhancock.com/archive-review3/' };
const bridge = { title: 'Geomorphological evidence of the Malta-Sicily land-bridge during the Last Glacial Maximum inferred from seismic profiles', by: 'Rossi, Prampolini, Galea and others', url: 'https://iris.unimore.it/handle/11380/1373368', year: 2025 };
const latnija = { title: 'Human presence in Malta earlier than previously thought', by: 'Max Planck Society', url: 'https://www.mpg.de/24496805/human-presence-in-malta-earlier-than-previously-thought', year: 2025 };
const carts = { title: 'The cart ruts of Malta: an applied geomorphology approach', by: 'Derek Mottershead, Alastair Pearson and Martin Schaefer, Antiquity 82', url: 'https://researchportal.port.ac.uk/en/publications/the-cart-ruts-of-malta-an-applied-geomorphology-approach/', year: 2008 };
const ruts = { title: 'Misraħ Għar il-Kbir', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Misra%C4%A7_G%C4%A7ar_il-Kbir' };
const rutsAge = { title: 'Malta Cart Ruts: What the Evidence Really Shows', by: 'Spoken Past', url: 'https://spokenpast.com/articles/malta-cart-ruts/' };
const giants = { title: 'The Legend of The Giantess of Ggantija', by: 'Oh My Malta', url: 'https://ohmymalta.com.mt/2023/08/31/the-legend-of-the-giantess-of-ggantija', year: 2023 };
const race = { title: 'The Hypogeum of Hal Saflieni and an unknown race with elongated skulls', by: 'Ancient Origins, quoting National Geographic from the 1920s', url: 'https://www.ancient-origins.net/ancient-places-europe/hypogeum-hal-saflieni-and-unknown-race-elongated-skulls-001190?page=1' };
const ggantija = { title: 'Ġgantija', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/%C4%A0gantija' };
const mnajdra = { title: 'Astronomy and Intentionality in the Temples of Mnajdra', by: 'Tore Lomsdalen', url: 'https://www.academia.edu/6398562/Astronomy_and_Intentionality_in_the_Temples_of_Mnajdra_Essay_by_Tore_Lomsdalen' };
const event = { title: 'The 4.2 ka Event and the End of the Maltese “Temple Period”', by: 'Huw Groucutt and others, Frontiers in Earth Science', url: 'https://www.frontiersin.org/journals/earth-science/articles/10.3389/feart.2021.771683/full', year: 2022 };
const nautilus = { title: 'Why a Thriving Civilization in Malta Collapsed 4,000 Years Ago', by: 'Nautilus', url: 'https://nautil.us/why-a-thriving-civilization-in-malta-collapsed-4000-years-ago-237483' };
const genomes = { title: 'Ancient Maltese genomes and the genetic geography of Neolithic Europe', by: 'Bruno Ariano and others, Current Biology', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9245899', year: 2022 };

const room = (id: string) => ({ eye: inRoom(id, 'eye'), look: inRoom(id, 'look'), stay: true, when: { hour: 12 } });

const place: Place = {
  id: 'hal-saflieni', name: 'Ħal Saflieni Hypogeum', where: 'Paola, Malta', lat: 35.8697, lon: 14.5069, people: 'The temple people of Malta', from: -3999, to: -2499,
  hook: 'Under a street in Malta is a temple built downwards: three storeys cut from solid rock by lamplight, with a room that answers a low voice.',
  question: 'Did they carve the room first and find the voice in it, or hear the voice and carve the room round it?',
  when: { hour: 17.2, day: 20, year: -2799 },
  stops: [
    {
      id: 'tarxien', title: 'A temple in the light', ...OUT.tarxien!, when: { hour: 15.3, day: 292 },
      text: [
        'About 2800 BC, on a low hill above the harbour. The people of these small islands build with stones as tall as a room, and have done so for centuries.',
        'Look at the front. Two posts and a lintel make a door, with a bigger set round it. The wall curves in like arms. Above, each course leans out over the last.',
        'Remember this face. A few minutes’ walk west, somebody carved it again, where the Sun has never been.',
      ],
      claims: ['age', 'tarxien-near', 'giants'],
    },
    {
      id: 'found', title: '1902: a hole in the cistern', ...room('found'),
      text: [
        'Paola is growing, and new houses need water tanks. Men cutting a cistern feel the floor give way. Below them is a cave. In the cave are the dead, packed in red earth.',
        'The builders are said to have kept quiet and carried on. Word got out. A Jesuit priest, Father Manuel Magri, was put in charge of clearing it. In 1907 he died suddenly in Tunisia, and his notes were never found.',
        'So we have lost the story of what lay where. Temi Zammit, Malta’s great archaeologist, took over and wrote down all he could.',
      ],
      claims: ['found', 'magri', 'cave'],
    },
    {
      id: 'hall', title: 'A building with no outside', ...room('hall'),
      text: [
        'You have come down to the middle storey. Posts, lintels, windows, a roof closing in rings. Every one is carved from the living rock, and not one of them holds anything up.',
        'Some doorways lead on into the dark. Others are blind, a door drawn in stone. Red ochre covers the walls.',
        'They had flint, volcanic glass and antler. No metal. Somebody lay on one elbow by a small flame and cut away everything that was not temple.',
      ],
      claims: ['carved', 'tools', 'ochre'],
    },
    {
      id: 'oracle', title: 'The painted room', ...room('oracle'),
      text: [
        'Look up. Spirals and discs in red ochre run over the ceiling of the Oracle Room. They start small by the door and grow as you go in.',
        'They lead towards that hole on the left, at the height of a mouth. It is an oval niche 65 centimetres tall and half a metre deep. In 1920 the traveller William Griffiths wrote that a word spoken there was “magnified a hundred-fold” and could be heard all through the place.',
        'A man may stand there and speak low, and people in other rooms will hear a voice with no body.',
      ],
      claims: ['ceiling', 'niche', 'low-voice'],
    },
    {
      id: 'hum', title: 'Hum to the hill', ...room('hum'),
      text: [
        'A room is an instrument. When a sound wave just fits between two walls, it stays, and grows. Here you can see it. Gold is squeezed air, blue is stretched air, and the dark bands are places where your note is silent.',
        'Slide the note slowly. Between the room’s notes it is dull. Then, near 69 hertz, it wakes. Real ones die away over some eight or nine seconds, so the next breath lands on the last.',
        'This is our own sum for a plain box of this length. Try the notes that people measured in the real room, and see where we miss.',
      ],
      claims: ['till', 'debertolis', 'sum', 'tuned', 'brain'],
    },
    {
      id: 'holy', title: 'The Holy of Holies', ...room('holy'),
      text: [
        'Here is the face you saw in the sunlight. A door within a door within a door, and a roof stepping out over your head. It is as if they had folded the temple inwards and hidden it.',
        'It has been very useful. The real temples have all lost their roofs. This is the best clue anybody has to how they looked.',
        'No bones were found in here. The name is modern. What was it for?',
      ],
      claims: ['holy-front', 'no-bones', 'solstice', 'mnajdra'],
    },
    {
      id: 'lady', title: 'The Sleeping Lady', ...room('lady'),
      text: [
        'She is twelve centimetres long, and five thousand years old. She lies on her side on a couch, with one hand under her head.',
        'One account puts her in this deep pit beside the main hall. Another says a different room. The notes that would have told us are lost.',
        'Is she asleep, or dead, or dreaming? Perhaps people slept down here to be told something. Move the lamp round her, and ask.',
      ],
      claims: ['lady', 'dream', 'pit'],
    },
    {
      id: 'lower', title: 'Seven steps, then nothing', ...room('lower'),
      text: [
        'Seven steps go down to the lowest storey. Then they stop, two metres above the floor.',
        'In the dark, with a lamp in your hand, you would find that out one step too late. A trap for thieves? Steps for a floor of grain that has long been eaten? Or did a wooden ladder finish the job, and rot?',
        'The deepest room lies 10.6 metres under the road. There is water down here now.',
      ],
      claims: ['steps', 'grain', 'depth'],
    },
    {
      id: 'dead', title: 'Seven thousand', eye: [0.5, -2.6, 20.5], look: [0.6, -5.6, 0], when: { hour: 19.15, day: 25 },
      text: [
        'The hill, cut open, with one spark for each of the dead. Slide the year and watch them come.',
        'It sounds like a catastrophe. Do the sum. Seven thousand over fifteen centuries is fewer than five funerals a year. One village could have done it, coming back to the same dark door for sixty generations.',
        'Then, some time after 2500 BC, nobody came. The temples emptied too. Who turned out the last lamp?',
      ],
      claims: ['seven', 'five-a-year', 'skulls', 'children', 'end', 'cousins'],
    },
    {
      id: 'ruts', title: 'Tracks to the sea', ...OUT.ruts!, when: { hour: 15.9, day: 292 },
      text: [
        'Pairs of grooves run over Malta’s bare rock, side by side like railway lines. Some stop at a cliff. Some go into the sea.',
        'Graham Hancock looked at Malta and saw the last hilltops of a larger country. When the ice was at its greatest you could have walked from here to Sicily. He asks whether the temple builders learned their craft on land that is now under water.',
        'These ruts are the sort seen near the Dingli Cliffs. We have borrowed them and set them on a headland closer by. Send something along them.',
      ],
      claims: ['ruts-made', 'ruts-age', 'bridge', 'hancock', 'latnija'],
    },
  ],
  claims: [
    { id: 'age', label: 'accepted', text: 'The Hypogeum was in use from about 4000 to 2500 BC, through the whole age of Malta’s temples.', why: 'Pottery of every phase was found in it, and those phases are dated by radiocarbon at other sites. Very few dates come from the Hypogeum itself, since so much was thrown away.', sources: [unesco, wiki, mifsud] },
    { id: 'tarxien-near', label: 'measured', text: 'The temples of Tarxien stand only a few hundred metres from the Hypogeum. Farmers struck them, and Temi Zammit dug them from about 1915.', why: 'Both sites are there to visit. The distance is usually given as 300 metres; our map makes it nearer 450.', sources: [tarxien, fat] },
    { id: 'giants', label: 'against', text: 'Giants built the temples. On Gozo a giantess named Sansuna carried the stones of Ġgantija, living on broad beans and honey.', why: 'The name Ġgantija itself remembers her, and walls six metres tall explain why. We know of no giant’s bone from any dig here. An early report on the Hypogeum’s dead called them a little under middle height.', by: 'Gozitan legend', sources: [giants, ggantija, race] },
    { id: 'found', label: 'accepted', text: 'Builders cutting a cistern broke into the Hypogeum in 1902. They did not report it at once.', why: 'All accounts agree on the year and on the cistern or foundations. That they hid the find is repeated everywhere, though we did not see a report from the time.', sources: [wiki, zammit] },
    { id: 'magri', label: 'accepted', text: 'Father Manuel Magri, who first cleared the site, died in 1907, and his notes on it have never been found.', why: 'His successor Zammit had to begin without them. Accounts differ on which years Magri dug, between 1903 and 1906.', sources: [zammit, magri] },
    { id: 'cave', label: 'accepted', text: 'The upper storey is the oldest, and began as a natural cave that people widened.', why: 'Its oldest pottery and its rough shape both suggest it. The deeper rooms are more finely cut and seem to follow later.', sources: [google, wiki] },
    { id: 'carved', label: 'accepted', text: 'The carved doorways copy the temples above ground, stone for stone.', why: 'Posts, lintels, porthole slabs and stepped roofs match what still stands outside. It could in principle be the other way round, with the temples copying caves.', sources: [google, smithsonian] },
    { id: 'tools', label: 'accepted', text: 'It was all cut with flint, chert, obsidian and antler. No metal tool has been found.', why: 'Tool marks and finds fit, and the limestone is soft when fresh. We found no published trial that timed the work.', sources: [mifsud, wiki] },
    { id: 'ochre', label: 'measured', text: 'Red ochre was washed over many of the walls of the middle storey, and painted on some ceilings.', why: 'It can still be seen, though it is fading. That is why few visitors are let in each day.', sources: [google, mifsud, smithsonian] },
    { id: 'ceiling', label: 'measured', text: 'The spirals on the Oracle Room’s ceiling are 25 to 41 centimetres across, and grow larger towards the niche.', why: 'They were described and measured by several researchers. Our drawing of them follows those sizes, and the pattern in between is ours.', sources: [devereux, debertolis] },
    { id: 'niche', label: 'debated', text: 'The niche was made for a voice, so that an oracle could speak to people in other rooms.', why: 'Sound made in the room does carry through the middle storey, but Till found that speech becomes a blur. No writing or find says who spoke, or whether anybody did.', by: 'Paul Devereux and others', sources: [devereux, till] },
    { id: 'low-voice', label: 'measured', text: 'The room answers a deep man’s voice. In tests a woman’s voice, a horn and a conch shell stirred little or nothing.', why: 'Tested on site in 2014 with singers, drums and horns. It follows from the size of the room. It does not tell us that women had no part here: drums stirred it too.', sources: [debertolis, till] },
    { id: 'till', label: 'measured', text: 'Rupert Till measured the Oracle Room’s main notes at 41, 72 and 76 hertz, and found low sounds elsewhere on the storey ringing for up to 16 seconds.', why: 'He played test signals and recorded the answer. At 63 hertz the ring outside was half as long again as inside the Oracle Room.', by: 'Rupert Till', sources: [till] },
    { id: 'debertolis', label: 'measured', text: 'Another team measured a double peak, at about 70 and 114 hertz.', why: 'They worked with voices and drums in February 2014. The two teams agree near 70 and not near 110, which shows how much the method matters.', by: 'Debertolis, Coimbra and Eneix', sources: [debertolis] },
    { id: 'sum', label: 'debated', text: 'A plain box five metres long should ring near 34 and 69 hertz, which catches the measured note near 70 and misses the one at 41.', why: 'This is our sum. We set the width and height by two of Till’s notes, so only the length is a fair test. The real room is curved, with side rooms that change its lowest notes.', by: 'Ogygia', sources: [till, smithsonian] },
    { id: 'tuned', label: 'speculative', text: 'The builders tuned the storey on purpose, cutting several rooms to within 10 to 25 centimetres so that their notes make a scale of even steps.', why: 'Three researchers argue it from measured peaks and a computer model. Any group of rooms has some pattern, and nobody has yet shown how rarely one like this comes by chance.', by: 'Kristina Wolfe, Douglas Swanson and Rupert Till', sources: [wolfe] },
    { id: 'brain', label: 'speculative', text: 'Sound at 110 hertz quietens the speaking side of the brain and lets another state of mind in.', why: 'In 2008 a pilot study of 30 people heard tones from 90 to 130 hertz. At 110 the balance at the front of the brain shifted from left to right. It was small, and we found no large repeat.', by: 'Ian Cook, Sarah Pajot and Andrew Leuchter', sources: [cook] },
    { id: 'holy-front', label: 'accepted', text: 'The Holy of Holies shows how the temples above were roofed: with rings of stone, each overhanging the last, and a flat top.', why: 'The carved courses are clear, and a few temple walls lean in the same way. Whether the middle was closed with stone, wood or clay is still argued.', sources: [google, smithsonian] },
    { id: 'no-bones', label: 'accepted', text: 'No human bones were recovered from the Holy of Holies.', why: 'So it is reported. The early digging was badly recorded, so we cannot be sure that none had been cleared out.', sources: [google] },
    { id: 'solstice', label: 'speculative', text: 'At midwinter, light once fell through the first opening above and lit the front of the Holy of Holies.', why: 'It is said that the room seems to face the right way. The opening above has been destroyed, and we found no survey that traces the ray.', sources: [wiki] },
    { id: 'mnajdra', label: 'debated', text: 'At Mnajdra, on the south coast, a temple was built to catch the equinox sunrise down its middle and the solstice sunrises on the edges of two slabs.', why: 'The light does this today and has been measured and photographed. Whether it was meant, or only the equinox line was, is argued, because most of Malta’s temples do not do it.', sources: [mnajdra] },
    { id: 'lady', label: 'measured', text: 'The Sleeping Lady is a clay figure 12.2 centimetres long and 7 high, now in the museum in Valletta.', why: 'She can be seen and measured. Where she was found is less sure. A deep pit by the Main Chamber is the usual answer, and some say the Oracle Room.', sources: [wikidata, beauty] },
    { id: 'dream', label: 'speculative', text: 'She shows somebody sleeping in the Hypogeum to receive a dream, as pilgrims later did in Greek temples.', why: 'It is an old and popular reading, and nothing found with her tests it. She could as easily stand for death, or for a person at rest. She lay among the dead, and has no label.', sources: [beauty] },
    { id: 'pit', label: 'speculative', text: 'The two-metre pit was used for keeping snakes, or for gifts.', why: 'It is called the Snake Pit in every guidebook. We found no report of a snake bone in it.', sources: [modern, blue] },
    { id: 'steps', label: 'speculative', text: 'The seven steps that end in the air were a trap for intruders.', why: 'The two-metre drop is real. The purpose is a guess, and a missing ladder or a fill that has since gone would explain it as well.', sources: [modern] },
    { id: 'grain', label: 'debated', text: 'The lowest storey was a store, perhaps for grain, and not a tomb.', why: 'One account says it held no bones or gifts, only water. Others say the dead were laid there too. The digging that could have told us was poorly recorded.', sources: [unesco, modern] },
    { id: 'depth', label: 'measured', text: 'The deepest room lies 10.6 metres below the road.', why: 'The figure is widely given and fits three storeys cut one under another. We did not see the survey behind it.', sources: [blue] },
    { id: 'seven', label: 'debated', text: 'About 7,000 people were buried here.', why: 'It is an estimate. Zammit counted 119 right kneecaps in a block of soil three metres by one by one, then multiplied by the space. Nobody has counted the rest, because most of it was thrown out.', by: 'Temi Zammit', sources: [myths, unesco] },
    { id: 'five-a-year', label: 'debated', text: 'A single village of about 130 people could have filled the Hypogeum in 1,500 years.', why: 'This is our sum. It takes 7,000 dead and 35 deaths a year for each thousand living, which is a guess for early farmers. If only some people were laid here, the village was larger.', by: 'Ogygia', sources: [myths, unesco] },
    { id: 'skulls', label: 'against', text: 'The long skulls found here belonged to another kind of human, a line of serpent priests with no seam along the top of the head.', why: 'Zammit called some skulls long-headed, which is a common human shape. Eleven were measured in 1912, and that report says nothing of missing seams. The museum says researchers are welcome to look.', by: 'Vittorio Di Cesare and Adriano Forgione', sources: [skulls, lovin, myths, collins] },
    { id: 'children', label: 'against', text: 'A teacher and a class of children went into the tunnels and were never seen again.', why: 'National Geographic passed it on in August 1940. No newspaper, name or grieving family has been found, and the Hypogeum has no fallen passage. It may have been told to keep children out of holes.', by: 'As retold by Richard Walter', sources: [myths, lost] },
    { id: 'end', label: 'debated', text: 'The temple people vanished in a sudden disaster about 2350 BC.', why: 'Tree rings do show a climate shock about then. But newer dating suggests a slow decline over the centuries before, and plague, poor soil and newcomers are all possible.', sources: [nautilus, event] },
    { id: 'cousins', label: 'measured', text: 'Three people buried on Gozo near the end came from a population of only some hundreds, with many marriages between relatives.', why: 'It is read from long repeated stretches in their DNA. Three people from one tomb are few, so it may not hold for all Malta.', sources: [genomes] },
    { id: 'ruts-made', label: 'accepted', text: 'Wooden carts with wheels 1.40 metres apart could have worn the ruts into wet limestone.', why: 'Rock tests show that this stone loses most of its strength when wet. Skids and slides have also been proposed.', sources: [carts, ruts] },
    { id: 'ruts-age', label: 'debated', text: 'The ruts belong to the age of the temples.', why: 'Zammit thought them prehistoric. No pair has been dated for certain, and much of the evidence points to classical and Roman times. They need not all be of one age.', by: 'Temi Zammit', sources: [rutsAge, ruts] },
    { id: 'bridge', label: 'measured', text: 'In the last ice age, with the sea about 120 to 130 metres lower, dry land joined Malta to Sicily.', why: 'Its western shore has been traced under the sea floor by seismic survey. The sea was back long before any temple we know of.', sources: [bridge] },
    { id: 'hancock', label: 'speculative', text: 'The temple builders, or their teachers, lived on Malta’s lost plains in the ice age, and the oldest temples are under the sea.', why: 'Good drowned land is there and has hardly been searched. No worked block or dated layer has come up from it so far, and the first farmers came long after the sea.', by: 'Graham Hancock, in Underworld', sources: [hancock, maat] },
    { id: 'latnija', label: 'measured', text: 'Hunters crossed about 100 kilometres of open sea to Malta 8,500 years ago, a thousand years before the first farmers.', why: 'Hearths, tools and cooked food were dug from a cave at Latnija and dated. The find was published in 2025, and overturned what everybody had taught.', sources: [latnija] },
  ],
  idea: {
    title: 'The voice in the rock', by: 'Paul Devereux, Linda Eneix, and Wolfe, Swanson and Till',
    text: [
      'Suppose you are cutting a room by the light of one lamp. You sing, because the work is long. One evening the rock sings back. It takes your lowest note, makes it huge, and holds it after you have stopped.',
      'You would not forget that. You would call the others. And when the next room was cut, you would hum as you worked, and cut a little more, and hum again.',
      'Now look at what is there. The red spirals grow towards the one niche where a mouth would fit. A deep voice in that room carries through the whole storey. Three researchers measured the rooms around it and found that their notes climb in even steps, like a scale, and that moving some walls by the length of a hand would spoil it. If they are right, this is a tuned building, 5,000 years old, and its walls are its only score.',
      'And what would it do to you? In a small trial, tones near 110 hertz shifted activity in the front of the brain from one side to the other. Add darkness, no sleep, red walls, the smell of the dead, and a voice with nobody behind it. You would come up those steps another person. The Sleeping Lady may show how.',
      'What it still needs is a fair test. Every small stone room has low notes, and men’s voices live just there. The two teams that measured did not hear quite the same ones. Somebody has to ask how often a hill of plain, untuned caves would look tuned as well.',
    ],
    claims: ['niche', 'low-voice', 'till', 'tuned', 'brain', 'dream'],
  },
  settle: [
    'Measure rock-cut rooms of the same size that nobody calls sacred, cellars and cisterns, and see how often they make a scale by chance.',
    'Repeat the 110 hertz brain study with several hundred people, and with the plan published beforehand.',
    'Father Magri’s notebook. It has never been found, and somebody should keep looking.',
    'Radiocarbon and DNA from the skulls that are left: when they lived, who their parents were, and why the last ones stopped coming.',
    'A careful search of the drowned valleys between Malta and Sicily, for one worked stone.',
  ],
  rebuilt: 'Heights are measured, and the modern towns are painted out. The temple is a typical one with a front like those at Tarxien and Ġgantija, not a copy. The rooms follow descriptions, because we could not reach a surveyed plan. Published sizes used: the Oracle Room a little over five metres long, its niche and its spirals, a pit two metres deep, seven steps and a two-metre drop, a depth of 10.6 metres, and the Sleeping Lady. All other sizes, the ceiling’s pattern, the furniture and the lamps are ours. The cut-open hill puts the rooms on one line and is a diagram. The stone shrine over its door is a guess. The bands of light in the Oracle Room come from our own sum. The ruts are modelled on those near the Dingli Cliffs, and set on a headland where we know of none.',
  threads: ['underground'],
};
export default place;
