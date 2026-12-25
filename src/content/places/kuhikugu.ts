import type { Place } from '../types';

const sci03 = { title: 'Amazonia 1492: Pristine Forest or Cultural Parkland?', by: 'Michael Heckenberger, Afukaka Kuikuro, Urissapá Tabata Kuikuro and others, Science', url: 'https://courses.washington.edu/war101/readings/Heckenberger_2003.pdf', year: 2003 };
const sci08 = { title: 'Pre-Columbian Urbanism, Anthropogenic Landscapes, and the Future of the Amazon', by: 'Michael Heckenberger and others, Science', url: 'https://bioacoustics.myspecies.info/el/node/144', year: 2008 };
const sciam = { title: 'Lost Garden Cities: Pre-Columbian Life in the Amazon', by: 'Michael Heckenberger, Scientific American', url: 'https://www.scientificamerican.com/article/lost-cities-of-the-amazon/', year: 2009 };
const uf = { title: '‘Pristine’ Amazonian region hosted large, urban civilization, study finds', by: 'University of Florida', url: 'https://archive.news.ufl.edu/articles/2008/08/pristine-amazonian-region-hosted-large-urban-civilization-study-finds.html', year: 2008 };
const nbc = { title: 'How the Amazon’s lost cities worked', by: 'NBC News', url: 'https://www.nbcnews.com/id/wbna26440219', year: 2008 };
const wiki = { title: 'Kuhikugu', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Kuhikugu' };
const pib = { title: 'Kuikuro, Indigenous Peoples in Brazil', by: 'Instituto Socioambiental', url: 'https://pib.socioambiental.org/en/Povo:Kuikuro' };
const earth = { title: 'Intentional creation of carbon-rich dark earth soils in the Amazon', by: 'Morgan Schmidt, Kumessi Waura, Huke Kuikuro, Afukaka Kuikuro and others, Science Advances', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11320335', year: 2023 };
const elder = { title: 'Ancient Amazonians intentionally created fertile “dark earth”', by: 'MIT, by way of EurekAlert', url: 'https://www.eurekalert.org/news-releases/1002008', year: 2023 };
const grannBook = { title: 'The Lost City of Z', by: 'David Grann', url: 'https://en.wikipedia.org/wiki/The_Lost_City_of_Z_(book)', year: 2009 };
const natgeo = { title: 'The man who died searching for the Lost City of Z', by: 'National Geographic', url: 'https://www.nationalgeographic.com/history/article/percy-fawcett-search-lost-city-of-z' };
const hidden = { title: 'More than 10,000 pre-Columbian earthworks are still hidden throughout Amazonia', by: 'Vinicius Peripato and others, Science', url: 'https://pubmed.ncbi.nlm.nih.gov/37797008/', year: 2023 };
const acre = { title: 'Impact of pre-Columbian “geoglyph” builders on Amazonian forests', by: 'Jennifer Watling and others, PNAS', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5338430', year: 2017 };
const upano = { title: 'Two thousand years of garden urbanism in the Upper Amazon', by: 'Stéphen Rostain and others, Science', url: 'https://eprints.ncl.ac.uk/305577', year: 2024 };
const casarabe = { title: 'Lidar reveals pre-Hispanic low-density urbanism in the Bolivian Amazon', by: 'Heiko Prümers and others, Nature', url: 'https://pubmed.ncbi.nlm.nih.gov/35614221/', year: 2022 };
const hancock = { title: 'America Before: The Key to Earth’s Lost Civilization', by: 'Graham Hancock', url: 'https://www.hachette.co.uk/titles/graham-hancock/america-before-the-key-to-earths-lost-civilization/9781473660564/', year: 2019 };
const luke = { title: 'The Basement: Luke Caverns | LiDAR Is Revealing Ancient Cities the Amazon Was Hiding', by: 'The Why Files: Operation Podcast', url: 'https://pocketcasts.com/podcast/the-why-files-operation-podcast/d9e0e3a0-d78f-013a-d9b2-0acc26574db2/the-basement-luke-caverns-lidar-is-revealing-ancient-cities-the-amazon-was-hiding/d26c35e9-1c06-4e17-a8bc-39f6b9fa76e1' };
const meggers = { title: 'Of Lost Civilizations and Primitive Tribes, Amazonia: Reply to Meggers', by: 'Michael Heckenberger, James Petersen and Eduardo Góes Neves, Latin American Antiquity', url: 'https://cambridge.org/core/journals/latin-american-antiquity/article/abs/of-lost-civilizations-and-primitive-tribes-amazonia-reply-to-meggers/E3C525EE7E1DE2A5EF7B23E9631CE5ED' };
const eight = { title: 'The domestication of Amazonia before European conquest', by: 'Charles Clement and others, Proceedings of the Royal Society B', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4528512', year: 2015 };
const flights = { title: 'The Amazon revealed', by: 'Revista Pesquisa FAPESP', url: 'https://revistapesquisa.fapesp.br/en/the-amazon-revealed/' };

const place: Place = {
  id: 'kuhikugu', name: 'Kuhikugu', where: 'Upper Xingu, Brazil', lat: -12.5583, lon: -53.1111, people: 'Ancestors of the Kuikuro and their neighbours', from: 800, to: 1600,
  hook: 'You would swear nobody had ever been here. You are standing in the town ditch.',
  question: 'If a town of a thousand people can vanish under trees, what else is down there?',
  when: { hour: 9, day: 91, year: 1350 },
  stops: [
    {
      id: 'forest', title: 'Nothing was ever here', eye: [629.8, 2, 90.7], look: [595.6, 2.1, 118.4], when: { hour: 15.1, year: 1925 }, stay: true,
      text: [
        'Deep forest at the head of the Xingu. No stone, no wall, no road. For most of the last century the books agreed: this soil is too poor, nobody built anything large here.',
        'The man with the machete is looking for a city. He has just climbed down into a dip in the ground. He gives it no thought.',
        'Take the trees away.',
      ],
      claims: ['town', 'counterfeit', 'vanish'],
    },
    {
      id: 'town', title: 'A town drawn with a compass', eye: [588, 52, 104], look: [306, 0, 212], when: { hour: 7.7 },
      text: [
        'A round plaza 150 metres across, swept bare. Roads leave it as straight as string, with banks along both sides, up to 50 metres wide. People here had no wheels and no carts. They built avenues.',
        'Great thatched houses stand in rings among fruit trees and gardens. Round it all, a ditch and a fence of tree trunks.',
        'The next town was an hour’s walk down the road, and it was built the same way.',
      ],
      claims: ['town', 'roads', 'solstice', 'people'],
    },
    {
      id: 'shore', title: 'Farming fish', eye: [-296, 9.5, 343], look: [-350, 0, 386], when: { hour: 16.4 }, stay: true,
      text: [
        'Where the great road meets the water, the lake was farmed too. Fences of stakes lead the fish into round pens. Low banks hold ponds.',
        'Kuikuro families still build weirs like these. When the archaeologists wanted to know what a bank of earth was for, they could ask.',
        'Bread came from manioc, a root full of cyanide that has to be grated, washed and baked. Somebody worked that out, too.',
      ],
      claims: ['fish', 'eegepe', 'garden'],
    },
    {
      id: 'bread', title: 'How many can this land feed?', eye: [260, 4200, 4300], look: [260, 0, 480], when: { hour: 10 },
      text: [
        'In 1960 Robert Carneiro did a sum among the Kuikuro. Their land, farmed their way, could feed 2,041 people for ever in one place. The village had 145.',
        'The solid ring is the land a town needs, by his figures. The white dashes are halfway to the neighbours.',
        'A thousand people do not fit if every garden rests for 25 years. So either the towns were smaller, or their soil was better than it should have been.',
      ],
      claims: ['carneiro', 'people', 'eegepe', 'natural-soil'],
    },
    {
      id: 'laser', title: 'Be the laser', eye: [385, 470, 640], look: [385, 0, 204], when: { hour: 13.5, year: 2024 },
      text: [
        'You cannot see through a leaf. But fire enough pulses of light at a forest and a few will slip between the leaves, touch the ground, and come back.',
        'Fly over. Then slide the leaves off, from the top down, and look at what is left.',
        'Now try it with too few pulses. "We looked and found nothing" is only as good as the looking.',
        'The Kuikuro first asked the laser planes to stay away, because the maps would be made public. Now Kuikuro pilots fly the drones, and their own association holds the data. The town you find here is one we made up, not a map of theirs.',
      ],
      claims: ['gaps', 'hidden', 'luke', 'whose'],
    },
    {
      id: 'cousins', title: 'Not one lost city. A whole lost country', eye: [-1330, 830, 470], look: [-1330, 0, -280], when: { hour: 9.5, year: 2024 },
      text: [
        'Here are four corners of the Amazon, side by side, as a laser would draw them. The farthest are nearly 3,000 kilometres apart, and they are not the same people or the same age.',
        'Upano was laid out 2,500 years ago, when Rome was a small town. In Bolivia they piled earth 22 metres high. In Acre they dug perfect circles and squares, and left them almost empty.',
        'All four were found or understood within living memory.',
      ],
      claims: ['upano', 'casarabe', 'acre', 'hidden', 'older-source'],
    },
    {
      id: 'smoke', title: 'Five evenings of smoke', eye: [305, 1.9, -687], look: [420, 16, -686], when: { hour: 17.52, day: 72, year: 1925 }, stay: true,
      text: [
        'On 29 May 1925 Percy Fawcett wrote to his wife: "You need have no fear of any failure." Then he walked east with his son Jack and Jack’s friend Raleigh Rimell, to find the city he called Z.',
        'The Kalapalo, who live near here, still tell it. The three men were warned about the people to the east, and went anyway. Each evening the Kalapalo saw their smoke above the trees. After five evenings it stopped.',
        'He was right that there had been great towns here. He was wrong about who built them. He thought it had to be somebody else.',
      ],
      claims: ['smoke', 'z', 'who', 'ms512'],
    },
    {
      id: 'today', title: 'Still round', eye: [240, 100, -500], look: [395, 0, -694], when: { hour: 9.4, year: 2024 },
      text: [
        'This is the same place now, 900 metres north of where we put the old plaza. The satellite picture we built this land from shows a round village, houses in a ring, one straight road running out of it.',
        'The name Kuikuro comes from Kuhikugu. In 1954 measles killed about half of them. They are still here, and they helped write the science you have been reading. Afukaka Kuikuro, a chief, signed the papers of 2003 and 2008.',
        '"Archaeology is a weapon for us," says Kumessi Waurá Kuikuro, a nurse who took part in the digs.',
      ],
      claims: ['descend', 'measles', 'hitsi', 'whose'],
    },
  ],
  claims: [
    { id: 'town', label: 'measured', text: 'Around AD 800 to 1600, planned towns with round plazas, ditches and wide straight roads stood here in the upper Xingu.', why: 'Mapped on foot with satellite positioning, dug, and dated by radiocarbon. Nineteen large settlements were known by 2003, 3 to 5 km apart, and 28 towns, villages and hamlets by 2009. Dates for the first of them differ from source to source, and some say 1,500 years ago.', sources: [sci03, sci08, sciam] },
    { id: 'roads', label: 'measured', text: 'The main roads were up to 50 metres wide, dead straight, with banks of earth along both sides.', why: 'The banks are still there to be measured. Why anyone without carts wanted a road that wide is another matter. Processions between towns are the usual guess.', by: 'Michael Heckenberger and others', sources: [sci03, { title: 'Lost cities of the Amazon revealed', by: 'NBC News', url: 'https://www.nbcnews.com/id/wbna3077413', year: 2003 }] },
    { id: 'solstice', label: 'debated', text: 'The main roads were laid out north-east to south-west to follow the sunrise at midyear.', why: 'The shared direction was reported in 2008, along with the link to the solstice. We know of no separate check on how close the match is from town to town. In our town the great road points at the June sunrise exactly, because we drew it so.', by: 'Michael Heckenberger and others', sources: [uf, nbc] },
    { id: 'people', label: 'debated', text: 'Large towns here held 800 to 1,000 people or more, and the whole region held 50,000.', why: 'Worked out from the size of the sites and the houses in villages today, not from counted houses or graves. One account gives about 2,500 for a whole cluster of towns. Change the guess of people to a house, and every total moves with it.', by: 'Michael Heckenberger and others', sources: [nbc, sciam] },
    { id: 'counterfeit', label: 'against', text: 'The Amazon is a "counterfeit paradise": lush to look at, but its soil could never feed anything larger than a village.', why: 'Betty Meggers argued this from the 1950s into the 2000s, and it was the textbook view. She was right that most of the soil is poor and that people were spread unevenly. The towns, dark earth and earthworks found since show that the limit was not where she put it.', by: 'Betty Meggers', sources: [meggers, sci03] },
    { id: 'vanish', label: 'accepted', text: 'The towns emptied because Old World diseases ran ahead of the Europeans who carried them.', why: 'The upper Xingu towns shrank before outsiders wrote anything down about them, so nobody recorded it. The timing fits, and measles was still doing it in 1954. War, slave raids and drought may have helped.', sources: [pib, eight, sciam] },
    { id: 'fish', label: 'accepted', text: 'People here built dams, ponds and weirs to raise and trap fish.', why: 'Earthworks at the water’s edge match weirs the Kuikuro build today. What each old bank was for is read from that likeness.', sources: [sci08, wiki] },
    { id: 'carneiro', label: 'debated', text: 'The land round one Kuikuro village could have fed 2,041 people for ever, with gardens of three years and long rests between.', why: 'Robert Carneiro’s sum from fieldwork in the 1950s, using 13,350 acres. Others objected that weeds, game and quarrels run out before soil does. The split we use in the slider, 3 years of crops and 25 of rest, is our working back from his total.', by: 'Robert Carneiro', sources: [{ title: 'Manioc agriculture and sedentism in Amazonia: the Upper Xingu example', by: 'Michael Heckenberger, Antiquity', url: 'https://www.cambridge.org/core/journals/antiquity/article/abs/manioc-agriculture-and-sedentism-in-amazonia-the-upper-xingu-example/39CA7051992BFABF4FD4DD4193BC58BA', year: 1998 }, { title: 'Slash-and-burn cultivation among the Kuikuru and its implications for cultural development in the Amazon Basin', by: 'Robert Carneiro', url: 'https://glottolog.org/resource/reference/id/131559', year: 1961 }] },
    { id: 'eegepe', label: 'accepted', text: 'People made the Amazon’s dark earth on purpose, and the Kuikuro still do.', why: 'Soil under an old town and round a village lived in today has the same make-up in the same pattern. Kuikuro farmers describe spreading ash, scraps and charcoal. "When you plant where there is no eegepe, the soil is weak," says the elder Kanu Kuikuro. How much of the ancient soil was planned, and how much was rubbish, is still argued.', sources: [earth, elder] },
    { id: 'natural-soil', label: 'against', text: 'Dark earth is mostly river mud, laid down by nature before people settled on it.', why: 'Put forward in 2021 from one site. A large group of soil scientists and archaeologists answered that the site cannot have been flooded that way, and that dark earths elsewhere rule it out.', by: 'Lucas Silva and others', sources: [{ title: 'A new hypothesis for the origin of Amazonian Dark Earths', by: 'Lucas Silva and others, Nature Communications', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7782733', year: 2021 }, { title: 'Evidence confirms an anthropic origin of Amazonian Dark Earths', by: 'Umberto Lombardo and others, Nature Communications', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9205880/', year: 2022 }] },
    { id: 'garden', label: 'debated', text: 'The Amazon forest itself is partly an old garden, planted and tended by people.', why: 'Of 85 tree species that people domesticated, 20 are among the commonest in the forest, five times the usual share, and they crowd round old sites. Others answer that much of this could date from after 1500, and that wide areas between the rivers show little sign of anyone.', by: 'Carolina Levis and others', sources: [{ title: 'Persistent effects of pre-Columbian plant domestication on Amazonian forest composition', by: 'Carolina Levis and others, Science', url: 'https://eprints.nottingham.ac.uk/40261', year: 2017 }, { title: 'Comment on “Persistent effects of pre-Columbian plant domestication on Amazonian forest composition”', by: 'Crystal McMichael and others, Science', url: 'https://deepblue.lib.umich.edu/handle/2027.42/138830?show=full', year: 2017 }] },
    { id: 'gaps', label: 'measured', text: 'Over dense Amazon forest, only a few laser points in a hundred come from the ground.', why: 'An aeroplane over plots in Acre logged 11.3 points to the square metre, and 0.27 of them on the ground. A low drone logged 381, and still only 0.42 on the ground. Our toy is tuned to the aeroplane.', sources: [{ title: 'Aboveground Biomass Estimation in Amazonian Tropical Forests: a Comparison of Aircraft- and GatorEye UAV-borne LiDAR Data in the Chico Mendes Extractive Reserve in Acre, Brazil', by: 'Marcus d’Oliveira and others, Remote Sensing', url: 'https://www.mdpi.com/2072-4292/12/11/1754/htm', year: 2020 }] },
    { id: 'hidden', label: 'debated', text: 'Between 10,000 and 24,000 ancient earthworks are still hidden under the Amazon forest.', why: 'Lasers have covered 0.08 percent of the basin in this study, and found 24 new sites. The rest is a computer model that fills in the map from them. The model may be out by a lot either way, but it says where to look, and that can be tested.', by: 'Vinicius Peripato and others', sources: [hidden] },
    { id: 'luke', label: 'speculative', text: 'The forest still hides whole cities, not just ditches and mounds.', why: 'Luke Reagan, known as Luke Caverns, argues that the surveys have only begun, and he is helping to plan a very large one. Each big find of the last twenty years supports the hunch. Nothing on the scale of a stone city has turned up, and it cannot be counted until someone looks.', by: 'Luke Reagan (Luke Caverns)', sources: [luke, hidden] },
    { id: 'whose', label: 'measured', text: 'The Kuikuro asked researchers not to fly lasers over their land, and now run the surveys themselves.', why: 'Reported by the project’s own scientists. Flights were dropped because the results would have been public. Data now sit with the Kuikuro association, and need its leave to be used.', sources: [flights, { title: 'To unearth their past, Amazonian people turn to ‘a language white men understand’', by: 'Sofia Moutinho, Science', url: 'https://www.science.org/content/article/unearth-their-past-amazonian-people-turn-language-white-men-understand', year: 2025 }] },
    { id: 'upano', label: 'measured', text: 'In the Upano valley of Ecuador more than 6,000 earth platforms, with straight streets and drained fields, were begun about 500 BC.', why: 'Counted on a laser survey of 300 square kilometres and dated by years of digging. How many lived there at one time is an estimate.', sources: [upano, { title: 'Ancient Amazon civilization developed unique form of ‘garden urbanism’', by: 'Scientific American', url: 'https://www.scientificamerican.com/article/ancient-amazon-civilization-developed-unique-form-of-garden-urbanism/', year: 2024 }] },
    { id: 'casarabe', label: 'measured', text: 'In Bolivia the Casarabe people built two towns of 147 and 315 hectares, with cones of earth up to 22 metres high.', why: 'Laser survey from a helicopter, on sites already dated to about AD 500 to 1400. The number of people is not known.', sources: [casarabe, { title: 'Lasers reveal ancient urban sprawl hidden in the Amazon', by: 'Science News', url: 'https://www.sciencenews.org/article/amazon-lasers-lidar-ancient-urban-system-casarabe-bolivia', year: 2022 }] },
    { id: 'acre', label: 'accepted', text: 'More than 450 great circles and squares in Acre were gathering places, used now and then, where few people lived.', why: 'The shapes are measured: ditches up to 11 metres wide and 4 deep, 100 to 300 metres across. The use is read from how little rubbish lies inside. Plant remains show no wide clearing of the forest to build them.', sources: [acre] },
    { id: 'older-source', label: 'speculative', text: 'Dark earth and the geometry of the earthworks are gifts of a much older civilisation, lost at the end of the Ice Age.', why: 'Graham Hancock’s case is that such skills appear early, spread wide and full-grown. The earliest dated Acre earthworks are some 2,500 years old, though, and dark earth can be watched being made by families today with ash and leftovers. No dated trace of the older teachers has been found.', by: 'Graham Hancock', sources: [hancock, earth, acre] },
    { id: 'pop-y', label: 'debated', text: 'Some Amazon peoples carry a faint trace of ancestry shared with Aboriginal Australians and Papuans.', why: 'Found in the Suruí and Karitiana in 2015, at 2 percent or so, and by other teams since. An old branch that came by way of Siberia would explain it. A crossing of the Pacific, which Hancock thinks worth asking about, would leave other traces that have not been seen.', by: 'Pontus Skoglund, David Reich and others', sources: [{ title: 'Genetic evidence for two founding populations of the Americas', by: 'Pontus Skoglund and others, Nature', url: 'https://ui.adsabs.harvard.edu/abs/2015Natur.525..104S', year: 2015 }, hancock] },
    { id: 'eight', label: 'debated', text: 'At least eight million people lived in the Amazon in 1492.', why: 'Reckoned from how much food the known dark earth could grow. Other careful estimates run from one million to eleven.', by: 'Charles Clement and others', sources: [eight] },
    { id: 'orellana', label: 'debated', text: 'In 1542 the first Europeans down the Amazon passed towns packed along the banks for many miles.', why: 'Gaspar de Carvajal, the friar on Francisco de Orellana’s boats, wrote it down. He was taken for a liar for centuries, partly because he also wrote of Amazons, and partly because later travellers saw only forest. The new finds make him easier to believe. His numbers still cannot be checked.', by: 'Gaspar de Carvajal', sources: [{ title: 'Gaspar de Carvajal', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Gaspar_de_Carvajal' }] },
    { id: 'smoke', label: 'accepted', text: 'Fawcett’s party passed through a Kalapalo village, went east against advice, and their smoke was seen for about five days.', why: 'This is the Kalapalo’s own account, handed down and told to David Grann in 2005. Versions differ on details. No bones have been proved to be his. A skeleton shown in 1951 did not match.', sources: [grannBook, { title: 'The Journalist as Historian: A Case Study', by: 'History News Network', url: 'https://www.hnn.us/article/the-journalist-as-historian-a-case-study' }] },
    { id: 'z', label: 'speculative', text: 'Fawcett’s Z was a memory of these very towns.', why: 'David Grann and others think Fawcett may have stood on such a place without seeing it. But he expected stone ruins "more ancient than the oldest Egyptian discoveries", and nothing shows he had heard the name Kuhikugu.', by: 'David Grann', sources: [grannBook, natgeo, { title: 'Percy Fawcett and the Lost City', by: 'History Today', url: 'https://www.historytoday.com/node/56740' }] },
    { id: 'who', label: 'against', text: 'Z was built by a lost white or Old World people, because the forest’s own peoples could not have done it.', why: 'Fawcett leaned this way, and tied Z to Atlantis. The old towns have the same round plan, pots and weirs as Xingu villages now. The idea came from the prejudice of his day, and it kept him from seeing what he was walking on.', by: 'Percy Fawcett', sources: [natgeo, sci03] },
    { id: 'ms512', label: 'speculative', text: 'Manuscript 512 in Rio de Janeiro describes a real ruined city, seen by fortune hunters in 1753.', why: 'Ten pages, no sure author, with arches and strange letters. Searches in Bahia in the 1840s found nothing, and strange natural rocks may lie behind it. It stirred Fawcett, though the place it tells of is far from the Xingu.', sources: [{ title: 'Manuscript 512', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Manuscript_512' }, natgeo] },
    { id: 'descend', label: 'accepted', text: 'The people who built these towns were ancestors of the Kuikuro and their neighbours.', why: 'Pots, round plazas and weirs run on without a break. The name Kuikuro itself comes from a group that lived at Kuhikugu, by a lake full of fish. Several peoples with different languages share this way of life, so no one group is the only heir.', sources: [pib, sci03] },
    { id: 'measles', label: 'measured', text: 'Measles killed about half the Kuikuro in 1954.', why: 'Given in the history kept by the Instituto Socioambiental. The village of Lahatuá was abandoned after it. Older epidemics in the region went unrecorded.', sources: [pib] },
    { id: 'hitsi', label: 'speculative', text: 'The ditches are the tracks of Hitsi-Hitsi, a hero whose legs became a spear that cut the ground as he walked.', why: 'This is how the Kuikuro have long told it, and some say that both accounts hold some truth. A story like this also shows that people had noticed the ditches, and had asked who made them, long before any scientist came.', by: 'Kuikuro tradition', sources: [{ title: 'A Foundation of Trust', by: 'Sofia Moutinho, Pulitzer Center', url: 'https://pulitzercenter.org/stories/foundation-trust', year: 2025 }] },
  ],
  idea: {
    title: 'The forest is a ruin', by: 'Percy Fawcett, Graham Hancock, Luke Reagan',
    text: [
      'We were taught that the Amazon was the last great wilderness. Suppose it is the opposite: the overgrown garden of a drowned world of towns.',
      'In 1542 the first boat of Europeans came down the river and saw crowded banks. A century later there was silence, and trees. Carvajal was called a liar. Fawcett believed the old rumours, went to look, and was called a madman.',
      'Then the lasers came. Every few years since, the map has had to be redrawn: Acre, Casarabe, Upano, the Xingu. Graham Hancock asks why skills like dark earth appear so widely, and whether they come down from something older still. He points to the strange trace of Australasian ancestry in the blood of some Amazon peoples. Luke Reagan says the surveys have barely begun.',
      'Nearly all of the basin has still not been scanned. Whoever says there is nothing more to find is guessing as well.',
    ],
    claims: ['luke', 'older-source', 'pop-y', 'orellana', 'eight', 'hidden', 'garden'],
  },
  settle: [
    'Scan a fair sample of the basin, squares picked by lot, with enough pulses to see a low bank. Then the "10,000 hidden sites" would be a count and not a model. With the leave of the people who live there.',
    'Read the lake mud. Pollen and charcoal layers, year by year, would show when the fields round these towns were opened and when the trees came back: before or after 1500.',
    'Date dark earth across the whole basin. If it is thousands of years older in one corner than anywhere else, the knowledge had a birthplace.',
    'Ancient DNA from the Amazon, if descendants wish it, would show whether the Australasian trace was stronger long ago.',
  ],
  rebuilt: 'The place is real: the lake, the slope and the round village of today come from satellites. The heights we have are of treetops, so the ground under them is our guess. The old town is invented. Its parts are published sizes from several towns near here (a plaza of 150 m, roads of up to 50 m, 45 hectares, a ditch over 10 m wide and 2 to 3 m deep), but this is not the real plan of Kuhikugu, and we put it a little inland of the lake by choice. Houses follow the great houses of today, and their number is a guess. The fish pens, gardens and people are ours. The four patterns on the lake are drawn from published sizes and are not maps of real sites. The point of the smoke stop is a stand-in: we do not know which village saw it.',
  threads: ['crossings'],
};
export default place;
