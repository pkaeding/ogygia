import type { Place } from '../types';

const yang = { title: 'Design, construction and mechanical behavior of relics of complete large Longyou rock caverns carved in argillaceous siltstone ground', by: 'Yang Zhifa and others, Journal of Rock Mechanics and Geotechnical Engineering', url: 'https://www.sciencedirect.com/science/article/pii/S1674775515300950', year: 2011 };
const li = { title: 'Engineering geological characteristics, failure modes and protective measures of Longyou rock caverns of 2000 years old', by: 'Li Lihui, Yang Zhifa and others, Tunnelling and Underground Space Technology 24', url: 'https://www.sciencedirect.com/science/article/abs/pii/S0886779808000783', year: 2009 };
const roof = { title: 'Flat-plate roof collapse of shallow caverns and protective measures: a case study of Longyou ancient siltstone caverns', by: 'ResearchGate', url: 'https://www.researchgate.net/publication/276831970_Flat-plate_roof_collapse_of_shallow_caverns_and_protective_measures_a_case_study_of_Longyou_ancient_siltstone_caverns', year: 2015 };
const vault = { title: 'The development mechanism and control technology visualization of the vault cracks in the ancient underground cavern of Longyou', by: 'Episodes', url: 'https://www.episodes.org/journal/view.html?doi=10.18814%2Fepiiugs%2F2019%2F019023', year: 2019 };
const siting = { title: 'Siting method of the ancients in the excavation of Longyou Caverns, 2000 years ago', by: 'ResearchGate', url: 'https://www.researchgate.net/publication/308486217_Siting_method_of_the_ancients_in_the_excavation_of_Longyou_Caverns_2000_years_ago' };
const riddles = { title: '龙游石窟石壁上的凿痕百年内会消失？专家破解5大谜底 (Will the chisel marks vanish within a century?)', by: 'Zhejiang Online', url: 'https://zjnews.zjol.com.cn/zjnews/qznews/201810/t20181023_8546756.shtml', year: 2018 };
const county = { title: '石窟发现 (The discovery of the grottoes)', by: 'Longyou County government', url: 'https://www.longyou.gov.cn/art/2020/7/23/art_1242985_52188867.html', year: 2020 };
const guangming = { title: '留待新千年破解的千古之谜 (A riddle left for the new millennium)', by: 'Guangming Daily', url: 'https://www.gmw.cn/01gmrb/2000-01/03/GB/gm%5E18290%5E1%5EGMA1-005.htm', year: 2000 };
const cctv = { title: '龙游石窟（下） (The Longyou grottoes, part two)', by: 'CCTV Discovery', year: 2007 };
const jiefang = { title: '专家争解龙游石窟之谜 疑勾践秘密复仇基地 (Experts argue over Longyou: a secret base for Goujian’s revenge?)', by: 'Liberation Daily, reprinted by Sina', year: 2004 };
const baike = { title: '小南海石室 (The stone rooms of Xiaonanhai)', by: 'Baidu Baike', url: 'https://baike.baidu.com/item/%E5%B0%8F%E5%8D%97%E6%B5%B7%E7%9F%B3%E5%AE%A4/9772610' };
const zhwiki = { title: '龍游石窟', by: 'Chinese Wikipedia', url: 'https://zh.wikipedia.org/wiki/%E9%BE%8D%E6%B8%B8%E7%9F%B3%E7%AA%9F' };
const wiki = { title: 'Longyou Caves', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Longyou_Caves' };
const shangguan = { title: '龙游的神游 (A journey of the mind in Longyou)', by: 'Zheng Xian, Shanghai Observer', url: 'https://www.shobserver.com/wx/detail.do?id=599179', year: 2023 };
const dai = { title: '龙游石窟的成因及遗产价值分析 (The origin and heritage value of the Longyou grottoes)', by: 'Dai Xiangyi, Que Weimin and others, Human Geography', year: 2012 };
const huashan = { title: '龙游石窟与花山石窟比较研究 (Longyou and Huashan compared)', by: 'Peking University repository', url: 'https://ir.pku.edu.cn/handle/20.500.11897/232073', year: 2012 };
const seawall = { title: '浙江自然地理环境与采石文化的关系 (Zhejiang’s landscape and its quarrying)', by: 'Zheng Weizhong', url: 'https://yangtze.silkroadinfo.org.cn/2017/3/30/20170330095429.pdf', year: 2017 };
const tiger = { title: '浙江龙游发现一起纪年准确的古代采石场遗址 (A dated ancient quarry found at Longyou)', by: 'Sina News', url: 'https://news.sina.com.cn/o/2009-12-02/115116704927s.shtml', year: 2009 };
const province = { title: 'Longyou Grottoes', by: 'Zhejiang Provincial Government', url: 'https://www.zj.gov.cn/art/2022/6/24/art_1229660163_9292.html', year: 2022 };
const machine = { title: '龙游石窟之谜：1992年龙游石窟发现大量超现代科技的设备 (Longyou: super-modern equipment?)', by: 'Sohu', url: 'https://www.sohu.com/a/237612540_475370', year: 2018 };
const ten = { title: 'Ten Enduring Mysteries of China’s Longyou Caves', by: 'Ancient Origins', url: 'https://www.ancient-origins.net/ancient-places-asia/longyou-caves-001248' };
const pumped = { title: 'The Mystery of The Longyou Caves', by: 'Amusing Planet', url: 'https://www.amusingplanet.com/2017/07/the-mystery-of-longyou-caves.html', year: 2017 };
const lights = { title: 'On the Use of Lights as Night Navigation Aids During Antiquity', by: 'Chiara Maria Mauro and Fabio Durastante', url: 'https://ancientportsantiques.com/wp-content/uploads/Documents/AUTHORS/Mauro/Mauro2025-NightSailing.pdf', year: 2025 };
const goujian = { title: 'Goujian', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Goujian' };
const changyu = { title: '长屿硐天 (Changyu Dongtian)', by: 'Baidu Baike', url: 'https://baike.baidu.com/item/%E9%95%BF%E5%B1%BF%E7%A1%90%E5%A4%A9/1454443' };
const mirrors = { title: 'The Mystery of the Longyou Caves in China', by: 'The Brain Chamber', url: 'https://thebrainchamber.com/the-discovery-of-the-longyou-caves-in-china/' };

const room = (hour = 12.3, day = 276) => ({ eye: [0, 1.6, 5] as [number, number, number], look: [0, 0, 0] as [number, number, number], stay: true, when: { hour, day } });

const place: Place = {
  id: 'longyou', name: 'The Longyou Caves', where: 'Zhejiang, China', lat: 29.0616, lon: 119.184, people: 'Unknown cutters of stone', from: -199, to: 1626,
  hook: 'Four villagers pumped out a pond that was said to have no bottom, and found a flight of steps.',
  question: 'How do you cut two dozen halls out of a hill, and leave nobody who remembers it?',
  when: { hour: 10.5, day: 81, year: 1992 },
  stops: [
    {
      id: 'pond', title: 'The pond with no bottom', eye: [3.1, 2.7, 7.6], look: [-0.2, 0.1, -0.8], stay: true, when: { hour: 10.5, day: 81 },
      text: [
        'June 1992, the village of Shiyan Beicun. Between the bamboo lie some deep square ponds. People wash clothes here and catch very big fish. The old saying is that the ponds have no bottom.',
        'Four neighbours decide to find out. They pick a small one, about 20 square metres of water, and set a pump beside it.',
        'Start it. Then stay with the water.',
      ],
      claims: ['found', 'names', 'steps'],
    },
    {
      id: 'hall', title: 'As big as a church', ...room(11.9, 180),
      text: [
        'This is what was under the washing. The hall is 35 metres long and up to 15 high. Four pillars hold up a roof that slopes like the inside of a tent.',
        'All of it was once solid rock. Somebody took it out by hand and left the pillars standing.',
        'The pond is that small bright hole behind you. Move the Sun, and see where its light goes.',
      ],
      claims: ['size', 'height', 'slope', 'count'],
    },
    {
      id: 'strokes', title: 'One stroke, and another', ...room(12, 250),
      text: [
        'Every wall, every pillar and the whole roof carry the same marks: level bands, each filled with slanting strokes.',
        'Here is one way to make them. Cut a slot along the wall. Lever off the blocks behind it. Now your floor is half a metre lower, so begin again. The wall keeps a band for every floor you have stood on.',
        'A historian asked local quarrymen to cut rock in their own old way. Their marks ran the same way as these.',
      ],
      claims: ['marks', 'masons', 'machines', 'bronze'],
    },
    {
      id: 'wall', title: 'Half a metre of rock', eye: [-22, 88, 74], look: [-25, 47, 19], when: { hour: 9.6, day: 60 },
      text: [
        'We have lifted two halls out of the hill and taken off their roofs. Between caves 1 and 2 the wall is thin: 50 centimetres at the thinnest place that was measured.',
        'Neither gang could see the other. Yet nobody broke through.',
        'Try it. The right-hand gang begins well, then drifts a little toward its neighbour. How much is too much?',
      ],
      claims: ['thin', 'parallel', 'listen'],
    },
    {
      id: 'light', title: 'How did they see?', ...room(12.6, 180),
      text: [
        'You are at the deep end, looking back. In the morning and evening it is close to night in here.',
        'People report no soot on the roof, and no lamps on the floor. So was it daylight? Mirrors? Or lamps that burned clean, and four hundred years or more of water to wash the roof?',
        'Try each. The numbers are ours, worked out from the size of the hole.',
      ],
      claims: ['soot', 'mirror', 'lamps', 'daylight'],
    },
    {
      id: 'rock', title: 'Where did it go?', eye: [146, 30, 742], look: [224, 9, 540], when: { hour: 14.5, day: 60 },
      text: [
        'You cannot hide a hole without hiding what came out of it. Here is all the rock in one block, on the river island beside the hill.',
        'No heap of waste has been reported. But the Qu River runs past the foot of the hill, and a stone put on a boat here can float to the sea.',
        'You choose how much rock, how many people, and how fast they cut.',
      ],
      claims: ['million', 'time', 'river', 'dated-quarry'],
    },
    {
      id: 'purpose', title: 'What was it for?', ...room(12.1, 170),
      text: [
        'The caves were empty. The reports speak of one statue without a head, and of mud. That leaves plenty of room for ideas.',
        'Furnish the hall with each of them and look round. Which one fits? And what should they have left behind?',
        'The four finders had worked as quarrymen themselves. They did not think this was a quarry. A quarry, one of them said, takes the good stone and leaves the bad.',
      ],
      claims: ['quarry', 'finders-doubt', 'goujian', 'store', 'tomb', 'immortals'],
    },
    {
      id: 'picture', title: 'A horse, a bird, a fish', ...room(12, 250),
      text: [
        'On a wall of cave 1 runs a long strip of carving, with a horse, a bird and a fish. It is the only picture in the caves. This one is our own drawing of the idea, not a copy.',
        'Some have read it as Han work, and used it to date everything. Others say that it was put up when the site was opened to visitors.',
        'Both cannot be right. Slide the lamp and see how a low light brings it out. A good look at the real one, with a magnifying glass, might settle it.',
      ],
      claims: ['relief-old', 'relief-new'],
    },
    {
      id: 'stars', title: 'Seven stars on the ground', eye: [-385, 174, 368], look: [-90, 177, -30], when: { hour: 19.1, day: 350 },
      text: [
        'Seven of the caves are said to lie in the shape of the Dipper, the seven stars that turn about the pole. In China that is where heaven keeps its clock.',
        'It would mean that the whole hill was planned from the start. So we ran a test. These lights are 24 ponds thrown at a hill by chance.',
        'Now find the Dipper. Then throw them again.',
      ],
      claims: ['dipper', 'chance'],
    },
    {
      id: 'crack', title: 'The water was holding it up', ...room(11.7, 180),
      text: [
        'The roof stood for centuries, and it was still whole when the pumps stopped. Then cracks began to spread across it. Now there are steel frames round the pillars.',
        'The pond had been helping. Water carried part of the weight of the rock, and it kept out the damp and the dry that crumble the walls.',
        'To see the hall, we had to take away what kept it safe. Let the water back in.',
      ],
      claims: ['held', 'cracks', 'century'],
    },
  ],
  claims: [
    { id: 'found', label: 'accepted', text: 'The first cave was found in June 1992, when four villagers pumped a pond dry. It took about seventeen days and, by the end, four pumps.', why: 'Chinese newspapers, the county and later writers agree on the month and the pumping. The day is given as 9 June. We found no diary or photograph made at the time.', sources: [guangming, county, pumped] },
    { id: 'names', label: 'accepted', text: 'Wu Anai was one of the four finders. Mao Ronggui and Deng Shoufu were others.', why: 'Wu is named by the county and by Guangming Daily. The other two speak for themselves in a film made by China’s state television. Some later pages give Wu all the credit.', sources: [guangming, county, cctv] },
    { id: 'steps', label: 'accepted', text: 'A row of steps came out of the water on the fourth day of pumping, and two great pillars on the ninth.', why: 'This is the order given in the Chinese accounts. We drew the water level between those days by guesswork.', sources: [county, baike] },
    { id: 'size', label: 'measured', text: 'Cave 2 has a floor of about 1,057 square metres. It is 35 metres long, and 15 metres high at the highest. The pillars in caves 1 to 5 are 4.6 to 12 metres tall.', why: 'Engineers measured the five open caves over twelve years, and printed the sizes in a table.', by: 'Yang Zhifa and others', sources: [yang] },
    { id: 'height', label: 'against', text: 'The halls are 30 metres high.', why: 'Tourist pages say so, and some say 40. The engineers who measured them give 8 to 18 metres. The bigger figure may count the depth from the hilltop.', sources: [li, yang] },
    { id: 'slope', label: 'measured', text: 'The roofs slope because they follow the natural beds of the rock, which dip at about 24 degrees.', why: 'The beds and the roofs were both surveyed. A roof cut along one bed is less likely to drop slabs. We do not know that the builders reasoned that way, but they did it again and again.', sources: [yang, li] },
    { id: 'count', label: 'accepted', text: 'At least 24 caves have been found on the hill. Only five are open to visitors.', why: 'Most reports count 24, and the engineers numbered them. Of these, ten were complete. Other counts go to 36 and beyond, and include hollows that nobody has pumped out.', sources: [yang, wiki] },
    { id: 'marks', label: 'accepted', text: 'The marks were made by hand, with chisels, as the floor was worked down in layers of about half a metre.', why: 'The bands and strokes are plain to see on every wall. The layer-by-layer reading comes from comparing them with old quarrying. We found no published count of strokes or widths, so ours are guesses from photographs.', sources: [cctv, wiki] },
    { id: 'masons', label: 'measured', text: 'Local quarrymen who cut rock in their traditional way, for a historian, left marks that ran like those in the caves.', why: 'Zhou Shaoxiong had the trial done in front of a camera. It shows that known hand methods can do it. It does not say when it was done here.', by: 'Zhou Shaoxiong', sources: [cctv] },
    { id: 'machines', label: 'against', text: 'Only a modern cutting machine could have made lines so regular.', why: 'The local masons did it by hand. Close up, the bands wander and the strokes differ. What is truly surprising is the patience: every surface was finished like this, even where few would look.', sources: [machine, cctv] },
    { id: 'bronze', label: 'debated', text: 'The marks were made with bronze tools, which would put the work back in the Spring and Autumn period, before about 480 BC.', why: 'Yang Hongxun, who studied ancient buildings, read them so. Zhou Shaoxiong looked at the same marks and saw iron, which would mean Han times or later. No tool that would decide it has been published.', by: 'Yang Hongxun', sources: [county, guangming] },
    { id: 'thin', label: 'measured', text: 'The wall between caves 1 and 2 is only 50 centimetres thick at its thinnest.', why: 'It is in the engineers’ survey of 2009. A later paper gives 0.55 to 1.3 metres along the wall. Such thin walls are also where blocks have begun to slide.', sources: [li, yang] },
    { id: 'parallel', label: 'debated', text: 'To keep such walls the builders must have had very good measuring tools and a plan for the whole hill.', why: 'Yang Hongxun argued this. It is a fair guess, but no tool or plan has been found. By our sum, a drift of about two degrees would have broken a wall that began 1.3 metres thick.', by: 'Yang Hongxun', sources: [siting, li] },
    { id: 'listen', label: 'speculative', text: 'The gangs steered by ear. A hammer blow carries through half a metre of rock, and each could hear how near the other was.', why: 'This is our own idea. Miners do judge rock by its sound. Nobody has tested it here, and it would take an afternoon with two hammers.', by: 'Ogygia', sources: [li] },
    { id: 'soot', label: 'debated', text: 'There is no trace of smoke or soot in the caves, so no lamps or torches were used.', why: 'Many pages repeat it, but we found no report of anybody testing the rock. Centuries under water could have washed a thin film away.', sources: [zhwiki, ten] },
    { id: 'mirror', label: 'speculative', text: 'Bronze mirrors at the mouth threw sunlight into the hall.', why: 'Mirrors were common in Han China, and one bright patch is easy to make. Trials are said to have failed because of the blind spots. We could not find who made them, or how.', sources: [mirrors, ten] },
    { id: 'lamps', label: 'debated', text: 'The cutters must have worked by lamplight, because the entrances are small and the deep parts are dim.', why: 'Jia Gang, a civil engineer at Tongji University, argued so. No lamp has been reported from the mud. Our toy gives each lamp 150 lumens, from a rough estimate of 100 to 200 for ancient lights.', by: 'Jia Gang', sources: [ten, lights] },
    { id: 'daylight', label: 'speculative', text: 'The slope of the roof was chosen to let daylight run to the far end.', why: 'In our model the deep floor does see a scrap of sky, and a high Sun lights the middle of the hall. But a low winter Sun is stopped by the lip of the mouth. The roofs also follow the beds of the rock, which slope for reasons of their own. We found no light readings from a real cave with its lamps off.', sources: [yang, ten] },
    { id: 'million', label: 'debated', text: 'About a million cubic metres of rock came out of the hill.', why: 'The number is everywhere, and we found no survey behind it. Cave 2 works out at about 8,000 cubic metres in our model. Twenty-four like it make 200,000. Larger caves, or more of them, would raise that.', sources: [machine, yang] },
    { id: 'time', label: 'debated', text: 'It would take a thousand people six years, working day and night.', why: 'It is simple division from the million, with 0.3 to 0.5 cubic metres a day each. Change one guess and you get two years, or sixty. Nobody knows if it was done in one go or over centuries.', sources: [machine] },
    { id: 'river', label: 'speculative', text: 'The stone went down the river, perhaps to build the sea walls of the Qiantang estuary.', why: 'The Qu River flows into the Qiantang, and red sandstone travels well by boat. Writers on Zhejiang’s quarries offer it as a possibility. No Longyou stone has been traced to a wall.', sources: [seawall, dai] },
    { id: 'dated-quarry', label: 'measured', text: 'Another old quarry in Longyou county, at Laohudong, has inscriptions that show it was cut no later than the Ming reigns of Zhengde and Jiajing, 1506 to 1566.', why: 'Heritage surveyors reported it in 2009. The same report traces its stone to a nearby bridge and to old houses. It shows that quarrying was a real trade here.', sources: [tiger] },
    { id: 'quarry', label: 'debated', text: 'The caves are quarries, where good stone was taken for building and the hollows were left.', why: 'State experts called caves 6 and 7 quarry sites in 2008, and several studies agree. Changyu, on the coast of the same province, has 1,314 such hollows. The careful finish still wants explaining.', by: 'Zhou Shaoxiong and others', sources: [baike, dai, huashan, changyu] },
    { id: 'finders-doubt', label: 'debated', text: 'A quarry would have been open to the sky, with bigger entrances. It would have taken the good stone and left the bad.', why: 'This is what the finders said on television, and they had cut stone for a living. Yet Changyu shows that people in Zhejiang did quarry underground, and on a great scale.', by: 'Wu Anai, Deng Shoufu and Mao Ronggui', sources: [cctv, changyu] },
    { id: 'goujian', label: 'speculative', text: 'King Goujian of Yue had the caves cut to hide and train an army, for his revenge on the kingdom of Wu.', why: 'The story of his revenge is history, or near it. That he hid men here is a guess. No weapon, hearth or bone has been reported, and a dig planned in 2004 to look for proof seems never to have been reported.', by: 'Yang Hongxun', sources: [jiefang, cctv, goujian] },
    { id: 'store', label: 'speculative', text: 'They were storehouses, cut beside the river road for grain or salt.', why: 'Chu Liangcai saw a Ming picture of a cave by the river that was used as a store. Salty mud has been mentioned too, without a printed test that we could find. A cave can be used as a store long after it was cut for stone.', by: 'Chu Liangcai', sources: [county, zhwiki] },
    { id: 'tomb', label: 'against', text: 'They are the tombs of kings.', why: 'No coffin, bone or offering has been found, and a tomb is not usually left open to the rain. Most of the caves still hold their mud, so this is not the last word.', sources: [county, cctv] },
    { id: 'immortals', label: 'speculative', text: 'They were made as homes for immortals, or for the hermits who hoped to join them.', why: 'Daoists did hold that holy hills had grottoes with heavens inside. We found nobody who has shown a sign of worship here older than the discovery, apart from a statue that has lost its head.', sources: [county] },
    { id: 'relief-old', label: 'debated', text: 'The horse, bird and fish in cave 1 are in the style of Han carving, so the cave is no younger than the Western Han.', why: 'Chinese accounts say so, and call the strip 15 metres long and half a metre high. We found no study that names the features compared, or tests the surface.', sources: [shangguan, baike] },
    { id: 'relief-new', label: 'debated', text: 'The carvings in cave 1 are modern decoration, put on the wall when the site was opened.', why: 'Chinese Wikipedia says so of the reliefs and the stone railings there, and gives no source. Farmers are also said to have seen the figures in the 1990s. Somebody must know.', sources: [zhwiki] },
    { id: 'dipper', label: 'speculative', text: 'Seven of the caves were laid out in the pattern of the Dipper.', why: 'The provincial government’s own page says they are similar. We found no surveyed plan set beside the stars, with the misses measured.', sources: [province] },
    { id: 'chance', label: 'measured', text: 'Among 24 points thrown at random, there is nearly always a set of seven that looks like the Dipper.', why: 'We threw them 200 times. Half the time, the best seven missed their stars by about 4% of the figure’s length or less. To beat chance, the real caves must do better than about 2.5%. Anybody can run it again.', by: 'Ogygia', sources: [province] },
    { id: 'pottery', label: 'debated', text: 'The caves are at least 2,000 years old, because Han pottery was found in the mud of cave 2.', why: 'Glazed sherds of the Western Han came out of its pool in 2001. But mud washes in from the hill above, and the layer is said to have held a modern bowl and plastic as well. The engineers say they use “2,000 years” for convenience.', sources: [baike, yang] },
    { id: 'song', label: 'debated', text: 'The caves were cut around the time of the Song dynasty, about a thousand years ago.', why: 'Six senior archaeologists came in November 2008 to see new digging at caves 6 and 7, and this was their first opinion. We know it only from an encyclopedia page. Few of the pages that say “2,000 years” mention it.', sources: [baike] },
    { id: 'poem', label: 'accepted', text: 'One old text does seem to know the caves: a poem by Yu Xun, written between 1626 and 1676.', why: 'The engineers found it, and take it as proof that the caves are older than that. We could not find its words. So “no record at all” is not quite right, though nobody has found who dug them, or why.', sources: [yang] },
    { id: 'held', label: 'accepted', text: 'The caves lasted because they were full of water. It bore part of the weight of the roof and slowed the decay of the walls.', why: 'Several teams of engineers say this. The caves that were always half dry are mostly the ones that fell in. The share of the load in our toy is our own sum, for rock 2.4 times as heavy as water.', by: 'Li Lihui, Yang Zhifa and others', sources: [riddles, li, yang] },
    { id: 'cracks', label: 'measured', text: 'Since the caves were emptied the cracks in their roofs have grown, and steel columns have been added in caves 3 and 5.', why: 'Instruments follow the cracks and the sinking. In 2010 some 250 cubic metres of roof fell in at cave 24, which is not one of the five that were pumped out for visitors.', sources: [vault, roof] },
    { id: 'century', label: 'debated', text: 'Left as they are, the chisel marks in the open caves could be gone within a hundred years.', why: 'It is a forecast from how fast this clay-rich rock crumbles when it is wetted and dried. Shelter and steadier air could slow it down.', by: 'Li Lihui and others', sources: [riddles] },
  ],
  idea: {
    title: 'The king who ate gall', by: 'Yang Hongxun and others, on Goujian of Yue',
    text: [
      'In 494 BC the king of Wu crushed the king of Yue. Goujian, the loser, was taken away to be a servant in the house of his enemy. When at last he was sent home, the story says, he slept on brushwood and hung a gall bladder where he could taste it every day, so as never to forget.',
      'For years he smiled and paid tribute. And he got ready. How does a beaten king raise an army under the eyes of the winner? He cannot do it in a field. He needs somewhere to drill men, keep weapons and store grain that no spy will ever see.',
      'Now look at this hill. It stands in the old lands of the south, deep behind Yue’s front line, on a river that runs toward the enemy. In it are great halls with one small door each. Yang Hongxun, an expert on ancient buildings, read the tool marks as bronze, which fits Goujian’s time. And why does no book say who made them? Because it was a secret. It would be the best kept in Chinese history.',
      'In 473 BC Goujian came back and wiped Wu from the map.',
      'What is missing is everything an army drops. There is no arrowhead, no buckle, no hearth. Others read the same marks as iron. An expert panel of 2008 leaned towards a date fifteen hundred years later. But most of the caves have never been emptied, and the mud on their floors has not been sieved. One bronze arrowhead under the mud would change the whole argument.',
    ],
    claims: ['goujian', 'bronze', 'pottery', 'song', 'poem'],
  },
  settle: [
    'Take the mud out of one cave that has never been opened, layer by layer, and sieve all of it.',
    'Date the last time that sand grains at the very bottom of the silt saw daylight. That can be done with light in a laboratory, and it would show how long the floor has been covered.',
    'Look for Longyou stone in dated walls downstream, by matching its minerals. A wall with a date would date the hole.',
    'Publish a laser scan of all the caves together: the volume, the thin walls, and whether seven of them really follow the Dipper.',
  ],
  rebuilt: 'Heights and the river are measured. The hall borrows the published size, height and four pillars of cave 2. Its plan, the steps, the pool, where it faces and where it lies on the hill are ours, and so is its small mouth, which we made the size of the pond that was pumped. The spacing of the strokes was judged from photographs. The village, the pump and the people are invented. The two halls with a thin wall are a simple model, and so is the cutting bench. The horse, bird and fish are our own drawing. The furniture in “What was it for?” is imagined. The 24 ponds by night are thrown by chance: we found no published map of the real ones that we could use.',
  threads: ['underground'],
};
export default place;
