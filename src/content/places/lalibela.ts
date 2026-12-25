import type { Place } from '../types';

const strata = { title: 'Rock-cut stratigraphy: sequencing the Lalibela churches', by: 'François-Xavier Fauvelle-Aymar and others, Antiquity', url: 'https://www.cambridge.org/core/journals/antiquity/article/abs/rockcut-stratigraphy-sequencing-the-lalibela-churches/B53C45E7808B62840E6C5BF3F6380B88', year: 2010 };
const stairs = { title: 'Lalibela: Gabriel-Rufael from the north-west', by: 'a figure from the same paper, ResearchGate', url: 'https://www.researchgate.net/figure/Lalibela-Gabriel-Rufael-from-the-north-west-The-hanging-stairs-on-the-left-a-are_fig4_256455107', year: 2010 };
const landscape = { title: 'The Lalibela Rock Hewn Site and its Landscape (Ethiopia): An Archaeological Analysis', by: 'Claire Bosc-Tiessé, Marie-Laure Derat and others, Journal of African Archaeology', url: 'https://www.academia.edu/115549027/The_Lalibela_Rock_Hewn_Site_and_its_Landscape_Ethiopia_An_Archaeological_Analysis', year: 2014 };
const washa = { title: 'The rock-cut churches of Lalibela and the cave church of Washa Mika’el: troglodytism and the Christianisation of the Ethiopian Highlands', by: 'Marie-Laure Derat and others, Antiquity 95', url: 'https://hal.science/hal-03508231', year: 2021 };
const cnrs = { title: 'In Ethiopia, Lalibela’s Mysteries', by: 'CNRS News', url: 'https://news.cnrs.fr/articles/in-ethiopia-lalibelas-mysteries' };
const graves = { title: 'Le cimetière médiéval de Qedemt (Lālibalā) : données préliminaires issues des campagnes 2010 et 2012', by: 'Yves Gleize and others', url: 'https://www.researchgate.net/publication/316148925_Le_cimetiere_medieval_de_Qedemt_Lalibala_donnees_preliminaires_issues_des_campagnes_2010_et_2012_The_Medieval_Cemetery_at_Qedemt_Lalibala_Preliminary_Results_of_the_2010_and_2012_Excavation_Campaigns' };
const review = { title: 'Review: Ancient Churches of Ethiopia: Fourth to Fourteenth Centuries, by David W. Phillipson', by: 'Journal of the Society of Architectural Historians 69', url: 'https://online.ucpress.edu/jsah/article-abstract/69/4/594/92167/Review-Ancient-Churches-of-Ethiopia-Fourth-to?redirectedFrom=fulltext', year: 2010 };
const forts = { title: 'Medieval Houses of God, or Ancient Fortresses?', by: 'Archaeology magazine', url: 'https://archive.archaeology.org/0411/newsbriefs/ethiopia.html', year: 2004 };
const met = { title: 'The Rock-hewn Churches of Lalibela', by: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/essays/the-rock-hewn-churches-of-lalibela' };
const unesco = { title: 'Rock-Hewn Churches, Lalibela', by: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/18' };
const bas = { title: 'The Rock-Hewn Churches of Lalibela', by: 'Biblical Archaeology Society', url: 'https://www.biblicalarchaeology.org/daily/ancient-cultures/ancient-near-eastern-world/rock-hewn-churches-of-lalibela/' };
const volume = { title: 'Bete Giyorgis, Lalibela', by: 'Cultural Heritage Online', url: 'https://culturalheritageonline.com/places/bete-giyorgis-lalibela/' };
const giyorgis = { title: 'Church of Saint George, Lalibela', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Church_of_Saint_George,_Lalibela' };
const lonely = { title: 'Bet Giyorgis', by: 'Lonely Planet', url: 'https://www.lonelyplanet.com/ethiopia/northern-ethiopia/lalibela/attractions/bet-giyorgis/a/poi-sig/438042/355297' };
const merkorios = { title: 'Bet Merkorios', by: 'Lonely Planet', url: 'https://www.lonelyplanet.com/ethiopia/northern-ethiopia/lalibela/attractions/bet-merkorios/a/poi-sig/438050/355297' };
const through = { title: 'Through the dark, into the light', by: 'Eastern Synod', url: 'https://easternsynod.org/through-the-dark-into-the-light/' };
const amanuel = { title: 'Bet Amanuel', by: 'Lonely Planet', url: 'https://www.lonelyplanet.com/ethiopia/northern-ethiopia/lalibela/attractions/bet-amanuel/a/poi-sig/438036/355297' };
const monitor = { title: 'Ethiopia’s Underground Houses of Worship', by: 'The Christian Science Monitor', url: 'https://www.csmonitor.com/1998/0514/051498.intl.intl.5.html', year: 1998 };
const hancock = { title: 'The Sign and the Seal', by: 'Wikipedia, on Graham Hancock’s book of 1992', url: 'https://en.wikipedia.org/wiki/The_Sign_and_the_Seal' };
const steps = { title: 'In Ethiopia following Hancock’s footsteps', by: 'grahamhancock.com', url: 'https://grahamhancock.com/maneram1/' };
const colavito = { title: 'The Ark of the Covenant, Conspiracies, and White People', by: 'Jason Colavito', url: 'https://www.jasoncolavito.com/blog/the-ark-of-the-covenant-conspiracies-and-white-people' };
const labor = { title: 'A Different Kind of Historical Labor', by: 'History News Network', url: 'https://www.historynewsnetwork.org/article/a-different-kind-of-historical-labor' };
const atlas = { title: 'Rock-Hewn Churches of Lalibela', by: 'Ancient World Atlas', url: 'https://ancientworldatlas.com/sites/lalibela' };
const tablet = { title: 'Is the Ark of the Covenant in Ethiopia?', by: 'Tablet', url: 'https://www.tabletmag.com/sections/history/articles/ark-covenant-ethiopia' };
const zion = { title: 'Church of Our Lady, Mary of Zion', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Church_of_Our_Lady_Mary_of_Zion' };
const tabot = { title: 'What Is a Tabot? The Ethiopian Orthodox Altar Tablet', by: 'Nine Saints Ethiopian Orthodox Monastery', url: 'https://ninesaintsethiopianorthodoxmonastery.org/articles/what-is-a-tabot/' };
const tabotWiki = { title: 'Tabot', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Tabot' };
const kebra = { title: 'Kebra Nagast', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Kebra_Nagast' };
const legend = { title: 'Lalibela, the Ethiopian City of 11 Mysterious Stone Churches', by: 'Guideposts', url: 'https://guideposts.org/articles/angels-and-miracles/angels/lalibela-the-ethiopian-city-of-11-mysterious-stone-churches/' };
const nbc = { title: 'Tracing angels’ footsteps in ancient Ethiopia', by: 'NBC News', url: 'https://www.nbcnews.com/id/wbna21010341' };
const king = { title: 'Gebre Meskel Lalibela', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Gebre_Meskel_Lalibela' };
const zagwe = { title: 'Dream Variants: On the Zagwe', by: 'The Dream Variation, reporting Marie-Laure Derat', url: 'https://thedreamvariation.blogspot.com/2024/08/on-zagwe.html', year: 2024 };
const aksum = { title: 'Aksum', by: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/15/' };
const great = { title: 'Aksum’s Great Stele: The Largest Stone Humans Ever Tried to Stand Upright', by: 'Africa Rebirth', url: 'https://www.africarebirth.com/aksums-great-stele-the-largest-stone-humans-ever-tried-to-stand-upright/' };
const genna = { title: 'Genna: Ethiopian Christmas on 7 January Explained', by: 'Africa Tour Operators', url: 'https://www.africatouroperators.org/ethiopia/genna-ethiopian-christmas/' };
const war = { title: 'Lalibela, the World Heritage Site caught in Ethiopia’s war', by: 'Al Jazeera', url: 'https://www.aljazeera.com/amp/news/2021/12/2/lalibela-the-world-heritage-site-caught-in-ethiopias-war', year: 2021 };

const place: Place = {
  id: 'lalibela', name: 'Lalibela', where: 'Amhara highlands, Ethiopia', lat: 12.0317, lon: 39.0411, people: 'Ethiopian stonecutters, in the time of the Zagwe kings and perhaps long before', from: 1181, to: 1225,
  hook: 'You walk across a bare hill, the ground stops, and a church looks up at you.',
  question: 'Was all this cut in one king’s lifetime, or did he finish something that was already old?',
  when: { hour: 9.6, day: 300, year: 2026 },
  threads: ['underground'],
  stops: [
    {
      id: 'highland', title: 'Nothing here', eye: [-35, 1.75, -17], look: [0, 0.6, 0.5], when: { hour: 8.4 },
      text: [
        'You are 2,400 metres up in northern Ethiopia. The air is thin and still cold. There is red rock, dry grass, a thorn tree, and a few people in white cotton standing about on a hillside.',
        'What are they looking at? There is no tower and no wall. There is only a dark line in the ground.',
        'Go closer. Slowly, please.',
      ],
      claims: ['eleven', 'king', 'graves'],
    },
    {
      id: 'edge', title: 'The ground looks back', eye: [12.15, 1.75, -9.1], look: [1.4, -3.6, -1.1], stay: true, when: { hour: 9.8 },
      text: [
        'Bete Giyorgis, the House of St George. Its roof is level with your boots. Its feet are more than 11 metres down.',
        'Nobody carried one stone here. They cut a square trench into the hill, left a block standing in the middle, and carved that block into a cross. Then they went in by the door and hollowed it out. Walls, roof, floor and hill are all still one piece of rock.',
        'Walk right round it. There is no railing. People have been peering over this edge for some eight hundred years.',
      ],
      claims: ['one-stone', 'removed', 'youngest', 'alvares'],
    },
    {
      id: 'down', title: 'The way down', eye: [-3.4, 1, 23.6], look: [-9, 0, 18.6], stay: true, when: { hour: 13.2 },
      text: [
        'You cannot jump, so you must go round. The way in is a crooked trench that starts on the grass, well away from the church, and sinks as it goes.',
        'Pull the slider, or walk. The rock rises to your knee, your shoulder, over your head. The wind stops. The sky shrinks to a strip. You lose the church completely.',
        'Then there is a short dark passage, and a bright doorway.',
      ],
      claims: ['spoil'],
    },
    {
      id: 'foot', title: 'Under the cross', eye: [-9.5, 1.65, 9.3], look: [-4.4, 5.2, 2.2], stay: true, when: { hour: 11.4 },
      text: [
        'Now the church is a tower, and you are the one looking up.',
        'Look at the bands that run round it, and at the lowest windows. Blocks poke out at their corners, like the ends of wooden beams. There is no wood. It is a picture of a much older kind of building, one layer of timber and one of stone, and it is carved in the rock like a memory.',
        'The holes in the pit wall were rooms and graves for people who wanted to stay near.',
      ],
      claims: ['wooden', 'saint', 'jerusalem'],
    },
    {
      id: 'inside', title: 'What is behind the curtain', eye: [-4.2, 1.6, 0.9], look: [1.4, 2.6, -0.3], stay: true, when: { hour: 9 },
      text: [
        'Take off your shoes. There is not one pillar in here. It smells, people say, of wax and incense and old carpets, and what light there is comes in high up, through twelve small windows.',
        'The curtain hides the holy place. In there is a tabot: a tablet, of wood or stone, that stands for the tablets of the Law which Moses put into the Ark. It is the tabot, and not the walls, that makes a building a church. Every Ethiopian Orthodox church has one, and only the clergy may see it.',
        'So each of these churches is, in its way, a house for the Ark. Keep that in mind. There is a bigger story coming.',
      ],
      claims: ['tabot', 'guardian', 'ullendorff', 'solomon'],
    },
    {
      id: 'dark', title: 'From hell to heaven', eye: [0.2, 1.55, 0], look: [2.2, 1.45, 0], stay: true, when: { hour: 11 },
      text: [
        'Between two of the other churches, Gabriel-Rufael and Merkorios, there is a tunnel about 35 metres long. It has no light at all. By custom you do not bring one.',
        'People call it the way from hell to heaven. You put one hand on the wall and one on the roof, and you walk.',
        'Here you see only what your hands have just touched, and a little past your fingertips. Go on. It bends.',
      ],
      claims: ['tunnel', 'prison'],
    },
    {
      id: 'cuts', title: 'The stair to nowhere', eye: [4, 3, 24], look: [-1, -6.6, 0], stay: true, when: { hour: 10 },
      text: [
        'How do you date a building that has no bricks, no mortar and no layers of soil? In 2010 a team led by François-Xavier Fauvelle-Aymar showed a way. Every cut removes something. So if one cut slices through another, you know which came second.',
        'Here is a cliff like the one at Gabriel-Rufael, made simple. A round hole. A grand door, high up. A stair that stops in mid-air. A deep yard with a pool. Four cuts, by four sets of people.',
        'Put the rock back, starting with the newest cut. Watch that stair.',
      ],
      claims: ['sequence', 'hanging', 'charcoal', 'no-dates'],
    },
    {
      id: 'clock', title: 'Three clocks', eye: [106, 78, 178], look: [122, 0, -28], stay: true, when: { hour: 9 },
      text: [
        'We have lifted all eleven churches out of the rock, like teeth. St George stands alone on the left. The rest are in two crowds, really more than twice as far off, joined by trenches and tunnels.',
        'Now, when were they cut? Tradition says in 24 years, by one king. David Phillipson of Cambridge says over some 500 years, with three of them begun as forts or palaces before any king called Lalibela was born. The team who read the cuts says: slowly, in many phases, and please do not ask us for dates yet.',
        'Pick a clock, and pull the years.',
      ],
      claims: ['phillipson', 'twenty-four', 'no-dates', 'people-before'],
    },
    {
      id: 'stela', title: 'They had done this before', eye: [33, 7, 5], look: [5, 9, -20], when: { hour: 10.4 },
      text: [
        'This stone does not belong here. It lies 240 kilometres to the north, at Axum, where it fell. We have borrowed it, so that you can see the two side by side.',
        'It is 33 metres of one rock, about 520 tonnes, and it is carved as a house: a door with its bolt, thirteen floors, rows of beam ends, windows. Ethiopians cut it in the 300s, some 900 years before King Lalibela.',
        'So when somebody asks who could have taught Ethiopians to carve a building out of a single stone, here is the answer, lying down. Raise it, if you can.',
      ],
      claims: ['stela', 'wooden', 'templars', 'taken-away'],
    },
    {
      id: 'night', title: 'The night shift', eye: [-16.5, 9, 17.5], look: [0, -3, 0], when: { hour: 5.1, day: 293, year: 2026 },
      text: [
        'It is before dawn on 7 January: Genna, the Ethiopian Christmas. Pilgrims have walked for days to be here. They stand round the edge all night in white, with candles, and the priests sway to the slow drums.',
        'They tell this story. The king’s brother gave him poison. While he lay as if dead, angels took him up and showed him churches cut from single stones, and God sent him back to make them. So he did, with people working all day. And at night, when the people slept, the angels came down and went on with the job.',
        'This is a church, and these people are not a show. If you go one day, go quietly.',
      ],
      claims: ['angels', 'heaven', 'vigil', 'war'],
    },
  ],
  claims: [
    { id: 'eleven', label: 'accepted', text: 'Eleven medieval churches stand here, cut from the living rock and linked by trenches and tunnels, and they are still in use.', why: 'You can go and count them. UNESCO listed them in 1978 and calls them the churches of a New Jerusalem. “Medieval” is the usual word, though some of the rooms may have begun as something else.', sources: [unesco, met] },
    { id: 'king', label: 'accepted', text: 'King Lalibela of the Zagwe family was a real man, who ruled around 1200, and much of the last great work here is his.', why: 'His dates are usually given as about 1181 to 1221. The town, once called Roha, now has his name. The full story of his life was written long after his death.', sources: [king, met] },
    { id: 'graves', label: 'measured', text: 'People were being buried close by, at Qedemt, from the 1000s on, before King Lalibela was born.', why: 'Yves Gleize and his team opened about forty graves some 500 metres north of the churches. The burials run from the 11th century to the 17th or 18th.', by: 'Yves Gleize and others', sources: [graves] },
    { id: 'one-stone', label: 'measured', text: 'Bete Giyorgis is one piece of rock, about 12 metres each way, and it is still joined to the hill at its feet.', why: 'There are no joints to find. The depth is given as anything from 11 to 15 metres, depending on who measures and from where. We used 11.4.', sources: [giyorgis, bas] },
    { id: 'removed', label: 'debated', text: 'About 3,400 cubic metres of rock were cut from round the church, and another 450 from inside it.', why: 'One published estimate. Our model of the pit, with its trench, comes out a little higher, at about 4,000. Call it 7,000 tonnes or more. That is a big job, but not a job for angels only.', sources: [volume] },
    { id: 'youngest', label: 'accepted', text: 'Bete Giyorgis is one of the last churches to have been cut, from about 1200, and it is the best preserved.', why: 'It is dated by its style and its finish. No charcoal or timber has fixed its year. On that point tradition and scholars agree for once.', sources: [bas, giyorgis] },
    { id: 'alvares', label: 'measured', text: 'Francisco Álvares, a Portuguese priest, saw the churches in the 1520s and stopped describing them, because he feared nobody would believe him.', why: 'His book was printed in Lisbon in 1540. In one English version he says: “Of these buildings I shall write no more lest I should not be believed.”', by: 'Francisco Álvares', sources: [monitor] },
    { id: 'spoil', label: 'measured', text: 'The rock they took away did not vanish. It is still lying about in great heaps, and the heaps can be read.', why: 'Archaeologists have dug into them. At the foot of one heap by the southern churches lay charcoal from about 900 to 1020, older than the king.', by: 'Claire Bosc-Tiessé, Marie-Laure Derat and others', sources: [landscape, cnrs] },
    { id: 'wooden', label: 'accepted', text: 'The bands, false beam ends and window frames copy the old Axumite way of building, in layers of stone and timber.', why: 'Bete Amanuel does it all over its walls. A built church that really is made of layers of wood and stone, Yemrehanna Kristos, still stands in a cave not far away.', sources: [amanuel, met] },
    { id: 'saint', label: 'speculative', text: 'St George himself rode in to complain that ten churches were done and none was his, so the king made him the finest.', why: 'This is the story told at the church. It fits a real clue, that this one seems to be the last. Nobody can check the rest.', by: 'Tradition', sources: [lonely, giyorgis] },
    { id: 'jerusalem', label: 'debated', text: 'The king was building a second Jerusalem, because Saladin had taken the first one in 1187.', why: 'The stream here is called the Jordan, and there is a tomb of Adam and a Golgotha. Yet nobody knows when those names were given. Marie-Laure Derat doubts that pilgrims cut off from Jerusalem explain it.', sources: [king, unesco, zagwe] },
    { id: 'tabot', label: 'accepted', text: 'Every Ethiopian Orthodox church must have a tabot, a consecrated tablet that stands for the tablets kept in the Ark of the Covenant.', why: 'It lies on the altar, out of sight. At the feast of Timkat it is carried out wrapped in rich cloth. Even the tabots now in the British Museum are kept where only clergy may see them.', sources: [tabot, tabotWiki] },
    { id: 'guardian', label: 'speculative', text: 'The Ark of the Covenant itself is in Ethiopia, in a chapel at Axum, watched for life by one monk who is the only person allowed to see it.', why: 'The chapel and the guardian are real. He may not leave, and he names the next. No outsider is let in, so the claim can be neither shown nor broken. The Church says that is not its problem.', by: 'Ethiopian Orthodox tradition', sources: [zion, tablet] },
    { id: 'ullendorff', label: 'debated', text: 'One outsider did look. Edward Ullendorff, a British officer and later a professor, said that he saw the box in 1941 and that it was empty.', why: 'He called it middle to late medieval work, and said he had had no trouble getting in. He told this only decades later. It is one man’s word. He could also have been shown a copy.', by: 'Edward Ullendorff', sources: [tablet, zion] },
    { id: 'solomon', label: 'debated', text: 'The Ark came with Menelik, son of King Solomon and the Queen of Sheba.', why: 'So says the Kebra Nagast, the Glory of Kings, written down about 1320. A new royal family had just put out the Zagwe kings, and claimed Solomon as its forefather. The tale may be older than the book. It was also very handy.', sources: [kebra] },
    { id: 'tunnel', label: 'accepted', text: 'The dark tunnel by Gabriel-Rufael is about 35 metres long, and by custom it is walked without a light, as a passage from hell to heaven.', why: 'Guides and pilgrims tell it so today. Whether the cutters meant that, or only wanted a way through, nobody knows. Guidebooks give the length. We found no survey.', sources: [merkorios, through] },
    { id: 'prison', label: 'debated', text: 'Merkorios, at the end of the tunnel, may once have been a prison or a court of law.', why: 'Shackles were found in it. That is a small thing to build a prison on, but few people think that this odd set of rooms was planned as a church.', sources: [merkorios, forts] },
    { id: 'sequence', label: 'accepted', text: 'You can put the work in order by seeing which cut slices through which, and it was done in many steps, each one changing the last.', why: 'Fauvelle-Aymar and his colleagues found cave rooms first, then halls under the ground, then the free-standing churches in at least two rounds. Most of the halls, they say, were not begun as churches.', by: 'François-Xavier Fauvelle-Aymar and others', sources: [strata] },
    { id: 'hanging', label: 'measured', text: 'The hanging stairs at Gabriel-Rufael once came down to a yard. Somebody later lowered that yard by 9 metres and left them in the air.', why: 'The stumps are still there to see, beside a door in the grand Axumite style. The figure comes from the team that studied the cuts. A cistern was dug after that.', by: 'François-Xavier Fauvelle-Aymar and others', sources: [stairs, strata] },
    { id: 'charcoal', label: 'measured', text: 'Hearths, bones, pots and charcoal lie under the cutters’ waste, and some are older than the 1200s.', why: 'Rubbish under a heap must be older than the heap. It shows that people were here, and perhaps cutting, by the 10th or 11th century. It does not say which church they were cutting.', sources: [cnrs, landscape] },
    { id: 'no-dates', label: 'accepted', text: 'Nobody has a firm date for the start of any one of the eleven churches.', why: 'Cut rock cannot be dated as wood can. The authors of the sequence said that they would not try to turn it into a chronology. Dates in guidebooks are style, tradition or hope.', sources: [strata, met] },
    { id: 'phillipson', label: 'debated', text: 'Gabriel-Rufael, Merkorios and Danagel were first cut between about 600 and 800, as forts or halls of the powerful, and became churches later.', why: 'They face the wrong way for churches and have high doors and deep ditches. David Phillipson counts five phases, with the king’s work as the last great one. The style supports him. No dated object does yet.', by: 'David Phillipson', sources: [review, forts, met] },
    { id: 'twenty-four', label: 'against', text: 'All eleven churches were cut in 24 years, in the reign of one king.', why: 'The cuts cross each other too many times, and there is older charcoal in the waste. The number comes from the legend. But a great king may well have finished and joined up what he found, and that is no small thing.', sources: [strata, landscape, nbc] },
    { id: 'people-before', label: 'speculative', text: 'The first people to cut this rock were not Christian at all, and the churches took over an older holy, or royal, place.', why: 'At Washa Mika’el, to the south, carvings of people and animals seem older than the church in the same cave. Derat and her colleagues see the same change at Lalibela. Who the first cutters were, we do not know.', by: 'Marie-Laure Derat and others', sources: [washa, cnrs] },
    { id: 'stela', label: 'accepted', text: 'The great stela of Axum is 33 metres long, about 520 tonnes, and perhaps the largest single stone that anybody ever tried to stand up.', why: 'The length is measured and the weight worked out. It broke when it fell, and it may have fallen while they were raising it, early in the 300s.', sources: [aksum, great] },
    { id: 'templars', label: 'against', text: 'Knights Templar came to Ethiopia after the Ark, and helped to build the churches of Lalibela.', why: 'Hancock points to crosses like theirs, and to a writer of about 1200 who gave the Ark’s bearers white and red faces. But no Templar left a letter, a grave or a tool here. Crosses are what you find in churches. The style is Ethiopian through and through.', by: 'Graham Hancock', sources: [hancock, colavito, atlas] },
    { id: 'taken-away', label: 'accepted', text: 'Crediting outsiders with Lalibela has a history of its own: it is one way of taking the work away from Ethiopians.', why: 'European visitors gave it to Egyptians or to other “white” builders, or preferred a miracle to local skill. Rock churches in Tigray and the stones of Axum show where the skill was. It was at home.', sources: [labor, atlas] },
    { id: 'ark-road', label: 'speculative', text: 'The Ark left Jerusalem about 650 BC, rested in a Jewish temple on the Nile at Elephantine, then on an island in Lake Tana, and so came to Axum.', why: 'There was a Jewish temple at Elephantine, and the monks of Tana Qirqos do say that the Ark was with them for 800 years. But no document has been found that joins the two.', by: 'Graham Hancock', sources: [hancock, steps] },
    { id: 'angels', label: 'speculative', text: 'Angels worked on the churches at night, and got further than the people did by day.', why: 'Told here for centuries, and believed by many who pray here. No chisel mark can test it. It may keep the memory of something true: that whoever saw the finished work could not think how people had done it.', by: 'Tradition', sources: [nbc, legend] },
    { id: 'heaven', label: 'speculative', text: 'The king was shown the churches in heaven, while he lay poisoned by his brother.', why: 'From the story of his life as a saint, set down long after. Visions, a rival brother and a stay in another land are common in such books. They are not history, and were not meant to be.', by: 'Tradition', sources: [legend, king] },
    { id: 'vigil', label: 'accepted', text: 'At Genna, on 7 January, great crowds of pilgrims in white keep watch here all night, with drums, prayer sticks and chant.', why: 'It happens every year. The largest crowds are put at 100,000, which is a guess. The best known rite is held at Bete Maryam, where priests chant along the top of the wall. We have moved the crowd to St George.', sources: [genna] },
    { id: 'war', label: 'accepted', text: 'War reached the town in August 2021, and it changed hands several times before the end of that year.', why: 'Reporters followed it as it happened. People lost family, food and the visitors they live by. The churches still stand, and the pilgrims came back.', sources: [war] },
  ],
  idea: {
    title: 'The road of the Ark', by: 'Graham Hancock, The Sign and the Seal, 1992',
    text: [
      'The Ark of the Covenant drops out of the Bible without a word. The holiest thing its writers knew of, and nobody says where it went. Graham Hancock, then a reporter in East Africa, thought that one country had been giving the answer all along, and that nobody had been polite enough to listen.',
      'He followed it on foot and by boat. From Jerusalem to the Nile, where a temple to the God of Israel really did stand on the island of Elephantine. Up the river to Lake Tana, where monks show the place on their island where it rested for 800 years. Then to Axum. And why, he asked, does every Ethiopian church, alone among churches, keep a copy of the tablets at its heart?',
      'He went further. King Lalibela is said to have lived for years in Jerusalem, when the Templars had their house on the Temple Mount. Did they learn there where the Ark was? Did they come south with him, and is that why he found crosses like theirs at Lalibela?',
      'We would keep the first half open, and let the second half go. The love of the Ark in Ethiopia is real, old and unlike anything else in Christendom, and it needs explaining. The Templars explain nothing. Nobody had to come and show these people how to cut stone.',
    ],
    claims: ['ark-road', 'guardian', 'ullendorff', 'templars', 'taken-away'],
  },
  settle: [
    'More charcoal from the very bottom of the waste heaps, matched to the church each heap came from. That would turn the order of the cuts into years.',
    'Someone to date when each rock face last saw daylight, or was first bared to the sky. The heaps have buried some that nobody has touched since.',
    'More digging at Qedemt and under the town. If there was a rich place here before 1000, its houses and kitchens should be somewhere.',
  ],
  rebuilt: 'The hills are measured by satellite, and the modern shelters over the other churches are painted out. St George has his published size (12.4 metres across, 11.4 deep); the ledges, steps, niches and lichen follow photographs, by eye, and the crooked way down follows a plan printed by Simon in 1885, bent to fit. Inside, the plan without pillars, the twelve high windows and the curtain are real, but the furniture, the cloths and the exact height are ours. We have not modelled the holy place. The tunnel has its real length and darkness, and bends that we made up. The cliff with the stair is a lesson, not a survey: we took the 9 metres and the order of the cuts from the archaeologists, and made up the shape, the round hole and the pool. The eleven blocks are plain, and we moved the two crowds of them to less than half their true distance and drew all of them half as big again. Only Medhane Alem and St George have published sizes, and the years for most of them are our guess. The stela has its true length and thirteen floors, and simplified carving, and we chose where its breaks are. The pool in the yard of St George, and the size of the crowd at the vigil, are ours. All the people, trees, round houses and candles are imagined.',
};
export default place;
