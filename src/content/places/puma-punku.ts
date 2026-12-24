import type { Place } from '../types';

const bayes = { title: 'The center cannot hold: A Bayesian chronology for the collapse of Tiwanaku', by: 'Erik J. Marsh and others, PLOS ONE', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10664893', year: 2023 };
const pumaDates = { title: 'A Radiocarbon Chronology of the Pumapunku Complex and a Reassessment of the Development of Tiwanaku, Bolivia', by: 'Jason Yaeger and Alexei Vranich', url: 'https://www.academia.edu/36448246/A_Radiocarbon_Chronology_of_the_Pumapunku_Complex_and_A_Reassessment_of_the_Development_of_Tiwanaku_Bolivia', year: 2013 };
const ritual = { title: 'The Construction and Reconstruction of Ritual Space at Tiwanaku, Bolivia (A.D. 500–1000)', by: 'Alexei Vranich', url: 'https://www.researchgate.net/publication/233638001_The_Construction_and_Reconstruction_of_Ritual_Space_at_Tiwanaku_Bolivia_AD_500-1000', year: 2006 };
const stones = { title: 'The Stones of Tiahuanaco: A Study of Architecture and Construction', by: 'Jean-Pierre Protzen and Stella Nair', url: 'https://escholarship.org/uc/item/2192r04f', year: 2013 };
const vranich = { title: 'Reconstructing ancient architecture at Tiwanaku, Bolivia: the potential and promise of 3D printing', by: 'Alexei Vranich, Heritage Science', url: 'https://doi.org/10.1186/s40494-018-0231-0', year: 2018 };
const gizmodo = { title: 'Scientists Virtually Reconstruct Magnificent Pre-Incan Temple', by: 'Gizmodo', url: 'https://gizmodo.com/scientists-virtually-reconstruct-magnificent-pre-incan-1831051922', year: 2018 };
const archaeology = { title: 'Archaeologists Virtually Recreate Pumapunku', by: 'Archaeology magazine', url: 'https://archaeology.org/news/2018/12/18/181218-bolivia-tiwanaku-pumapunku/', year: 2018 };
const wiki = { title: 'Pumapunku', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Pumapunku' };
const taypikala = { title: 'Building Taypikala: Telluric Transformations in the Lithic Production of Tiwanaku', by: 'John Janusek, Patrick Ryan Williams, Mark Golitko and Carlos Lémuz Aguirre', url: 'https://www.researchgate.net/publication/278705727_Building_Taypikala_Telluric_Transformations_in_the_Lithic_Production_of_Tiwanaku' };
const boat = { title: 'Interactive Dig Tiwanaku: Experimental Archaeology', by: 'Archaeology magazine', url: 'https://interactive.archaeology.org/tiwanaku/project/experiment.html' };
const geo = { title: 'Ancient geopolymer in south-American monument. SEM and petrographic evidence', by: 'Davidovits and others, Materials Letters 235', url: 'https://www.sciencedirect.com/science/article/abs/pii/S0167577X18315982', year: 2019 };
const geoSite = { title: 'Tiahuanaco Monuments (Tiwanaku / Pumapunku), Bolivia are made of geopolymer artificial stones created 1400 years ago', by: 'Geopolymer Institute', url: 'https://www.geopolymer.org/archaeology/tiahuanaco-monuments-tiwanaku-pumapunku-bolivia/' };
const lechtman = { title: 'Architectural cramps at Tiwanaku: copper-arsenic-nickel bronze', by: 'Heather Lechtman, in Metallurgica Andina', year: 1998 };
const feder = { title: 'Foolsgold of the Gods', by: 'Kenneth L. Feder', url: 'https://www.enotes.com/topics/erich-von-daniken/criticism/kenneth-l-feder' };
const daniken = { title: 'Erich von Däniken: Did Gods Come from the Stars?', by: 'The UFO Times', url: 'https://theufotimes.com/articles/erich-von-daniken-ancient-astronauts' };
const gateWiki = { title: 'Gate of the Sun', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Gate_of_the_Sun' };
const gateImage = { title: 'Gateway of the Sun, Tiwanaku', by: 'World History Encyclopedia', url: 'https://www.worldhistory.org/image/2374/gateway-of-the-sun-tiwanaku/' };
const calendar = { title: 'Ancient Calendars and Bolivian Modernity: Tiwanaku’s Gateway of the Sun, Arthur Posnansky, and the World Calendar Movement of the 1930s', url: 'https://digitalcommons.bucknell.edu/fac_journ/479/' };
const hancock = { title: 'Fingerprints of the Gods', by: 'Graham Hancock', url: 'https://archive.org/details/fingerprintsofthegodsbygrahamhancock', year: 1995 };
const posnansky = { title: 'Tihuanacu, the Cradle of American Man, volume II', by: 'Arthur Posnansky', url: 'https://www.bibliotecapleyades.net/arqueologia/tiahuanaco/posnansky8.htm', year: 1945 };
const muller = { title: 'Fingerprints of the Gods, part 2, on the German commission', by: 'Graham Hancock', url: 'https://www.bibliotecapleyades.net/egipto/fingerprintgods/fingerprintgods02.htm', year: 1995 };
const toxodon = { title: 'Insights into Holocene megafauna survival and extinction in southeastern Brazil from new AMS 14C dates', by: 'Quaternary Research', url: 'https://cambridge.org/core/journals/quaternary-research/article/abs/insights-into-holocene-megafauna-survival-and-extinction-in-southeastern-brazil-from-new-ams-14c-dates/38AB0ACF3EE6A9405937A0E22A613F8F', year: 2017 };
const vondrak = { title: 'New precession expressions, valid for long time intervals', by: 'Vondrák, Capitaine and Wallace, Astronomy and Astrophysics 534', url: 'https://doi.org/10.1051/0004-6361/201117274', year: 2011 };
const ours = { title: 'Worked out for this site; the code is tested', by: 'Ogygia' };
const kalaWiki = { title: 'Kalasasaya', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Kalasasaya' };
const sunNotes = { title: 'Interactive Dig Tiwanaku: field notes on astronomy', by: 'Archaeology magazine', url: 'https://interactive.archaeology.org/tiwanaku/fieldnotes/astronomy1.html' };
const tired = { title: 'The “Tired Stones” of Lake Titicaca', by: 'Expedition, Penn Museum', url: 'https://penn.museum/sites/expedition/tired-stones-of-lake-titicaca' };
const levels = { title: 'Holocene variations in Lake Titicaca water level and their implications for sociopolitical developments in the central Andes', by: 'Guédron and others, PNAS', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9926255', year: 2023 };
const names = { title: 'The Quechua names of Viracocha, supposed “Creator God” of the evangelizers', by: 'Pierre Duviols, Allpanchis', url: 'https://alicia.concytec.gob.pe/vufind/Record/REVUCSP_bce60bf0060c46a6c184fe2ea9f7a07e', year: 1977 };
const yearCount = { title: 'The Aymara Year Count: Calendrical Translations in Tiwanaku, Bolivia', by: 'Ethnology', url: 'https://ethnology.pitt.edu/ojs/Ethnology/article/view/6102' };
const badArch = { title: 'Puma Punku: an impossible structure?', by: 'Bad Archaeology', url: 'https://www.badarchaeology.com/bad-data/exotic-places/puma-punku-an-impossible-structure/' };
const lakeLow = { title: 'A new estimate of the Holocene lowstand level of Lake Titicaca, central Andes, and implications for tropical palaeohydrology', url: 'https://www.researchgate.net/publication/249869030_A_new_estimate_of_the_Holocene_lowstand_level_of_Lake_Titicaca_central_Andes_and_implications_for_tropical_palaeohydrology' };
const reef = { title: 'Underwater ritual offerings in the Island of the Sun and the formation of the Tiwanaku state', by: 'Delaere, Capriles and Stanish, PNAS', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6486741', year: 2019 };
const genomes = { title: 'Ancient genomes reveal long-range influence of the pre-Columbian culture and site of Tiwanaku', by: 'Popović and others, Science Advances', url: 'https://www.science.org/doi/10.1126/sciadv.abg7261', year: 2021 };
const betanzos = { title: 'From Sum and Narration of the Incas', by: 'Juan de Betanzos, 1550s, translated by Jared Aragona', url: 'https://open.maricopa.edu/worldmythologyvolume1godsandcreation/chapter/from-sum-and-narration-of-the-incas-which-the-indians-called-capaccuna-who-were-lords-of-the-city-of-cuzco-and-everything-on-the-subject/' };
const willka = { title: 'Willkakuti', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Willkakuti' };
const kiss = { title: 'Andean Atlantis: Race, Science and the Nazi Occult in Bolivia', by: 'The Appendix', url: 'https://theappendix.net/issues/2013/4/andean-atlantis-race-science-and-the-nazi-occult-in-bolivia', year: 2013 };

const place: Place = {
  id: 'puma-punku', name: 'Puma Punku', where: 'Tiwanaku, Bolivia', lat: -16.5617, lon: -68.68, people: 'Tiwanaku', from: 590, to: 720,
  hook: 'Someone made the same stone over and over, with corners so sharp that people ask what machine did it.',
  question: 'Why would anyone cut hard rock like factory parts, fourteen centuries ago?',
  when: { hour: 8.2, day: 40, year: 650 },
  stops: [
    {
      id: 'stones', title: 'The same stone, again and again', eye: [4.4, 1.75, -37.4], look: [11.6, 0.7, -31.8], when: { hour: 16.5, day: 95, year: 2026 },
      text: [
        'You are 3,850 metres up, on a plain with thin air and hard light. In front of you stands a row of grey stones shaped like a capital H. Look for the difference between them.',
        'Each is about a metre tall and weighs some 600 kilos. The faces are flat. The inner corners are square and sharp. Now look along the row.',
        'Behind them lie red slabs as big as rooms. This was Puma Punku, "the gate of the puma" in Aymara. Something knocked it to pieces.',
      ],
      claims: ['alike', 'dates', 'machined', 'corners'],
    },
    {
      id: 'kit', title: 'A box of bricks', eye: [9.4, 1.95, 13.4], look: [10, 0.85, 20], when: { hour: 10.4, day: 95, year: 650 },
      text: [
        'Here are eight H-blocks. Build a wall with them. Where two meet, one above the other, they make a neat niche.',
        'Then take it down, shuffle, and build it again in another order. It still fits. Most great stone walls of the Andes are the opposite: each stone cut for one place, and useless anywhere else.',
        'Now make each stone a few millimetres wrong, and watch what happens by the end of the row. A kit forgives nothing. That may be what all that care was for.',
      ],
      claims: ['alike', 'master', 'geopolymer'],
    },
    {
      id: 'slabs', title: 'Metal poured into stone', eye: [34.3, 1.7, -2.5], look: [32.3, 0.25, -6.6], when: { hour: 16.2, day: 20, year: 650 },
      text: [
        'You are at the edge of the great floor. The biggest slab measures 7.8 by 5.2 metres and weighs around 131 tonnes, about as much as twenty elephants.',
        'Look at the joints. Half an I is cut into each edge, so that two slabs side by side make a whole one. Then someone brought fire up here and poured in bronze.',
        'The recipe is odd too: copper with arsenic and nickel. Go on, pour it.',
      ],
      claims: ['slab', 'bronze', 'poured', 'quarries'],
    },
    {
      id: 'doors', title: 'Doors all the way down', eye: [7.4, 1.75, -8.2], look: [20, 1.45, -7.98], when: { hour: 15.3, day: 60, year: 650 },
      text: [
        'Pieces of many gateways lie about, in several sizes. Each was cut from one stone. What were they doing here?',
        'Alexei Vranich printed small copies of 157 broken pieces and played with them like a puzzle. He thinks that doors of shrinking size stood in line, so that a small court seemed to run on for ever.',
        'We have built one version of that idea. Stand on the line and look in. Then switch back to today, and see how little there is to go on.',
      ],
      claims: ['infinity', 'master', 'peaks'],
    },
    {
      id: 'sun-gate', title: 'The Gate of the Sun', eye: [666.4, 1.75, -824.9], look: [661.4, 1.7, -822.3], when: { hour: 9.6, day: 60, year: 650 },
      text: [
        'A short walk north-east brings you to one stone, 3.8 metres wide, with a door cut through it. In the middle a figure with rays round its face holds a staff in each hand.',
        'Forty-eight winged runners rush towards it from both sides. The crack is old. Many who study it think the gate was moved here, and nobody is sure from where.',
        'The people of the lake told the Spanish that the maker of the world, Viracocha, rose from the water near here, made people out of stone, and set the sky going. Every June, Aymara families still come to Tiwanaku before dawn to greet the Sun.',
      ],
      claims: ['runners', 'staff', 'calendar', 'toxodon', 'viracocha', 'june'],
    },
    {
      id: 'tilt', title: 'Posnansky’s Sun', eye: [765.2, 2.2, -721.7], look: [774.8, 0.75, -717.9], when: { hour: 5.63, day: 273.93, year: 600 },
      text: [
        'You are inside the Kalasasaya, by its south-east corner, at sunrise in December. Arthur Posnansky believed that this corner was set to mark that sunrise. But it was slightly off.',
        'The Earth’s tilt changes slowly, and sunrise creeps along the wall with it. So he asked: when would the wall have been right? His answer needs a tilt of 23° 8′ 48″, and that gave about 15,000 BC.',
        'The red cord is his mark. The gold cord follows the Sun. Slide the years back. With today’s maths his tilt falls near 15,700 BC. His sum was good. Now look at how far apart the marks are, and ask how well you trust the corner.',
      ],
      claims: ['tilt-sum', 'ice-age', 'sunset', 'older-court'],
    },
    {
      id: 'harbour', title: 'A harbour in the sky', eye: [-121, 14, 42], look: [-78, 0.5, -4], when: { hour: 16, day: 200, year: 650 },
      text: [
        'Posnansky looked at this great flat platform and saw a pier, with room for hundreds of ships. Graham Hancock took up the idea. The lake is behind you, 16 kilometres off and over 40 metres down.',
        'Raise it and see. Apart from the soil we dug away round the mound, the land is measured, so the water goes where it would really go.',
        'The lake did matter to them. Divers have found gold, incense burners and a small puma of blue stone, laid on a reef near the Island of the Sun. They took their gifts out by boat and let them sink.',
      ],
      claims: ['harbour', 'offerings', 'peaks', 'descent'],
    },
  ],
  claims: [
    { id: 'dates', label: 'measured', text: 'The great building work at Puma Punku and the nearby Akapana ran from about AD 590 to about AD 720.', why: 'A model built on 102 radiocarbon dates from the city. The start could be anywhere from 530 to 640, and the end from 670 to 790. An earlier study put the start of Puma Punku between 541 and 677. These date things buried in and under the mound, not the cutting of the stones.', sources: [bayes, pumaDates] },
    { id: 'alike', label: 'measured', text: 'The H-blocks are standard parts: many stones here are near copies of one another.', why: 'Jean-Pierre Protzen and Stella Nair measured them one by one and sorted them into types. Many match closely. Some that look the same turn out to differ. An H-block is about 97 by 99 by 55 centimetres.', sources: [stones, vranich] },
    { id: 'machined', label: 'against', text: 'The stones were cut by machines, or by visitors with tools we would call modern.', why: 'Flat faces and sharp inner corners in hard rock deserve the question. But the stones carry the marks of hammerstones and points, and copies that should be identical are not quite. The idea has also been used to take the work away from the people who did it. The archaeologist Kenneth Feder calls that racist.', by: 'Erich von Däniken and others', sources: [daniken, stones, feder] },
    { id: 'corners', label: 'debated', text: 'Tiwanaku masons could have cut the sharp inner corners with stone tools alone.', why: 'Stella Nair tried it. With hammerstones, then blades of flint, jasper and obsidian, she worked to within half a millimetre of her line. She could not match the perfect flatness of the originals. Nobody has yet identified the finer tools they really used.', by: 'Jean-Pierre Protzen and Stella Nair', sources: [stones] },
    { id: 'master', label: 'debated', text: 'The builders made a master copy of each kind of stone, and then cut the rest to match it.', why: 'It explains the repeats very well. No master copy has been picked out for certain.', by: 'Alexei Vranich', sources: [archaeology, vranich] },
    { id: 'geopolymer', label: 'speculative', text: 'The blocks were not carved. They were cast from a kind of ancient concrete, in moulds.', why: 'Joseph Davidovits’s team published microscope pictures of what they read as an artificial binder in the red sandstone, and organic matter in the grey stone. An earlier study by Carlos Ponce Sanginés’s team traced the sandstone to a local quarry; Davidovits disputes the match. We found no independent team that has repeated his result, and the tool marks need explaining.', by: 'Joseph Davidovits and others', sources: [geo, geoSite, stones] },
    { id: 'slab', label: 'accepted', text: 'The largest slab weighs about 131 tonnes.', why: 'It is 7.81 metres long, 5.17 wide and about 1.07 thick. Nobody has put it on a scale: the weight is worked out from its size and the density of the rock. How it was moved is not known.', sources: [wiki] },
    { id: 'quarries', label: 'accepted', text: 'The red sandstone came from hills some 10 to 15 kilometres away, and the grey andesite from across the lake.', why: 'The best match for the andesite is Mount Khapia, with Copacabana as the older suggestion. Big cut blocks still lie along the lake shore, where boats seem to have unloaded them. In 2002 a team with Aymara boat builders carried a stone of about nine tonnes over the lake on a boat of reeds.', sources: [taypikala, tired, boat] },
    { id: 'bronze', label: 'measured', text: 'The clamps at Tiwanaku are an unusual bronze of copper, arsenic and nickel.', why: 'Heather Lechtman analysed them. One clamp held about 95 percent copper, 2 of arsenic and nearly 2 of nickel. Where the nickel came from is not known.', by: 'Heather Lechtman', sources: [lechtman, wiki] },
    { id: 'poured', label: 'accepted', text: 'At Puma Punku the metal was poured molten into the sockets, on the spot.', why: 'The clamps in its south channel were cast in place. Those in the Akapana’s channel were made another way, by hammering bars cold. So the city knew two methods.', sources: [lechtman, wiki] },
    { id: 'infinity', label: 'speculative', text: 'Gateways of shrinking size stood in line, so that one small space seemed to go on without end.', why: 'It came out of handling printed models of 140 grey pieces and 17 slabs. The door sizes do vary. The fragments were found scattered, so more than one plan can be made from them.', by: 'Alexei Vranich', sources: [vranich, gizmodo] },
    { id: 'peaks', label: 'accepted', text: 'Only from the tops of Puma Punku and the Akapana can you see both the lake and the snows of Illimani.', why: 'Protzen and Nair noted it on clear days. That the mounds were raised for the sake of that view is a guess, though a good one.', sources: [stones] },
    { id: 'runners', label: 'measured', text: 'The gate is one block of andesite, 2.8 metres high and 3.8 wide, with 48 winged figures round a figure with two staffs.', why: 'You can count them: three rows of eight on each side.', sources: [gateImage] },
    { id: 'staff', label: 'debated', text: 'The figure in the middle is Viracocha, or an early form of him.', why: 'The likeness to later gods is real, and the story does begin at this lake. But the gate is centuries older than the first written version, and its makers left no writing. Others see Thunupa, the Aymara god of weather, or a living person in a ceremony.', sources: [gateWiki] },
    { id: 'calendar', label: 'speculative', text: 'The carving on the gate is a calendar.', why: 'Arthur Posnansky argued it for decades, and offered it in the 1930s when the world was arguing about calendar reform. The figures can be counted to fit twelve months, and to fit other things too. No second carving has turned up to test it on.', by: 'Arthur Posnansky', sources: [calendar, gateWiki] },
    { id: 'toxodon', label: 'against', text: 'Heads of the toxodon, a beast like a hippo that died out at the end of the ice age, are carved on the gate.', why: 'If so, the carvers had seen one, and the gate would be about 12,000 years old. Toxodons did live in South America until around then. But the heads are small and stylised, and most who study them see birds and other Andean animals.', by: 'Arthur Posnansky, Graham Hancock', sources: [hancock, toxodon, gateWiki] },
    { id: 'viracocha', label: 'accepted', text: 'In the 1550s Andean people told of a maker, Viracocha, who came out of the lake near Tiwanaku and turned an earlier people to stone.', why: 'Juan de Betanzos, who was married to an Inca noblewoman, wrote it down. It reached us through Spanish pens, and some scholars argue that missionaries dressed Viracocha up as a Christian creator.', sources: [betanzos, names] },
    { id: 'june', label: 'measured', text: 'Tiwanaku is a living place of ceremony: the Aymara new year is greeted here each June at sunrise.', why: 'Bolivia made the day a national holiday in 2009. Newspapers were writing about it by 1988. How old the ceremony is in this form is still argued.', sources: [willka, yearCount] },
    { id: 'tilt-sum', label: 'accepted', text: 'The Earth last leaned by Posnansky’s 23° 8′ 48″ in about 15,700 BC, and it will do so again around AD 4300.', why: 'We put his angle into the best long-range formula we know, published in 2011. It agrees with his own answer to within a thousand years, which is remarkable for the curve he had. In between, the lean rose to 24.2° and came back.', sources: [vondrak, posnansky, ours] },
    { id: 'ice-age', label: 'against', text: 'The Kalasasaya was laid out in about 15,000 BC.', why: 'The whole date rests on where a corner stood. Between Posnansky’s mark and the sunrise of AD 600 there is 1.3 metres, seen from 124 metres away: about the width of one standing stone. The walls were a ruin when he measured them, and all four were rebuilt from 1957 to 1960. Dates from the fill say AD 200s to 400s. A German team in the 1920s offered him 9300 BC as well, from the same walls.', by: 'Arthur Posnansky, Graham Hancock', sources: [posnansky, muller, kalaWiki, ritual, ours] },
    { id: 'older-court', label: 'accepted', text: 'The Kalasasaya platform is older than Puma Punku: it was built between the 200s and the 400s.', why: 'Radiocarbon dates from the earth that fills it. It was altered again and again afterwards, so no single date fits every stone.', sources: [ritual] },
    { id: 'sunset', label: 'debated', text: 'Eleven great pillars on the west side marked the sunset through the year, with midwinter over Mount Khapia, where the grey stone came from.', why: 'Leonardo Benítez worked it out from the pillars and the skyline. It uses the west side, not Posnansky’s east, and asks for no ice age. The pillars have been disturbed too.', by: 'Leonardo Benítez', sources: [taypikala, sunNotes] },
    { id: 'harbour', label: 'against', text: 'Puma Punku was a pier on the shore of a much higher Lake Titicaca.', why: 'The lake would have to stand about 37 metres higher than now to wet the foot of the mound. Mud from the lake bed says that over the last few thousand years it has moved by some five metres about its average. A lake from the ice age comes too early, since the mound dates from the AD 500s to 700s. Tiwanaku did have a port, at Iwawi, on the shore we know.', by: 'Arthur Posnansky, Graham Hancock', sources: [hancock, badArch, levels, lakeLow, taypikala, ours] },
    { id: 'offerings', label: 'measured', text: 'Between about AD 790 and 960, Tiwanaku people sank offerings at the Khoa Reef in Lake Titicaca.', why: 'Divers in 2013 brought up gold ornaments, incense burners with the heads of cats, a puma of lapis lazuli and the bones of llamas. Radiocarbon gives 794 to 964.', by: 'Christophe Delaere, José Capriles and Charles Stanish', sources: [reef] },
    { id: 'nordic', label: 'against', text: 'Tiwanaku was built by a "Nordic" race from Atlantis.', why: 'Edmund Kiss, who admired Posnansky’s dates, claimed this because the design looked European to him, and the SS planned an expedition to prove it. Nothing supports it. An older Tiwanaku would only be an older Andean achievement.', by: 'Edmund Kiss', sources: [kiss, genomes] },
    { id: 'descent', label: 'measured', text: 'The people round the lake stayed much the same from AD 300 to 1500, through the rise and the fall of the city.', why: 'Shown by the genomes of 17 people. It speaks for local builders. It does not say which language they spoke, which is still argued.', sources: [genomes] },
  ],
  idea: {
    title: 'A city from the ice age', by: 'Arthur Posnansky and Graham Hancock',
    text: [
      'Begin with the sky, because the sky cannot be forged. Posnansky worked on this place for some thirty-five years. He was sure that the Kalasasaya was a stone calendar, and that its builders did not make mistakes. If it no longer fits the Sun, then it is the Sun that has moved.',
      'He had the angle, and the angle has a date. German astronomers came to check, and argued with him about which ice age date was right.',
      'Then look at the land. A dead flat platform like a quay. A lake that once stood higher. On the gate, heads that looked to him like the toxodon, gone for 12,000 years. A story of a maker who came when it was dark, and began the world again from here.',
      'Graham Hancock put the pieces together: a harbour city of the last ice age, broken by the disaster that ended it, and remembered afterwards as the work of a god. The dates in the mound, on this view, would belong to people who came later and used the ruins.',
    ],
    claims: ['ice-age', 'tilt-sum', 'harbour', 'toxodon', 'dates', 'nordic'],
  },
  settle: [
    'Find the corners as they were first laid. The holes dug for the Kalasasaya’s standing stones should still be in the ground, whatever was done to the walls above. Map them, date what is in them, and run Posnansky’s sum again.',
    'Date the last sunlight on the hidden undersides of the great slabs, where nobody has moved them since they were set.',
    'Give samples of the same H-block and of quarry stone, unlabelled, to three laboratories, and ask which was cast and which was cut.',
    'Look for the workshop. Ten thousand sharp corners must have left heaps of chips and worn-out tools somewhere on this plain.',
  ],
  rebuilt: 'The land, the lake and the size and place of both platforms are real. We dug away the soil round the foot of Puma Punku, so that its lower steps show. The great floor has its true size and its largest slab, but the other slabs, the sockets and the scatter of broken stones are invented to match. The H-blocks have their true outer size; we simplified the cuts. The rebuilt court is our own arrangement after Vranich’s idea. The Kalasasaya is shown whole, with invented stones and without its sunken court. The Gate of the Sun has the right size, count and layout, drawn simply. The reed boats, the cords and the board with years are ours.',
  threads: ['fitted-stones', 'seven-sages', 'sky-watchers', 'floods'],
};
export default place;
