import type { Place } from '../types';

const sefton = { title: 'Implications of anomalous relative sea-level rise for the peopling of Remote Oceania', by: 'Juliet Sefton, Andrew Kemp, Simon Engelhart and others, PNAS', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9907147', year: 2022 };
const range = { title: 'Mangrove sediments reveal drivers of Late Holocene sea-level change in the equatorial Pacific Ocean', by: 'Durham University repository', url: 'https://durham-repository.worktribe.com/OutputFile/5154932' };
const mccoy = { title: 'Earliest direct evidence of monument building at the archaeological site of Nan Madol (Pohnpei, Micronesia) identified using 230Th/U coral dating and geochemical sourcing of megalithic architectural stone', by: 'Mark McCoy and others, Quaternary Research', url: 'https://www.cambridge.org/core/journals/quaternary-research/article/earliest-direct-evidence-of-monument-building-at-the-archaeological-site-of-nan-madol-pohnpei-micronesia-identified-using-230thu-coral-dating-and-geochemical-sourcing-of-megalithic-architectural-stone/0338E86D312973BA0B32D56A5D297FAF', year: 2016 };
const smu = { title: 'Age of 1st chief’s ancient tomb reveals Pacific islanders invented new kind of society', by: 'Southern Methodist University, by way of EurekAlert', url: 'https://www.eurekalert.org/news-releases/803624', year: 2016 };
const shen = { title: 'Links between climatic histories and the rise and fall of a Pacific chiefdom', by: 'Chuan-Chou Shen and others, PNAS Nexus', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11443547/', year: 2024 };
const sourcing = { title: 'Sourcing the megalithic stones of Nan Madol', by: 'Mark McCoy and Stephen Athens, Journal of Pacific Archaeology', url: 'https://pacificarchaeology.org/index.php/journal/article/download/68/49/304', year: 2012 };
const ayres = { title: 'Nan Madol', by: 'William Ayres, University of Oregon', url: 'https://pages.uoregon.edu/wsayres/pohnpei/NanMadol.html' };
const mauricio = { title: 'Conversation (Rufino Mauricio on Nan Madol)', by: 'Archaeology Magazine', url: 'https://archive.archaeology.org/1005/etc/conversation.html', year: 2010 };
const skeptoid = { title: 'The Non-Mystery of Nan Madol', by: 'Brian Dunning, Skeptoid', url: 'https://skeptoid.com/episodes/865', year: 2023 };
const wiki = { title: 'Nan Madol', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Nan_Madol' };
const smart = { title: 'Nan Madol, “in the space between things”', by: 'Smarthistory', url: 'https://smarthistory.org/?p=31902' };
const hpo = { title: 'Nan Madol Site', by: 'Pohnpei State Historic Preservation Office', url: 'https://hpo.pohnpeistate.gov.fm/?p=335' };
const photos = { title: 'Ponape: The City Beneath the Waves', by: 'Graham Hancock', url: 'https://grahamhancock.com/galleries/underwater-ruins/ponape' };
const series = { title: 'Ancient Apocalypse Part 2: “What the Sites Mean in a Biblical Worldview”, a hostile review that sums up his dates', by: 'Answers in Genesis', url: 'https://answersingenesis.org/reviews/movies/ancient-apocalypse-part-2/' };
const underworld = { title: 'Underworld: Flooded Kingdoms of the Ice Age', by: 'Graham Hancock', url: 'https://grahamhancock.com/underworld', year: 2002 };
const unesco = { title: 'Nan Madol: Ceremonial Centre of Eastern Micronesia', by: 'UNESCO World Heritage List', url: 'https://whc.unesco.org/en/list/1503' };
const file = { title: 'Nomination file 1503', by: 'UNESCO', url: 'https://whc.unesco.org/uploads/nominations/1503.pdf' };
const survey = { title: 'A new archaeological field survey of the site of Nan Madol, Pohnpei', by: 'Mark McCoy, Helen Alderson and Adam Thompson, Rapa Nui Journal 29(1)', url: 'https://evols.library.manoa.hawaii.edu/items/825459b6-9fd9-473e-be57-83579d88eb27', year: 2015 };
const lidar = { title: 'Airborne LiDAR Reveals a Vast Archaeological Landscape at the Nan Madol World Heritage Site', by: 'Douglas Comer and others, Remote Sensing 11(18)', url: 'https://mdpi.com/2072-4292/11/18/2152', year: 2019 };
const isokelekel = { title: 'Isokelekel', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Isokelekel' };

const place: Place = {
  id: 'nan-madol', name: 'Nan Madol', where: 'Pohnpei, Micronesia', lat: 6.8448, lon: 158.3358, people: 'Pohnpeians under the Saudeleur', from: 1180, to: 1628,
  hook: 'A city of stone logs stands in the sea at the edge of the Pacific. It may not have been built in the sea at all.',
  question: 'Did the builders come to the water, or did the water come to them?',
  when: { hour: 15.6, day: 330, year: 2020 },
  stops: [
    {
      id: 'reef', title: 'A city on a coral reef', eye: [225, 128, 392], look: [-120, 0, 120], when: { hour: 9.2 },
      text: [
        'Ninety-eight islands, every one made by hand. Walls of black basalt columns, filled with coral, set out in blocks with channels between them. Beyond the last wall is the open Pacific.',
        'There was no metal here, no wheel, and nothing to pull a load but people. The archaeologist William Ayres puts the stone and coral moved at 500,000 to 750,000 tonnes.',
        'Now use the control below to send the sea back to where it stood when the work began.',
      ],
      claims: ['count', 'mass', 'fields', 'dry'],
    },
    {
      id: 'tomb-walls', title: 'The house of the dead kings', eye: [39.4, 2.8, 147.2], look: [44.8, 5.4, 84.4], when: { hour: 16.7 },
      text: [
        'This is Nandauwas. The walls stand 5.5 to 7.6 metres high, laid like a log cabin and swept up at the corners like the prow of a canoe. Look for the people at the door.',
        'Lava did the cutting. When a thick flow cools slowly it shrinks and cracks into long columns with five or six sides. The builders took nature’s bricks and stacked them. (You can cool some lava yourself at Gunung Padang.)',
        'Move the tide. For part of each day you come here by boat. For the rest, you get your feet wet.',
      ],
      claims: ['walls', 'cornerstone', 'source', 'rlyeh'],
    },
    {
      id: 'crypt', title: 'Coral keeps a clock', eye: [44.9, 4.7, 73.7], look: [58, 2.2, 72], stay: true, when: { hour: 14.2 },
      text: [
        'Two walls deep, and a low vault roofed with stone beams. People here say the first lords of the whole island were laid in it.',
        'The builders packed coral among the basalt, and that was a gift to us. Living coral takes in uranium from the sea. When it dies, a clock starts. In 2016 Mark McCoy’s team read it: about AD 1180.',
        'In 2024 another team read 167 pieces of coral from across the city. They found building going on from the 900s, and stopping in the early 1400s.',
      ],
      claims: ['dated', 'phases', 'kings'],
    },
    {
      id: 'flight', title: 'The stones that flew', eye: [-29.6, 5, 95.2], look: [39.6, 5.5, 88], stay: true, when: { hour: 17.35 },
      text: [
        'Two brothers came over the sea in a great canoe: Olisihpa and Olosohpa. They wanted a place to build an altar. They found this reef, and with chants, and in some tellings a flying dragon, they sent the stones through the air.',
        'Let them do it. Then take the wall apart, and see why it is still standing.',
        'One brother died of old age. The other became the first Saudeleur, lord of all Pohnpei. The laboratory dates and the story agree on more than you might expect: one island, one new line of rulers, one great burst of building.',
      ],
      claims: ['brothers', 'flew', 'memory'],
    },
    {
      id: 'raft', title: 'Load the raft', eye: [26.0, 4, 141.0], look: [30.4, 1.3, 125.2], stay: true, when: { hour: 15.2 },
      text: [
        'Most people who study the place think that the stones came round the island by raft. Some match a volcanic plug on the far side of Pohnpei.',
        'It is harder than it sounds. Rufino Mauricio, an archaeologist who works for the islands’ own government, says his team once put a basalt log on a bamboo raft. It went straight to the bottom. A television crew in 1995 is said to have failed with a stone of only a tonne.',
        'Try it yourself. The raft must bear the stone, and it must also clear the reef. When it floats, push off. Then try it with the sea of AD 1190, and you will meet a new problem.',
      ],
      claims: ['raft', 'raft-failed', 'slung', 'weights'],
    },
    {
      id: 'streets', title: 'Venice, or a town with the tide in it?', eye: [-57.2, 2.7, 28.4], look: [13.6, 4, 92.8], when: { hour: 16.1 },
      text: [
        'Everyone calls it the Venice of the Pacific. In 2022 a team who had been coring mangrove mud on this island said: perhaps not.',
        'Pohnpei is sinking. Mud laid down year after year at the edge of the tide shows the sea rising against it by 4.3 metres in 5,700 years. Take that back to the time of the builders, and the water is 94 centimetres lower.',
        'Set the sea to AD 1190. The canals become streets.',
      ],
      claims: ['sinking', 'dry', 'canals', 'danger'],
    },
    {
      id: 'drowned', title: 'Down past the wall', eye: [740, 200, 1030], look: [150, -54, 610], when: { hour: 9.6 },
      text: [
        'Pohnpeians tell of older cities under the water off this reef: Kahnihmweiso, and Kahnihmw Namkhet. Divers do find basalt columns down there. Graham Hancock has published photographs of them, and calls it the city beneath the waves.',
        'Send the sea back to the ice age, and wait while it falls.',
        'Twenty thousand years ago this was the top of a cliff, with a wider island behind it. If anybody lived on that shore, their hearths are more than a hundred metres down, and nobody has looked.',
      ],
      claims: ['hancock', 'columns', 'shore', 'mu'],
    },
  ],
  claims: [
    { id: 'count', label: 'measured', text: 'Nan Madol has about a hundred artificial islets. A survey by satellite positioning mapped 98 of them, and 12 sea walls.', why: 'It was the first survey to cover the whole site. Older counts say 92. The number depends on where one islet ends and the next begins, and on how much mangrove you are ready to crawl through.', sources: [survey, file] },
    { id: 'mass', label: 'debated', text: 'Between 500,000 and 750,000 tonnes of building material were brought here.', why: 'An archaeologist’s estimate from the size of the islets, not a weighing. Much of it is coral from close by. The basalt travelled furthest.', by: 'William Ayres', sources: [ayres] },
    { id: 'walls', label: 'measured', text: 'The walls of Nandauwas stand about 5.5 to 7.6 metres high, built in layers that run along the wall and through it by turns.', why: 'You can go and see. Masons call this header and stretcher. Books differ a little on the greatest height.', sources: [wiki, smart] },
    { id: 'cornerstone', label: 'debated', text: 'One cornerstone at Nan Madol weighs about 50 tonnes.', why: 'The figure is repeated everywhere as an estimate. We could not find who measured the stone, or how.', sources: [smart] },
    { id: 'weights', label: 'against', text: 'The columns weigh up to 80 or 90 tonnes each.', why: 'Do the sum. A column 6 metres long and half a metre thick, of basalt, comes to a little over 3 tonnes. Most of the stones here are about that size or smaller. A few blocks are far bigger, but they are not columns.', by: 'checked by Brian Dunning', sources: [skeptoid] },
    { id: 'source', label: 'measured', text: 'Some of the stone came from the other side of Pohnpei.', why: 'X-rays read the mix of elements in a column and match it to an outcrop. By about 1180 stones were coming from a volcanic plug on the far side of the island. The road they took is not written in the rock.', by: 'Mark McCoy and Stephen Athens', sources: [sourcing, smu] },
    { id: 'dated', label: 'measured', text: 'The great tomb was being built between AD 1180 and 1200.', why: 'Uranium turns to thorium at a known rate, so coral used as building fill can be dated very closely. It dates the death of the coral. If somebody picked up old coral, the wall is younger than that.', by: 'Mark McCoy and others', sources: [mccoy, smu] },
    { id: 'phases', label: 'debated', text: 'Building ran from the 900s to the early 1400s in two great phases, and rising water and changing weather helped to end it.', why: 'The dates come from 167 corals and 18 pieces of charcoal. The link with El Niño and the sinking shore is the team’s hypothesis. Island history puts the fall of the rulers later, about 1628.', by: 'Chuan-Chou Shen and others', sources: [shen] },
    { id: 'kings', label: 'accepted', text: 'Nan Madol was the seat of the Saudeleur, who ruled all of Pohnpei until a warrior named Isokelekel overthrew them.', why: 'This is Pohnpei’s own history, told aloud and written down late, and what has been dug up fits it. He is said to have come with 333 people. The usual date, about 1628, is reckoned back from the story.', sources: [isokelekel, wiki] },
    { id: 'brothers', label: 'accepted', text: 'Pohnpeians have long told that two brothers from over the sea, Olisihpa and Olosohpa, founded Nan Madol.', why: 'The state’s own historians tell it, with the flying dragon. That the story is told is certain. The brothers cannot be dated.', sources: [hpo, wiki] },
    { id: 'flew', label: 'against', text: 'The stones were flown here.', why: 'We would love to see it. But columns lie dropped on the sea bed off the wall, which is just what you would expect if they came by water and some fell in. The great wonder is that people did carry them.', sources: [wiki, hpo] },
    { id: 'memory', label: 'speculative', text: 'The flying stones remember something true: that the stones came from far off, and that newcomers brought a new way to move them.', why: 'The far-off part has been checked, and it is right. The newcomers have not. Mauricio reads the legend the same careful way: a myth that says the logs came from a distance.', sources: [mauricio, sourcing] },
    { id: 'raft', label: 'debated', text: 'The columns were brought round the island on rafts, inside the reef.', why: 'It is the usual view and the sums allow it: a thick enough raft will do. But no raft has been found, and nobody has shown it working with a big stone. If the sea was lower then, the last stretch may have been done on foot.', sources: [mauricio, wiki] },
    { id: 'raft-failed', label: 'debated', text: 'Trials with bamboo rafts have failed, even with a stone of one tonne.', why: 'Mauricio describes his own try in an interview. The television trial of 1995 reaches us only at second hand. Failing twice shows that it takes skill. It does not show that it cannot be done.', sources: [mauricio, { title: 'How Was Nan Madol Built on a Coral Reef?', by: 'summary of a video, Glasp', url: 'https://glasp.co/youtube/80a2_dslsbs' }] },
    { id: 'slung', label: 'speculative', text: 'The stones were slung in the water beneath the raft, where they weigh a third less.', why: 'The physics is sound, and it is in the toy here. We know of no sign that it was done on Pohnpei, and a hanging stone needs deeper water, which a reef does not have.', sources: [mauricio] },
    { id: 'sinking', label: 'measured', text: 'The sea has risen about 4.3 metres against Pohnpei in the last 5,700 years, because the island is sinking.', why: 'Mangroves grow only near the top of the tide, so buried mangrove mud marks old shorelines. Before this, most people thought the sea here had been falling. Why the island sinks so fast is not settled.', by: 'Juliet Sefton and others', sources: [sefton] },
    { id: 'dry', label: 'debated', text: 'When Nan Madol was built its canals were dry ground, about 26 centimetres above an ordinary high tide.', why: 'It follows from the mud, if the tides were the same as now and the channels have not silted up or been dug out. The channels do hold silt, which would mean that their old floors lie lower, and wetter. Digging to those floors would tell.', by: 'Juliet Sefton and others', sources: [sefton, range] },
    { id: 'canals', label: 'debated', text: 'The city was planned as islands with waterways between them.', why: 'This has been the usual story for a long time, and it fits the straight channels and the sea walls. The new sea level figures count against it. Both ideas cannot be right about the same high tide.', sources: [file, sefton] },
    { id: 'danger', label: 'accepted', text: 'Nan Madol is in danger: silt and mangroves fill the channels, roots push the walls apart, and the sea is still rising.', why: 'It went on the World Heritage List and the List in Danger in the same year, 2016, and UNESCO has kept it on both. The work of clearing it has to be done gently, by hand, and with the leave of the people it belongs to.', sources: [unesco, { title: 'Decision on Nan Madol, state of conservation', by: 'UNESCO World Heritage Committee', url: 'https://whc.unesco.org/en/soc/4562' }] },
    { id: 'hancock', label: 'speculative', text: 'Nan Madol stands on, or beside, something far older that drowned when the ice melted.', why: 'The sea did rise, and here the land sank as well, so early shores are under water. That is the strong half. The missing half is a wall, a tool or a hearth from that age. The building so far dates from about the 900s on, and the first signs of people on Pohnpei from about AD 80 to 200.', by: 'Graham Hancock', sources: [series, photos, underworld, shen, wiki] },
    { id: 'columns', label: 'debated', text: 'The basalt columns on the sea bed off Nan Madol are lost cargo and fallen stones, not a drowned city.', why: 'A team from the University of Oregon dived there in 1988 and 1989. They found columns lying flat. Arthur Saxe had earlier reported upright pillars, crusted with coral, more than 25 metres down. The team drove a steel rod into two of them and met only coral. Two pillars tested is not all of them.', sources: [wiki, photos] },
    { id: 'shore', label: 'accepted', text: 'Signs of the first people on Pohnpei may lie hidden below today’s sea.', why: 'Hancock’s point and the mud’s point are the same one here. The team who measured the sinking say that early villages on the shore would now be under water and mud. They mean thousands of years, not tens of thousands.', by: 'Juliet Sefton and others', sources: [sefton] },
    { id: 'mu', label: 'against', text: 'Nan Madol was one of the seven sacred cities of Mu, a continent that sank in the Pacific.', why: 'James Churchward wrote it in 1926, from tablets that nobody has been able to check. The floor of the Pacific is ocean crust, no more than about 190 million years old, and no sunken continent has been found in it. One Pacific island is sinking, though, and he happened to pick that one.', by: 'James Churchward', sources: [{ title: 'Mu (mythical lost continent)', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Mu_(mythical_lost_continent)' }, { title: 'Geology of the Pacific Ocean', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Geology_of_the_Pacific_Ocean' }, wiki] },
    { id: 'rlyeh', label: 'speculative', text: 'H. P. Lovecraft’s drowned city of R’lyeh, in a story of 1928, owes something to Nan Madol.', why: 'R’lyeh is fiction, and we know of no letter in which he says so. But A. Merritt had set The Moon Pool in these very ruins ten years earlier, and the two stories are often linked.', sources: [{ title: 'The Moon Pool', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/The_Moon_Pool' }, { title: 'R’lyeh', by: 'Wikipedia', url: 'https://www.wikipedia.org/wiki/R%27lyeh' }] },
    { id: 'fields', label: 'debated', text: 'A large system of watered fields, hidden in the forest on Temwen Island behind, helped to feed the city.', why: 'Lasers fired from an aircraft in 2019 saw through the leaves, and people on foot confirmed the plots and channels. They have not been dated, so the link with the city is a good guess.', by: 'Douglas Comer and others', sources: [lidar] },
  ],
  idea: {
    title: 'The city beneath the waves', by: 'Graham Hancock, and the divers before him',
    text: [
      'Stand on the sea wall and look down. The columns do not stop at the water. Divers have followed them down the slope, and the people of this island will tell you why: there is another city below, older than this one.',
      'Hancock asks us to take that seriously, and in his television series he puts the beginnings of Nan Madol before the end of the ice age. Here is the case as we would make it for him. In the ice age the sea was more than 120 metres lower. Every coast where people then lived is gone, and we have hardly begun to look. When islanders say that a city drowned, perhaps we should hear a memory and not a fairy tale.',
      'Then came a surprise from people who were not looking for lost cities at all. Mud cores showed that Pohnpei itself is going down, faster than anyone had thought. Nan Madol really is a drowning city. It began on dry ground, and the sea came up into its streets while people still lived there.',
      'So a story about a city lost to the sea would not need the ice age. It could be a memory of this one, and of the villages that stood lower down the shore before it. How far down the shore, and how far back? That is the part still open.',
    ],
    claims: ['hancock', 'columns', 'sinking', 'shore', 'dry'],
  },
  settle: [
    'Dig through the silt of one canal to its old floor. Footprints, hearths or roots would mean a street. Marine shells from the bottom up would mean water.',
    'Map the slope off the sea wall by sonar down to 130 metres, and date whatever is growing on the deepest columns.',
    'Build the raft. A team from Pohnpei, a real column, and one spring tide would teach us more than another century of argument.',
    'Any of it only with the consent of the Nahnmwarki of Madolenihmw and the people of Pohnpei. This is their ancestors’ ground, and it is sacred.',
  ],
  rebuilt: 'The land, the reef’s outline and their colours are measured, from satellites. The tomb’s place is close, its wall heights are published, and its plan is our approximation. The other 97 islets are ours: the right number, about the right size, not a map. The houses and people are guesses. The canal floor is worked out from the 2022 sea level study. The slope off the reef is invented, because we have no soundings. The raft’s bamboo is reckoned at 350 kg per cubic metre with its air, which is our guess.',
  threads: ['seven-sages', 'drowned-lands'],
};
export default place;
