const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./gobekli-tepe-DBCfLP39.js","./scatter-C9kjJGST.js","./machu-picchu-Dpuh774O.js"])))=>i.map(i=>d[i]);
var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var n=`# Credits
| What | Source | Licence |
|---|---|---|
| Heights around each place (\`near.bin\`, \`far.bin\`) | [Copernicus DEM GLO-30](https://registry.opendata.aws/copernicus-dem/). © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA; all rights reserved | free to use with this notice |
| Colour of the ground around each place (\`near.jpg\`, \`far.jpg\`) | Contains modified [Copernicus Sentinel-2](https://registry.opendata.aws/sentinel-2-l2a-cogs/) data, 2023 to 2024 | free to use with this notice |
| Land and sea floor on the globe | [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/), from SRTM, GMTED2010, ETOPO1 and [others](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) | open, with notice |
| Ice sheets at their greatest | Shao et al. (2024), [doi:10.5281/zenodo.14506525](https://doi.org/10.5281/zenodo.14506525), reduced and smoothed in Somnium, edge softened again here | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Earth's colour and clouds on the globe | [Solar System Scope](https://www.solarsystemscope.com/textures/), based on NASA imagery | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Stars | [HYG database v4.1](https://github.com/astronexus/HYG-Database), David Nash, by way of [Somnium](https://github.com/pkaeding/somnium) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Constellation figures | [Stellarium](https://github.com/Stellarium/stellarium) "modern" sky culture | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Turn of the pole | [Vondrák, Capitaine & Wallace 2011](https://doi.org/10.1051/0004-6361/201117274), A&A 534, A22 | published formula |
| Sea level since the ice age | after [Lambeck et al. 2014](https://doi.org/10.1073/pnas.1411762111) | published figures |
| Which places are in the great-circle test, and most of their positions | chosen from UNESCO's [World Heritage List](https://whc.unesco.org/en/list/86); positions compared with the list by way of an [npm snapshot](https://www.npmjs.com/package/@worldwideview/wwv-plugin-unesco-sites), and moved to the monument itself where the listing covers a wide area. No text or files copied | facts |
| Lettering | [IM Fell](https://fonts.google.com/specimen/IM+Fell+English) by Igino Marini, from type cut in the 1600s; [Alegreya Sans](https://github.com/huertatipografica/Alegreya-Sans) by Juan Pablo del Peral | [OFL 1.1](https://openfontlicense.org/) |

Sources for what we say about each place and thread are listed with the claims themselves.
`,r=e=>1-e,i=2026;function a(e){let t=Math.round(e),n=t<=0?1-t:t,r=n>=1e4?n.toLocaleString(`en-GB`):String(n);return t<=0?`${r} BC`:t<1e3?`AD ${r}`:r}function o(e,t){if(e===t)return a(e);let n=a(e),r=a(t);return e<=0&&t<=0?`${n.replace(` BC`,``)} to ${r}`:`${n} to ${r}`}var s=e=>a(e>-100?e:1-Math.round((1-e)/100)*100),c=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],l=[31,28,31,30,31,30,31,31,30,31,30,31];function u(e){let t=(Math.round(e)+78+730)%365;for(let e=0;e<12;e++){if(t<l[e])return`${t+1} ${c[e]}`;t-=l[e]}return``}function d(e){let t=Math.round((e%24+24)%24*60)%1440;return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}var f=(e,t,n,r,i,a,o,s,c,l,u)=>({id:e,name:t,where:n,lat:r,lon:i,from:a,hook:s,label:o,source:{title:c,url:l,...u?{by:u}:{}}}),p=`https://en.wikipedia.org/wiki/`,m=`https://www.smithsonianmag.com/`,h=`https://www.nationalgeographic.com/`,g=`https://pmc.ncbi.nlm.nih.gov/articles/`,_=[f(`karampuang`,`The painted pig of Karampuang`,`Sulawesi, Indonesia`,-4.9,119.65,r(49200),`measured`,`A pig, and three small people round it, painted at least 51,200 years ago. It is the oldest picture we know that tells a story. We do not know the story.`,`Oldest cave art ever found discovered in Indonesia`,`https://www.scientificamerican.com/article/oldest-cave-art-ever-found-discovered-in-indonesia/`,`Scientific American`),f(`murujuga`,`Murujuga`,`Western Australia`,-20.6,116.8,r(4e4),`debated`,`More than a million pictures pecked into red rock. Some are thought to be over 40,000 years old. Among them is the face of an animal that no longer exists.`,`The world’s largest collection of ancient rock carvings is under threat`,h+`travel/article/the-worlds-largest-collection-of-ancient-rock-carvings-is-under-threat`,`National Geographic`),f(`hohle-fels`,`The flute of Hohle Fels`,`Germany`,48.379,9.754,r(35e3),`measured`,`Someone drilled five neat holes in a vulture’s wing bone, more than 35,000 years ago. Copies have been made, and they play. We have had music for longer than we have had bread.`,`Bone flute is oldest instrument, study says`,h+`culture/article/bone-flute-is-oldest-instrument--study-says`,`National Geographic`),f(`chauvet`,`Chauvet Cave`,`France`,44.3876,4.4162,r(35e3),`measured`,`Lions and horses, shaded and overlapping, as good as any drawn since. People came in two ages, thousands of years apart. The second lot found the first lot’s pictures waiting.`,`A high-precision chronological model for the decorated Upper Paleolithic cave of Chauvet-Pont d’Arc`,g+`PMC4855545`),f(`ohalo`,`Ohalo II`,`Sea of Galilee, Israel`,32.72,35.57,r(21e3),`debated`,`Six brush huts by a lake, 23,000 years ago, with wild wheat and barley and the kind of weeds that follow a plough. Were they trying out farming, eleven thousand years early?`,`The origin of cultivation and proto-weeds, long before Neolithic farming`,g+`PMC4511808`),f(`monte-verde`,`Monte Verde`,`Chile`,-41.5047,-73.2047,r(12500),`debated`,`Huts, seaweed and a child’s footprint, 14,500 years old, near the far end of the Americas. This site broke the old story of the first Americans. In 2026 a new study said it is much younger, and the fight is on again.`,`Monte Verde`,p+`Monte_Verde`,`Wikipedia`),f(`shigir`,`The Shigir Idol`,`Ural Mountains, Russia`,57.38,60.13,r(10100),`measured`,`A larch-wood figure, taller than any person, with eight faces cut into it. Gold miners found it in a bog. It is about 12,100 years old, older than the pillars of Göbekli Tepe.`,`Shigir Idol is older than thought`,`https://www.livescience.com/shigir-idol-older-than-thought.html`,`Live Science`),f(`karahan-tepe`,`Karahan Tepe`,`Türkiye`,37.0922,39.3036,r(9400),`measured`,`Eleven pillars stand in a pit cut from living rock, and a stone head on a long neck leans out of the wall to watch you come in. In 2025 the diggers found a pillar with a human face.`,`A human face was carved into this stone pillar in Turkey 11,000 years ago`,m+`smart-news/a-human-face-was-carved-into-this-stone-pillar-in-turkey-11000-years-ago-180987489/`,`Smithsonian Magazine`),f(`jericho`,`The Tower of Jericho`,`Palestine`,31.8711,35.4442,r(8e3),`debated`,`A stone tower with a stair inside, 8.5 metres tall, built ten thousand years ago. On the longest day the shadow of the mountain falls on it first, and only then on the town. Planned, or luck?`,`Casting a shadow on Neolithic Jericho`,`https://www.antiquity.ac.uk/projgall/barkai327`,`Antiquity`),f(`yonaguni`,`The Yonaguni Monument`,`Japan`,24.4358,123.0111,r(8e3),`speculative`,`Giant steps and sharp corners lie under the sea. The geologist Masaaki Kimura sees a drowned city, and Graham Hancock came with an expedition to see for himself. Robert Schoch, a geologist who dived there, sees sandstone splitting along its natural lines.`,`Yonaguni Jima: Japan’s underwater city?`,h+`history/article/yonaguni-jima-japan-underwater-city`,`National Geographic`),f(`khambhat`,`The Gulf of Khambhat`,`India`,21,72.3,r(7500),`speculative`,`A dredger brought up wood 9,500 years old from beneath a fierce tide, and sonar drew shapes like streets. Graham Hancock saw a lost city. The wood is old, but nothing yet ties it to any wall.`,`Marine archaeology in the Gulf of Cambay`,p+`Marine_archaeology_in_the_Gulf_of_Cambay`,`Wikipedia`),f(`catalhoyuk`,`Çatalhöyük`,`Türkiye`,37.6664,32.8281,r(7100),`measured`,`Thousands of people, no streets and no front doors. You walked over the roofs and climbed down a ladder into your house. The dead lay under the floor, and DNA shows that families there followed the mother’s line.`,`Ancient female-centred society thrived 9,000 years ago in proto-city in Turkey`,`https://www.livescience.com/archaeology/ancient-female-centered-society-thrived-9-000-years-ago-in-proto-city-in-turkey`,`Live Science`),f(`kuk`,`Kuk Swamp`,`Papua New Guinea`,-5.7836,144.3317,r(4900),`accepted`,`While the first farmers of Iraq dug ditches for barley, people in the highlands of New Guinea were digging them for bananas. Nobody taught them. Farming was invented here too.`,`Kuk Swamp`,p+`Kuk_Swamp`,`Wikipedia`),f(`nabta`,`Nabta Playa`,`Sahara, Egypt`,22.508,30.7257,r(5e3),`accepted`,`The driest place in Egypt was once a lake with cattle round it. Its herders set up a ring of stones to catch the midsummer Sun, long before the first pyramid.`,`Nabta Playa: the world’s first astronomical site`,`https://www.astronomy.com/observing/nabta-playa-the-worlds-first-astronomical-site-was-built-in-africa-and-is-older-than-stonehenge/`,`Astronomy`),f(`sein-wall`,`The drowned wall of Sein`,`Brittany, France`,48.04,-4.87,r(5800),`measured`,`Nine metres down, off an island in Brittany, runs a stone wall 120 metres long with great uprights set in rows. It was built 7,000 years ago, on dry land. Local legend already had a drowned city.`,`Mysterious 7,000-year-old stone wall beneath the waves off the coast of France`,m+`smart-news/archaeologists-discover-mysterious-7000-year-old-stone-wall-beneath-the-waves-off-the-coast-of-france-180987930/`,`Smithsonian Magazine`),f(`budj-bim`,`Budj Bim`,`Victoria, Australia`,-38.0833,141.8833,r(4600),`measured`,`The Gunditjmara cut channels through lava to farm eels, 6,600 years ago. The system still works. They also have a story of the volcano being born, and it last erupted about 37,000 years ago.`,`Research supported World Heritage listing for Aboriginal site`,`https://www.ansto.gov.au/news/research-supported-world-heritage-listing-for-aboriginal-site`,`ANSTO`),f(`varna`,`The gold of Varna`,`Bulgaria`,43.2136,27.8644,r(4600),`measured`,`The oldest great treasure of gold on Earth is not Egyptian. A man was buried by the Black Sea wearing a kilo and a half of it, about 2,000 years before the pyramids. We do not know what his people called themselves.`,`Mystery of the Varna gold`,m+`travel/varna-bulgaria-gold-graves-social-hierarchy-prehistoric-archaelogy-smithsonian-journeys-travel-quarterly-180958733/`,`Smithsonian Journeys`),f(`carnac`,`The stones of Carnac`,`Brittany, France`,47.5925,-3.0831,r(4600),`measured`,`More than three thousand stones march over the fields in lines. New dates say that some went up by 4600 BC, among the first great stone monuments in Europe. As to what they were for, your guess is as good as ours.`,`New light on the stone alignments in the Carnac region`,`https://www.gu.se/en/news/new-light-on-the-stone-alignments-in-the-carnac-region`,`University of Gothenburg`),f(`accoddi`,`Monte d’Accoddi`,`Sardinia, Italy`,40.7908,8.4489,r(3800),`debated`,`A stepped mound with a ramp, like a temple tower from Iraq, stands by itself in a Sardinian field. It has no known relative in western Europe. Who told them?`,`An ancient European ziggurat in Sardinia`,`https://www.atlasobscura.com/articles/ancient-european-ziggurat-sardinia`,`Atlas Obscura`),f(`menga`,`The Menga Dolmen`,`Antequera, Spain`,37.0247,-4.5481,r(3800),`measured`,`The roof has a stone of 150 tonnes, moved nearly 6,000 years ago. The builders understood friction, slope and load, and leaned the walls to match. It has not shifted since.`,`Colossal stone monument built 1,000 years before Stonehenge shows Neolithic engineers understood science`,m+`smart-news/colossal-stone-monument-build-1000-years-before-stonehenge-shows-neolithic-engineers-understood-science-180984975/`,`Smithsonian Magazine`),f(`hal-saflieni`,`Ħal Saflieni Hypogeum`,`Malta`,35.8697,14.5069,r(3600),`measured`,`Three storeys of temple, cut downwards into the rock by lamplight with stone and antler. Hum the right low note in one room, near 70 or 114 hertz, and the whole hill hums back.`,`An archaeoacoustic study of the Ħal Saflieni Hypogeum on Malta`,`https://www.cambridge.org/core/journals/antiquity/article/abs/an-archaeoacoustic-study-of-the-hal-saflieni-hypogeum-on-malta/2B530AEA46DEA5BF04D1C763725B3A34`,`Antiquity`),f(`watson-brake`,`Watson Brake`,`Louisiana, USA`,32.3678,-92.1303,r(3500),`measured`,`Eleven mounds in a ring, older than Stonehenge and older than the pyramids. Hunters and fishers built them over centuries. We had been so sure that only farmers did such things.`,`Watson Brake`,p+`Watson_Brake`,`Wikipedia`),f(`brodgar`,`Ness of Brodgar`,`Orkney, Scotland`,58.9975,-3.2144,r(3300),`measured`,`On a strip of land between two lochs stood great halls with painted walls and slate roofs. After a thousand years the people held one huge feast, of more than four hundred cattle, and walked away.`,`Discover the astounding secrets of Scotland’s Stone Age settlements`,m+`history/discover-astounding-secrets-scotlands-stone-age-settlements-180985627/`,`Smithsonian Magazine`),f(`liangzhu`,`Liangzhu`,`Hangzhou, China`,30.3956,119.99,r(3100),`measured`,`A city of jade carvers built the earliest great dams known in China, 5,100 years ago. The earth in them would have kept 3,000 people busy for eight years. There is no word about them in any old book.`,`Earliest hydraulic enterprise in China, 5,100 years ago`,g+`PMC5748178`,`PNAS`),f(`callanish`,`Callanish`,`Isle of Lewis, Scotland`,58.1975,-6.7453,r(2900),`debated`,`Every 18.6 years the full Moon hardly climbs at all. Seen from these stones it rolls along the hills like a ball. Some think the ring was built to wait for that one night.`,`Ancient stone circles aligned with Sun and Moon`,`https://www.space.com/33793-ancient-stone-circles-aligned-with-sun-moon.html`,`Space.com`),f(`mohenjo-daro`,`Mohenjo-daro`,`Pakistan`,27.3292,68.1389,r(2500),`measured`,`Forty centuries ago this city had some 700 wells, bathrooms, and covered drains along its streets. What it does not seem to have had is a palace, or a king’s tomb. Nobody can read its writing.`,`Mohenjo-daro`,h+`history/article/mohenjo-daro`,`National Geographic`),f(`sannai`,`Sannai-Maruyama`,`Aomori, Japan`,40.8114,140.6972,r(2600),`measured`,`Six chestnut trunks, each a metre thick, stood here in two exact rows. The holes are still in the ground. A tower, a lookout, a frame for the solstice? The people who raised it lived mostly by gathering and fishing.`,`Remains and structures`,`https://sannaimaruyama.pref.aomori.jp/english/about/remains-structures/`,`Sannai-Maruyama Site Center`),f(`caral`,`Caral`,`Peru`,-10.8932,-77.5203,r(2600),`accepted`,`While Egypt was building its first pyramids, Peru was building its own. The diggers found 32 flutes made of pelican and condor bone. They found no weapons.`,`First City in the New World?`,m+`history/first-city-in-the-new-world-66643778/`,`Smithsonian Magazine`),f(`nebra`,`The Nebra Sky Disc`,`Germany`,51.2831,11.52,r(1600),`accepted`,`A sky you can hold: gold Moon, gold stars and the Pleiades on a plate of bronze, buried 3,600 years ago. Some of its gold came from Cornwall. Looters found it with a metal detector.`,`The Nebra Sky Disc: decoding a prehistoric vision of the cosmos`,`https://the-past.com/feature/the-nebra-sky-disc-decoding-a-prehistoric-vision-of-the-cosmos/`,`The Past`),f(`san-lorenzo`,`The heads of San Lorenzo`,`Veracruz, Mexico`,17.7564,-94.7606,r(1200),`accepted`,`Colossal stone faces, no two the same, each wearing a tight helmet. Seventeen are known. The rock came from mountains about 80 kilometres away, through swamp, with no wheels. They may be portraits of kings.`,`GIS study of how Olmec stone was moved`,`https://www.doi.org/10.1016/j.jas.2012.05.015`,`Journal of Archaeological Science`),f(`sanxingdui`,`Sanxingdui`,`Sichuan, China`,30.9931,104.2,r(1200),`measured`,`Bronze masks with eyes on stalks, a man 2.6 metres tall with nothing in his huge hands, a bronze tree of nearly four metres: all of it broken and burned, and laid in pits. No writing. No explanation.`,`Trove of 13,000 artefacts sheds light on enigmatic Chinese civilisation`,m+`smart-news/trove-of-13000-artifacts-sheds-light-on-enigmatic-chinese-civilization-180980254/`,`Smithsonian Magazine`),f(`chavin`,`Chavín de Huántar`,`Peru`,-9.5928,-77.1783,r(1e3),`debated`,`You go in through dark stone passages to meet a god with fangs, 4.5 metres tall. Twenty-one conch trumpets were found here. The tunnels seem to have been tuned, so that the god could roar.`,`Chavín de Huántar Archaeological Acoustics Project`,`https://ccrma.stanford.edu/groups/chavin/project.html`,`Stanford University`),f(`aguada-fenix`,`Aguada Fénix`,`Tabasco, Mexico`,17.75,-91.75,r(1e3),`measured`,`It is nearly a mile long, 3,000 years old, and people had been farming on top of it without noticing. At its centre is a cross-shaped pit with a colour for each corner of the world. There is no sign of a king.`,`Large ritual constructions by early Mesoamericans`,`https://news.arizona.edu/news/u-led-team-discovers-large-ritual-constructions-early-mesoamericans`,`University of Arizona`),f(`plain-of-jars`,`The Plain of Jars`,`Laos`,19.431,103.152,r(1240),`debated`,`Thousands of stone jars, some taller than a person, lie about on the hills. Legend says giants brewed rice beer in them. Grains of sand under two of them last saw daylight around 1000 BC, give or take some centuries.`,`Dating the megalithic culture of Laos`,`https://doi.org/10.1371/journal.pone.0247167`,`PLOS ONE`),f(`derinkuyu`,`Derinkuyu`,`Cappadocia, Türkiye`,38.3736,34.7347,r(750),`debated`,`Behind a wall in his house a man found a room, and behind it a tunnel, and below that a city. It goes down 85 metres. There is space for perhaps 20,000 people, with stables, wells and a chapel. Who began it is still argued.`,`Derinkuyu, Turkey’s underground city`,`https://www.history.com/articles/derinkuyu-turkey-underground-city`,`History`),f(`upano`,`The garden cities of Upano`,`Ecuador`,-2.2,-78.1,r(500),`measured`,`Lasers looked through the leaves of the Amazon and saw 6,000 platforms, plazas, drained fields and dead-straight roads. It is 2,500 years old. For most of a century we taught that such a place could not exist.`,`Ancient urban complex in the Ecuadorian Amazon found by laser`,`https://www.sciencenews.org/article/ancient-urban-complex-ecuador-amazon-laser`,`Science News`),f(`amazon-unseen`,`Somewhere under the trees`,`The Amazon`,-6.5,-63.5,r(500),`speculative`,`Luke Reagan, better known as Luke Caverns, thinks the laser surveys have only begun, and that the forest still hides whole cities. So far, each time someone looks, there is more. Most of the Amazon has never been scanned.`,`Luke Caverns: LiDAR is revealing ancient cities the Amazon was hiding`,`https://pocketcasts.com/podcast/the-why-files-operation-podcast/d9e0e3a0-d78f-013a-d9b2-0acc26574db2/the-basement-luke-caverns-lidar-is-revealing-ancient-cities-the-amazon-was-hiding/d26c35e9-1c06-4e17-a8bc-39f6b9fa76e1`,`The Why Files`),f(`serpent-mound`,`Serpent Mound`,`Ohio, USA`,39.0253,-83.4303,r(300),`debated`,`A snake of earth, 400 metres long, opens its mouth at the midsummer sunset. It lies on the edge of a crater made when something struck the Earth some 300 million years ago. Did they know the ground was strange?`,`Serpent Mound`,`https://history.com/topics/landmarks/serpent-mound`,`History`),f(`chankillo`,`The thirteen towers of Chankillo`,`Peru`,-9.5611,-78.2361,r(300),`accepted`,`A row of towers on a ridge, like the teeth of a comb. The rising Sun moves along them through the year, and you can read off the date to within two or three days. It is the oldest solar observatory known in the Americas.`,`Oldest solar observatory in Americas found in Peru`,`https://www.npr.org/2007/03/01/7658847/oldest-solar-observatory-in-americas-found-in-peru`,`NPR`),f(`meroe`,`The pyramids of Meroë`,`Sudan`,16.9383,33.7492,r(300),`measured`,`Sudan has more pyramids than Egypt. They belong to the kings and queens of Kush, who once ruled Egypt too. In 1834 an Italian treasure hunter took several of them apart, from the top down.`,`The Nubian kingdom and its pyramids`,h+`history/history-magazine/article/ancient-egypt-nubian-kingdom-pyramids-sudan`,`National Geographic`),f(`barabar`,`The Barabar Caves`,`Bihar, India`,25.005,85.063,r(257),`measured`,`Rooms cut into solid granite, and then polished until the walls shine like glass. A whisper goes on for seconds. They were gifts from the emperor Ashoka to wandering holy men. How the polish was done, nobody wrote down.`,`Barabar Caves`,p+`Barabar_Caves`,`Wikipedia`),f(`senegambia`,`The stone circles of Senegambia`,`The Gambia and Senegal`,13.6911,-14.8736,r(300),`measured`,`More than a thousand monuments along one river: rings of red pillars, some of them seven tonnes, all shaped with care. People kept up the custom for well over a thousand years. Visitors still leave small stones on top.`,`Senegambian stone circles`,p+`Senegambian_stone_circles`,`Wikipedia`),f(`longyou`,`The Longyou Caves`,`Zhejiang, China`,29.0644,119.1781,r(200),`accepted`,`In 1992 villagers pumped out some "bottomless" ponds, and found vast halls cut by hand, every wall covered in slanting lines. There are 24 of them. They are perhaps 2,000 years old, and no old record says a word.`,`The mystery of the Longyou Caves`,`https://www.heritagedaily.com/2020/08/the-mystery-of-the-longyou-caves/134874`,`Heritage Daily`),f(`antikythera`,`The Antikythera Mechanism`,`Greece`,35.89,23.308,r(100),`measured`,`Sponge divers brought up a green lump with a wheel in it. Inside were thirty bronze gears that tracked the Sun, the Moon and eclipses. Nothing so clever is known again for over a thousand years. Was it really the only one?`,`A Model of the Cosmos in the ancient Greek Antikythera Mechanism`,g+`PMC7955085`,`Scientific Reports`),f(`aksum`,`The stelae of Aksum`,`Ethiopia`,14.1322,38.7197,300,`measured`,`A tower of thirteen storeys, with doors and windows, carved from one piece of stone. It weighed about 520 tonnes and would have stood 33 metres high. It probably fell as they raised it, and it is lying there still.`,`Monumental architecture at Aksum`,`https://www.metmuseum.org/toah/hd/aksu_2/hd_aksu_2.htm`,`The Metropolitan Museum of Art`),f(`sigiriya`,`Sigiriya`,`Sri Lanka`,7.957,80.7603,477,`measured`,`A king who had stolen his throne built a palace on top of a rock, and came in between the paws of a giant lion. In the gardens below, after heavy rain, his 1,500-year-old fountains still play.`,`How Sigiriya’s ancient fountains work`,`https://www.newswire.lk/2025/10/03/new-findings-on-how-sigiriyas-ancient-fountains-work/`,`Newswire`),f(`casarabe`,`The Casarabe towns`,`Bolivia`,-14.8,-64.4,500,`measured`,`Stepped platforms and earth cones over 20 metres high, joined by causeways running for miles across the flooded plains of the Amazon. The largest town covered 315 hectares. From the ground, it looked like forest.`,`Lidar reveals pre-Hispanic low-density urbanism in the Bolivian Amazon`,`https://pubmed.ncbi.nlm.nih.gov/35614221/`,`Nature`),f(`diquis`,`The stone spheres of Diquís`,`Costa Rica`,8.9114,-83.4775,600,`accepted`,`Over 300 balls of stone, from the size of a fist to taller than you, and very nearly round. Treasure hunters blew some of them up, hoping for gold inside. There was only more stone, and no answer.`,`Stone spheres of Costa Rica`,`https://www.history.com/articles/stone-spheres-costa-rica`,`History`),f(`kailasa`,`The Kailasa Temple`,`Ellora, India`,20.0239,75.1792,756,`accepted`,`This is not a building. It is a hill, with everything that was not a temple taken away: some 200,000 tonnes, from the top down. One slip and there was no putting it back.`,`Kailasa Temple, Ellora`,p+`Kailasa_Temple,_Ellora`,`Wikipedia`),f(`benin`,`The earthworks of Benin`,`Nigeria`,6.335,5.6037,800,`measured`,`Banks and ditches, more than 16,000 kilometres of them, once ran round the villages and city of Benin like the cells of a honeycomb. By length it may be the largest earthwork people have ever made. Few have heard of it.`,`A glimpse of history in Benin City`,`https://earthobservatory.nasa.gov/images/154894/a-glimpse-of-history-in-benin-city`,`NASA Earth Observatory`),f(`lanse-aux-meadows`,`L’Anse aux Meadows`,`Newfoundland, Canada`,51.5962,-55.5333,1021,`measured`,`A storm on the Sun left its mark in the trees in AD 993. Count 28 rings on from it, and you reach the year a Norse axe cut this wood in America: 1021.`,`Evidence for European presence in the Americas in AD 1021`,g+`PMC8770119`,`Nature`),f(`cahokia`,`Cahokia`,`Illinois, USA`,38.6606,-90.0621,1050,`accepted`,`Around AD 1100 there was a city near today’s St Louis with 15,000 people or more. Its great earthen mound has a base about as big as the Great Pyramid’s. By 1400 everybody had gone, and we do not know why.`,`The mysterious pre-Columbian settlement of Cahokia`,`https://daily.jstor.org/the-mysterious-pre-columbian-settlement-of-cahokia/`,`JSTOR Daily`),f(`great-zimbabwe`,`Great Zimbabwe`,`Zimbabwe`,-20.2674,30.9338,1100,`accepted`,`Granite walls up to 11 metres high, curving like cloth, without a drop of mortar. Colonial governments paid people to say that Africans had not built it. They had: the ancestors of the Shona.`,`The impact of prejudice on the history of Great Zimbabwe`,`https://www.worldhistory.org/article/1429/the-impact-of-prejudice-on-the-history-of-great-zimbabwe/`,`World History Encyclopedia`),f(`lalibela`,`The churches of Lalibela`,`Ethiopia`,12.0317,39.0411,1200,`speculative`,`Eleven churches stand below the ground, each cut in one piece from the red rock. Tradition says they took 24 years, because angels worked the night shift. Scholars suspect some of them were begun centuries sooner.`,`The rock-hewn churches of Lalibela`,`https://www.metmuseum.org/essays/the-rock-hewn-churches-of-lalibela`,`The Metropolitan Museum of Art`),f(`haamonga`,`Haʻamonga ʻa Maui`,`Tongatapu, Tonga`,-21.1366,-175.0481,1200,`accepted`,`Three huge slabs of coral rock make a gate over five metres high, with nothing on either side. The lintel is slotted into the uprights, as at Stonehenge. Legend says that the hero Maui carried it here on his shoulders.`,`Haʻamonga ʻa Maui, Tonga`,`https://worldhistorycommons.org/haamonga-maui-tonga`,`World History Commons`),f(`kuhikugu`,`Kuhikugu`,`Xingu, Brazil`,-12.558,-53.111,1250,`debated`,`Percy Fawcett walked into the forest in 1925 to find a lost city he called Z, and never came out. There were towns there: ringed, planned, linked by roads up to 50 metres wide. He may have walked across one.`,`Lost cities of the Amazon`,`https://www.scientificamerican.com/article/lost-cities-of-the-amazon/`,`Scientific American`),f(`yangshan`,`The Yangshan Quarry stone`,`Nanjing, China`,32.0686,119.0033,1405,`measured`,`An emperor ordered the biggest tombstone in the world. The masons cut the parts out of the hill, some 31,000 tonnes in all, before anyone cared to say that it could not be moved. It is still there.`,`Yangshan Quarry`,p+`Yangshan_Quarry`,`Wikipedia`),f(`richat`,`The Eye of the Sahara`,`Mauritania`,21.124,-11.402,r(9600),`against`,`Rings within rings, 40 kilometres wide. Add Plato’s date of 9600 BC, and many people online are sure that this is Atlantis. It is a dome of rock worn flat by wind and water. Very early people did leave stone axes here. They must have wondered too.`,`Eye of the Sahara: Mauritania’s giant rock dome`,`https://www.livescience.com/planet-earth/geology/eye-of-the-sahara-mauritanias-giant-rock-dome-that-towers-over-the-desert`,`Live Science`)],v=t({default:()=>b}),y={geometry:{title:`Geometry and Architectural Planning at Göbekli Tepe, Turkey`,by:`Gil Haklay and Avi Gopher, Cambridge Archaeological Journal`,url:`https://doi.org/10.1017/S0959774319000660`,year:2020},live:{title:`The world’s oldest temple was built along a grand geometric plan`,by:`Live Science`,url:`https://www.livescience.com/gobeklitepe-built-with-geometry.html`,year:2020},smith:{title:`Ancient geometry discovered at the world’s oldest temple`,by:`Smithsonian Magazine`,url:`https://www.smithsonianmag.com/smart-news/ancient-geometry-discovered-worlds-oldest-temple-180974991/`,year:2020},dates:{title:`The Tepe Telegrams: posts on dating`,by:`Göbekli Tepe Research Project, German Archaeological Institute`,url:`https://www.dainst.blog/the-tepe-telegrams/tag/dating/`},p43:{title:`Of animals and a headless man. Göbekli Tepe, Pillar 43`,by:`The Tepe Telegrams`,url:`https://www.dainst.blog/the-tepe-telegrams/2016/10/14/of-animals-and-a-headless-man-gobekli-tepe-pillar-43/`,year:2016},vulture:{title:`More than a vulture: a response to Sweatman and Tsikritsis`,by:`Jens Notroff and others, Mediterranean Archaeology and Archaeometry`,url:`https://www.dainst.blog/the-tepe-telegrams/2017/07/03/more-than-a-vulture-a-response-to-sweatman-and-tsikritsis/`,year:2017},fox:{title:`Decoding Göbekli Tepe with archaeoastronomy: what does the fox say?`,by:`Martin Sweatman and Dimitrios Tsikritsis, Mediterranean Archaeology and Archaeometry`,url:`https://www.research.ed.ac.uk/en/publications/decoding-gobekli-tepe-with-archaeoastronomy-what-does-the-fox-say/`,year:2017},days:{title:`Representations of calendars and time at Göbekli Tepe and Karahan Tepe support an astronomical interpretation of their symbolism`,by:`Martin Sweatman, Time and Mind`,url:`https://doi.org/10.1080/1751696X.2024.2373876`,year:2024},debrief:{title:`Mystery of Göbekli Tepe deepens as scientists search for clues to its strange symbols`,by:`The Debrief`,url:`https://thedebrief.org/mystery-of-gobekli-tepe-deepens-as-scientists-search-for-clues-to-ancient-sites-strange-symbols/`,year:2024},magli:{title:`Sirius and the project of the megalithic enclosures at Gobekli Tepe`,by:`Giulio Magli`,url:`https://arxiv.org/abs/1307.8397v1`,year:2013},collinsS:{title:`Göbekli Tepe and Sirius`,by:`Andrew Collins`,url:`https://andrewcollins.com/page/articles/Gobekli_Sirius.htm`},collins:{title:`Göbekli Tepe: report`,by:`Andrew Collins`,url:`https://andrewcollins.com/page/articles/Gobekli.htm`},orofino:{title:`New possible astronomic alignments at the megalithic site of Göbekli Tepe, Turkey`,by:`Alessandro De Lorenzis and Vincenzo Orofino`,url:`https://www.scilit.net/publications/72e7d12c2012cd71aaa3bddafe634515`,year:2015},firestone:{title:`Evidence for an extraterrestrial impact 12,900 years ago that contributed to the megafaunal extinctions and the Younger Dryas cooling`,by:`Richard Firestone, James Kennett and others, PNAS`,url:`https://pmc.ncbi.nlm.nih.gov/articles/PMC1994902`,year:2007},holliday:{title:`Comprehensive refutation of the Younger Dryas Impact Hypothesis`,by:`Vance Holliday and others, Earth-Science Reviews`,url:`https://ui.adsabs.harvard.edu/abs/2023ESRv..24704502H`,year:2023},rebuttal:{title:`Rebuttal of Holliday et al.`,by:`Martin Sweatman and others, Airbursts and Cratering Impacts`,url:`https://www.research.ed.ac.uk/en/publications/rebuttal-of-holliday-et-als-comprehensive-gish-gallop-of-the-youn/`,year:2024},newsweek:{title:`Turkey: archaeological dig reshaping human history`,by:`Newsweek`,url:`https://newsweek.com/turkey-archeological-dig-reshaping-human-history-75101`,year:2010},stand:{title:`Last stand of the hunter-gatherers?`,by:`Archaeology Magazine`,url:`https://archaeology.org/issues/may-june-2021/features/turkey-gobekli-tepe-hunter-gatherers/`,year:2021},village:{title:`Göbekli Tepe: das Dorf, in dem Jäger und Sammler wohnten`,by:`Spektrum der Wissenschaft`,url:`https://www.spektrum.de/news/goebekli-tepe-das-dorf-in-dem-jaeger-und-sammler-wohnten/2159868`},grain:{title:`Cereal processing at Early Neolithic Göbekli Tepe, southeastern Turkey`,by:`Laura Dietrich and others, PLOS ONE`,url:`https://pmc.ncbi.nlm.nih.gov/articles/PMC6493732`,year:2019},bones:{title:`Archaeologists thought this 10,000-year-old temple belonged to a skull cult. They were wrong`,by:`Gizmodo, on Julia Gresky and Lee Clare in PLOS ONE`,url:`https://gizmodo.com/archaeologists-thought-this-10000-year-old-temple-belonged-to-a-skull-cult-they-were-wrong-2000818162`},karul:{title:`Buried Buildings at Pre-Pottery Neolithic Karahantepe`,by:`Necmi Karul`,url:`https://dergipark.org.tr/en/pub/arkeolojiveetnografya/issue/63476/909296`,year:2021},tales:{title:`Discovering a New Neolithic World`,by:`Archaeology Magazine`,url:`https://archaeology.org/issues/march-april-2024/features/discovering-a-new-neolithic-world/`,year:2024},survey:{title:`Looking beneath the surface: geophysical surveys at Göbekli Tepe`,by:`The Tepe Telegrams`,url:`https://www.dainst.blog/the-tepe-telegrams/2018/07/18/looking-beneath-the-surface-geophysical-surveys-at-gobekli-tepe/`,year:2018},statue:{title:`Life-size human statue found at Göbeklitepe`,by:`Archaeology Magazine`,url:`https://archaeology.org/news/2025/09/29/life-size-human-statue-found-at-gobeklitepe/`,year:2025},quarry:{title:`The Tepe Telegrams: posts on the quarries`,by:`Göbekli Tepe Research Project, German Archaeological Institute`,url:`https://www.dainst.blog/the-tepe-telegrams/tag/quarries`},magicians:{title:`Magicians of the Gods`,by:`Graham Hancock`,url:`https://us.macmillan.com/books/9781466846067`,year:2015},skeptic:{title:`Göbekli Tepe, episode 724`,by:`Skeptoid`,url:`https://skeptoid.com/episodes/724`},met:{title:`Relief panel: winged figure with bucket and cone, Nimrud, about 883 to 859 BC`,by:`The Metropolitan Museum of Art`,url:`https://www.metmuseum.org/art/collection/search/322613`},venta:{title:`La Venta Monument 19`,by:`Mesoweb`,url:`https://www.mesoweb.com/features/life_death/life08.html`},hyg:{title:`Our own sums, from Hipparcos star positions and the precession of Vondrák and others`,by:`src/core/gobekli-tepe.ts`,url:`https://doi.org/10.1051/0004-6361/201117274`,year:2011},sectors:{title:`Pillar 18 in Enclosure D`,by:`The Tepe Telegrams`,url:`https://www.dainst.blog/the-tepe-telegrams/?p=6532`}},b={id:`gobekli-tepe`,name:`Göbekli Tepe`,where:`Türkiye`,lat:37.2232,lon:38.9225,people:`the first pillar-builders`,from:-9529,to:-7999,hook:`Six thousand years before Stonehenge, people with stone tools raised giants with hands, belts and no faces.`,question:`Who are the stone people, and what did they need to remember?`,when:{hour:7.7,day:325,year:-9529},stops:[{id:`hill`,title:`The hill that was not a hill`,eye:[25,8.5,18],look:[-3,.5,-7],when:{hour:7.9},text:[`You are on a limestone ridge above the plain of Harran, about 9500 BC. The ice age has only just let go. There are no cities, no pots, no metal and no writing, anywhere.`,`And here are rings of carved pillars, the tallest five and a half metres high.`,`For a long time the mound over them was thought to be natural, with some old gravestones on top. The gravestones were the heads of the pillars.`],claims:[`age`,`more`,`temple-first`]},{id:`twins`,title:`The two who stand in the middle`,eye:[.9,1.75,-4.3],look:[.1,2.72,-9],when:{hour:8.6},text:[`Look at the narrow edge. Fingers meet over a belly. Below them a belt, and from the belt hangs the skin of a fox.`,`These are people. The T is a head and shoulders seen from the side. Nobody carved them a face, though the carvers could make a fox snarl.`,`Every other pillar in the ring turns its edge towards these two, like guests round a fire.`],claims:[`people`,`cygnus`,`fox-pelt`]},{id:`vulture-stone`,title:`The Vulture Stone`,eye:[-5.1,2.3,-11.6],look:[-3.75,2.15,-16.8],when:{hour:13.2},text:[`Pillar 43. A vulture holds a wing out under a disc. A great scorpion climbs the shaft. Low on the right is a man with no head. Along the top stand three things that look very much like handbags.`,`It may be a burial, a story, a map of the sky, a calendar, or a warning. Try each reading on the stone and see how it sits.`,`Martin Sweatman’s is the boldest. He says it writes down a year: 10,950 BC, when something fell from the sky.`],claims:[`date-stamp`,`calendar`,`dead`,`bags`,`impact`]},{id:`two-skies`,title:`The sky on the stone`,eye:[-17,2.6,-13],look:[0,8,-11.2],when:{hour:19.9,day:274,year:-10949},text:[`A midwinter evening in 10,950 BC, some twelve centuries before the oldest date we have for this ring. The pillars are here only so that you can stand among them.`,`The Archer and the Scorpion are climbing in the east. In that age the June Sun stood in front of the Archer, so on winter nights he ruled the dark.`,`If the vulture is our Archer, someone was telling stories about these same stars before farming began.`],claims:[`sun-window`,`date-stamp`]},{id:`sirius`,title:`The night a star was born`,eye:[-1.6,6,-25],look:[1.4,6.4,0],when:{hour:23.55,day:160,year:-9299},text:[`Sirius is the brightest star there is, and for thousands of years nobody on this hill could see it. The slow wobble of the Earth kept it under the southern horizon.`,`Then, one late summer around 9300 BC, a red spark showed low in the south for a few minutes at midnight. It came back every year, a little higher.`,`The pillars face almost south. Giulio Magli asks whether the rings were built to welcome a new star. Slide the years and watch it arrive.`],claims:[`sirius`,`sirius-sum`]},{id:`raise`,title:`Ten tonnes, no wheels`,eye:[-13.6,6,-6.5],look:[-.4,1.4,-10.4],when:{hour:14.6},text:[`The pillars came from quarries on this same ridge, a few hundred metres off at most. They were cut with flint, in one piece.`,`Moving one is hard. Standing it up is the frightening part. Lay the western twin down, then bring it up, and see how many friends you need.`,`In the quarry lies one that never left. It is about seven metres long, and might have weighed fifty tonnes. Somebody thought it could be done.`],claims:[`weight`,`transfer`]},{id:`triangle`,title:`Seen from where the birds are`,eye:[0,45,13],look:[0,0,.2],when:{hour:10.4},text:[`Three rings: D to the north, B and C to the south. Find the middle point between each pair of giants, and join the three points.`,`The sides come out nearly the same, about 19 metres each. To see that, you have to picture the hill from above, where none of the builders had ever been.`,`Is it a plan, or luck? Throw three rings at random as many times as you like.`],claims:[`triangle`,`one-plan`]},{id:`village`,title:`First the temple, then the city?`,eye:[-33.4,2.5,-27.4],look:[-44,.9,-32.6],when:{hour:15.4},text:[`Klaus Schmidt, who dug here for twenty years, turned the old story round. We had thought: first farming, then towns, then temples. He thought the wish to gather came first, and that feeding the crowd pushed people into farming.`,`Since then his successors have found small round houses beside the rings, channels and cisterns cut in the rock for rain, and thousands of tools for grinding grain.`,`So perhaps some people lived here. That does not spoil the wonder. It gives the giants neighbours.`],claims:[`temple-first`,`homes`,`grain`,`sisters`]},{id:`burial`,title:`Who put it to sleep?`,eye:[25,10,17],look:[-2,-.5,-6],when:{hour:15.2},text:[`The rings ended up full to the brim with rubble, bones and broken tools. That is why the carvings are still sharp.`,`Schmidt believed it was done on purpose: a funeral for a building. It is one of the most haunting ideas in archaeology.`,`The team working here today thinks the slope above gave way. Bury it both ways, and notice what each would leave behind.`],claims:[`farewell`,`slide`,`karahan-fill`]}],claims:[{id:`age`,label:`measured`,text:`Clay plaster from the wall of Enclosure D dates to between 9745 and 9314 BC.`,why:`Radiocarbon in the plaster of the ring wall: 9984 ± 42 years before present, given at 95 percent confidence. It dates plastering, so the pillars could be somewhat older.`,sources:[y.dates]},{id:`more`,label:`measured`,text:`More large rings lie unopened under the hill.`,why:`Instruments that read the ground’s magnetism and echoes show their outlines. The excavators count at least twenty rings in all, and most of the hill has never been dug.`,sources:[y.survey]},{id:`people`,label:`accepted`,text:`The T-shaped pillars stand for beings in human form.`,why:`The central pair have arms, hands with fingers, and belts. Who they are, whether ancestors, gods or something we have no word for, is unknown.`,sources:[y.sectors,y.geometry]},{id:`fox-pelt`,label:`measured`,text:`Pillar 18 wears a belt with a fox skin hanging from it, and a fox is carved under its arm.`,why:`You can see the hind legs and the tail in the carving.`,sources:[y.sectors]},{id:`temple-first`,label:`debated`,text:`Shared ritual came before farming and towns, and helped to cause them.`,why:`The rings are older than the first farming towns. Yet houses and food tools found since at the site blur the line between temple and village.`,by:`Klaus Schmidt`,sources:[y.newsweek,y.stand]},{id:`homes`,label:`accepted`,text:`People lived beside the rings, at least for part of the year.`,why:`Small round buildings two to three metres wide, of the same age as the rings, and a large cistern. Whether anybody stayed all year is not settled.`,by:`Lee Clare and others`,sources:[y.village,y.stand]},{id:`grain`,label:`measured`,text:`Cereals were ground here in quantity, with thousands of stone tools.`,why:`A study of more than 7,000 tools found the wear of grain on them and plant traces in the soil. The grain was still wild, and the authors think of great work feasts.`,sources:[y.grain]},{id:`date-stamp`,label:`speculative`,text:`Pillar 43 is a date written in constellations: the June solstice of 10,950 BC, give or take 250 years.`,why:`The scorpion does look like our Scorpius, and the pairs fall in a fair order. But that date is about 1,200 years or more before the oldest one from the ring, nothing shows these people saw our constellations, and the choice of pairs was free. In our own test the five animals fit five constellations best in just his order; but so, in some order, does any other patch of sky.`,by:`Martin Sweatman and Dimitrios Tsikritsis`,sources:[y.fox,y.vulture,y.hyg]},{id:`sun-window`,label:`measured`,text:`The Sun of the June solstice stood in Sagittarius for some 2,400 years, ending about 10,900 BC.`,why:`Our sum, using the modern edge of the constellation. So the vulture alone could not name a year, only an age. The finer date hangs on where exactly the disc sits.`,sources:[y.hyg]},{id:`calendar`,label:`speculative`,text:`The rows of V shapes count a year of 365 days: twelve moons and eleven more days.`,why:`Twelve moons do fall short of the year by 10.9 days, so the sum is sound. Whether a V means a day is a guess, and Jens Notroff of the dig team thinks the marks were picked to fit.`,by:`Martin Sweatman`,sources:[y.days,y.debrief]},{id:`dead`,label:`debated`,text:`Pillar 43 is about death: a vulture carries off the head or soul of the headless man.`,why:`Vultures and missing heads go together at other early sites of the region. But the man is shown aroused, which is an odd way to draw a corpse, as the excavators themselves point out.`,sources:[y.p43,y.vulture]},{id:`bags`,label:`speculative`,text:`The three “handbags” are the same sacred object later held by Assyrian sages and by a figure at La Venta in Mexico.`,why:`The likeness is real and lovely. The Assyrian ones are buckets for holy water, and the Mexican one is thought to hold incense. They are more than 8,000 years later. Another reading of the stone’s own bags is three buildings, each with an animal.`,by:`Graham Hancock and others`,sources:[y.met,y.venta,y.p43]},{id:`impact`,label:`debated`,text:`Pieces of a comet struck the Earth about 12,900 years ago and set off a sudden cold spell.`,why:`Platinum, tiny diamonds and melted grains are reported from the right layer at many sites. In 2023 Vance Holliday and others called the case refuted: no crater, and doubts over dating and identification. Its supporters answered in 2024. The cold spell itself is not in doubt.`,by:`Richard Firestone, James Kennett and others`,sources:[y.firestone,y.holliday,y.rebuttal]},{id:`transfer`,label:`speculative`,text:`Survivors of a lost ice-age civilisation taught local hunters how to build here.`,why:`It would explain why the oldest rings are the grandest. Against it: the tools are the flint and stone of local people, sister sites show the craft spread widely, and no object from the teachers has been found. It also risks taking the credit from the people who did the work.`,by:`Graham Hancock`,sources:[y.magicians,y.skeptic]},{id:`cygnus`,label:`debated`,text:`The pillars look north to where Deneb, in the Swan, touched the horizon, the way souls would go.`,why:`Two Italian physicists allowed for the thickness of the air and still found the central pillars turned to Deneb’s setting. With several rings, many stars and uncertain dates, some match is easy to find.`,by:`Andrew Collins and Rodney Hale`,sources:[y.collins,y.orofino]},{id:`sirius`,label:`speculative`,text:`The rings were built to follow Sirius, which had just appeared in these skies.`,why:`The bearings of rings D, C and B suit its rising in about 9100, 8750 and 8300 BC. But those dates run later than the plaster in ring D, a star so low is very dim, and a roof, if there was one, would have hidden it.`,by:`Giulio Magli`,sources:[y.magli,y.collinsS]},{id:`sirius-sum`,label:`measured`,text:`Seen from this hill, Sirius first cleared the southern plain in the 9500s BC, and was bright enough to notice by about 9270 BC.`,why:`Our sum. It includes the star’s own drift, the bending of light, the dip of the plain and clear dry air. Hazier air would delay it by a century or more.`,sources:[y.hyg,y.magli]},{id:`weight`,label:`accepted`,text:`The central pillars of ring D weigh about 8 to 10 tonnes each and came less than 500 metres.`,why:`Worked out from their size, with quarries on the plateau around the mound. How many people it took is a matter of assumption.`,sources:[y.quarry]},{id:`triangle`,label:`measured`,text:`The middles of rings B, C and D make an almost perfect equilateral triangle, with sides near 19 metres.`,why:`Taken from the site plan, with each middle set half way between a pair of central pillars. It is even to about 25 cm.`,by:`Gil Haklay and Avi Gopher`,sources:[y.geometry,y.live]},{id:`one-plan`,label:`debated`,text:`All three rings were laid out together as one plan.`,why:`A chance match is unlikely. But one ring could have come first and the others been measured from it, as Tristan Carter suggests, and the walls were rebuilt many times.`,by:`Gil Haklay and Avi Gopher`,sources:[y.geometry,y.smith]},{id:`farewell`,label:`against`,text:`The builders buried the rings on purpose, as a farewell.`,why:`This was Klaus Schmidt’s reading for years. Newer study of the layers and of scattered human bone points to earth and rubble sliding from the slope above.`,by:`Klaus Schmidt`,sources:[y.bones,y.stand]},{id:`slide`,label:`debated`,text:`Slides from the slope above filled the rings, which people then repaired and changed.`,why:`The rings lie in a hollow with deep deposits on three sides, and the bones are spread at random. It is the present team’s view, and still being tested.`,by:`Lee Clare, Julia Gresky and others`,sources:[y.bones]},{id:`karahan-fill`,label:`debated`,text:`At nearby Karahan Tepe, buildings really were filled in on purpose.`,why:`Necmi Karul describes a chamber with ten pillars cut from the rock that was filled and then sealed. If it happened there, the old idea about Göbekli Tepe is not foolish.`,by:`Necmi Karul`,sources:[y.karul]},{id:`sisters`,label:`measured`,text:`Göbekli Tepe is one of a family of sites with T-shaped pillars, now called Taş Tepeler, the Stone Hills.`,why:`Digs at Karahan Tepe have uncovered pillars cut from the living rock and a carved human head. A survey there counted 266 pillars still in place.`,sources:[y.tales,y.karul]},{id:`statue`,label:`measured`,text:`In 2025 a life-size human statue was found laid flat inside a wall between rings B and D.`,why:`The head and body are whole and the feet are missing. The dig’s director, Necmi Karul, thinks it was an offering.`,sources:[y.statue]}],idea:{title:`A message from the end of the ice age`,by:`Graham Hancock, Martin Sweatman, Andrew Collins`,text:[`Around 12,900 years ago the warming world was thrown back into cold within a lifetime. Sweatman thinks pieces of a comet did it, in fire and flood. The people who lived through it would have told their children to watch the sky.`,`About twelve centuries later the cold ends as suddenly as it began. Almost at once, on this ridge, the first great stone rings in the world go up. The oldest and largest are the finest. We see no clumsy first attempts.`,`Hancock asks the natural question. What if this was not a beginning but a restart? What if a few who kept the old knowledge came here, taught, and left a warning on Pillar 43, dated in the one clock that everybody can read for ever?`,`Then the vulture is a constellation, the disc is the Sun, and the hill is a library that somebody buried so that it would last.`],claims:[`date-stamp`,`impact`,`transfer`,`farewell`,`age`]},settle:[`Find the ancestor. If the craft grew here, simpler rings from before 9600 BC should lie under some other hill. If it arrived whole, they never will.`,`Date the carving of Pillar 43 itself, not the wall that holds it. The pillar may have been old when it was set there.`,`Look for the same animals in the same order on another stone. A second Pillar 43 would turn a clever fit into a script.`,`Test the layers filling ring D grain by grain: a slide sorts its stones one way, and baskets another.`],rebuilt:`The land is measured, with today’s shelters painted out. The rings stand in roughly their right places, 19.2 metres apart, but their ovals are tidied, sources differ on their exact size, and ring A is left out. The twins are 5.5 metres high. All carvings are our own drawings from descriptions: the figures on Pillar 43 are in the right order, their exact places and the number of Vs are approximate, and the wall that hides part of it is pulled back. Nobody knows if the rings had roofs; we left them open. Houses, torches, ropes and people are invented.`,threads:[`handbags`,`sky-watchers`,`floods`]},x=t({default:()=>D}),S={title:`Did earthquakes strike Machu Picchu? (Rodríguez-Pascua, Benavente and others, Journal of Seismology, 2019)`,url:`https://www.earth.ox.ac.uk/2019/10/did-earthquakes-strike-machu-picchu/`,year:2019},C={title:`New AMS dates for Machu Picchu: results and implications`,by:`Burger and others, Antiquity`,url:`https://doi.org/10.15184/aqy.2021.99`,year:2021},w={title:`Inca Stonemasonry`,by:`Jean-Pierre Protzen, Scientific American`,url:`https://www.scientificamerican.com/article/inca-stonemasonry/`,year:1986},T={title:`Machu Picchu, Ancient Observatories`,by:`NASA Sun-Earth Day`,url:`https://science.gsfc.nasa.gov/attic/sunearthday.nasa.gov/2005/locations/machupichu.htm`,year:2005},E={title:`Fingerprints of the Gods`,by:`Graham Hancock`,year:1995},D={id:`machu-picchu`,name:`Machu Picchu`,where:`Peru`,lat:-13.1633,lon:-72.5456,people:`Inca`,from:1420,to:1530,hook:`The best stonework is at the bottom. The higher you look, the rougher it gets.`,question:`Why are the largest, most perfect stones underneath the small ones?`,when:{hour:7.1,day:60,year:1450},stops:[{id:`ridge`,title:`A city in the clouds`,eye:[118,9,232],look:[-30,40,-190],when:{hour:8.1},text:[`You are standing 2,450 metres up, on a saddle between two peaks. The river loops round the mountain 450 metres below, on three sides.`,`No wheels, no iron, no writing that anyone can read yet. About 200 buildings, and channels that still carry spring water.`,`Somebody looked at this ridge, split by faults and drenched by two metres of rain a year, and said: here.`],claims:[`faults`,`dates`]},{id:`wall`,title:`The upside-down wall`,eye:[-7.4,1.9,-.4],look:[-4.4,1.8,9.2],when:{hour:9.8},text:[`Get close. At the foot, blocks as big as a fridge, many-sided, joined so tightly that a knife will not go in. Above them, small stones in mud.`,`If you were learning a craft, you would get better as you went up. This wall gets worse.`,`Shake it, and see which half is still standing. Then colour it by the way it was made.`],claims:[`styles`,`quake`,`older`,`softened`]},{id:`sun-temple`,title:`The window that waits for June`,eye:[38.2,6.4,78.5],look:[46.5,2.6,73],when:{hour:7.05,day:92},text:[`A curved wall grows out of a living boulder. It is the finest masonry in the city, and it has a window facing the June sunrise.`,`On the shortest day of the southern year, light comes over the mountains, through the window, and lands along an edge cut in the rock.`,`Move the year back to 4000 BC. The beam shifts by about the width of the Sun. That small shift is what a bold idea about this place hangs on.`],claims:[`solstice`,`muller`]},{id:`hitching-post`,title:`Where the Sun was tied`,eye:[-36,4.5,-84],look:[-45.5,1.2,-93.5],when:{hour:16.6,day:92},text:[`The Intihuatana: one piece of granite, carved out of the hilltop without being moved. Its name means something like "the place where the Sun is tied".`,`Look past it. The shape of the stone seems to answer the shape of Huayna Picchu behind. Whether that is design or your own eye at work is hard to say. Both would be interesting.`],claims:[`shape`,`carved`]},{id:`river-of-stars`,title:`The river overhead`,eye:[16,1.7,-46],look:[4,90,6],when:{hour:23.6,day:95},text:[`The Inca saw a river in the sky, and in the dark gaps between the stars they saw animals: a llama, a fox, a toad, a serpent.`,`In June the river stands overhead at midnight, and below you the Urubamba runs through its gorge. In Quechua tradition the one on the ground and the one in the sky are the same water, going round.`],claims:[`mayu`]},{id:`below`,title:`The city under the city`,eye:[212,26,150],look:[128,0,118],when:{hour:10.5},text:[`What you see is the smaller part. Under the terraces lie layers of soil, sand, gravel and broken rock that swallow the rain and let it out gently.`,`The engineer Kenneth Wright put more than half of all the work underground, where no visitor would ever look at it.`,`That is worth holding on to. Whoever built this knew what water does to a mountain over centuries.`],claims:[`drains`]}],claims:[{id:`dates`,label:`measured`,text:`People were living and dying at Machu Picchu from about AD 1420 to 1530.`,why:`Radiocarbon dates from the bones and teeth of 26 people buried there. This dates the people. It does not directly date the walls.`,sources:[C]},{id:`styles`,label:`measured`,text:`In several buildings large, closely fitted blocks lie under smaller, rougher stonework.`,why:`You can see it, and a survey of three temples recorded it.`,sources:[S]},{id:`quake`,label:`debated`,text:`One or two earthquakes struck while the city was being built, and the builders switched to a quicker, cheaper style to finish it.`,why:`Over 140 marks of damage, such as chipped corners and opened joints, lean in two main directions. The change of style fits a crisis part-way through. The date, somewhere between 1438 and 1491, is worked out, not measured.`,by:`Carlos Benavente, Miguel Ángel Rodríguez-Pascua and others`,sources:[S]},{id:`older`,label:`speculative`,text:`The great fitted stones were already old when the Inca arrived, who then built on top of them.`,why:`It would explain the order of the layers neatly, and stone itself is hard to date. Against it: no tools, bones or pottery from an earlier great builder have turned up here, and the same fitted style runs right through Inca towns that are well dated.`,by:`Jesús Gamarra, Graham Hancock and others`,sources:[E,C]},{id:`softened`,label:`speculative`,text:`Masons softened the faces of the stones with acid mud from mines, so that the joints settled into each other.`,why:`A chemist has shown that such mud could turn the surface of volcanic rock to gel, and some Inca joints are oddly glossy. Nobody has yet built a wall this way, and Machu Picchu is granite, which resists more.`,by:`Helmut Tributsch`,sources:[{title:`On the reddish, glittery mud the Inca used for perfecting their stone masonry`,by:`Helmut Tributsch`,url:`https://independent.academia.edu/HTributsch`}]},{id:`pounded`,label:`accepted`,text:`The stones were shaped by pounding with harder stones, and fitted by trial and error.`,why:`Jean-Pierre Protzen did it himself, and the pits he made match the pits on the walls. He could not say how blocks of 100 tonnes, at other sites, were lifted in and out for fitting.`,sources:[w]},{id:`faults`,label:`debated`,text:`The Inca chose this spot on purpose because faults cross beneath it.`,why:`The faults are mapped, and they split the granite into ready-made blocks. That it was the reason for coming here is one geologist’s reading, shown at a meeting in 2019.`,by:`Rualdo Menegat`,sources:[{title:`Machu Picchu was purposely built atop intersecting fault lines`,by:`Smithsonian Magazine`,url:`https://www.smithsonianmag.com/smart-news/machu-picchu-was-purposely-built-top-intersecting-fault-lines-180973216/`,year:2019}]},{id:`solstice`,label:`accepted`,text:`A window of the Temple of the Sun was built to catch the sunrise at the June solstice.`,why:`The beam falls along a cut edge in the rock inside. The match was measured by David Dearborn and Raymond White in the 1980s.`,sources:[T]},{id:`muller`,label:`against`,text:`The layout of Machu Picchu lines up best with the sky of 4000 to 2000 BC.`,why:`Graham Hancock gives this as the finding of the astronomer Rolf Müller, who worked here around 1930. We have not seen Müller’s own figures. The Earth’s tilt does change, but in all that time it moves the solstice sunrise here by only about half a degree, less than these windows can resolve. Try it with the year slider.`,by:`Rolf Müller, by way of Graham Hancock`,sources:[E]},{id:`carved`,label:`measured`,text:`The Intihuatana is carved from the bedrock of the hilltop, all in one piece.`,why:`There is no joint between it and the hill.`,sources:[T]},{id:`shape`,label:`speculative`,text:`The Intihuatana was carved to echo the mountains around it.`,why:`Carved stones that copy the skyline are known from other Inca sites, but no record says what this one was for, and our eyes find likenesses easily.`,sources:[T]},{id:`mayu`,label:`accepted`,text:`Andean people saw the Milky Way as a river, and animals in its dark patches.`,why:`Farming families near Cusco still told it this way in the 1970s, and Spanish writers noted dark star-animals in the 1500s and 1600s.`,sources:[{title:`At the Crossroads of the Earth and the Sky: An Andean Cosmology`,by:`Gary Urton`,year:1981}]},{id:`drains`,label:`accepted`,text:`More than half of the building work at Machu Picchu is underground, in foundations and drains.`,why:`An estimate from years of survey and digging by the engineers Kenneth Wright and Alfredo Valencia Zegarra: 50 to 60 percent.`,sources:[{title:`A Marvel of Inca Engineering`,by:`NOVA`,url:`https://www.pbs.org/wgbh/nova/article/wright-inca-engineering/`}]}],idea:{title:`An older city beneath the Inca one`,by:`Jesús Gamarra, Rolf Müller, Graham Hancock`,text:[`Look at the walls as a geologist would. Deeper layers are older. Here the deepest layer is also the best, and it is often more worn than what sits on it.`,`The Inca told the Spanish that some great works were there before them, raised by giants or by the first people. Perhaps they were being modest. Perhaps they were being accurate.`,`On this view the Inca found a ruined city of fitted stone, honoured it, and mended it as best they could with small stones and mud. The two styles are not a master and a bad day. They are two peoples.`,`The bones say people lived here from about 1420. Bones cannot say what they moved into.`],claims:[`older`,`muller`,`quake`,`dates`]},settle:[`Date the last time sunlight touched the hidden faces between the great blocks. The method, optically stimulated luminescence, has worked on stone walls elsewhere.`,`Dig to the base of the finest walls and date charcoal trapped beneath them.`,`Map the damage: if quakes explain the change of style, the break should run at one level through buildings that were half built at the same time.`],rebuilt:`The land is measured. The buildings are ours: the main temples stand about where they should, at roughly their real size, but individual stones are invented, and the housing is simplified. The upside-down wall gathers in one place what is spread over several.`,threads:[`fitted-stones`,`sky-watchers`]},O=t({default:()=>se}),k={title:`Native American gene flow into Polynesia predating Easter Island settlement`,by:`Ioannidis and others, Nature`,url:`https://pubmed.ncbi.nlm.nih.gov/32641827/`,year:2020},A={title:`Ancient Rapanui genomes reveal resilience and pre-European contact with the Americas`,by:`Moreno-Mayar and others, Nature`,url:`https://ideas.repec.org/a/nat/nature/v633y2024i8029d10.1038_s41586-024-07881-4.html`,year:2024},j={title:`Historical collections reveal patterns of diffusion of sweet potato in Oceania`,by:`Roullier and others, PNAS`,url:`https://pmc.ncbi.nlm.nih.gov/articles/PMC3568348`,year:2013},ee={title:`How the Sweet Potato Crossed the Pacific Way Before the Europeans Did`,by:`NPR`,url:`https://www.npr.org/sections/thesalt/2013/01/22/169980441/how-the-sweet-potato-crossed-the-pacific-before-columbus`,year:2013},M={title:`Evidence for European presence in the Americas in AD 1021`,by:`Kuitems and others, Nature`,url:`https://pmc.ncbi.nlm.nih.gov/articles/PMC8770119`,year:2021},N={title:`Ra (1969) and Ra II (1970)`,by:`The Kon-Tiki Museum`,url:`https://kon-tiki.no/en/heyerdahls-expeditions/ra-1969-ra-ii-1970`},P={title:`Wood raft makes 4,300-mile voyage`,by:`History`,url:`https://www.history.com/this-day-in-history/august-7/wood-raft-makes-4300-mile-voyage`},te={title:`A 130,000-year-old archaeological site in southern California, USA`,by:`Holen and others, Nature`,url:`https://pubs.usgs.gov/publication/70192834`,year:2017},ne={title:`Were Hominins in California ~130,000 Years Ago?`,by:`Braje and others, PaleoAmerica`,url:`https://experts.arizona.edu/en/publications/were-hominins-in-california-130000-years-ago/`,year:2017},re={title:`Study confirms age of oldest fossil human footprints in North America`,by:`US Geological Survey`,url:`https://www.usgs.gov/news/national-news-release/study-confirms-age-oldest-fossil-human-footprints-north-america`,year:2023},ie={title:`Earliest evidence of humans in the Americas confirmed in new study`,by:`University of Arizona`,url:`https://news.arizona.edu/news/earliest-evidence-humans-americas-confirmed-new-u-study`,year:2025},ae={title:`American history 2.0`,by:`Harvard Medical School, on Skoglund and others`,url:`https://hms.harvard.edu/news/american-history-201`,year:2015},oe={title:`Deep genetic affinity between coastal Pacific and Amazonian natives evidenced by Australasian ancestry`,by:`Castro e Silva and others, PNAS`,url:`https://pmc.ncbi.nlm.nih.gov/articles/PMC8040822`,year:2021},F={title:`The Transpacific Origin of Mesoamerican Civilization`,by:`Betty Meggers, American Anthropologist`,url:`https://research.si.edu/publication-details/?id=131861`,year:1975},I={title:`Anthropologists claim pottery shows transpacific pre-Columbian contact`,by:`EBSCO Research Starters`,url:`https://www.ebsco.com/research-starters/anthropology/anthropologists-claim-pottery-shows-transpacific-pre-columbian`},se={id:`crossings`,title:`Who crossed the water?`,hook:`About AD 1200, on some beach that nobody has found, a Polynesian and a Native American met and had a child. We know, because their descendants are still alive.`,intro:[`Not long ago, "ancient people crossed the oceans" was a sentence to be said quietly. Some of it was wrong. Some of it turned out to be true, and the proof was in a vegetable, a tree ring and a drop of spit.`,`Here are the crossings that are settled, the ones that are being fought over, and the ones that are still only a splendid idea.`],ties:[{name:`Safi, Morocco`,lat:32.2994,lon:-9.2372,when:`17 May 1970`,what:`Thor Heyerdahl and seven others push off in Ra II, a boat made of papyrus reeds. Fifty-seven days later they land in Barbados. The first Ra had fallen apart on the way.`},{name:`L’Anse aux Meadows, Newfoundland`,lat:51.5962,lon:-55.5333,when:`AD 1021`,what:`Norse people felled trees here with metal axes. A burst of radiation from the Sun in 993 marked one ring of the wood, and it is 28 rings from there to the bark. So we have the exact year.`},{name:`White Sands, New Mexico`,lat:32.78,lon:-106.33,when:`23,000 to 21,000 years ago`,what:`Children and teenagers ran about at the edge of a lake, among mammoths. Their footprints are still soft-looking. At that time ice walled off the way from Alaska.`},{name:`The Cerutti Mastodon, San Diego`,lat:32.66,lon:-117.04,when:`About 130,000 years ago`,what:`Broken mastodon bones lie round big stones, as though somebody had been after the marrow. If it was people, everything we know about the Americas is wrong.`},{name:`The Suruí and Karitiana, Brazil`,lat:-10.9,lon:-61.6,when:`Older than about 10,000 years`,what:`A faint trace in their DNA is closer to people of Australia and New Guinea than to anybody in Siberia or North America. Nobody knows how it got there.`},{name:`The Pacific coast of Colombia`,lat:2.5,lon:-78.6,when:`About AD 1200`,what:`The nearest match to the American ancestors of the Polynesians is a people of Colombia. Somebody went out from here, or somebody came in.`},{name:`Callao, Peru`,lat:-12.05,lon:-77.15,when:`28 April 1947`,what:`Kon-Tiki, nine great balsa logs tied with rope, drifts out on the current. It reaches the reef at Raroia after 101 days, with a parrot fewer.`},{name:`Rapa Nui`,lat:-27.1127,lon:-109.3497,when:`Mixing about AD 1250 to 1430`,place:`rapa-nui`,what:`DNA from fifteen early islanders shows about a tenth Native American ancestry. These sailors found one of the loneliest islands on Earth. South America is rather harder to miss.`},{name:`Mangaia, Cook Islands`,lat:-21.92,lon:-157.92,when:`By about AD 1400`,what:`Burnt sweet potato, from a cooking fire. The plant is South American. So, it seems, is its name: kumara here, kumara or something like it in the Andes.`}],cases:{contact:[{id:`polynesia-america`,label:`accepted`,text:`Polynesians and Native Americans met about AD 1200, three hundred years before Columbus.`,why:`Matching strands of DNA were found in people from several island groups, and their lengths give the date. A second team found the same in much older Rapa Nui bones. This is as firm as it gets.`,by:`Alexander Ioannidis and others`,sources:[k,A]},{id:`who-sailed`,label:`debated`,text:`It was the Polynesians who sailed to America, and home again.`,why:`They had the ships, the star knowledge and the habit. The DNA cannot tell us who did the travelling: one raft from Colombia would leave the same trace.`,sources:[k,P]},{id:`sweet-potato`,label:`accepted`,text:`People carried the sweet potato from South America to Polynesia.`,why:`It was growing on islands well before Europeans came, and it seems to have brought its name with it. A few botanists think seeds could have floated or flown there much earlier. The name did not float.`,sources:[j,ee]},{id:`norse-1021`,label:`measured`,text:`Europeans were cutting wood in Newfoundland in the year 1021.`,why:`Three pieces of wood from three trees give the same year. It is one of the neatest pieces of dating ever done, and it began with a storm on the Sun.`,by:`Margot Kuitems and others`,sources:[M]},{id:`reed-atlantic`,label:`speculative`,text:`Ancient Egyptians or Phoenicians reached America in ships like Ra II.`,why:`Heyerdahl proved that a reed boat can do it, which is much more than his critics expected. That it could be done is not proof that it was. No Egyptian object has come from a sound dig in the Americas.`,by:`Thor Heyerdahl`,sources:[N]},{id:`shang-olmec`,label:`speculative`,text:`Sailors from Shang China helped to spark the Olmec, Mexico’s first great civilisation.`,why:`Betty Meggers saw the likeness in jade, big cats and signs. Most of her colleagues did not. The Olmec grew step by step from villages on the same soil.`,by:`Betty Meggers`,sources:[F,I]}],inheritance:[{id:`population-y`,label:`debated`,text:`Some of the first people in the Amazon had kin among the ancestors of Aboriginal Australians.`,why:`Several teams find the trace, always faint. It turns up on Peru’s coast too. The likeliest path is by land and shore from Asia, very long ago, in a group that has otherwise vanished. A Pacific crossing is not needed.`,by:`Pontus Skoglund, David Reich and others`,sources:[ae,oe]},{id:`white-sands`,label:`accepted`,text:`People were in New Mexico about 22,000 years ago, at the height of the ice age.`,why:`First seeds were dated, then pollen, then the mud, in different laboratories, and they agree. A few experts still hold out. It means that people came before the ice, or round it by boat.`,sources:[re,ie]},{id:`cerutti`,label:`debated`,text:`Somebody was breaking mastodon bones in California 130,000 years ago.`,why:`The date of the bones is good. The question is what broke them: hands, or heavy machines on the road works where they were found. Most archaeologists doubt it. The team has answered each objection so far.`,by:`Steven Holen, Thomas Deméré and others`,sources:[te,ne]}],coincidence:[{id:`two-farmings`,label:`accepted`,text:`The Old World and the New invented farming, cities and writing separately.`,why:`Their crops, animals and signs are nearly all different: maize and llamas on one side, wheat and cattle on the other. If there had been much traffic, somebody would have brought a pig, a horse or a cold.`,sources:[I]},{id:`current-does-it`,label:`accepted`,text:`You can cross an ocean without meaning to.`,why:`Kon-Tiki and Ra II both rode winds and currents that run like moving pavements. A storm and a broken mast would be enough. A lost crew leaves no empire behind, and perhaps no trace at all.`,by:`Thor Heyerdahl`,sources:[P,N]}]},weigh:`The oceans were never walls. They were more like deserts: few people crossed, and seldom, and some never came back to tell of it. We think the settled list will grow. We would look for the next one in the Pacific.`,settle:[`Find a Polynesian fish-hook, or a grave, on the coast of Colombia or Ecuador.`,`Test ancient bones from the Amazon and from Peru for the Australasian trace, and see if it was stronger once.`,`Find a second site as old as Cerutti. One alone can always be a mistake.`]},ce=t({default:()=>de}),le={title:`Sea level and global ice volumes from the Last Glacial Maximum to the Holocene`,by:`Kurt Lambeck and others, PNAS`,url:`https://pmc.ncbi.nlm.nih.gov/articles/PMC4217469`,year:2014},ue={title:`Timaeus, on Atlantis`,by:`Plato, translated by Benjamin Jowett`,url:`https://sourcebooks.web.fordham.edu/ancient/plato-timeaus-atlantis.asp`},de={id:`drowned-lands`,title:`The countries under the sea`,hook:`Plato said that a great land sank beneath the ocean about 9600 BC. At about that time, great lands really were sinking beneath the ocean. As far as we can tell, he had no way to know.`,intro:[`Turn the clock on the globe back to 19,000 BC and look at the coasts. The sea is 134 metres lower. Britain is a hill in Europe. Java, Sumatra and Borneo are one land. You can walk from Siberia to Alaska.`,`Then the ice melts. An area about the size of South America goes under, most of it flat, warm, coastal country: just where people like to live. We have hardly looked at it.`,`Now read Plato again. His island was "larger than Libya and Asia put together". It vanished "in a single day and night of misfortune", 9,000 years before his hero Solon. When Solon lived, that meant about 9600 BC.`],ties:[{name:`Atlantis, outside the Strait of Gibraltar`,lat:34.5,lon:-15,when:`Plato’s date: about 9600 BC`,what:`The real sea then: about 60 metres lower than now, and climbing more than a metre in a lifetime. Plato says the drowned island left an "impassable barrier of mud".`},{name:`Ys, Brittany`,lat:48.04,lon:-4.87,when:`Legend; the real wall is from about 5800 to 5300 BC`,what:`Bretons tell of a city behind a sea wall, lost when a princess took the key to its gate. In 2025 divers reported a stone wall 120 metres long, nine metres down, off the island of Sein. The sea rose over it 7,000 years ago.`},{name:`Doggerland, North Sea`,lat:54.7,lon:2.5,when:`Gone by about 5000 BC`,what:`Trawlers kept pulling up harpoons and mammoth teeth from the middle of the sea. It was a land of rivers and lakes and hunters. By 6150 BC only islands were left, and then a giant wave came.`},{name:`Kumari Kandam, India`,lat:7.9,lon:77.6,when:`Legend, with real drowned coast`,what:`Old Tamil writers speak of cities and schools of poetry lost to the sea in the south. The sea did take land there at the end of the ice age, and Sri Lanka was joined to India.`},{name:`Gunung Padang and Sundaland, Java`,lat:-6.9944,lon:107.0564,when:`Flooded about 14,000 to 6,000 years ago`,place:`gunung-padang`,what:`Half of a vast, warm, green country became the floor of the Java Sea. Java’s mountains are what is left standing. On one of them is Gunung Padang.`},{name:`Beringia, between Siberia and Alaska`,lat:65.5,lon:-169,when:`Cut through about 9000 BC`,what:`Do not picture a bridge. It was a country, up to 1,600 kilometres from north to south, with shrubs, bison and perhaps people who stayed for thousands of years.`},{name:`The Bahama Banks`,lat:24.2,lon:-77.8,when:`Flooded after about 10,000 years ago`,what:`That bright turquoise shallow is a drowned plateau. In the ice age the islands had about ten times as much land. Nobody is known to have been there to see it.`}],cases:{contact:[{id:`sunda-seeds`,label:`speculative`,text:`Refugees from drowned Sundaland carried farming, boats and flood stories to India and the Middle East.`,why:`Stephen Oppenheimer brought together genes, words and myths to argue it. That people fled the rising water in all directions is now well supported. That they reached Iraq with a civilisation is not.`,by:`Stephen Oppenheimer`,sources:[{title:`Eden in the East: The Drowned Continent of Southeast Asia`,by:`Stephen Oppenheimer`,url:`https://www.bradshawfoundation.com/books/eden_in_the_east.php`,year:1998},{title:`Prehistoric human migration out of Sundaland driven by rapid sea level rise`,by:`Kim and others`,url:`https://pmc.ncbi.nlm.nih.gov/articles/PMC9899273`,year:2023}]},{id:`solon-egypt`,label:`speculative`,text:`Egyptian priests really did tell Solon about a drowned land, and Plato wrote it down.`,why:`Greek writers agree that Solon went to Egypt, and Plato insists that the story is true. But no Egyptian text mentions it, and no Greek does either before Plato.`,by:`Plato`,sources:[ue,{title:`Critias`,by:`Plato, translated by Benjamin Jowett`,url:`https://classics.mit.edu/Plato/critias.html`}]}],inheritance:[{id:`atlantis-memory`,label:`speculative`,text:`Atlantis is a real memory of the ice age’s end, kept for 9,000 years.`,why:`The date is uncanny: it is within a century or two of the moment when the last great cold snap ended. But Plato gives Athens an army at the same date, when there was no Athens. The land we know went under slowly.`,by:`Graham Hancock`,sources:[{title:`Magicians of the Gods`,by:`Graham Hancock`,url:`https://us.macmillan.com/books/9781466846067`,year:2015},ue]},{id:`ys-memory`,label:`speculative`,text:`The legend of Ys remembers the drowned stone wall off Sein.`,why:`The team who found the wall raised the idea themselves, with care. A tale would have to cross 7,000 years and at least two changes of language. In Australia, that seems to have happened.`,by:`Yves Fouquet and others`,sources:[{title:`Archaeologists discover mysterious 7,000-year-old stone wall beneath the waves off the coast of France`,by:`Smithsonian Magazine`,url:`https://www.smithsonianmag.com/smart-news/archaeologists-discover-mysterious-7000-year-old-stone-wall-beneath-the-waves-off-the-coast-of-france-180987930/`,year:2025},{title:`Divers discover massive 7,000-year-old undersea wall off coast of France`,by:`CBS News`,url:`https://www.cbsnews.com/news/ancient-undersea-wall-found-coast-of-france`,year:2025}]},{id:`kumari`,label:`debated`,text:`Behind the Tamil legend lies a true loss of coast, but not a lost continent.`,why:`Old poems, and medieval notes on them, speak of land taken by the sea. The giant continent was added in the 1800s, when a zoologist invented "Lemuria" to explain where lemurs live. Drifting continents explain it better.`,sources:[{title:`Kumari Kandam`,by:`Wikipedia`,url:`https://en.wikipedia.org/wiki/Kumari_Kandam`}]}],coincidence:[{id:`sea-curve`,label:`measured`,text:`The sea rose about 134 metres between 21,000 years ago and today, and most of that was over by 7,000 years ago.`,why:`It comes from about a thousand dated corals, shells and drowned peats from all over the world. The sea on our globe follows this curve.`,by:`Kurt Lambeck and others`,sources:[le]},{id:`plato-fable`,label:`accepted`,text:`Plato made up Atlantis, to show how a proud empire falls.`,why:`It is what nearly all classicists think. The story does just the job his argument needs, and he liked to dress ideas as old tales. It is hard to prove that nothing at all lies behind it.`,sources:[{title:`Designer history: Plato’s Atlantis story and fourth-century ideology`,by:`Journal of Hellenic Studies`,url:`https://www.cambridge.org/core/journals/journal-of-hellenic-studies/article/abs/designer-history-platos-atlantis-story-and-fourthcentury-ideology/828B7BB540EB710BF9F9D6E3840F2456`}]},{id:`dogger-wave`,label:`accepted`,text:`About 6150 BC a tsunami from a landslide off Norway struck what was left of Doggerland.`,why:`Its sand has been found in Scotland, and now in cores from the sea bed. So in one real place, land truly was swept away in a day. Some islands seem to have lived through it.`,sources:[{title:`Doggerland and the great wave`,by:`University of Bradford`,url:`https://bradford.ac.uk/news/archive/2020/doggerland-tsunami.php`,year:2020},{title:`Tiny islands survived the tsunami that almost separated Britain from Europe`,by:`Smithsonian Magazine`,url:`https://www.smithsonianmag.com/smart-news/tiny-islands-survived-tsunami-almost-separated-britain-europe-study-finds-180976430/`,year:2020}]},{id:`bimini`,label:`against`,text:`The "Bimini Road" in the Bahamas is a pavement of Atlantis.`,why:`It is beach rock, which cracks into blocks all by itself, and it formed within the last 3,500 years or so. By then the Bahamas had long had their present shape.`,sources:[{title:`Bimini Road`,by:`Wikipedia`,url:`https://en.wikipedia.org/wiki/Bimini_Road`}]},{id:`beringia-stay`,label:`debated`,text:`The ancestors of the first Americans lived in Beringia for thousands of years, cut off from everyone.`,why:`Their DNA points to a long time alone, somewhere cold. Beringia is the best candidate. The camps, if there were any, are under the sea.`,sources:[{title:`On way to New World, first Americans made a 10,000-year pit stop`,by:`National Geographic`,url:`https://www.nationalgeographic.com/culture/article/140227-native-americans-beringia-bering-strait-pit-stop`,year:2014},{title:`Post-glacial flooding of the Bering Land Bridge dated to 11 cal ka BP`,by:`Jakobsson and others, Climate of the Past`,url:`https://cp.copernicus.org/articles/13/991/2017/`,year:2017}]}]},weigh:`Plato was writing a fable. We are nearly sure of that. And still: the greatest loss of land that people ever saw had just happened, over the very stretch of time he named. Whole ways of life are down there, in the mud, where nobody has dug. If we wanted to find a lost chapter of the human story, that is where we would look first.`,settle:[`Survey the drowned river mouths of Sundaland and the Persian Gulf the way the North Sea has been surveyed.`,`Dive again at Sein and find a hearth or a tool that belongs to the wall.`,`Look for any mention of Atlantis older than Plato. One line on one papyrus would do.`]},fe=t({default:()=>L}),pe={title:`Inca Stonemasonry`,by:`Jean-Pierre Protzen, Scientific American`,url:`https://www.scientificamerican.com/article/inca-stonemasonry/`,year:1986},me={title:`Ahu Vinapu`,by:`NOVA`,url:`https://www.pbs.org/wgbh/nova/easter/explore/ahuvinapu.html`},he={title:`Unlocking Mysteries of the Parthenon`,by:`Smithsonian Magazine`,url:`https://www.smithsonianmag.com/history/unlocking-mysteries-of-the-parthenon-16621015`},ge={title:`Builder’s cramp, reign of Amenemhat I`,by:`The Metropolitan Museum of Art`,url:`https://www.metmuseum.org/art/collection/search/544307`},_e={title:`Reconstructing ancient architecture at Tiwanaku, Bolivia: the potential and promise of 3D printing`,by:`Alexei Vranich, Heritage Science`,url:`https://doi.org/10.1186/s40494-018-0231-0`,year:2018},ve={title:`Ancient Rapanui genomes reveal resilience and pre-European contact with the Americas`,by:`Moreno-Mayar and others, Nature`,url:`https://ideas.repec.org/a/nat/nature/v633y2024i8029d10.1038_s41586-024-07881-4.html`,year:2024},ye={title:`New AMS dates for Machu Picchu: results and implications`,by:`Burger and others, Antiquity`,url:`https://doi.org/10.15184/aqy.2021.99`,year:2021},be={title:`Rectangular Blocks vs Polygonal Walls in Archaeoseismology`,by:`Klaus-G. Hinzen and Arnaud Montabert, Annals of Geophysics`,url:`https://doaj.org/article/795f7b6e94bb43fdba2859d7033d9892`,year:2017},xe={title:`Fingerprints of the Gods`,by:`Graham Hancock`,url:`https://archive.org/details/fingerprintsofthegodsbygrahamhancock`,year:1995},L={id:`fitted-stones`,title:`Stones that fit like skin`,hook:`Huge blocks, no mortar, no two alike, and joints too tight for a knife. In Peru. In Greece. In Japan. On the loneliest island on Earth.`,intro:[`Cutting stone into neat bricks is easy to explain. Cutting it into giant, many-sided shapes that lock together in three dimensions is not. It is slower, harder, and it has to be right first time.`,`Yet people did it again and again, on different oceans. Some of them tied the blocks with metal clamps shaped like a capital I. Some left odd little knobs on the faces, as if they had stopped in the middle of a sentence.`,`Follow the line west from Cusco, all the way round to Delphi.`],ties:[{name:`Cusco and Sacsayhuamán, Peru`,lat:-13.5086,lon:-71.9817,when:`AD 1400s`,place:`sacsayhuaman`,what:`Zigzag walls of limestone blocks, the greatest of them over 100 tonnes, each cut to its neighbours. One stone in a Cusco street has twelve corners. In 1650 an earthquake flattened much of Spanish Cusco. Most Inca walls stood.`},{name:`Puma Punku, Bolivia`,lat:-16.5617,lon:-68.68,when:`After about AD 536`,place:`puma-punku`,what:`Blocks so alike that they look cast. Some have I-shaped sockets that once held metal. The analysed cramps from this city are an unusual bronze of copper, arsenic and nickel.`},{name:`Ahu Vinapu, Rapa Nui`,lat:-27.1767,lon:-109.4058,when:`Before European contact; exact date argued over`,place:`rapa-nui`,what:`A platform for statues, faced with great slabs of basalt. The joints curve and meet so finely that sailors and scholars have thought of Peru ever since. It even has small stones plugged into the corners.`},{name:`Osaka Castle, Japan`,lat:34.6873,lon:135.5259,when:`AD 1620s`,what:`The Octopus Stone shows a face of about 60 square metres and weighs about 108 tonnes. It came by sea from quarries over 100 km away, and we know the name of the clan that set it: Ikeda.`},{name:`Angkor, Cambodia`,lat:13.4125,lon:103.867,when:`AD 1100s`,place:`angkor`,what:`Millions of sandstone blocks, laid without mortar in joints you can hardly find. Many carry pairs of round holes, a few centimetres deep, thought to be for lifting.`},{name:`Giza, Egypt`,lat:29.9753,lon:31.1376,when:`About 2550 BC`,place:`giza`,what:`In Khafre’s Valley Temple the granite blocks turn the corner: the angle of the wall is cut out of the stone itself. On Menkaure’s pyramid the granite casing still carries its knobs.`},{name:`Baalbek, Lebanon`,lat:34.0069,lon:36.2039,when:`About the first century BC or AD`,place:`baalbek`,what:`Three blocks of roughly 800 tonnes each lie end to end in the podium of a Roman temple. Bigger ones wait in the quarry, up to about 1,500 tonnes.`},{name:`Alaca Höyük, Türkiye`,lat:40.2344,lon:34.6953,when:`1300s to 1200s BC`,what:`Beside a gate guarded by sphinxes runs a short stretch of Hittite wall in many-sided blocks. Put a photograph of it next to one from Cusco and most people cannot tell which is which.`},{name:`Delphi, Greece`,lat:38.4824,lon:22.501,when:`500s BC`,what:`The wall below Apollo’s temple is built of blocks with flowing, curved joints, like a jigsaw cut from dough. About 800 inscriptions were later carved across it, most of them freeing slaves.`}],cases:{contact:[{id:`vinapu-peru`,label:`debated`,text:`The wall at Vinapu was built by people from Peru, or by people they had taught.`,why:`Thor Heyerdahl compared it with Sacsayhuamán, and the likeness is real. We now know from DNA that Rapa Nui’s people did have some Native American ancestors. Against it: no Inca objects have been found here, and the islanders were master stoneworkers in their own right.`,by:`Thor Heyerdahl`,sources:[me,ve]},{id:`timing`,label:`debated`,text:`The meeting of Polynesians and Americans came too early for Inca masons to have taken part.`,why:`The mixing is dated to between about 1250 and 1430. Machu Picchu was first lived in from about 1420, and the great Cusco walls are usually put in the same century. The ranges only just touch. But the walls of Cusco are dated by history more than by science.`,sources:[ve,ye]},{id:`clamps-spread`,label:`accepted`,text:`Around the eastern Mediterranean, tying blocks together was a trade secret that travelled.`,why:`Egyptians were joining blocks with double-dovetail cramps of wood by about 1950 BC. Greek builders later used iron in the same way, sealed in lead. These peoples traded and hired each other. The step from one to the other is likely, though nobody can show the moment.`,sources:[ge,he]},{id:`clamps-ocean`,label:`speculative`,text:`The I-shaped clamps of Tiwanaku and Egypt share a single origin.`,why:`The shape is the same, and it is a striking sight. The metal, the dates and the method are different, and between them lie an ocean and well over a thousand years. The I is also the simplest shape that stops two blocks from sliding apart.`,by:`Graham Hancock and others`,sources:[xe,ge]}],inheritance:[{id:`elder-school`,label:`speculative`,text:`All these walls remember one older school of masons, from a civilisation lost at the end of the last ice age.`,why:`It would explain why the finest work is sometimes the earliest. But no such wall has been dated anywhere near the ice age, and the dated ones are spread over four thousand years. A school that old should have left a school-house.`,by:`Graham Hancock`,sources:[xe]},{id:`nubs-code`,label:`speculative`,text:`The knobs left on blocks in Egypt, Peru and elsewhere are the fingerprint of one shared method.`,why:`They do look alike. One plain idea is that they gave ropes and levers something to hold. Another is that they are the stumps of stone legs that held a block during quarrying. Either could be found twice. No text from any of these peoples explains them.`,sources:[{title:`Nubs essay (one independent writer’s idea, not a reviewed paper)`,url:`https://jonatanrydh.github.io/nubs-essay`},pe]}],coincidence:[{id:`pounding`,label:`accepted`,text:`Inca joints can be made with nothing but harder stones, patience and trying again.`,why:`Jean-Pierre Protzen did it, and his marks match the ones on the walls. He used small blocks. How 100-tonne stones were lifted in and out for testing is still an open question.`,by:`Jean-Pierre Protzen`,sources:[pe]},{id:`quake-logic`,label:`debated`,text:`Peoples of earthquake country found the same answer because the ground kept asking the same question.`,why:`Peru, Greece, Türkiye and Japan all shake. In computer models, plain rectangular blocks did worst and an Inca-type wall did better. But Rapa Nui, Egypt and Angkor are fairly quiet, so shaking cannot be the whole story.`,sources:[be]},{id:`no-waste`,label:`speculative`,text:`Odd shapes are what you get when you refuse to waste stone: each block keeps as much of its natural form as it can.`,why:`It makes sense of the way big blocks set the pattern and small ones follow. Nobody has yet measured quarry waste at enough sites to test it.`,sources:[pe]},{id:`punku-modules`,label:`measured`,text:`Many blocks at Puma Punku are near copies of each other, made to fit together in repeating ways.`,why:`Alexei Vranich’s team turned a century and a half of field notes into 157 printed models and played with them like a puzzle. The standard pieces are plain to see.`,by:`Alexei Vranich`,sources:[_e]}]},weigh:`We think most of these builders found the trick for themselves. Stone teaches the same lessons everywhere. But we would not bet the house on Vinapu. An ocean was crossed, people did meet, and nobody has pinned down the year that wall went up.`,settle:[`Date the hidden faces at Vinapu by the last sunlight they saw. If the wall is older than 1250, Peru is out. If it dates from the 1400s, the question is wide open.`,`Scan joints in Cusco, Delphi and Alaca Höyük at the same fine scale and compare the tool marks, blind.`,`Find one metal clamp in a place where its ore could not have come from nearby.`]},Se=t({default:()=>ot}),Ce={title:`The Great Flood: the Epic of Ziusudra`,by:`Livius`,url:`https://www.livius.org/articles/misc/great-flood/flood2/`},we={title:`The Great Flood: Deucalion and other Greek accounts`,by:`Livius`,url:`https://www.livius.org/articles/misc/great-flood/flood4/`},R={title:`New evidence suggests Noah’s Ark may have been round`,by:`PBS NewsHour, on Irving Finkel’s Ark Tablet`,url:`https://www.pbs.org/newshour/world/new-evidence-suggests-noahs-ark-may-have-been-round`},Te={title:`Satapatha Brahmana: the flood and the fish`,by:`Translated by Julius Eggeling`,url:`https://sacred-texts.com/hin/sbr/sbe12/sbe1234.htm`},z={title:`Aboriginal memories of inundation of the Australian coast dating from more than 7000 years ago`,by:`Patrick Nunn and Nicholas Reid`,url:`https://rune.une.edu.au/web/handle/1959.11/22097`,year:2016},B={title:`Handed-down tales tell of ancient sea level rise`,by:`Science News`,url:`https://www.sciencenews.org/article/handed-down-tales-tell-ancient-sea-level-rise`},Ee={title:`China’s legendary flood may have been real`,by:`National Geographic, on Wu Qinglong and others`,url:`https://nationalgeographic.com/science/article/china-yellow-river-great-flood-xia-dynasty-yu`,year:2016},et={title:`Comment on “Outburst flood at 1920 BCE supports historicity of China’s Great Flood and the Xia dynasty”`,by:`Science`,url:`https://ui.adsabs.harvard.edu/abs/2017Sci...355Q1382W`,year:2017},tt={title:`Hawaiian Mythology: Era of Overturning`,by:`Martha Beckwith`,url:`https://sacred-texts.com/pac/hm/hm24.htm`,year:1940},nt={title:`Comparative mythology papers`,by:`Michael Witzel, Harvard`,url:`https://sites.harvard.edu/witzel/files/2022/05/Comp_Myth.pdf`},rt={title:`Review of The Origins of the World’s Mythologies`,by:`Journal of Folklore Research Reviews`,url:`https://scholarworks.iu.edu/journals/index.php/jfrr/article/view/38998`},it={title:`Noah’s Not-so-big Flood`,by:`Woods Hole Oceanographic Institution`,url:`https://www.whoi.edu/oceanus/feature/noahs-not-so-big-flood`},at={title:`A reconciled solution of Meltwater Pulse 1A sources using sea-level fingerprinting`,by:`Yucheng Lin and others, Nature Communications`,url:`https://pmc.ncbi.nlm.nih.gov/articles/PMC8016857`,year:2021},ot={id:`floods`,title:`The water that remembers`,hook:`A god whispers a warning through a reed wall. A tiny fish asks to be saved, and promises to return the favour. And off Australia, old people point to the sea and say: we used to walk there.`,intro:[`Almost everywhere you go, somebody will tell you that the world was drowned once, and that a few people lived.`,`Here is the part that gives us goosebumps. It was. Between about 20,000 and 6,000 years ago the ocean climbed more than 120 metres. It swallowed land the size of whole countries, and people were living on it.`,`So which of these stories are borrowed, which are made up, and which are memory?`],ties:[{name:`Deucalion and Pyrrha, Greece`,lat:38.5357,lon:22.6217,when:`First told in writing in the 400s BC`,what:`Zeus drowns the wicked. A man and a woman float in a chest until it touches Parnassus. They throw stones over their shoulders, and the stones become people.`},{name:`Ziusudra, Iraq`,lat:31.7772,lon:45.5097,when:`Tablets from about 1700 BC`,what:`The king of Shuruppak hears of the flood through a wall and builds a great boat. In later versions he is Atrahasis, then Utnapishtim, who tells the story to Gilgamesh. One tablet gives building plans: the boat is round.`},{name:`Manu and the fish, India`,lat:31.1,lon:77.2,when:`Written before about 500 BC`,what:`Manu finds a little fish in his washing water and keeps it safe until it is huge. When the flood comes it tows his ship, tied to its horn, to a mountain in the north.`},{name:`Gun and Yu, China`,lat:35.83,lon:102.85,when:`Set about 2000 BC`,what:`No ark here. Gun tries to dam the flood and fails. His son Yu digs channels for it instead, working for thirteen years and passing his own door without going in. He tames the rivers and founds a dynasty.`},{name:`Port Phillip Bay, Australia`,lat:-38.1,lon:144.87,when:`Perhaps 7,000 or more years old`,what:`The people of Melbourne’s bay said it was once dry ground where they hunted kangaroo. It was. Twenty other places round the coast have stories like it.`},{name:`Nuʻu, Hawaiʻi`,lat:19.8207,lon:-155.4681,when:`Written down in the 1800s`,what:`Nuʻu rides out the sea in a house on a great canoe, and comes to rest on Mauna Kea. He thanks the Moon by mistake.`},{name:`Unu Pachakuti, the Andes`,lat:-15.84,lon:-69.33,when:`Written down after 1532`,what:`Viracocha is displeased with his first people and sends the water that turns the world over. In one telling, a man and a woman live through it in a box.`}],cases:{contact:[{id:`one-tablet`,label:`accepted`,text:`The floods of Iraq, the Bible and probably Greece are one story, handed on.`,why:`The birds sent out to look for land, the mountain, the offering afterwards: the matches between Gilgamesh and Genesis are far too close for luck. Greece is a step further off, but most scholars look east for it too.`,sources:[Ce,we]},{id:`manu-travel`,label:`debated`,text:`Manu’s flood came to India from Iraq along the trade roads.`,why:`The two lands traded by sea before 2000 BC, and both stories have a warning, a ship and a mountain. The helpful fish with the horn is all India’s own. No early text shows the hand-over.`,sources:[Te,Ce]},{id:`missionary-floods`,label:`accepted`,text:`Some flood stories grew more like the Bible after missionaries arrived.`,why:`Martha Beckwith found Nuʻu’s tale had been drawn towards Noah’s. She also thought there was older Hawaiian material under it. It is a warning for all of us who love a match: ask who wrote it down, and when.`,by:`Martha Beckwith`,sources:[tt]}],inheritance:[{id:`australian-memory`,label:`debated`,text:`Aboriginal Australians have carried true memories of the rising sea for more than 7,000 years, perhaps over 10,000.`,why:`In 21 places, stories tell of drowned coast that really was dry land, with the right islands joined up. Doubters say people could guess it from the shape of the bay, and Port Phillip may have dried out again much later.`,by:`Patrick Nunn and Nicholas Reid`,sources:[z,B]},{id:`ice-age-flood`,label:`speculative`,text:`The world’s flood stories remember the end of the ice age, when the sea came for the coasts.`,why:`The drowning was real, and at times people would have seen it happen within a life. But the sea rose over centuries, while the stories speak of days. A memory might squeeze the one into the other. It might not.`,by:`Graham Hancock`,sources:[{title:`Magicians of the Gods`,by:`Graham Hancock`,url:`https://us.macmillan.com/books/9781466846067`,year:2015},at]},{id:`first-story`,label:`speculative`,text:`The flood belongs to a set of stories told before people left Africa.`,why:`Michael Witzel compared myths in thousands and thinks the flood is among the oldest layers. Reviewers say the net was cast so wide that it was bound to catch something.`,by:`Michael Witzel`,sources:[nt,rt]}],coincidence:[{id:`yu-dam`,label:`debated`,text:`Yu’s flood was real: about 1920 BC a landslide lake burst and poured down the Yellow River.`,why:`The dam and its lake are there to see in Jishi Gorge, and the date comes from people killed by the earthquake that began it. Other geologists dispute the size of the flood and how far downstream it was felt.`,by:`Wu Qinglong and others`,sources:[Ee,et]},{id:`black-sea`,label:`debated`,text:`About 7,600 years ago the Mediterranean broke through and drowned the shores of the Black Sea.`,why:`William Ryan and Walter Pitman argued for a sudden, enormous flood. Later cores suggest the water rose by only 5 to 10 metres. Still enough to lose a village.`,by:`William Ryan and Walter Pitman`,sources:[it]},{id:`pulse`,label:`measured`,text:`About 14,600 years ago the sea rose by some 18 metres in roughly 500 years.`,why:`It shows in drowned coral reefs far apart. That is as much as four centimetres a year, year after year. On a flat coast your grandmother’s camp would be under the waves.`,sources:[at]},{id:`round-ark`,label:`measured`,text:`A tablet nearly 4,000 years old gives plans for a round ark of 3,600 square metres, with animals going in "two by two".`,why:`Irving Finkel of the British Museum read it. Round boats made of rope and tar were still in use on Iraq’s rivers in the last century. The size is storyteller’s arithmetic.`,by:`Irving Finkel`,sources:[R]},{id:`rivers-flood`,label:`accepted`,text:`Many flood stories need no great event at all: people live by rivers, and rivers flood.`,why:`Every farming valley has seen its whole world turn to water once in a lifetime. A bad enough flood is the end of the world for those in it.`,sources:[Ce]}]},weigh:`There was no one flood, and no single story. But we do think that somewhere among them there are real memories of the ice age sea, and that Australia has the best claim. If a story can stay true for four hundred generations, a great deal of what we have filed under "myth" deserves a second hearing.`,settle:[`Map the drowned hunting grounds named in the Australian stories. A camp, found where a story says it was, would be hard to argue with.`,`Core Port Phillip Bay again, to learn when it was last dry.`,`Look for flood stories recorded before any missionary came near, and weigh those first.`]},st=t({default:()=>vt}),ct={title:`Hamlet’s Mill`,by:`Wikipedia, on Giorgio de Santillana and Hertha von Dechend`,url:`https://en.wikipedia.org/wiki/Hamlet%27s_Mill`},lt={title:`Chronicle: the kings before the flood, after Berossus`,by:`Eusebius`,url:`https://www.attalus.org/translate/eusebius4.html`},ut={title:`On Aryabhata’s Planetary Constants`,by:`Subhash Kak, discussing David Pingree’s theory`,url:`https://arxiv.org/pdf/physics/0110029`,year:2001},dt={title:`The Solar Numbers in Angkor Wat`,by:`Subhash Kak`,url:`https://arxiv.org/pdf/physics/9811040`,year:1998},ft={title:`Grímnismál 23: the doors of Valhalla`,by:`Germanic Mythology`,url:`https://www.germanicmythology.com/PoeticEdda/GRM23.html`},pt={title:`Old Norse numbers`,by:`Brute Norse`,url:`https://www.brutenorse.com/blog/tag/numbers`},mt={title:`Satapatha Brahmana: the bricks of the fire altar`,by:`Translated by Julius Eggeling`,url:`https://sacred-texts.com/hin/sbr/sbe43/sbe4362.htm`,year:1897},ht={title:`Hipparchus`,by:`MacTutor History of Mathematics`,url:`https://mathshistory.st-andrews.ac.uk/Biographies/Hipparchus`},gt={title:`Babylonian numerals`,by:`MacTutor History of Mathematics`,url:`https://mathshistory.st-andrews.ac.uk/HistTopics/Babylonian_numerals/`},_t={title:`A Critique of Graham Hancock’s Forced Numerical Relationship`,by:`Jeff Brooks`,url:`https://es.slideshare.net/JeffBrooks50/a-critique-of-graham-hancock-s-forced-numerical-relationship-between-the-great-pyramid-of-giza-and-earth-s-dimensions`},vt={id:`great-year`,title:`The number in the stories`,hook:`Valhalla’s warriors: 432,000. The years of Babylon’s first kings: 432,000. The years of our present age in India: 432,000. The sky itself moves one degree in 72 years. 72 times 6,000 is 432,000.`,intro:[`The Earth wobbles, very slowly, like a top. One turn takes about 25,800 years. As it goes, the pole star changes and the Sun slides backwards through the zodiac, one degree in about 72 years.`,`You would need to watch for several lifetimes to notice, and to write everything down. The books say that Hipparchus found it out, about 130 BC.`,`Then why do its numbers, 72, 108, 432, keep turning up in much older places? In 1969 two professors, Giorgio de Santillana and Hertha von Dechend, wrote a strange and wonderful book that asked exactly that.`],ties:[{name:`Valhalla, Iceland`,lat:64.2559,lon:-21.1295,when:`Written down in the 1200s`,what:`The hall of the dead has 540 doors, and 800 fighters will march out of each on the last day. Multiply. You get 432,000.`},{name:`The Great Pyramid, Egypt`,lat:29.9792,lon:31.1342,when:`About 2560 BC`,place:`giza`,what:`Make it 43,200 times bigger and its height comes close to the Earth’s radius at the pole, and its edge close to the equator.`},{name:`Hipparchus, Rhodes`,lat:36.4341,lon:28.2176,when:`About 130 BC`,what:`He compares his own star positions with ones 150 years old, finds that everything has shifted, and works out that the sky turns by at least one degree in a century.`},{name:`Berossus, Babylon`,lat:32.5421,lon:44.421,when:`About 280 BC, from older lists`,what:`Ten kings ruled before the flood, he says, for 120 sars. A sar is 3,600 years. That makes 432,000.`},{name:`The fire altar, India`,lat:28.6,lon:77.2,when:`Before about 500 BC`,what:`It is to be built with 10,800 bricks, one for every moment in the year. The verses of the Rig Veda are counted at 432,000 syllables. The present age of the world will last 432,000 years.`},{name:`Phnom Bakheng and Angkor Wat`,lat:13.4241,lon:103.856,when:`AD 900 to 1150`,place:`angkor`,what:`Around the central tower on the hill of Bakheng stand 108 smaller ones. At Angkor Wat, distances on the way in seem to count off the four ages of the world, in the Khmer yard.`},{name:`Borobudur, Java`,lat:-7.6079,lon:110.2038,when:`About AD 800`,what:`At the top, 72 Buddhas sit inside 72 stone bells, in rings round one great empty one. In all there are 504 Buddhas. That is 7 times 72.`}],cases:{contact:[{id:`babylon-india`,label:`debated`,text:`India’s great age of 432,000 years came from Babylon, some time around 300 BC.`,why:`The historian David Pingree argued it: the same huge number, the right date, open roads. Others point out that India had been building with 10,800 and 432,000 on its own for centuries.`,by:`David Pingree`,sources:[ut,mt]},{id:`india-java`,label:`accepted`,text:`The 108s and 72s of Angkor and Borobudur came by sea from India, along with the gods.`,why:`The temples are Hindu and Buddhist and their numbers belong to those faiths. Here nobody needs to guess: this is what a travelling number looks like.`,sources:[{title:`Borobudur Temple Compounds`,by:`UNESCO`,url:`https://en.unesco.org/silkroad/silk-road-themes/world-heritage-sites/borobudur-temple-compounds`},dt]},{id:`norse-babylon`,label:`speculative`,text:`Valhalla’s number reached Iceland from the East, passed on by traders or soldiers.`,why:`Viking traders did reach Baghdad. But an old Norse "hundred" was usually 120. Counted that way, the hall holds 614,400, and the match disappears.`,sources:[ft,pt]}],inheritance:[{id:`mill`,label:`speculative`,text:`Myths of a broken mill, a fallen tree or a tilted pole are a code for the slow turning of the sky, thousands of years older than Greece.`,why:`The authors were real scholars, and the book is full of treasure. Most reviewers found that it leapt over gaps in time and language that ought to have been bridged. Nobody has found the key written down.`,by:`Giorgio de Santillana and Hertha von Dechend`,sources:[ct]},{id:`pyramid-scale`,label:`speculative`,text:`The Great Pyramid was built on purpose as a model of half the Earth, at 1 to 43,200.`,why:`The builders could certainly measure. But we have no sign that they knew the size of the Earth, and no text gives the scale. The number was found by dividing, after we knew the answer.`,by:`Graham Hancock`,sources:[{title:`Fingerprints of the Gods`,by:`Graham Hancock`,url:`https://archive.org/details/fingerprintsofthegodsbygrahamhancock`,year:1995},_t]},{id:`older-than-hipparchus`,label:`speculative`,text:`Someone had noticed the drift of the stars long before Hipparchus.`,why:`We rather like this one. Any temple pointed at a star goes wrong after a few centuries, and priests would see it. To notice is not yet to measure, though, and nobody left us a figure.`,sources:[ht,ct]}],coincidence:[{id:`pyramid-sum`,label:`measured`,text:`The sum works to within one per cent: 146.6 metres and 921 metres, times 43,200, give about 6,330 and 39,800 kilometres.`,why:`The Earth’s polar radius is 6,357 km and its equator 40,075. And the two matches are really one: the pyramid’s edge is 2π times its height, so once one fits, so must the other.`,sources:[_t]},{id:`sixty`,label:`accepted`,text:`432,000 is a round number, if you count in sixties.`,why:`It is 2 times 60 times 60 times 60. Babylon counted that way. To them it would look as plain as two million does to us.`,sources:[gt,lt]},{id:`friendly-numbers`,label:`accepted`,text:`72, 108, 360 and 432 are favourites because they divide so easily.`,why:`They are made only of twos, threes and a five. Calendar makers and altar builders love that. Pick any family of friendly numbers, and you will find it in every temple.`,sources:[gt]},{id:`not-quite-72`,label:`measured`,text:`The sky’s real figure is not quite 72.`,why:`Today it is one degree in 71.6 years, and a full turn of about 25,770. The famous 25,920 is 72 times 360: a tidy number, which nature did not choose.`,sources:[ht]},{id:`vedic-count`,label:`accepted`,text:`India’s 10,800 has its own local reason: it is the number of 48-minute hours in a 360-day year.`,why:`The old text says so itself: 30 to a day, 360 days, one brick for each. No drifting stars are needed.`,sources:[mt]}]},weigh:`Most of these numbers come from counting in sixties and from a year of 360 days, and some of them clearly travelled. We do not believe there was a secret code. We do suspect that the sky’s slow drift was noticed earlier than the books allow, by someone standing at an old temple door, wondering why the star was late.`,settle:[`Find a Babylonian or Egyptian text in which someone complains that a temple no longer faces its star.`,`Count all the numbers in the old poems, and not just the ones we like. Is 432 really more common than 400?`,`Trace the first use of 432,000 in India. If it is older than 300 BC, the loan from Babylon falls.`]},yt=t({default:()=>an}),bt={title:`Göbekli Tepe: what is it with the handbags?`,by:`Eastern Turkey Tour`,url:`https://www.easternturkeytour.org/gobekli-tepe-what-is-it-with-the-handbags-ask-a-country-boy/`},xt={title:`More than a vulture: a response to Sweatman and Tsikritsis`,by:`The Tepe Telegrams, German Archaeological Institute`,url:`https://www.dainst.blog/the-tepe-telegrams/2017/07/03/more-than-a-vulture-a-response-to-sweatman-and-tsikritsis/`,year:2017},St={title:`Carvings among the world’s earliest drawings of buildings?`,by:`Indian Defence Review`,url:`https://indiandefencereview.com/carvings-worlds-earliest-drawings/`},Ct={title:`Assyrian relief of a winged spirit`,by:`The Fitzwilliam Museum`,url:`https://www.fitzmuseum.cam.ac.uk/objects-and-artworks/highlights/ANE441927`},wt={title:`Assyrian relief panel`,by:`The Metropolitan Museum of Art`,url:`https://www.metmuseum.org/art/collection/search/322614`},Tt={title:`Wall reliefs: Apkallus of the North-West Palace at Nimrud`,by:`World History Encyclopedia`,url:`https://www.worldhistory.org/article/1122/wall-reliefs-apkallus-of-the-north-west-palace-at-nimrud`},Et={title:`La Venta Monument 19`,by:`Mesoweb`,url:`https://www.mesoweb.com/features/life_death/life08.html`},en={title:`Jiroft iv. Iconography of chlorite artifacts`,by:`Encyclopaedia Iranica`,url:`https://iranicaonline.org/articles/jiroft-iv-iconography-of-chlorite-artifacts`},tn={title:`The Function of a Chlorite Hand-Bag of the Halil Rud Civilization as Inferred from Its Wear Traces`,by:`Iranian Journal of Archaeological Studies`,url:`https://ijas.usb.ac.ir/article_1442.html`,year:2012},nn={title:`Object with a handle, perhaps a weight`,by:`The Metropolitan Museum of Art`,url:`https://www.metmuseum.org/art/collection/search/329071`},rn={title:`Magicians of the Gods`,by:`Graham Hancock`,url:`https://us.macmillan.com/books/9781466846067`,year:2015},an={id:`handbags`,title:`What is in the bag?`,hook:`A winged Assyrian spirit carries one. So does a man in the arms of a feathered serpent in Mexico. And there are three in a row on a stone in Türkiye that is 11,500 years old.`,intro:[`It is a small thing: a box with a curved handle, the shape a child draws for "shopping". It turns up on carvings with whole oceans and thousands of years between them, and always in serious company.`,`Graham Hancock made these bags famous. They are the badge, he suggests, of a brotherhood of teachers.`,`Let us look at each one closely, because the details are where it gets interesting.`],ties:[{name:`Pillar 43, Göbekli Tepe`,lat:37.2232,lon:38.9225,when:`About 9500 BC`,place:`gobekli-tepe`,what:`Three arches on three blocks, along the top of the famous Vulture Stone. A small animal stands beside each one. Nobody is holding them.`},{name:`The palace at Nimrud, Iraq`,lat:36.0992,lon:43.3278,when:`883 to 859 BC`,what:`Winged sages line the walls of King Ashurnasirpal, a cone in the right hand and a bucket in the left. Here we know the words: the bucket is a banduddu, the cone a mullilu, a "purifier".`},{name:`Jiroft, Iran`,lat:28.677,lon:57.74,when:`About 2700 to 2200 BC`,what:`These you could pick up. Solid pieces of dark green stone in the shape of a handbag, carved with scorpions, eagles and snakes. One in Tehran has wear marks on its handle.`},{name:`Monument 19, La Venta, Mexico`,lat:18.1033,lon:-94.0319,when:`Between 1200 and 400 BC`,what:`A man sits in the curve of a great crested rattlesnake, one of the first feathered serpents in Mexico. He holds out a small bag by its handle.`}],cases:{contact:[{id:`iran-iraq`,label:`debated`,text:`The stone handbags of Iran and the buckets of Assyria belong to one tradition.`,why:`Carved green stone from the Jiroft region was traded into Mesopotamia, so the peoples were in touch. But the bags are some 1,500 years older than the reliefs, and we have few steps in between.`,sources:[en,Tt]},{id:`across-atlantic`,label:`speculative`,text:`The bag at La Venta shows that somebody from the Old World reached the Olmec.`,why:`The two pictures side by side are quite a shock. But the Mexican bag is soft and probably held copal incense, as priests’ bags did there for the next two thousand years. Its later history is all Mexican.`,sources:[Et,rn]}],inheritance:[{id:`sage-badge`,label:`speculative`,text:`The bag was the badge of the bringers of civilisation, handed down from before the flood.`,why:`In two of the four places the bearer really is a wise or holy figure, and in Assyria he is one of the seven sages. The gap from Göbekli Tepe to the next known bag is nearly 7,000 years. That is a long time to keep a uniform.`,by:`Graham Hancock`,sources:[rn,Tt]},{id:`nimrud-older`,label:`accepted`,text:`The Assyrian sages are pictures of much older beings.`,why:`The apkallu belong to the age before the flood in Mesopotamian lists. When Assyrian artists carved them they thought they were showing deep antiquity. So "handed down" is right, at least within Iraq.`,sources:[Tt,Ct]}],coincidence:[{id:`bucket`,label:`accepted`,text:`The Assyrian "handbag" is a bucket of holy water.`,why:`Texts name it and describe the rite: dip the cone, sprinkle, make clean. We are lucky here. Usually nobody left us the instructions.`,sources:[Ct,wt]},{id:`not-held`,label:`measured`,text:`The three shapes at Göbekli Tepe stand alone. No hand is near them.`,why:`You can check it in any photograph. What they share with the other bags is an outline: a square with a curve on top.`,sources:[bt]},{id:`houses`,label:`speculative`,text:`The Göbekli shapes are buildings seen from the side, perhaps the stone rings themselves, each with its own animal.`,why:`Different rings on the hill do favour different animals, so this one is neat. The arch would be a roof. The excavators themselves are careful to say that the meaning is lost.`,sources:[St,xt]},{id:`handle-shape`,label:`accepted`,text:`Anything you carry in one hand ends up with this shape.`,why:`Weight hangs, a handle bends, a hand needs a hole. Every people that makes baskets makes this one. The shape is telling us about arms.`,sources:[bt]},{id:`jiroft-weight`,label:`debated`,text:`Nobody knows what the stone handbags of Jiroft were for.`,why:`Museums call them weights, with a question mark. One expert says they were certainly not weights. The worn handle shows that this one was held or hung, again and again.`,sources:[en,tn,nn]}]},weigh:`If you put us on the spot: a bucket, an incense pouch, a stone puzzle, and possibly three houses. Four things with one outline. But we keep going back to Jiroft. A people with no writing we can read made beautiful, heavy, useless bags of stone, and carried them until the handles wore smooth. Why?`,settle:[`Test the inside corners and handles of the Jiroft bags for traces of what they touched.`,`Find another block like Pillar 43 at Karahan Tepe or a neighbour. More examples would show if they are roofs.`,`Fill the gap. One bag from between 9000 and 3000 BC would change the whole argument.`]},on=t({default:()=>pn}),sn=(e,t)=>({title:e,by:`Wikipedia`,url:t}),cn={title:`The first true pyramids`,by:`Encyclopedia.com`,url:`https://www.encyclopedia.com/humanities/culture-magazines/first-true-pyramids`},ln={title:`The Nubian kingdom and its pyramids`,by:`National Geographic`,url:`https://www.nationalgeographic.com/history/history-magazine/article/ancient-egypt-nubian-kingdom-pyramids-sudan`},un={title:`An ancient ziggurat in Sardinia`,by:`Atlas Obscura`,url:`https://www.atlasobscura.com/articles/ancient-european-ziggurat-sardinia`},dn=sn(`Great Pyramid of Cholula`,`https://en.wikipedia.org/wiki/Tlachihualtepetl`),fn={title:`Teotihuacan: Pyramids of the Sun and the Moon`,by:`The Metropolitan Museum of Art`,url:`https://www.metmuseum.org/essays/teotihuacan-pyramids-of-the-sun-and-the-moon`},pn={id:`pyramids`,title:`Everybody builds a mountain`,hook:`Egypt, Iraq, Peru, Mexico, Sudan, Java, Louisiana, Sardinia. People who had never heard of each other all looked at a flat place and thought: this needs a mountain.`,intro:[`A pyramid is a very odd thing to make. You cannot live in it. It keeps nothing dry. It eats the work of thousands of people, and at the end you have a hill.`,`And yet it may be the most popular big idea in the ancient world. The dates run from before 3000 BC to the edge of our own time.`,`One idea that travelled, or one that keeps being born?`],ties:[{name:`Monte d’Accoddi, Sardinia`,lat:40.7908,lon:8.4489,when:`3000s BC`,what:`A flat-topped mound with a long ramp, alone in a field. Nothing else like it is known in western Europe. People visiting for the first time tend to say "Iraq?", and nobody has a good answer.`},{name:`Giza, Egypt`,lat:29.9792,lon:31.1342,when:`About 2560 BC`,place:`giza`,what:`The Great Pyramid stood 146 metres high. No building beat it for some 3,800 years. The first stone pyramid of all had been finished barely a hundred years before.`},{name:`Meroë, Sudan`,lat:16.9383,lon:33.7492,when:`About 300 BC to AD 350`,what:`Steep, sharp and close together, like teeth. The kings and queens of Kush built more pyramids than Egypt ever did.`},{name:`Ur, Iraq`,lat:30.9627,lon:46.1031,when:`About 2100 BC`,what:`A mountain of mud brick with three great stairs, made so that the Moon god would have somewhere to step down.`},{name:`Gunung Padang, Java`,lat:-6.9944,lon:107.0564,when:`Terraces about 2,000 years old; the core is argued over`,place:`gunung-padang`,what:`Five stone terraces crown a steep hill of natural volcanic columns. A team claimed in 2023 that the hill itself had been shaped by people more than 16,000 years ago.`},{name:`Poverty Point, Louisiana`,lat:32.6369,lon:-91.4072,when:`About 1700 to 1100 BC`,place:`poverty-point`,what:`Fishers and hunters, with no farms and no kings that we know of, heaped up a mound over 20 metres high. The soil shows no sign of rain between the layers. It may have gone up in under three months.`},{name:`Teotihuacan, Mexico`,lat:19.6925,lon:-98.8438,when:`About AD 200`,place:`teotihuacan`,what:`The Pyramid of the Sun is about 225 metres along each side, almost the same as the Great Pyramid, and half as tall. A tunnel runs under it to a chamber near the centre.`},{name:`Cholula, Mexico`,lat:19.0575,lon:-98.3019,when:`About 300 BC to AD 800 or later`,what:`The biggest pyramid on Earth by volume is a grassy hill with a church on top. It was built over and over, each one swallowing the last, for about a thousand years.`},{name:`Caral, Peru`,lat:-10.8932,lon:-77.5203,when:`About 2600 BC`,what:`Stepped temples rose here in the same centuries as Egypt’s first pyramids. The builders carried rock in bags of woven reed, and left the bags inside.`}],cases:{contact:[{id:`kush`,label:`accepted`,text:`The pyramids of Sudan were inspired by those of Egypt.`,why:`Kings of Kush ruled Egypt for a while, about 700 BC, and went home with the idea. They made it their own: smaller, steeper and far more numerous.`,sources:[ln]},{id:`sardinia`,label:`speculative`,text:`Somebody who had seen the temple mounds of Mesopotamia built Monte d’Accoddi.`,why:`The likeness is startling and the dates can be made to touch. No object from Iraq has been found there, and the first mound may be older than the great ziggurats it is supposed to copy.`,sources:[un,sn(`Monte d’Accoddi`,`https://en.wikipedia.org/wiki/Monte_d%27Accoddi`)]},{id:`egypt-mexico`,label:`against`,text:`Egyptians taught the peoples of Mexico to build pyramids.`,why:`Egypt had stopped building big ones more than 1,500 years before Teotihuacan. The purposes differ too: mostly tombs in one place, mostly temple platforms in the other. No Egyptian object has turned up in a proper dig in Mexico.`,sources:[cn,fn]}],inheritance:[{id:`padang-old`,label:`against`,text:`Gunung Padang is a pyramid built during the ice age, 16,000 to 27,000 years ago.`,why:`The dated soil is really that old, but there was nothing to show that people had touched it. The journal withdrew the paper in 2024 for that reason. The authors stand by it. The terraces on top are real, and lovely.`,by:`Danny Hilman Natawidjaja and others`,sources:[{title:`Gunung Padang paper retracted`,by:`Artnet News`,url:`https://news.artnet.com/art-world/gunung-padang-paper-retracted-2455578`,year:2024},{title:`Paper claiming world’s oldest pyramid retracted over error`,by:`Times Higher Education`,url:`https://www.timeshighereducation.com/news/paper-claiming-worlds-oldest-pyramid-retracted-over-error`,year:2024}]},{id:`primal-mound`,label:`speculative`,text:`All pyramids recall the same first hill, rising from the waters of a drowned world.`,why:`Egyptians did tell of a mound that rose from the flood at the beginning, and Mexican pyramids are mountains with water below. It is a poetic match. To make it history we would need a common ancestor, and there is none in the ground.`,by:`Graham Hancock and others`,sources:[{title:`Fingerprints of the Gods`,by:`Graham Hancock`,url:`https://archive.org/details/fingerprintsofthegodsbygrahamhancock`,year:1995},fn]}],coincidence:[{id:`gravity`,label:`accepted`,text:`If you want to build very high without steel, a pyramid is the only shape that will stay up.`,why:`A heap finds its own slope. Wide below and narrow above is what gravity allows. This explains the shape very well. It does not explain the wish.`,sources:[cn]},{id:`trial-error`,label:`accepted`,text:`Egypt learned the hard way: we can see the failures.`,why:`Djoser’s has steps. The one at Meidum lost its casing. The Bent Pyramid starts at about 54 degrees and changes its mind to 43. The Red Pyramid gets it right. A people handed a finished plan does not need to practise in public.`,sources:[cn]},{id:`cholula-volume`,label:`measured`,text:`The largest pyramid in the world is at Cholula in Mexico, not in Egypt.`,why:`By volume it beats the Great Pyramid, on a base of about 300 by 315 metres. It is only 25 metres high, so nobody notices until they have climbed it.`,sources:[dn]},{id:`caral-twin`,label:`measured`,text:`Peru and Egypt began building monumental mounds within a few centuries of each other.`,why:`Reed bags in the walls at Caral gave dates of about 2600 BC. There is no sign that either knew of the other. We find that more wonderful than contact would be.`,by:`Ruth Shady`,sources:[{title:`First City in the New World?`,by:`Smithsonian Magazine`,url:`https://www.smithsonianmag.com/history/first-city-in-the-new-world-66643778/`}]},{id:`no-farmers`,label:`accepted`,text:`You do not need farming, kings or cities to raise a mountain.`,why:`Poverty Point proves it: about a million cubic yards of earth, moved by people who lived by hunting, fishing and gathering.`,sources:[{title:`Poverty Point`,by:`National Park Service`,url:`https://www.nps.gov/articles/povertypoint.htm`}]},{id:`step-down`,label:`debated`,text:`A pyramid is a stair, so that the sky and the Earth can visit each other.`,why:`It fits Ur, where the god came down, and Mexico, where priests went up. It fits early Egypt, where a text tells the king to climb. It fits a plain tomb less well.`,sources:[{title:`Ur: the Ziggurat`,by:`The Metropolitan Museum of Art`,url:`https://www.metmuseum.org/essays/ur-the-ziggurat`},fn]}]},weigh:`The shape comes from gravity. We are fairly sure of that. But gravity never told anyone to start. The urge to make a mountain, and to put something precious in or on it, seems to be part of us. Sardinia still keeps us awake at night.`,settle:[`Drill Gunung Padang again and look for a hearth, a tool, a seed: anything that says "a person was here".`,`Find where the people of Monte d’Accoddi came from. DNA from graves nearby could tell us within a few years.`,`Look under Cholula. Most of it has never been dug.`]},mn=t({default:()=>_n}),hn={title:`How to Kill a Dragon: Aspects of Indo-European Poetics`,by:`Calvert Watkins`,url:`https://academic.oup.com/book/47065`,year:1995},gn={title:`Le motif du dragon serait paléolithique`,by:`Julien d’Huy`,url:`https://halshs.archives-ouvertes.fr/halshs-01099414v1`,year:2013},_n={id:`serpents`,title:`The serpent under everything`,hook:`It swallows the Sun in Egypt. It holds back the rivers in India. It circles the sea in Iceland, wears feathers in Mexico, and is the rainbow in Arnhem Land.`,intro:[`Nearly everybody has a great snake. It is bound up with water and sky, it stands at the edge of the world, and very often someone has to fight it before life can go on.`,`You could say that people everywhere are afraid of snakes. True. They are afraid of leopards too, and there is no leopard coiled round the world.`,`So what is this story, and how old is it?`],ties:[{name:`Göbekli Tepe, Türkiye`,lat:37.2232,lon:38.9225,when:`About 9500 BC`,place:`gobekli-tepe`,what:`In the first four rings to be dug, the snake was the commonest animal: more than a quarter of all the carvings, about twice as many as the fox. They pour down the pillars in bundles.`},{name:`Apep, Egypt`,lat:25.7,lon:32.64,when:`Named from about 2100 BC`,what:`Each night the Sun’s boat sails under the Earth, and each night a giant snake tries to stop it. The snake is cut to pieces before dawn. It is always back the next evening. Priests had a book of instructions for helping the Sun win.`},{name:`Vritra, India`,lat:31,lon:75.5,when:`Hymns of about 1500 to 1000 BC`,what:`The serpent lies across the mountains and holds in all the waters. Indra splits it with a thunderbolt, and the rivers run down to the sea like cattle let out of a pen.`},{name:`The Rainbow Serpent, Australia`,lat:-12.5,lon:133.8,when:`Painted for about 6,000 years`,what:`Maker of rivers, bringer of floods, still sacred. Rock paintings in Arnhem Land show it from about the time the rising sea was drowning the plains. The oldest ones look oddly like a seahorse’s cousin, the pipefish.`},{name:`Kukulcán, Chichén Itzá`,lat:20.6829,lon:-88.5686,when:`About AD 1000`,place:`chichen-itza`,what:`The feathered serpent comes down the pyramid as a line of light.`},{name:`The Feathered Serpent, Teotihuacan`,lat:19.6816,lon:-98.8466,when:`About AD 150 to 250`,place:`teotihuacan`,what:`Its stone heads burst from collars of feathers all up the temple front. More than two hundred people were buried beneath and around it when it was built.`},{name:`Serpent Mound, Ohio`,lat:39.0253,lon:-83.4303,when:`300 BC or AD 1070: still argued`,what:`About 400 metres of earth, coiled at one end, with jaws open round an egg at the other. It lies on the rim of a vast and very ancient impact crater.`},{name:`Jörmungandr, Iceland`,lat:64.2559,lon:-21.1295,when:`Written down in the 1200s`,what:`Thrown into the ocean by Odin, it grew until it circled the world and bit its own tail. Thor once hooked it while fishing. At the end of all things they kill each other.`}],cases:{contact:[{id:`olmec-shang`,label:`speculative`,text:`The dragon of Shang China and the feathered serpent of Mexico are related, by way of ships across the Pacific.`,why:`Betty Meggers of the Smithsonian set out a list of likenesses in 1975. Most archaeologists think each could have arisen twice. No Shang object has ever been dug up in Mexico.`,by:`Betty Meggers`,sources:[{title:`The Transpacific Origin of Mesoamerican Civilization`,by:`Betty Meggers, American Anthropologist`,url:`https://research.si.edu/publication-details/?id=131861`,year:1975}]},{id:`mexico-spread`,label:`accepted`,text:`Within Mexico and Central America, the feathered serpent passed from people to people for two thousand years.`,why:`You can follow it from Teotihuacan to the Toltecs, the Maya and the Aztecs, with its feathers, its wind and its planet Venus.`,sources:[{title:`Teotihuacan: Ciudadela`,by:`The Metropolitan Museum of Art`,url:`https://www.metmuseum.org/essays/teotihuacan-ciudadela`}]}],inheritance:[{id:`one-dragon`,label:`accepted`,text:`Indra’s fight with Vritra and Thor’s with the World Serpent go back to one older poem.`,why:`Languages from Iceland to India share a parent, and Calvert Watkins traced the same few words, "he slew the serpent", in their oldest verses. The family tree of the words is well tested. That a poem came with them is a strong inference.`,by:`Calvert Watkins`,sources:[hn]},{id:`paleo-dragon`,label:`debated`,text:`The great water serpent is one of humanity’s oldest stories, carried out of Africa by the first travellers.`,why:`Julien d’Huy treats story details like genes and builds family trees from them. The trees point to Africa and a very deep date. Critics say that stories jump sideways between neighbours, which spoils a tree.`,by:`Julien d’Huy`,sources:[gn]},{id:`rainbow-age`,label:`debated`,text:`The Rainbow Serpent is the longest-lived religious image that anyone has traced: about 6,000 years.`,why:`It rests on the order in which rock paintings overlap, and on elders who still know the stories. The paint itself is hard to date.`,by:`Paul Taçon, Meredith Wilson and Christopher Chippindale`,sources:[{title:`Serpent is core of a religion`,by:`Times Higher Education, on Taçon, Wilson and Chippindale`,url:`https://www.timeshighereducation.com/node/9966`,year:1996}]}],coincidence:[{id:`snake-cells`,label:`measured`,text:`Some cells in a monkey’s brain answer faster and more strongly to pictures of snakes than to faces, hands or shapes.`,why:`Researchers recorded single cells in macaques. The team thinks that snakes helped to shape how primates see. That last step is still a theory.`,by:`Lynne Isbell and others`,sources:[{title:`Pulvinar neurons reveal neurobiological evidence of past selection for rapid detection of snakes`,by:`Van Le, Isbell and others, PNAS`,url:`https://pubmed.ncbi.nlm.nih.gov/24167268/`,year:2013}]},{id:`water-shape`,label:`speculative`,text:`Rivers wind, lightning wriggles, rainbows arch. A snake is simply what water looks like when it is alive.`,why:`It would explain why the great serpents keep so close to rain and rivers. It fits well, and it is hard to see what could prove it wrong.`,sources:[gn]},{id:`gobekli-snakes`,label:`measured`,text:`Snakes were the commonest animal on the first pillars dug at Göbekli Tepe, 28 percent of the pictures.`,why:`It is a count from four rings, and bundles of snakes were scored as one. In other rings the fox leads. Nobody knows what the snakes meant.`,sources:[{title:`The Snakes of Göbekli Tepe: An Ethological Consideration`,url:`https://www.aminer.org/pub/5f0de69c9fced0a24b03be0b/the-snakes-of-go-bekli-tepe-an-ethological-consideration`,year:2019}]},{id:`mound-date`,label:`debated`,text:`Serpent Mound was first raised about 300 BC, and repaired some fourteen hundred years later.`,why:`Soil cores gave the early dates. An earlier dig had found charcoal of about AD 1070 inside the mound. Both teams have a case.`,sources:[{title:`Serpent Mound`,by:`Archaeology Magazine`,url:`https://archive.archaeology.org/9611/newsbriefs/serpentmound.html`,year:1996}]},{id:`apep`,label:`accepted`,text:`Apep appears by name fairly late, long after the first pyramids.`,why:`The oldest pyramid texts have hostile snakes in plenty, but not him. So even in Egypt the great enemy of the Sun has a birthday.`,sources:[{title:`Apophis`,by:`World History Encyclopedia`,url:`https://worldhistory.org/Apophis`}]}]},weigh:`We think three things are true at once. Our eyes were built to notice snakes. Some of these serpents are cousins, with a pedigree we can read in the grammar. And beneath both there may be something very old, told round fires before anyone left Africa. That last part is the one worth chasing.`,settle:[`Run the story-tree method on a tale whose history we already know, and see if it gets the right answer.`,`Date the oldest Rainbow Serpent paintings directly, from wasp nests or mineral skins above and below the paint.`,`Dig one more trench at Serpent Mound, with both teams standing in it.`]},vn=t({default:()=>er}),yn={title:`Apkallu`,by:`Livius`,url:`https://livius.org/articles/concept/apkallu`},bn={title:`Apkallu`,by:`Wikipedia`,url:`https://en.wikipedia.org/wiki/Apkallu`},xn={title:`White gods`,by:`Wikipedia`,url:`https://en.wikipedia.org/wiki/White_gods`},Sn={title:`Viracocha`,by:`Wikipedia`,url:`https://en.wikipedia.org/wiki/Viracocha`},Cn={title:`Burying the White Gods: New Perspectives on the Conquest of Mexico`,by:`Camilla Townsend, American Historical Review`,url:`https://historycooperative.org/journal/burying-the-white-gods-new-perspectives-on-the-conquest-of-mexico/`,year:2003},wn={title:`Isis and Osiris, chapter 13`,by:`Plutarch`,url:`https://cts.perseids.org/read/greekLit/tlg0007/tlg089/perseus-eng3/13`},Tn={title:`Saptarshi`,by:`Wikipedia`,url:`https://en.wikipedia.org/wiki/Saptarshi`},En={title:`Edfu Texts`,by:`Ancient Pages`,url:`https://ancientpages.com/2021/05/27/edfu-texts-reveal-secrets-of-predynastic-egypt-and-zep-tepi`},er={id:`seven-sages`,title:`The teachers from the sea`,hook:`He walks out of the water. He teaches people to write, build, measure and farm. Then he goes back into the sea, and nobody ever finds out where he came from.`,intro:[`Ask a very old people how they learned to live well, and they will often tell you about a visitor. He comes from elsewhere, he is kind, he teaches, and he leaves.`,`Graham Hancock reads these as witness statements: survivors of a drowned civilisation, going from shore to shore with what they could save.`,`It is a beautiful idea. It has also been bent into an ugly one, and we will not skip that part.`],ties:[{name:`Viracocha, Lake Titicaca`,lat:-16.5547,lon:-68.6734,when:`Written down from the 1550s`,place:`puma-punku`,what:`He rises from the lake in the dark, makes the Sun and the Moon, shapes people from stone, and walks the length of the Andes teaching. At the coast he keeps walking, out across the Pacific.`},{name:`Quetzalcoatl, Cholula`,lat:19.0575,lon:-98.3019,when:`A priest-king set about AD 900 to 1000`,what:`The Feathered Serpent is wind, and Venus. It is also the name of a ruler of Tollan who loved the arts and turned away from human sacrifice. He is shamed by an enemy, goes east to the sea, and is gone.`},{name:`Osiris and the sages of Edfu, Egypt`,lat:24.9779,lon:32.8734,when:`Edfu’s walls: 237 to 57 BC`,what:`Osiris gives the Egyptians crops and laws, then travels the whole Earth, taming it with talk and song. On the walls of Edfu, seven sages and builder gods come from an island that was lost under the water.`},{name:`Göbekli Tepe, Türkiye`,lat:37.2232,lon:38.9225,when:`About 9500 BC`,place:`gobekli-tepe`,what:`Great carved stones, near the time and place where farming began. Hancock asks whether somebody arrived here with lessons to give.`},{name:`The Apkallu, Eridu`,lat:30.8158,lon:45.9961,when:`In texts from the first millennium BC`,what:`Seven sages, sent by the god of the deep water before the flood. The first is Uan, whom the Greeks called Oannes: fish on the outside, man within. By day he taught writing, numbers and building. At sunset he went back under the sea.`},{name:`The Saptarishi, India`,lat:29.945,lon:78.164,when:`From the Vedic hymns on`,what:`Seven seers who heard the holy words. They are still up there: they are the seven stars of the Plough. In later tellings they board Manu’s ship and carry knowledge through the flood.`},{name:`Olisihpa and Olosohpa, Nan Madol`,lat:6.8444,lon:158.335,when:`Stone city from about AD 1180`,place:`nan-madol`,what:`Two brothers with great powers come over the sea by canoe, looking for a place to build an altar. They raise a city on the reef out of basalt columns, and the stones, people say, flew.`}],cases:{contact:[{id:`sage-list`,label:`accepted`,text:`The fish-man Oannes reached Greek readers from a real priest of Babylon, who was using old local texts.`,why:`Berossus wrote about 280 BC. A tablet from Uruk, dated 165 BC, lists the same sages beside the same kings, and his Oannes is their Uan.`,by:`Berossus`,sources:[yn,bn]},{id:`sages-to-india`,label:`speculative`,text:`The seven sages of Mesopotamia and India are the same seven.`,why:`Both sets carry knowledge across a flood, and the two lands traded. But India’s seven are tied to seven stars, seven is everyone’s favourite number, and they join the ship only in later texts.`,sources:[Tn,yn]}],inheritance:[{id:`survivors`,label:`speculative`,text:`The teachers were real: survivors of an advanced ice age people, sent out to start again.`,why:`The pattern of sea, flood and gifts does repeat, and Edfu’s lost island is a haunting detail. What is missing is a harbour, a tool, a grave or a foreign seed from that time. The first crops are all children of local wild plants.`,by:`Graham Hancock`,sources:[{title:`Magicians of the Gods`,by:`Graham Hancock`,url:`https://us.macmillan.com/books/9781466846067`,year:2015},{title:`Fingerprints of the Gods`,by:`Graham Hancock`,url:`https://archive.org/details/fingerprintsofthegodsbygrahamhancock`,year:1995},En]},{id:`edfu-late`,label:`accepted`,text:`The Edfu texts were carved more than two thousand years after the pyramids.`,why:`The temple went up under Greek-speaking kings. Its scribes say they copied much older books. Perhaps they did. Nobody has found one.`,sources:[En]}],coincidence:[{id:`not-white`,label:`accepted`,text:`The "white, bearded god" of the Americas was largely shaped by Spanish writers after the conquest.`,why:`Cieza de León first tied Viracocha to whiteness, in 1553. The older native legends do not have it. That the Mexica took Cortés for a god appears years after the event, in books by people who had not been there.`,by:`Camilla Townsend and others`,sources:[Cn,xn]},{id:`story-as-weapon`,label:`accepted`,text:`That version has been used to take the credit away from Native peoples, and to excuse conquest.`,why:`It was used to say that others built their cities. Archaeologists wrote to Netflix about it in 2022. Hancock firmly rejects the charge of racism. Our rule here is simple: the builders were the ancestors of the people who live there.`,sources:[{title:`Letter on Ancient Apocalypse`,by:`Society for American Archaeology`,url:`https://documents.saa.org/container/docs/default-source/doc-governmentaffairs/saa-letter-ancient-apocalypse.pdf`,year:2022},{title:`The white gods myth`,by:`The Decolonial Centre`,url:`https://decolonialcentre.org/2025/05/01/white-gods-myth/`,year:2025}]},{id:`beards-before`,label:`measured`,text:`Bearded faces do appear in the art of Peru before any Spaniard came.`,why:`Moche potters made them. Some Native American men grow beards, so they need no visitor. But the beard, at least, was not a Spanish invention.`,sources:[xn,Sn]},{id:`osiris-song`,label:`accepted`,text:`Our fullest story of Osiris the travelling teacher comes from a Greek, Plutarch, about AD 100.`,why:`Egyptian texts speak of his death and his kingdom, not of a world tour. Plutarch may have kept something old, or he may have been thinking of Dionysus.`,by:`Plutarch`,sources:[wn]},{id:`teacher-shape`,label:`speculative`,text:`A people that forgets how it learned something will invent a teacher.`,why:`Farming and writing took many lifetimes, and no one person saw it happen. A visitor makes a far better story than two thousand years of small improvements.`,sources:[bn]},{id:`nan-madol-date`,label:`measured`,text:`Building in great stones at Nan Madol began about AD 1180.`,why:`The date fits the islanders’ own history, in which the two brothers found a line of rulers. Here the legend and the laboratory sit side by side quite happily.`,sources:[{title:`Nan Madol`,by:`National Park Service`,url:`https://www.nps.gov/places/nan-madol.htm`},{title:`Nan Madol`,by:`Wikipedia`,url:`https://en.wikipedia.org/wiki/Nan_Madol`}]}]},weigh:`We love these stories, and we think some of them hold memories of real travellers: a navigator, a refugee, a clever stranger with good seeds. We see no sign yet that they were all from one place. And we hold on tightly to this: every one of these peoples was able to teach itself.`,settle:[`Read the Edfu building texts in full. The first complete modern translation is still being made.`,`Find a crop, a tool or a gene that turns up suddenly, far from home, at the end of the ice age.`,`Gather the Andean and Mexican versions told in Quechua, Aymara and Nahuatl, and set the Spanish ones aside.`]},tr=t({default:()=>dr}),nr={title:`Why are there Seven Sisters?`,by:`Ray Norris and Barnaby Norris`,url:`https://arxiv.org/pdf/2101.09170`,year:2021},rr={title:`The world’s oldest story?`,by:`Ray Norris, The Conversation`,url:`https://theconversation.com/amp/the-worlds-oldest-story-astronomers-say-global-myths-about-seven-sisters-stars-may-reach-back-100-000-years-151568`,year:2020},ir={title:`Origin of the Pleiades story`,by:`Live Science`,url:`https://www.livescience.com/pleiades-constellation-origin-story.html`},ar={title:`Songlines: Tracking the Seven Sisters`,by:`National Museum of Australia`,url:`https://digital-classroom.nma.gov.au/songlines-tracking-seven-sisters`},or={title:`Pleiades`,by:`Theoi Project`,url:`https://www.theoi.com/Nymphe/NymphaiPleiades.html`},sr={title:`Merope (Pleiad)`,by:`Wikipedia`,url:`https://en.wikipedia.org/wiki/Merope_(Pleiad)`},cr={title:`First Stories: Devils Tower`,by:`National Park Service`,url:`https://www.nps.gov/deto/historyculture/first-stories.htm`},lr={title:`The Nebra Sky Disc: decoding a prehistoric vision of the cosmos`,by:`The Past`,url:`https://the-past.com/feature/the-nebra-sky-disc-decoding-a-prehistoric-vision-of-the-cosmos/`},ur={title:`Pleiades`,by:`Wikipedia`,url:`https://en.wikipedia.org/wiki/Pleiades`},dr={id:`seven-sisters`,title:`The sister who went missing`,hook:`Go out tonight and count the Pleiades. You will get six. Now ask a Greek, or a desert elder in Australia, how many there are. Seven, they say, but one is hiding.`,intro:[`It is a small smudge of stars, easy to cover with a fingertip at arm’s length. People have loved it for as long as we can tell.`,`In Greece they are seven sisters, chased across the sky by Orion the hunter. In the deserts of Australia they are seven sisters, chased across the sky by a man who is those same stars of Orion.`,`Those two peoples parted ways a very, very long time ago.`],ties:[{name:`The Pleiades, Greece`,lat:37.9364,lon:22.4,when:`Known to Homer, 700s BC`,what:`Seven daughters of Atlas. Zeus sets them in the sky to save them from Orion, and he is still chasing them. One is dim, because she hides her face: Merope, who married a mortal, or Electra, mourning for Troy.`},{name:`The Nebra disc, Germany`,lat:51.2831,lon:11.52,when:`Buried about 1600 BC`,what:`A bronze plate with a gold Sun or full Moon, a crescent, and a tight cluster of seven gold dots. It is the oldest known picture of actual stars that anyone can hold.`},{name:`Krittika, India`,lat:25.3,lon:83,when:`From the Vedas on`,what:`The Krittikas nurse the war god Kartikeya. There are six of them. Their seventh, Arundhati, stayed with her husband, and shines somewhere else.`},{name:`Subaru, Japan`,lat:34.6851,lon:135.8048,when:`Named in very early texts`,what:`An old name means "six stars". Look at the badge on the car: six. Japan counted what it saw.`},{name:`Kungkarangkalpa, Australia`,lat:-26.1,lon:129.2,when:`Age unknown; still sung`,what:`The sisters run across three deserts with Wati Nyiru behind them. Every waterhole and rock on the way is part of the song. You can walk it. It is sacred, and much of it is not for outsiders to know.`},{name:`Matariki, Aotearoa New Zealand`,lat:-38.68,lon:176.07,when:`From the first settlers on`,what:`Their return to the dawn sky in midwinter opens the Māori new year. Some say seven, and some experts count nine.`},{name:`Bear Lodge, Wyoming`,lat:44.5902,lon:-104.7146,when:`Kiowa tradition`,what:`Seven girls run from bears. The rock they climb on grows and grows, until they are up among the stars. The scratches of the claws are still on the tower.`}],cases:{contact:[{id:`no-greeks`,label:`against`,text:`Greek or European visitors gave the story to Aboriginal Australians.`,why:`It is woven into law, song and hundreds of places across the desert, in many languages. That does not grow from a sailor’s tale in a century or two.`,sources:[ar,rr]},{id:`mediterranean`,label:`debated`,text:`Within Europe and western Asia, the idea of seven was passed from neighbour to neighbour.`,why:`The disc from Nebra shows seven a thousand years before Greek poets wrote the names, and Bronze Age trade tied Germany to the Mediterranean. Seven was also a holy number nearly everywhere there.`,sources:[lr,ur]}],inheritance:[{id:`hundred-thousand`,label:`speculative`,text:`The Seven Sisters is the oldest story in the world, 100,000 years old, told in Africa before anyone left.`,why:`One star, Pleione, has drifted so close to its bright neighbour that we see them as one. Long ago they stood apart, and a seventh would have been there to count. So the "lost" sister may truly have been seen, and lost.`,by:`Ray Norris and Barnaby Norris`,sources:[nr,rr]},{id:`drift-doubt`,label:`debated`,text:`The seventh star really was easier to see 100,000 years ago.`,why:`The stars’ motion has been measured. But a critic says the sum used out-of-date positions, and that the change is smaller than claimed. This can be settled by careful measurement, which is a fine thing in a myth.`,sources:[nr,ir]},{id:`orion-chase`,label:`accepted`,text:`In both Greece and Australia, a man made of the stars of Orion chases the sisters for ever.`,why:`Both traditions are well recorded. This is the part of the puzzle that luck finds hardest to explain. Seven stars, sisters, a lost one, and the same bad neighbour.`,sources:[or,ar]}],coincidence:[{id:`sky-moves`,label:`accepted`,text:`Orion follows the Pleiades across the sky every night, so any storyteller would see a chase.`,why:`They rise first, and he comes up after them. It explains the chase without any help. It does not explain why they are so often women, or why there should be seven.`,sources:[rr]},{id:`eyes-vary`,label:`accepted`,text:`How many you see depends on your eyes and your sky: most people see six, some see more.`,why:`If the count changes from person to person, a story about a sister who comes and goes would almost tell itself.`,sources:[ur]},{id:`not-all-seven`,label:`accepted`,text:`Plenty of peoples do not say seven at all.`,why:`Japan had six, and Māori experts name nine. The Kiowa story has seven girls but nobody lost. A search that keeps only the matches will always look like magic.`,sources:[ur,{title:`Matariki`,by:`World History Encyclopedia`,url:`https://www.worldhistory.org/Matariki`},cr]},{id:`merope`,label:`accepted`,text:`The Greeks had several different reasons for the missing sister.`,why:`Shame, grief, a comet’s tail. When a people has many explanations for one fact, the fact usually came first: they were counting six, and had been told seven.`,sources:[sr,or]}]},weigh:`We want this one to be true so badly that we do not trust ourselves. The chase explains itself. The number and the lost sister do not, quite. If there is a single story that walked out of Africa with us, this is the one we would put our money on.`,settle:[`Work out the positions of Pleione and Atlas again with the newest star data, and test on real people whether they could tell the two apart.`,`Look for the story among the peoples of southern and eastern Africa. If it left from there, some of it should have stayed.`,`Collect every star story on record, including those that do not fit, before counting matches.`]},fr=t({default:()=>xr}),pr={title:`The winter solstice phenomenon at Newgrange, Ireland: accident or design?`,by:`T. P. Ray, Nature`,url:`https://ui.adsabs.harvard.edu/abs/1989Natur.337..343R/abstract`,year:1989},mr={title:`Circles for Space`,by:`Scientific American`,url:`https://www.scientificamerican.com/article/circles-for-space/`},hr={title:`Ancient Alignments`,by:`Scientific American`,url:`https://www.scientificamerican.com/article/ancient-alignments/`,year:1998},gr={title:`Satellite imagery measures of the astronomically aligned megaliths at Nabta Playa`,by:`Thomas Brophy and Paul Rosen`,url:`https://ui.adsabs.harvard.edu/abs/2005MAA.....5...15B/abstract`,year:2005},_r={title:`Are the Egyptian pyramids aligned with the stars?`,by:`Astronomy`,url:`https://www.astronomy.com/science/are-the-egyptian-pyramids-aligned-with-the-stars/`},vr={title:`Wurdi Youang: an Australian Aboriginal stone arrangement with possible solar indications`,by:`Ray Norris, Cilla Norris, Duane Hamacher and Reg Abrahams`,url:`https://arxiv.org/pdf/1210.7000`,year:2013},yr={title:`The social and ritual context of horizon astronomical observations at Chankillo`,by:`Iván Ghezzi and Clive Ruggles`,url:`https://www.cambridge.org/core/services/aop-cambridge-core/content/view/F324EF9E0FB0FC45FBFBD448B7B4583A/S1743921311012567a.pdf/the-social-and-ritual-context-of-horizon-astronomical-observations-at-chankillo.pdf`,year:2011},br={title:`Origins of Mesoamerican astronomy and calendar: evidence from the Olmec and Maya regions`,by:`Šprajc, Inomata and Aveni, Science Advances`,url:`https://pmc.ncbi.nlm.nih.gov/articles/PMC9821873/`,year:2023},xr={id:`sky-watchers`,title:`The people who caught the Sun`,hook:`For a few minutes a year, a beam of light walks down a stone passage in Ireland and touches the back wall. Somebody aimed it 5,200 years ago.`,intro:[`You do not need a telescope to know the sky. You need a fixed place to stand, a sharp horizon, and about twenty years of getting up early.`,`All over the world, people turned that knowledge into buildings. Some catch midwinter dawn, some count the days between, some seem to copy the stars themselves.`,`Did they teach each other? Or does the Sun teach everyone?`],ties:[{name:`Newgrange, Ireland`,lat:53.6947,lon:-6.4755,when:`About 3200 BC`,place:`newgrange`,what:`A slot above the door lets in the midwinter sunrise and nothing else. The beam narrows to a blade and reaches the heart of the mound. Michael O’Kelly sat there on 21 December 1967 and was the first person in modern times to see it happen.`},{name:`Stonehenge, England`,lat:51.1789,lon:-1.8262,when:`About 2500 BC`,place:`stonehenge`,what:`The whole monument faces along one line: midsummer sunrise one way, midwinter sunset the other.`},{name:`Goseck, Germany`,lat:51.1983,lon:11.8646,when:`About 4900 BC`,what:`A ring of ditch and timber with three gates. Stand in the middle on the shortest day, and the Sun rises in one southern gate and sets in the other. It is some 2,400 years older than the great stones at Stonehenge.`},{name:`Giza, Egypt`,lat:29.9792,lon:31.1342,when:`About 2560 BC`,place:`giza`,what:`The Great Pyramid’s sides point to north, south, east and west to within a small fraction of a degree. There was no compass, and no star at the pole.`},{name:`Nabta Playa, Egypt`,lat:22.508,lon:30.7257,when:`About 5000 BC`,what:`Cattle herders in what is now empty desert set up a small ring of slabs with a line of sight to midsummer sunrise, the season when the rains came and filled the lake.`},{name:`Angkor Wat, Cambodia`,lat:13.4125,lon:103.867,when:`AD 1100s`,place:`angkor`,what:`Stand at the western gate at the equinox and the Sun rises out of the tip of the central tower.`},{name:`Wurdi Youang, Australia`,lat:-37.876,lon:144.4,when:`Undated`,what:`An egg-shaped ring of about a hundred stones, laid out by the Wathaurung people. Outlying stones and the ring’s straight sides both point to where the Sun sets at midsummer, midwinter and the equinox.`},{name:`Chankillo, Peru`,lat:-9.5611,lon:-78.2361,when:`About 300 to 250 BC`,what:`Thirteen towers stand along a ridge like teeth. From the right spot, the rising Sun moves along them from one end in June to the other in December. You could read the date to within two or three days.`},{name:`Nazca, Peru`,lat:-14.739,lon:-75.13,when:`About 200 BC to AD 600`,place:`nazca`,what:`Hundreds of dead-straight lines cross the desert. Maria Reiche gave her life to them, sweeping them clean and measuring, because some of them meet the Sun on the shortest day of the year.`},{name:`Chichén Itzá, Mexico`,lat:20.6829,lon:-88.5686,when:`About AD 1000`,place:`chichen-itza`,what:`Near the equinoxes, late in the afternoon, seven triangles of light run down the stair of the great pyramid and join a serpent’s stone head.`}],cases:{contact:[{id:`circle-builders`,label:`debated`,text:`In Atlantic Europe the habit of building to the Sun was carried by sea from coast to coast.`,why:`Passage tombs in Brittany, Ireland and Orkney share plans, carvings and solar lines, and people clearly moved between them. Whether one place began it is still argued.`,sources:[pr]},{id:`sky-school`,label:`speculative`,text:`Travelling astronomers carried one body of sky knowledge between the Old World and the New.`,why:`It would be a wonderful thing to prove. But the buildings answer to different days and different needs: a 260-day count in Mexico, midwinter in Ireland, midsummer rains in Egypt. A shared school should share a syllabus.`,by:`Graham Hancock and others`,sources:[br,hr]}],inheritance:[{id:`orion-giza`,label:`debated`,text:`The three pyramids of Giza were laid out to copy the three stars of Orion’s belt.`,why:`The small third pyramid does sit off the line, like the faint third star, and Egyptians did link Orion with Osiris. Critics have measured the angles and found the match is loose, and the map has to be turned over to work.`,by:`Robert Bauval`,sources:[_r]},{id:`orion-nabta`,label:`speculative`,text:`The stones at Nabta Playa mapped Orion too, about 6270 BC.`,why:`Thomas Brophy worked it out from satellite pictures and the drift of the stars. The original diggers dispute it, and the date rests on the star match itself, not on anything dug up.`,by:`Thomas Brophy`,sources:[gr,hr]},{id:`jericho-shadow`,label:`debated`,text:`By about 8000 BC the tower of Jericho was already marking the midsummer sunset.`,why:`On the longest evening, the shadow of the mountain falls on the tower first and then covers the town. The line is measured. That it was planned, and why, is a guess. If it holds, watching the Sun is older than farming villages with pots.`,by:`Ran Barkai and Roy Liran`,sources:[{title:`Casting a shadow on Neolithic Jericho`,by:`Ran Barkai and Roy Liran, Antiquity`,url:`https://www.antiquity.ac.uk/projgall/barkai327`}]}],coincidence:[{id:`newgrange-meant`,label:`accepted`,text:`The light slot at Newgrange was built on purpose.`,why:`When it was new, the first light would have come in exactly at sunrise and cut the chamber in two. A special box, held open above the doorway, serves no other purpose anyone can think of.`,sources:[pr]},{id:`goseck-gates`,label:`accepted`,text:`Two gates of the Goseck ring were set to the midwinter sunrise and sunset.`,why:`The gates have been measured by satellite positioning, and they fit. Other rings of the same age face other ways, so the Sun was one reason among several.`,sources:[mr]},{id:`towers`,label:`accepted`,text:`The thirteen towers of Chankillo worked as a calendar for the whole year.`,why:`The row is just as wide as the Sun’s yearly swing along the horizon, seen from two purpose-built viewing spots. Few ancient alignments are this complete.`,by:`Iván Ghezzi and Clive Ruggles`,sources:[yr]},{id:`wurdi-chance`,label:`debated`,text:`The stones of Wurdi Youang line up with the setting Sun by design.`,why:`Two separate parts of the ring point the same way, and the surveyors argue that luck is an unlikely cause. The stones have never been dated, and the old knowledge about them was broken by colonisation.`,by:`Ray Norris and others`,sources:[vr]},{id:`nazca-calendar`,label:`debated`,text:`The lines of Nazca are the largest astronomy book in the world.`,why:`Some lines do meet the Sun on its turning days. In 1968 Gerald Hawkins fed 186 directions to a computer: 39 hit the Sun or Moon, about twice what luck would give, and the stars did worse. Most lines need another reason.`,by:`Maria Reiche and Paul Kosok`,sources:[{title:`Nasca Lines`,by:`EBSCO Research Starters`,url:`https://ebsco.com/research-starters/anthropology/nasca-lines`},{title:`Maria Reiche’s Line to Archaeoastronomy`,url:`https://arxiv.org/pdf/1210.1170`,year:2012}]},{id:`serpent-shadow`,label:`debated`,text:`The serpent of light at Chichén Itzá was planned by its architects.`,why:`The effect was first photographed in 1948 and first explained as Kukulcán in 1969. It lasts for weeks, not for one day, and a similar pyramid nearby faces another way. No Maya text mentions it.`,sources:[{title:`Seeing with Maya Eyes`,by:`Andrew L. Slayman, Archaeology Magazine`,url:`https://archive.archaeology.org/9607/abstracts/chichen.html`,year:1996}]},{id:`olmec-days`,label:`measured`,text:`From about 1100 BC, great platforms in southern Mexico faced sunrises that are 260 days apart.`,why:`A laser survey measured 415 ceremonial sites. The commonest directions pick out dates that split the year by the sacred count, centuries before anyone wrote that count down.`,by:`Ivan Šprajc, Takeshi Inomata and Anthony Aveni`,sources:[br]}]},weigh:`The Sun is the one teacher every people on Earth shared, and its lesson is the same in every valley. We think these lines were found many times over. What humbles us is the patience. The bold star maps need better proof than a good match on paper, and we would love to see it.`,settle:[`Date the ring at Wurdi Youang from the soil under its stones. If it is many thousands of years old, the history of astronomy changes.`,`Measure every known passage tomb and count how many face nothing at all. Only then can we say how special the special ones are.`,`Find a builder’s plan, a sighting pole or a worn standing spot that shows how the lines were set out.`]},Sr=e=>Object.values(e).map(e=>e.default).sort((e,t)=>e.id.localeCompare(t.id)),Cr=Sr(Object.assign({"./places/gobekli-tepe.ts":v,"./places/machu-picchu.ts":x})),wr=Sr(Object.assign({"./threads/crossings.ts":O,"./threads/drowned-lands.ts":ce,"./threads/fitted-stones.ts":fe,"./threads/floods.ts":Se,"./threads/great-year.ts":st,"./threads/handbags.ts":yt,"./threads/pyramids.ts":on,"./threads/serpents.ts":mn,"./threads/seven-sages.ts":vn,"./threads/seven-sisters.ts":tr,"./threads/sky-watchers.ts":fr})),Tr=e=>Cr.find(t=>t.id===e),Er=e=>wr.find(t=>t.id===e),ei=[[22,-134],[21,-134],[18,-122],[16.5,-118],[14.6,-100],[14.1,-82],[12.5,-66],[11.5,-60],[8.2,-12],[6.7,-4],[4.2,-1],[0,0],[-10,0]];function ti(e){let t=(1950-e)/1e3;for(let e=1;e<ei.length;e++){let[n,r]=ei[e-1],[i,a]=ei[e];if(t>=i)return r+(Math.min(n,t)-n)/(i-n)*(a-r)}return 0}var ni=e=>Math.min(1,Math.max(0,-ti(e)/134)),V=Math.PI/180,ri=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],ii=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ai=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},oi=(e,t)=>Math.atan2(Math.hypot(...ii(e,t)),ri(e,t))/V,si=(e,t,n)=>Math.min(n,Math.max(t,e)),ci=(e,t,n)=>e+(t-e)*n,li=(e,t,n)=>{let r=si((n-e)/(t-e),0,1);return r*r*(3-2*r)},ui=e=>(e%360+360)%360,di=(e,t)=>ui(e-t+180)-180,fi=[[256.75,-819.940624,75004.344875,81491.287984,1558.515853],[708.15,-8444.676815,624.033993,787.163481,7774.939698],[274.2,2600.009459,1251.136893,1251.296102,-2219.534038],[241.45,2755.17563,-1102.212834,-1257.950837,-2523.969396],[2309,-167.659835,-2660.66498,-2966.79973,247.850422],[492.2,871.855056,699.291817,639.744522,-846.485643],[396.1,44.769698,153.16722,131.600209,-1393.124055],[288.9,-512.313065,-950.865637,-445.040117,368.526116],[231.1,-819.415595,499.754645,584.522874,749.045012],[1610,-538.071099,-145.18821,-89.756563,444.704518],[620,-189.793622,558.116553,524.42963,235.934465],[157.87,-402.922932,-23.923029,-13.549067,374.049623],[220.3,179.516345,-165.405086,-210.157124,-171.33018],[1200,-9.814756,9.344131,-44.919798,-22.899655]],pi=[5453.282155,.4252841,-37173e-8,-152e-9],mi=[-73750.93035,-.7675452,-18725e-8,231e-9],hi=V/3600,gi=23.4392911*V;function _i(e){let t=(e-2e3)/100,n=pi.reduce((e,n,r)=>e+n*t**r,0),r=mi.reduce((e,n,r)=>e+n*t**r,0);for(let[e,i,a,o,s]of fi){let c=2*Math.PI*t/e;n+=Math.cos(c)*i+Math.sin(c)*o,r+=Math.cos(c)*a+Math.sin(c)*s}return[n*hi,r*hi,Math.sqrt(1-(n*hi)**2-(r*hi)**2)]}function vi(e){let t=(e-2e3)/100,n=(4.199094*t+.1939873*t*t-22466e-8*t**3)*hi,r=(-46.811015*t+.0510283*t*t+52413e-8*t**3)*hi,i=Math.sqrt(1-n*n-r*r);return[n,-r*Math.cos(gi)-i*Math.sin(gi),-r*Math.sin(gi)+i*Math.cos(gi)]}var yi=e=>oi(_i(e),vi(e));function bi(e){let t=_i(e),n=ai(ii(t,vi(e)));return[n,ii(t,n),t]}var xi=(e,t)=>[ri(e[0],t),ri(e[1],t),ri(e[2],t)],Si=(e,t)=>[Math.cos(t*V)*Math.cos(e*V),Math.cos(t*V)*Math.sin(e*V),Math.sin(t*V)],Ci=e=>({ra:ui(Math.atan2(e[1],e[0])/V),dec:Math.asin(si(e[2],-1,1))/V}),wi=e=>ui(e/365.2422*360);function Ti(e,t){let n=wi(e)*V,r=yi(t)*V;return{ra:ui(Math.atan2(Math.sin(n)*Math.cos(r),Math.cos(n))/V),dec:Math.asin(Math.sin(r)*Math.sin(n))/V}}var Ei=e=>ui(Ti(e.day,e.year).ra+(e.hour-12)*15);function ea(e,t,n,r){let i=(n-e)*V,a=t*V,o=r*V,s=Math.sin(a)*Math.cos(o)-Math.cos(a)*Math.cos(i)*Math.sin(o);return[-Math.cos(a)*Math.sin(i),Math.sin(a)*Math.sin(o)+Math.cos(a)*Math.cos(i)*Math.cos(o),-s]}function ta(e,t){let n=bi(e.year),r=Ei(e),i=[[1,0,0],[0,1,0],[0,0,1]].map(e=>{let{ra:i,dec:a}=Ci(xi(n,e));return ea(i,a,r,t)});return[0,1,2].map(e=>[i[0][e],i[1][e],i[2][e]])}function na(e,t){let{ra:n,dec:r}=Ti(e.day,e.year);return ea(n,r,Ei(e),t)}var ra=e=>({az:ui(Math.atan2(e[0],-e[2])/V),alt:Math.asin(si(e[1],-1,1))/V}),ia=(e,t=0)=>[Math.sin(e*V)*Math.cos(t*V),Math.sin(t*V),-Math.cos(e*V)*Math.cos(t*V)];function aa(e,t,n=0,r=.57){let i=(n-r)*V,a=t*V,o=(Math.sin(e*V)-Math.sin(a)*Math.sin(i))/(Math.cos(a)*Math.cos(i));return Math.abs(o)>1?null:Math.acos(o)/V}function oa(e,t){return{alt:90-Math.abs(t-e),side:e>t?`north`:`south`}}var sa=[[`Aries`,28.7],[`Taurus`,53.4],[`Gemini`,90.1],[`Cancer`,118],[`Leo`,138],[`Virgo`,173.9],[`Libra`,217.8],[`Scorpius`,241],[`Ophiuchus`,247.7],[`Sagittarius`,266.2],[`Capricornus`,299.7],[`Aquarius`,327.5],[`Pisces`,351.6]];function ca(e){let t=bi(e)[0],n=gi;return ui(Math.atan2(t[1]*Math.cos(n)+t[2]*Math.sin(n),t[0])/V)}function la(e){let t=`Pisces`;for(let[n,r]of sa)ui(e)>=r&&(t=n);return t}var ua=e=>la(ca(e)),da=(e,t)=>la(ca(t)+wi(e));function fa(e){if(!e.byteLength||e.byteLength%12)throw Error(`stars.bin is the wrong size`);let t=e.byteLength/12,n=new DataView(e),r={count:t,dir:new Float32Array(t*3),mag:new Float32Array(t),bv:new Float32Array(t),drift:new Int16Array(t*2)};for(let e=0;e<t;e++){let t=e*12;for(let i=0;i<3;i++)r.dir[e*3+i]=n.getInt16(t+i*2,!0)/32767;r.mag[e]=n.getInt8(t+6)/18,r.bv[e]=n.getInt8(t+7)/50,r.drift[e*2]=n.getInt16(t+8,!0),r.drift[e*2+1]=n.getInt16(t+10,!0)}return r}var pa=Math.PI/648e6;function ma(e,t,n=2e3){let r=e.dir[t*3],i=e.dir[t*3+1],a=e.dir[t*3+2],o=(n-2e3)*pa,s=e.drift[t*2]*o,c=e.drift[t*2+1]*o,l=Math.hypot(r,i)||1e-9,u=-i/l,d=r/l;return ai([r+s*u-c*a*d,i+s*d+c*a*u,a+c*l])}function ha(e){let t=4600*(1/(.92*e+1.7)+1/(.92*e+.62))/100,n=e=>Math.max(0,Math.min(255,e))/255,r=t<=66?1:n(329.7*(t-60)**-.1332),i=n(t<=66?99.47*Math.log(t)-161.1:288.1*(t-60)**-.0755),a=t>=66?1:t<=19?0:n(138.5*Math.log(t-10)-305);return[r**2.2,i**2.2,a**2.2]}var ga=1e3,_a=1001,va=1002,ya=1003,ba=1004,xa=1005,Sa=1006,Ca=1007,wa=1008,Ta=1009,Ea=1010,eo=1011,to=1012,no=1013,ro=1014,io=1015,ao=1016,oo=1017,so=1018,co=1020,lo=35902,uo=35899,fo=1021,po=1022,mo=1023,ho=1026,go=1027,_o=1028,vo=1029,yo=1030,bo=1031,xo=1033,So=33776,Co=33777,wo=33778,To=33779,Eo=35840,es=35841,ts=35842,ns=35843,rs=36196,is=37492,as=37496,os=37488,ss=37489,cs=37490,ls=37491,us=37808,ds=37809,fs=37810,ps=37811,ms=37812,hs=37813,gs=37814,_s=37815,vs=37816,ys=37817,bs=37818,xs=37819,Ss=37820,Cs=37821,ws=36492,Ts=36494,Es=36495,ec=36283,tc=36284,nc=36285,rc=36286,ic=2300,ac=2301,oc=2302,sc=2303,cc=2400,lc=2401,uc=2402,dc=3200,fc=`srgb`,pc=`srgb-linear`,mc=`linear`,hc=`srgb`,gc=7680,_c=35044,vc=2e3;function yc(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function bc(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function xc(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Sc(){let e=xc(`canvas`);return e.style.display=`block`,e}var Cc={};function wc(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tc(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=Tc(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=Tc(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ec(...e){let t=e.join(` `);t in Cc||(Cc[t]=!0,H(...e))}function el(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tl={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nl=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rl=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),il=1234567,al=Math.PI/180,ol=180/Math.PI;function sl(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rl[e&255]+rl[e>>8&255]+rl[e>>16&255]+rl[e>>24&255]+`-`+rl[t&255]+rl[t>>8&255]+`-`+rl[t>>16&15|64]+rl[t>>24&255]+`-`+rl[n&63|128]+rl[n>>8&255]+`-`+rl[n>>16&255]+rl[n>>24&255]+rl[r&255]+rl[r>>8&255]+rl[r>>16&255]+rl[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function cl(e,t){return(e%t+t)%t}function ll(e,t,n){return(1-n)*e+n*t}function ul(e){return 2**Math.floor(Math.log2(e))}function dl(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fl(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dl(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pl(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dl(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var ml={DEG2RAD:al,RAD2DEG:ol,generateUUID:sl,clamp:W,euclideanModulo:cl,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ll,damp:function(e,t,n,r){return ll(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(cl(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(il=e);let t=il+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*al},radToDeg:function(e){return e*ol},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ul,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:H(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:pl,denormalize:fl},G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hl=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_l.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_l.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gl.copy(this).projectOnVector(e),this.sub(gl)}reflect(e){return this.sub(gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gl=new K,_l=new hl,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ec(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vl.makeScale(e,t)),this}rotate(e){return Ec(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vl.makeRotation(-e)),this}translate(e,t){return Ec(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vl=new q,yl=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bl=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),J=function(){let e={enabled:!0,workingColorSpace:pc,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xl(e.r),e.g=xl(e.g),e.b=xl(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sl(e.r),e.g=Sl(e.g),e.b=Sl(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mc:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[pc]:{primaries:t,whitePoint:r,transfer:mc,toXYZ:yl,fromXYZ:bl,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:fc},outputColorSpaceConfig:{drawingBufferColorSpace:fc}},[fc]:{primaries:t,whitePoint:r,transfer:hc,toXYZ:yl,fromXYZ:bl,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:fc}}}),e}();function xl(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sl(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cl,wl=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cl===void 0&&(Cl=xc(`canvas`)),Cl.width=e.width,Cl.height=e.height;let t=Cl.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Cl}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xc(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xl(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xl(t[e]/255)*255):t[e]=xl(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tl=0,El=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tl++}),this.uuid=sl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(eu(r[t].image)):e.push(eu(r[t]))}else e=eu(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function eu(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wl.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var tu=0,nu=new K,ru=class e extends nl{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=_a,i=_a,a=Sa,o=wa,s=mo,c=Ta,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=sl(),this.name=``,this.source=new El(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nu).x}get height(){return this.source.getSize(nu).y}get depth(){return this.source.getSize(nu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ga:e.x-=Math.floor(e.x);break;case _a:e.x=e.x<0?0:1;break;case va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ga:e.y-=Math.floor(e.y);break;case _a:e.y=e.y<0?0:1;break;case va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ru.DEFAULT_IMAGE=null,ru.DEFAULT_MAPPING=300,ru.DEFAULT_ANISOTROPY=1;var iu=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=W(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},au=class extends nl{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sa,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new iu(0,0,e,t),this.scissorTest=!1,this.viewport=new iu(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ru({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Sa,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new El(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ou=class extends au{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},su=class extends ru{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ya,this.minFilter=ya,this.wrapR=_a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},cu=class extends ru{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ya,this.minFilter=ya,this.wrapR=_a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},lu=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/uu.setFromMatrixColumn(e,0).length(),i=1/uu.setFromMatrixColumn(e,1).length(),a=1/uu.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fu,e,pu)}lookAt(e,t,n){let r=this.elements;return gu.subVectors(e,t),gu.lengthSq()===0&&(gu.z=1),gu.normalize(),mu.crossVectors(n,gu),mu.lengthSq()===0&&(Math.abs(n.z)===1?gu.x+=1e-4:gu.z+=1e-4,gu.normalize(),mu.crossVectors(n,gu)),mu.normalize(),hu.crossVectors(gu,mu),r[0]=mu.x,r[4]=hu.x,r[8]=gu.x,r[1]=mu.y,r[5]=hu.y,r[9]=gu.y,r[2]=mu.z,r[6]=hu.z,r[10]=gu.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*ee+c*te,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*ee+f*te,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*ee+g*te,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*ee+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=uu.set(r[0],r[1],r[2]).length(),o=uu.set(r[4],r[5],r[6]).length(),s=uu.set(r[8],r[9],r[10]).length();i<0&&(a=-a),du.copy(this);let c=1/a,l=1/o,u=1/s;return du.elements[0]*=c,du.elements[1]*=c,du.elements[2]*=c,du.elements[4]*=l,du.elements[5]*=l,du.elements[6]*=l,du.elements[8]*=u,du.elements[9]*=u,du.elements[10]*=u,t.setFromRotationMatrix(du),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vc,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vc,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},uu=new K,du=new lu,fu=new K(0,0,0),pu=new K(1,1,1),mu=new K,hu=new K,gu=new K,_u=new lu,vu=new hl,yu=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _u.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_u,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vu.setFromEuler(this),this.setFromQuaternion(vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yu.DEFAULT_ORDER=`XYZ`;var bu=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xu=0,Su=new K,Cu=new hl,wu=new lu,Tu=new K,Eu=new K,ed=new K,td=new hl,nd=new K(1,0,0),rd=new K(0,1,0),id=new K(0,0,1),ad={type:`added`},od={type:`removed`},sd={type:`childadded`,child:null},cd={type:`childremoved`,child:null},ld=!0,ud=!0,dd=class e extends nl{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=sl(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new yu,r=new hl,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lu},normalMatrix:{value:new q}}),this.matrix=new lu,this.matrixWorld=new lu,this.matrixAutoUpdate=ld,this.matrixWorldAutoUpdate=ud,this.matrixWorldNeedsUpdate=!1,this.layers=new bu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cu.setFromAxisAngle(e,t),this.quaternion.multiply(Cu),this}rotateOnWorldAxis(e,t){return Cu.setFromAxisAngle(e,t),this.quaternion.premultiply(Cu),this}rotateX(e){return this.rotateOnAxis(nd,e)}rotateY(e){return this.rotateOnAxis(rd,e)}rotateZ(e){return this.rotateOnAxis(id,e)}translateOnAxis(e,t){return Su.copy(e).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nd,e)}translateY(e){return this.translateOnAxis(rd,e)}translateZ(e){return this.translateOnAxis(id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wu.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tu.copy(e):Tu.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Eu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wu.lookAt(Eu,Tu,this.up):wu.lookAt(Tu,Eu,this.up),this.quaternion.setFromRotationMatrix(wu),r&&(wu.extractRotation(r.matrixWorld),Cu.setFromRotationMatrix(wu),this.quaternion.premultiply(Cu.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(U(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ad),sd.child=e,this.dispatchEvent(sd),sd.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(od),cd.child=e,this.dispatchEvent(cd),cd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wu.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wu.multiply(e.parent.matrixWorld)),e.applyMatrix4(wu),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ad),sd.child=e,this.dispatchEvent(sd),sd.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eu,e,ed),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eu,td,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ec(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ld}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ec(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ld=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ec(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ud}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ec(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ud=e}};dd.DEFAULT_UP=new K(0,1,0);var fd=class extends dd{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pd={type:`move`},md=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fd,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fd,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fd,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pd)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fd;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hd={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gd={h:0,s:0,l:0},_d={h:0,s:0,l:0};function vd(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fc){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,J.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=J.workingColorSpace){return this.r=e,this.g=t,this.b=n,J.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=J.workingColorSpace){if(e=cl(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vd(i,r,e+1/3),this.g=vd(i,r,e),this.b=vd(i,r,e-1/3)}return J.colorSpaceToWorking(this,r),this}setStyle(e,t=fc){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fc){let n=hd[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xl(e.r),this.g=xl(e.g),this.b=xl(e.b),this}copyLinearToSRGB(e){return this.r=Sl(e.r),this.g=Sl(e.g),this.b=Sl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fc){return J.workingToColorSpace(yd.copy(this),e),Math.round(W(yd.r*255,0,255))*65536+Math.round(W(yd.g*255,0,255))*256+Math.round(W(yd.b*255,0,255))}getHexString(e=fc){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=J.workingColorSpace){J.workingToColorSpace(yd.copy(this),t);let n=yd.r,r=yd.g,i=yd.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=J.workingColorSpace){return J.workingToColorSpace(yd.copy(this),t),e.r=yd.r,e.g=yd.g,e.b=yd.b,e}getStyle(e=fc){J.workingToColorSpace(yd.copy(this),e);let t=yd.r,n=yd.g,r=yd.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gd),this.setHSL(gd.h+e,gd.s+t,gd.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gd),e.getHSL(_d),gd.s===0&&(gd.h=_d.h),_d.s===0&&(_d.h=gd.h);let n=ll(gd.h,_d.h,t),r=ll(gd.s,_d.s,t),i=ll(gd.l,_d.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yd=new Y;Y.NAMES=hd;var bd=class extends dd{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yu,this.environmentIntensity=1,this.environmentRotation=new yu,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xd=new K,Sd=new K,Cd=new K,wd=new K,Td=new K,Ed=new K,ef=new K,tf=new K,nf=new K,rf=new K,af=new iu,of=new iu,sf=new iu,cf=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),xd.subVectors(e,t),r.cross(xd);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){xd.subVectors(r,t),Sd.subVectors(n,t),Cd.subVectors(e,t);let a=xd.dot(xd),o=xd.dot(Sd),s=xd.dot(Cd),c=Sd.dot(Sd),l=Sd.dot(Cd),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wd)!==null&&wd.x>=0&&wd.y>=0&&wd.x+wd.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,wd)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,wd.x),s.addScaledVector(a,wd.y),s.addScaledVector(o,wd.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return af.setScalar(0),of.setScalar(0),sf.setScalar(0),af.fromBufferAttribute(e,t),of.fromBufferAttribute(e,n),sf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(af,i.x),a.addScaledVector(of,i.y),a.addScaledVector(sf,i.z),a}static isFrontFacing(e,t,n,r){return xd.subVectors(n,t),Sd.subVectors(e,t),xd.cross(Sd).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xd.subVectors(this.c,this.b),Sd.subVectors(this.a,this.b),xd.cross(Sd).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Td.subVectors(r,n),Ed.subVectors(i,n),tf.subVectors(e,n);let s=Td.dot(tf),c=Ed.dot(tf);if(s<=0&&c<=0)return t.copy(n);nf.subVectors(e,r);let l=Td.dot(nf),u=Ed.dot(nf);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Td,a);rf.subVectors(e,i);let f=Td.dot(rf),p=Ed.dot(rf);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ed,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ef.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ef,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Td,a).addScaledVector(Ed,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},lf=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(df.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(df.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=df.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,df):df.fromBufferAttribute(r,t),df.applyMatrix4(e.matrixWorld),this.expandByPoint(df);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ff.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ff.copy(e.boundingBox)),ff.applyMatrix4(e.matrixWorld),this.union(ff)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,df),df.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(yf),bf.subVectors(this.max,yf),pf.subVectors(e.a,yf),mf.subVectors(e.b,yf),hf.subVectors(e.c,yf),!wf(Cf,pf,mf,hf,bf)))return!1;gf.subVectors(mf,pf),_f.subVectors(hf,mf),vf.subVectors(pf,hf);let t=[0,-gf.z,gf.y,0,-_f.z,_f.y,0,-vf.z,vf.y,gf.z,0,-gf.x,_f.z,0,-_f.x,vf.z,0,-vf.x,-gf.y,gf.x,0,-_f.y,_f.x,0,-vf.y,vf.x,0];return wf(t,pf,mf,hf,bf)?(xf.crossVectors(gf,_f),t=[xf.x,xf.y,xf.z],wf(t,pf,mf,hf,bf)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,df).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(df).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(uf[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),uf[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),uf[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),uf[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),uf[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),uf[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),uf[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),uf[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(uf)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},uf=[new K,new K,new K,new K,new K,new K,new K,new K],df=new K,ff=new lf,pf=new K,mf=new K,hf=new K,gf=new K,_f=new K,vf=new K,yf=new K,bf=new K,xf=new K,Sf=new K,Cf=[1,0,0,0,1,0,0,0,1];function wf(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sf.fromArray(e,a);let o=i.x*Math.abs(Sf.x)+i.y*Math.abs(Sf.y)+i.z*Math.abs(Sf.z),s=t.dot(Sf),c=n.dot(Sf),l=r.dot(Sf);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Tf=new K,Ef=new G,ep=0,tp=class extends nl{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ep++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_c,this.updateRanges=[],this.gpuType=io,this.version=0,this._normalizationScale=e===void 0?void 0:dl(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ef.fromBufferAttribute(this,t),Ef.applyMatrix3(e),this.setXY(t,Ef.x,Ef.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tf.fromBufferAttribute(this,t),Tf.applyMatrix3(e),this.setXYZ(t,Tf.x,Tf.y,Tf.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tf.fromBufferAttribute(this,t),Tf.applyMatrix4(e),this.setXYZ(t,Tf.x,Tf.y,Tf.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tf.fromBufferAttribute(this,t),Tf.applyNormalMatrix(e),this.setXYZ(t,Tf.x,Tf.y,Tf.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tf.fromBufferAttribute(this,t),Tf.transformDirection(e),this.setXYZ(t,Tf.x,Tf.y,Tf.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fl(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pl(e,this.array):Math.round(e*t)}},np=class extends tp{constructor(e,t,n){super(new Uint16Array(e),t,n)}},rp=class extends tp{constructor(e,t,n){super(new Uint32Array(e),t,n)}},X=class extends tp{constructor(e,t,n){super(new Float32Array(e),t,n)}},ip=new lf,ap=new K,op=new K,sp=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ip.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ap.subVectors(e,this.center);let t=ap.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ap,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(op.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ap.copy(e.center).add(op)),this.expandByPoint(ap.copy(e.center).sub(op))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cp=0,lp=new lu,up=new dd,dp=new K,fp=new lf,pp=new lf,mp=new K,hp=new K,gp=new K,_p=class e extends nl{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=sl(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(yc(e)?rp:np)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return lp.makeRotationFromQuaternion(e),this.applyMatrix4(lp),this}rotateX(e){return lp.makeRotationX(e),this.applyMatrix4(lp),this}rotateY(e){return lp.makeRotationY(e),this.applyMatrix4(lp),this}rotateZ(e){return lp.makeRotationZ(e),this.applyMatrix4(lp),this}translate(e,t,n){return lp.makeTranslation(e,t,n),this.applyMatrix4(lp),this}scale(e,t,n){return lp.makeScale(e,t,n),this.applyMatrix4(lp),this}lookAt(e){return up.lookAt(e),up.updateMatrix(),this.applyMatrix4(up.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dp).negate(),this.translate(dp.x,dp.y,dp.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new X(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lf);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fp.setFromBufferAttribute(n),this.morphTargetsRelative?(hp.addVectors(this.boundingBox.min,fp.min),gp.addVectors(this.boundingBox.max,fp.max),this.boundingBox.expandByPoint(hp),this.boundingBox.expandByPoint(gp)):(this.boundingBox.expandByPoint(fp.min),this.boundingBox.expandByPoint(fp.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sp);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(fp.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pp.setFromBufferAttribute(n),this.morphTargetsRelative?(hp.addVectors(fp.min,pp.min),gp.addVectors(fp.max,pp.max),fp.expandByPoint(hp),fp.expandByPoint(gp)):(fp.expandByPoint(pp.min),fp.expandByPoint(pp.max))}fp.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)mp.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(mp));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)mp.fromBufferAttribute(a,t),o&&(dp.fromBufferAttribute(e,t),mp.add(dp)),r=Math.max(r,n.distanceToSquared(mp))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new tp(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new tp(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mp.fromBufferAttribute(e,t),mp.normalize(),e.setXYZ(t,mp.x,mp.y,mp.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new tp(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},vp=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=_c,this.updateRanges=[],this.version=0,this.uuid=sl()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yp(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=sl()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var bp=new K,xp=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:dl(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bp.fromBufferAttribute(this,t),bp.applyMatrix4(e),this.setXYZ(t,bp.x,bp.y,bp.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bp.fromBufferAttribute(this,t),bp.applyNormalMatrix(e),this.setXYZ(t,bp.x,bp.y,bp.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bp.fromBufferAttribute(this,t),bp.transformDirection(e),this.setXYZ(t,bp.x,bp.y,bp.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){wc(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new tp(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wc(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?fl(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pl(e,this.data.array):Math.round(e*t)}},Sp=new K,Cp=new K,wp=new q,Tp=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Sp.subVectors(n,t).cross(Cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Sp),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wp.getNormalMatrix(e),r=this.coplanarPoint(Sp).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ep=0,em=class extends nl{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=sl(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gc,this.stencilZFail=gc,this.stencilZPass=gc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Tp().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},tm=class extends em{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nm,rm=new K,im=new K,am=new K,om=new G,sm=new G,cm=new lu,lm=new K,um=new K,dm=new K,fm=new G,pm=new G,mm=new G,hm=class extends dd{constructor(e=new tm){if(super(),this.isSprite=!0,this.type=`Sprite`,nm===void 0){nm=new _p;let e=new vp(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);nm.setIndex([0,1,2,0,2,3]),nm.setAttribute(`position`,new xp(e,3,0,!1)),nm.setAttribute(`uv`,new xp(e,2,3,!1))}this.geometry=nm,this.material=e,this.center=new G(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&U(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),im.setFromMatrixScale(this.matrixWorld),cm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),am.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&im.multiplyScalar(-am.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;gm(lm.set(-.5,-.5,0),am,a,im,r,i),gm(um.set(.5,-.5,0),am,a,im,r,i),gm(dm.set(.5,.5,0),am,a,im,r,i),fm.set(0,0),pm.set(1,0),mm.set(1,1);let o=e.ray.intersectTriangle(lm,um,dm,!1,rm);if(o===null&&(gm(um.set(-.5,.5,0),am,a,im,r,i),pm.set(0,1),(o=e.ray.intersectTriangle(lm,dm,um,!1,rm))===null))return;let s=e.ray.origin.distanceTo(rm);s<e.near||s>e.far||t.push({distance:s,point:rm.clone(),uv:cf.getInterpolation(rm,lm,um,dm,fm,pm,mm,new G),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function gm(e,t,n,r,i,a){om.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?sm.copy(om):(sm.x=a*om.x-i*om.y,sm.y=i*om.x+a*om.y),e.copy(t),e.x+=sm.x,e.y+=sm.y,e.applyMatrix4(cm)}var _m=new K,vm=new K,ym=new K,bm=new K,xm=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_m)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_m.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_m.copy(this.origin).addScaledVector(this.direction,t),_m.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){vm.copy(e).add(t).multiplyScalar(.5),ym.copy(t).sub(e).normalize(),bm.copy(this.origin).sub(vm);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ym),o=bm.dot(this.direction),s=-bm.dot(ym),c=bm.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(vm).addScaledVector(ym,d),f}intersectSphere(e,t){if(e.radius<0)return null;_m.subVectors(e.center,this.origin);let n=_m.dot(this.direction),r=_m.dot(_m)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,_m)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,P=C/w,te=1/w,ne=T-N*D,re=E-P*D,ie=O-N*A,ae=k-P*A,oe=j-N*M,F=ee-P*M,I=oe*ae-F*ie,se=ne*F-re*oe,ce=ie*re-ae*ne;if(r){if(I<0||se<0||ce<0)return null}else if((I<0||se<0||ce<0)&&(I>0||se>0||ce>0))return null;let le=I+se+ce;if(le===0)return null;let ue=te*(I*D+se*A+ce*M);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sm=class extends em{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yu,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cm=new lu,wm=new xm,Tm=new sp,Em=new K,eh=new K,th=new K,nh=new K,rh=new K,ih=new K,ah=new K,oh=new G,sh=new G,ch=new G,lh=new iu,uh=new iu,dh=new K,fh=new K,ph=class extends dd{constructor(e=new _p,t=new Sm){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){uh.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(lh.fromBufferAttribute(a[e],t),o?uh.addScaledVector(lh,r):uh.addScaledVector(lh.sub(n),r))}n.add(uh)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tm.copy(n.boundingSphere),Tm.applyMatrix4(i),wm.copy(e.ray).recast(e.near),Tm.containsPoint(wm.origin)===!1&&(wm.intersectSphere(Tm,Em)===null||wm.origin.distanceToSquared(Em)>(e.far-e.near)**2)||(Cm.copy(i).invert(),wm.copy(e.ray).applyMatrix4(Cm),(n.boundingBox===null||wm.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,wm)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=hh(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=hh(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=hh(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=hh(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function mh(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;fh.copy(s),fh.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(fh);return c<n.near||c>n.far?null:{distance:c,point:fh.clone(),object:e}}function hh(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,eh),e.getVertexAttribute(`position`,c,th),e.getVertexAttribute(`position`,l,nh);let u=mh(e,t,n,r,eh,th,nh,dh);if(u){let t=new K;cf.getBarycoord(dh,eh,th,nh,t),i&&(e.getVertexAttribute(`uv`,s,oh),e.getVertexAttribute(`uv`,c,sh),e.getVertexAttribute(`uv`,l,ch),u.uv=new G().addScaledVector(oh,t.x).addScaledVector(sh,t.y).addScaledVector(ch,t.z)),a&&(e.getVertexAttribute(`uv1`,s,oh),e.getVertexAttribute(`uv1`,c,sh),e.getVertexAttribute(`uv1`,l,ch),u.uv1=new G().addScaledVector(oh,t.x).addScaledVector(sh,t.y).addScaledVector(ch,t.z)),o&&(e.getVertexAttribute(`normal`,s,rh),e.getVertexAttribute(`normal`,c,ih),e.getVertexAttribute(`normal`,l,ah),u.normal=new K().addScaledVector(rh,t.x).addScaledVector(ih,t.y).addScaledVector(ah,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};cf.getNormal(eh,th,nh,n.normal),u.face=n,u.barycoord=t}return u}var gh=class extends ru{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ya,l=ya,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_h=class extends tp{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vh=new lu,yh=new lu,bh=[],xh=new lf,Sh=new lu,Ch=new ph,wh=new sp,Th=class extends ph{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _h(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Sh)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new lf),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vh),xh.copy(e.boundingBox).applyMatrix4(vh),this.boundingBox.union(xh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sp),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vh),wh.copy(e.boundingSphere).applyMatrix4(vh),this.boundingSphere.union(wh)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ch.geometry=this.geometry,Ch.material=this.material,Ch.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wh.copy(this.boundingSphere),wh.applyMatrix4(n),e.ray.intersectsSphere(wh)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,vh),yh.multiplyMatrices(n,vh),Ch.matrixWorld=yh,Ch.raycast(e,bh);for(let e=0,n=bh.length;e<n;e++){let n=bh[e];n.instanceId=i,n.object=this,t.push(n)}bh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _h(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new gh(new Float32Array(r*this.count),r,this.count,_o,io));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Eh=new sp,eg=new G(.5,.5),tg=new K,ng=class{constructor(e=new Tp,t=new Tp,n=new Tp,r=new Tp,i=new Tp,a=new Tp){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vc,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Eh.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Eh.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Eh)}intersectsSprite(e){return Eh.center.set(0,0,0),Eh.radius=.7071067811865476+eg.distanceTo(e.center),Eh.applyMatrix4(e.matrixWorld),this.intersectsSphere(Eh)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(tg.x=r.normal.x>0?e.max.x:e.min.x,tg.y=r.normal.y>0?e.max.y:e.min.y,tg.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tg)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rg=new lu,ig=class e{constructor(){this.coordinateSystem=vc,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];rg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ng),n[e].setFromProjectionMatrix(rg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ng),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ag=class extends em{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},og=new K,sg=new K,cg=new lu,lg=new xm,ug=new sp,dg=new K,fg=new K,pg=class extends dd{constructor(e=new _p,t=new ag){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)og.fromBufferAttribute(t,e-1),sg.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=og.distanceTo(sg);e.setAttribute(`lineDistance`,new X(n,1))}else H(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ug.copy(n.boundingSphere),ug.applyMatrix4(r),ug.radius+=i,e.ray.intersectsSphere(ug)===!1)return;cg.copy(r).invert(),lg.copy(e.ray).applyMatrix4(cg);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=mg(this,e,lg,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=mg(this,e,lg,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=mg(this,e,lg,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=mg(this,e,lg,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function mg(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(og.fromBufferAttribute(s,i),sg.fromBufferAttribute(s,a),n.distanceSqToSegment(og,sg,dg,fg)>r)return;dg.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(dg);if(!(c<t.near||c>t.far))return{distance:c,point:fg.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var hg=new K,gg=new K,_g=class extends pg{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)hg.fromBufferAttribute(t,e),gg.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+hg.distanceTo(gg);e.setAttribute(`lineDistance`,new X(n,1))}else H(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},vg=class extends em{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yg=new lu,bg=new xm,xg=new sp,Sg=new K,Cg=class extends dd{constructor(e=new _p,t=new vg){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xg.copy(n.boundingSphere),xg.applyMatrix4(r),xg.radius+=i,e.ray.intersectsSphere(xg)===!1)return;yg.copy(r).invert(),bg.copy(e.ray).applyMatrix4(yg);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Sg.fromBufferAttribute(l,n),wg(Sg,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Sg.fromBufferAttribute(l,a),wg(Sg,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wg(e,t,n,r,i,a,o){let s=bg.distanceSqToPoint(e);if(s<n){let n=new K;bg.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Tg=class extends ru{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Eg=class extends ru{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},e_=class extends ru{constructor(e,t,n=ro,r,i,a,o=ya,s=ya,c,l=ho,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new El(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},t_=class extends e_{constructor(e,t=ro,n=301,r,i,a=ya,o=ya,s,c=ho){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},n_=class extends ru{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},r_=class e extends _p{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new X(c,3)),this.setAttribute(`normal`,new X(l,3)),this.setAttribute(`uv`,new X(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},i_=class e extends _p{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new K,g=new K;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new X(o,3)),this.setAttribute(`normal`,new X(s,3)),this.setAttribute(`uv`,new X(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},a_=class e extends _p{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new G;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new X(a,3)),this.setAttribute(`normal`,new X(o,3)),this.setAttribute(`uv`,new X(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},o_=class e extends _p{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new X(u,3)),this.setAttribute(`normal`,new X(d,3)),this.setAttribute(`uv`,new X(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},s_=class e extends _p{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new X(i,3)),this.setAttribute(`normal`,new X(i.slice(),3)),this.setAttribute(`uv`,new X(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new K,t=new K,n=new K,r=new K,o=new G,s=new G,c=new G;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},c_=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){H(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new G:new K);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new lu;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(W(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(W(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},l_=class extends c_{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new G){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},u_=class extends l_{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function d_(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var f_=new K,p_=new K,m_=new d_,h_=new d_,g_=new d_,__=class extends c_{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(p_.subVectors(r[0],r[1]).add(r[0]),c=p_);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(f_.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=f_),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),m_.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),h_.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),g_.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(m_.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),h_.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),g_.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(m_.calc(s),h_.calc(s),g_.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function v_(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function y_(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function b_(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var x_=class extends c_{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(b_(e,r.x,i.x,a.x,o.x),b_(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},S_=class extends c_{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(b_(e,r.x,i.x,a.x,o.x),b_(e,r.y,i.y,a.y,o.y),b_(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},C_=class extends c_{constructor(e=new G,t=new G){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},w_=class extends c_{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},T_=class extends c_{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(y_(e,r.x,i.x,a.x),y_(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},E_=class extends c_{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(y_(e,r.x,i.x,a.x),y_(e,r.y,i.y,a.y),y_(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},e1=Object.freeze({__proto__:null,ArcCurve:u_,CatmullRomCurve3:__,CubicBezierCurve:x_,CubicBezierCurve3:S_,EllipseCurve:l_,LineCurve:C_,LineCurve3:w_,QuadraticBezierCurve:T_,QuadraticBezierCurve3:E_,SplineCurve:class extends c_{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new G){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(v_(o,s.x,c.x,l.x,u.x),v_(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this}}}),t1=class e extends s_{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},n1=class e extends _p{constructor(e=[new G(0,-.5),new G(.5,0),new G(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=W(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new K,d=new G,f=new K,p=new K,m=new K,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new X(a,3)),this.setAttribute(`uv`,new X(o,2)),this.setAttribute(`normal`,new X(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},r1=class e extends _p{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new X(p,3)),this.setAttribute(`normal`,new X(m,3)),this.setAttribute(`uv`,new X(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},i1=class e extends _p{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new X(p,3)),this.setAttribute(`normal`,new X(m,3)),this.setAttribute(`uv`,new X(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},a1=class e extends _p{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new K,f=new K,p=new K;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new X(c,3)),this.setAttribute(`normal`,new X(l,3)),this.setAttribute(`uv`,new X(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},o1=class e extends _p{constructor(e=new E_(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new K,s=new K,c=new G,l=new K,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new X(u,3)),this.setAttribute(`normal`,new X(d,3)),this.setAttribute(`uv`,new X(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new e1[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function s1(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(l1(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(l1(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function c1(e){let t={};for(let n=0;n<e.length;n++){let r=s1(e[n]);for(let e in r)t[e]=r[e]}return t}function l1(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function u1(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function d1(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:J.workingColorSpace}var f1={clone:s1,merge:c1},p1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,h1=class extends em{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p1,this.fragmentShader=m1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=s1(e.uniforms),this.uniformsGroups=u1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new iu().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new lu().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},g1=class extends h1{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},_1=class extends em{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yu,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},v1=class extends em{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=dc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},y1=class extends em{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function b1(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function x1(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var S1=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},C1=class extends S1{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cc,endingEnd:cc}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case lc:i=e,o=2*t-n;break;case uc:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case lc:a=e,s=2*n-t;break;case uc:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},w1=class extends S1{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},T1=class extends S1{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},E1=class extends S1{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=n0(n,t,g,y,r);i[p]=e0(x,o,_,b,m)}return i}};function e0(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function t0(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function n0(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=e0(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=t0(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var r0=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=b1(t,this.TimeBufferType),this.values=b1(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:b1(e.times,Array),values:b1(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),x1(e.settings)&&(n.settings={inTangents:b1(e.settings.inTangents,Array),outTangents:b1(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new T1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new w1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new C1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new E1(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ic:t=this.InterpolantFactoryMethodDiscrete;break;case ac:t=this.InterpolantFactoryMethodLinear;break;case oc:t=this.InterpolantFactoryMethodSmooth;break;case sc:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ic;case this.InterpolantFactoryMethodLinear:return ac;case this.InterpolantFactoryMethodSmooth:return oc;case this.InterpolantFactoryMethodBezier:return sc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;x1(this.settings)&&(i0(this.settings.inTangents,e),i0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;x1(this.settings)&&(a0(this.settings.inTangents,e),a0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&bc(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===oc,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,x1(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function i0(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function a0(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}r0.prototype.ValueTypeName=``,r0.prototype.TimeBufferType=Float32Array,r0.prototype.ValueBufferType=Float32Array,r0.prototype.DefaultInterpolation=ac;var o0=class extends r0{constructor(e,t,n){super(e,t,n)}};o0.prototype.ValueTypeName=`bool`,o0.prototype.ValueBufferType=Array,o0.prototype.DefaultInterpolation=ic,o0.prototype.InterpolantFactoryMethodLinear=void 0,o0.prototype.InterpolantFactoryMethodSmooth=void 0;var s0=class extends r0{constructor(e,t,n,r){super(e,t,n,r)}};s0.prototype.ValueTypeName=`color`;var c0=class extends r0{constructor(e,t,n,r){super(e,t,n,r)}};c0.prototype.ValueTypeName=`number`;var l0=class extends S1{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hl.slerpFlat(i,0,a,c-o,a,c,s);return i}},u0=class extends r0{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new l0(this.times,this.values,this.getValueSize(),e)}};u0.prototype.ValueTypeName=`quaternion`,u0.prototype.InterpolantFactoryMethodSmooth=void 0;var d0=class extends r0{constructor(e,t,n){super(e,t,n)}};d0.prototype.ValueTypeName=`string`,d0.prototype.ValueBufferType=Array,d0.prototype.DefaultInterpolation=ic,d0.prototype.InterpolantFactoryMethodLinear=void 0,d0.prototype.InterpolantFactoryMethodSmooth=void 0;var f0=class extends r0{constructor(e,t,n,r){super(e,t,n,r)}};f0.prototype.ValueTypeName=`vector`;var p0={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(m0(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!m0(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function m0(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var h0=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},g0=class{constructor(e){this.manager=e===void 0?h0:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};g0.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var _0=new WeakMap,v0=class extends g0{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=p0.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=_0.get(a);e===void 0&&(e=[],_0.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=xc(`img`);function s(){l(),t&&t(this);let n=_0.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}_0.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),p0.remove(`image:${e}`);let n=_0.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}_0.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),p0.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},y0=class extends g0{constructor(e){super(e)}load(e,t,n,r){let i=new ru,a=new v0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},b0=class extends dd{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},x0=class extends b0{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(dd.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},S0=new lu,C0=new K,w0=new K,T0=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=Ta,this.map=null,this.mapPass=null,this.matrix=new lu,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ng,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new iu(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;C0.setFromMatrixPosition(e.matrixWorld),t.position.copy(C0),w0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(w0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){S0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(S0,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(S0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},E0=new K,ev=new hl,tv=new K,nv=class extends dd{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new lu,this.projectionMatrix=new lu,this.projectionMatrixInverse=new lu,this.coordinateSystem=vc,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(E0,ev,tv),tv.x===1&&tv.y===1&&tv.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(E0,ev,tv.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(E0,ev,tv),tv.x===1&&tv.y===1&&tv.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(E0,ev,tv.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},rv=new K,iv=new G,av=new G,ov=class extends nv{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ol*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(al*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ol*2*Math.atan(Math.tan(al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rv.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rv.x,rv.y).multiplyScalar(-e/rv.z),rv.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rv.x,rv.y).multiplyScalar(-e/rv.z)}getViewSize(e,t){return this.getViewBounds(e,iv,av),t.subVectors(av,iv)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(al*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sv=class extends T0{constructor(){super(new ov(90,1,.5,500)),this.isPointLightShadow=!0}},cv=class extends b0{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new sv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},lv=class extends nv{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uv=class extends T0{constructor(){super(new lv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dv=class extends b0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(dd.DEFAULT_UP),this.updateMatrix(),this.target=new dd,this.shadow=new uv}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},fv=-90,pv=1,mv=class extends dd{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ov(fv,pv,e,t);r.layers=this.layers,this.add(r);let i=new ov(fv,pv,e,t);i.layers=this.layers,this.add(i);let a=new ov(fv,pv,e,t);a.layers=this.layers,this.add(a);let o=new ov(fv,pv,e,t);o.layers=this.layers,this.add(o);let s=new ov(fv,pv,e,t);s.layers=this.layers,this.add(s);let c=new ov(fv,pv,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},hv=class extends ov{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},gv=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=_v.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function _v(){this._document.hidden===!1&&this.reset()}var vv=RegExp(`[\\[\\]\\.:\\/]`,`g`),yv=`[^\\[\\]\\.:\\/]`,bv=`((?:WC+[\\/:])*)`.replace(`WC`,yv),xv=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,yv),Sv=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,yv),Cv=RegExp(`^`+bv+`([^\\[\\]:\\/]+)?`+xv+Sv+`$`),wv=[`material`,`materials`,`bones`,`map`],Tv=[`__proto__`,`constructor`,`prototype`],Ev=class{constructor(e,t,n){let r=n||ey.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ey=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(vv,``)}static parseTrackName(e){let t=Cv.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);wv.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Tv.includes(r)||Tv.includes(n.objectIndex)||Tv.includes(i)||Tv.includes(a)){U(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){U(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ey.Composite=Ev,ey.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ey.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ey.prototype.GetterByBindingType=[ey.prototype._getValue_direct,ey.prototype._getValue_array,ey.prototype._getValue_arrayElement,ey.prototype._getValue_toArray],ey.prototype.SetterByBindingTypeAndVersioning=[[ey.prototype._setValue_direct,ey.prototype._setValue_direct_setNeedsUpdate,ey.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ey.prototype._setValue_array,ey.prototype._setValue_array_setNeedsUpdate,ey.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ey.prototype._setValue_arrayElement,ey.prototype._setValue_arrayElement_setNeedsUpdate,ey.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ey.prototype._setValue_fromArray,ey.prototype._setValue_fromArray_setNeedsUpdate,ey.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ty=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=W(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(W(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function ny(e,t,n,r){let i=ry(r);switch(n){case fo:return e*t;case _o:case vo:return e*t/i.components*i.byteLength;case yo:case bo:return e*t*2/i.components*i.byteLength;case po:return e*t*3/i.components*i.byteLength;case mo:case xo:return e*t*4/i.components*i.byteLength;case So:case Co:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case wo:case To:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case es:case ns:return Math.max(e,16)*Math.max(t,8)/4;case Eo:case ts:return Math.max(e,8)*Math.max(t,8)/2;case rs:case is:case os:case ss:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case as:case cs:case ls:case us:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ds:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case fs:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ps:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ms:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case hs:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case gs:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case _s:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case vs:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ys:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case bs:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case xs:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ss:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Cs:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ws:case Ts:case Es:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ec:case tc:return Math.ceil(e/4)*Math.ceil(t/4)*8;case nc:case rc:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ry(e){switch(e){case Ta:case Ea:return{byteLength:1,components:1};case to:case eo:case ao:return{byteLength:2,components:1};case oo:case so:return{byteLength:2,components:4};case ro:case no:case io:return{byteLength:4,components:1};case lo:case uo:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function iy(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ay(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},oy=class extends ou{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Tg(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new r_(5,5,5),i=new h1({name:`CubemapFromEquirect`,uniforms:s1(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ph(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Sa),new mv(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},sy=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new mv(1,10,null),this._boxMesh=new ph(new r_(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=dy(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uy(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dy(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uy(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cy(e,t,n){return new oy(e,{minFilter:wa,generateMipmaps:t,type:ao,colorSpace:pc,depthBuffer:n})}function ly(e,t,n){return new h1({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function uy(e){return ly(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function dy(e){return ly(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fy=256,py=256,my=512,hy=class{constructor(e){this._cubeMapGenerator=new sy(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ul(6/i),16),fy),o=Math.min(2*a,py),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=cy(a,!1,!1),n.texture.minFilter=Sa);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=gy());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ul(n),py),my);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cy(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function gy(){return ly(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Q={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},_y={basic:{uniforms:c1([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:c1([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:c1([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:c1([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:c1([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new Y(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:c1([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:c1([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:c1([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:c1([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:c1([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:c1([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:c1([Q.common,Q.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:c1([Q.lights,Q.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};_y.physical={uniforms:c1([_y.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var vy={r:0,b:0,g:0},yy=new lu,by=new q;by.set(-1,0,0,0,1,0,0,0,1);function xy(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new hy(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(vy,d1(e)),n.buffers.color.setClear(vy.r,vy.g,vy.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ph(new r_(1,1,1),new h1({name:`BackgroundCubeMaterial`,uniforms:s1(_y.backgroundCube.uniforms),vertexShader:_y.backgroundCube.vertexShader,fragmentShader:_y.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(yy.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(by),l.material.toneMapped=J.getTransfer(i.colorSpace)!==hc,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ph(new r1(2,2),new h1({name:`BackgroundMaterial`,uniforms:s1(_y.background.uniforms),vertexShader:_y.background.vertexShader,fragmentShader:_y.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=J.getTransfer(i.colorSpace)!==hc,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Sy(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function Cy(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function wy(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Ty(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Tp,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ey=256,e2=3,t2=20,n2=256,r2=16,i2=3,a2=new K,o2=new Y,s2=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sy(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=a2}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(o2));let h=new mv(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ey,ul(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ey:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=cy(e,!1,!1),n=Math.log2(e)-e2;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cy(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=c2(),this._integrationMaterial=l2());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/r2);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-i2)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(n2*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=u2());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function c2(){return ly(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${n2}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function l2(){return ly(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:r2}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function u2(){return ly(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${t2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function d2(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new oy(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new s2(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new s2(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function f2(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ec(`WebGLRenderer: `+e+` extension not supported.`),t}}}function p2(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?rp:np)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function m2(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function h2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function g2(e,t,n){let r=new WeakMap,i=new iu;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new su(h,p,m,u);g.type=io,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new G(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function _2(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var v2={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function y2(e,t,n,r,i,a){let o=new ou(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new _p;u.setAttribute(`position`,new X([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new X([0,2,0,0,2,0],2));let d=new g1({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ph(u,d),p=new lv(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ou(t,n,{type:ao,depthBuffer:!1,stencilBuffer:!1}),c=new ou(t,n,{type:ao,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new e_(t,n),a===!0&&(l.format=go,l.type=co)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},J.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=v2[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var b2=new ru,x2=new e_(1,1),S2=new t_(1),C2=new su,w2=new cu,T2=new Tg,E2=[],e4=[],t4=new Float32Array(16),n4=new Float32Array(9),r4=new Float32Array(4);function i4(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=E2[i];if(a===void 0&&(a=new Float32Array(i),E2[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function a4(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function o4(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function s4(e,t){let n=e4[t];n===void 0&&(n=new Int32Array(t),e4[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function c4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function l4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(a4(n,t))return;e.uniform2fv(this.addr,t),o4(n,t)}}function u4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(a4(n,t))return;e.uniform3fv(this.addr,t),o4(n,t)}}function d4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(a4(n,t))return;e.uniform4fv(this.addr,t),o4(n,t)}}function f4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(a4(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),o4(n,t)}else{if(a4(n,r))return;r4.set(r),e.uniformMatrix2fv(this.addr,!1,r4),o4(n,r)}}function p4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(a4(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),o4(n,t)}else{if(a4(n,r))return;n4.set(r),e.uniformMatrix3fv(this.addr,!1,n4),o4(n,r)}}function m4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(a4(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),o4(n,t)}else{if(a4(n,r))return;t4.set(r),e.uniformMatrix4fv(this.addr,!1,t4),o4(n,r)}}function h4(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function g4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(a4(n,t))return;e.uniform2iv(this.addr,t),o4(n,t)}}function _4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(a4(n,t))return;e.uniform3iv(this.addr,t),o4(n,t)}}function v4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(a4(n,t))return;e.uniform4iv(this.addr,t),o4(n,t)}}function y4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function b4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(a4(n,t))return;e.uniform2uiv(this.addr,t),o4(n,t)}}function x4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(a4(n,t))return;e.uniform3uiv(this.addr,t),o4(n,t)}}function S4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(a4(n,t))return;e.uniform4uiv(this.addr,t),o4(n,t)}}function C4(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function w4(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?C4(x2):b2,n.setTexture2D(t||a,i)}function T4(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||w2,i)}function E4(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?C4(S2):T2,n.setTextureCube(t||a,i)}function e3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||C2,i)}function t3(e){switch(e){case 5126:return c4;case 35664:return l4;case 35665:return u4;case 35666:return d4;case 35674:return f4;case 35675:return p4;case 35676:return m4;case 5124:case 35670:return h4;case 35667:case 35671:return g4;case 35668:case 35672:return _4;case 35669:case 35673:return v4;case 5125:return y4;case 36294:return b4;case 36295:return x4;case 36296:return S4;case 35678:case 36198:case 36298:case 36306:case 35682:return w4;case 35679:case 36299:case 36307:return T4;case 35680:case 36300:case 36308:case 36293:return E4;case 36289:case 36303:case 36311:case 36292:return e3}}function n3(e,t){e.uniform1fv(this.addr,t)}function r3(e,t){let n=i4(t,this.size,2);e.uniform2fv(this.addr,n)}function i3(e,t){let n=i4(t,this.size,3);e.uniform3fv(this.addr,n)}function a3(e,t){let n=i4(t,this.size,4);e.uniform4fv(this.addr,n)}function o3(e,t){let n=i4(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function s3(e,t){let n=i4(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function c3(e,t){let n=i4(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function l3(e,t){e.uniform1iv(this.addr,t)}function u3(e,t){e.uniform2iv(this.addr,t)}function d3(e,t){e.uniform3iv(this.addr,t)}function f3(e,t){e.uniform4iv(this.addr,t)}function p3(e,t){e.uniform1uiv(this.addr,t)}function m3(e,t){e.uniform2uiv(this.addr,t)}function h3(e,t){e.uniform3uiv(this.addr,t)}function g3(e,t){e.uniform4uiv(this.addr,t)}function _3(e,t,n){let r=this.cache,i=t.length,a=s4(n,i),o;a4(r,a)||(e.uniform1iv(this.addr,a),o4(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?C4(x2):b2;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function v3(e,t,n){let r=this.cache,i=t.length,a=s4(n,i);a4(r,a)||(e.uniform1iv(this.addr,a),o4(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||w2,a[e])}function y3(e,t,n){let r=this.cache,i=t.length,a=s4(n,i),o;a4(r,a)||(e.uniform1iv(this.addr,a),o4(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?C4(S2):T2;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function b3(e,t,n){let r=this.cache,i=t.length,a=s4(n,i);a4(r,a)||(e.uniform1iv(this.addr,a),o4(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||C2,a[e])}function x3(e){switch(e){case 5126:return n3;case 35664:return r3;case 35665:return i3;case 35666:return a3;case 35674:return o3;case 35675:return s3;case 35676:return c3;case 5124:case 35670:return l3;case 35667:case 35671:return u3;case 35668:case 35672:return d3;case 35669:case 35673:return f3;case 5125:return p3;case 36294:return m3;case 36295:return h3;case 36296:return g3;case 35678:case 36198:case 36298:case 36306:case 35682:return _3;case 35679:case 36299:case 36307:return v3;case 35680:case 36300:case 36308:case 36293:return y3;case 36289:case 36303:case 36311:case 36292:return b3}}var S3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=t3(t.type)}},C3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=x3(t.type)}},w3=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},T3=/(\w+)(\])?(\[|\.)?/g;function E3(e,t){e.seq.push(t),e.map[t.id]=t}function e6(e,t,n){let r=e.name,i=r.length;for(T3.lastIndex=0;;){let a=T3.exec(r),o=T3.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){E3(n,l===void 0?new S3(s,e,t):new C3(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new w3(s),E3(n,e)),n=e}}}var t6=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);e6(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function n6(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var r6=37297,i6=0;function a6(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var o6=new q;function s6(e){J._getMatrix(o6,J.workingColorSpace,e);let t=`mat3( ${o6.elements.map(e=>e.toFixed(4))} )`;switch(J.getTransfer(e)){case mc:return[t,`LinearTransferOETF`];case hc:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function c6(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+a6(e.getShaderSource(t),r)}return i}var l6={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},u6=new K;function d6(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function f6(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function p6(e){return e!==``}function m6(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function h6(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g6=/^[ \t]*#include +<([\w\d./]+)>/gm;function _6(e){return e.replace(g6,v6)}function v6(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return _6(n)}var y6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b6(e){return e.replace(y6,x6)}function x6(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function S6(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var C6={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},w6={302:`ENVMAP_MODE_REFRACTION`},T6={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function E6(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return C6[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:w6[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:T6[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(p6).join(`
`),p=d6(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(p6).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(p6).join(`
`)).length>0&&(g+=`
`)):(h=[S6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(p6).join(`
`),g=[S6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=l6[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,function(e,t){let n=s6(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(J.getLuminanceCoefficients(u6),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${u6.x.toFixed(4)}, ${u6.y.toFixed(4)}, ${u6.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(p6).join(`
`)),o=_6(o),o=m6(o,n),o=h6(o,n),s=_6(s),s=m6(s,n),s=h6(s,n),o=b6(o),s=b6(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=n6(i,i.VERTEX_SHADER,v),x=n6(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=c6(i,b,`vertex`),n=c6(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new t6(i,m),w=f6(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,r6)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=i6++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var eb=0,tb=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nb(e),t.set(e,n)),n}},nb=class{constructor(e){this.id=eb++,this.code=e,this.usedTimes=0}};function rb(e,t,n,r,i,a){let o=new bu,s=new tb,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=_y[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,I=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,L=fe&&!!i.diffuseRoughnessMap,Se=he&&!!i.iridescenceMap,Ce=he&&!!i.iridescenceThicknessMap,we=ge&&!!i.sheenColorMap,R=ge&&!!i.sheenRoughnessMap,Te=!!i.specularMap,z=!!i.specularColorMap,B=!!i.specularIntensityMap,Ee=_e&&!!i.transmissionMap,et=_e&&!!i.thicknessMap,tt=!!i.gradientMap,nt=!!i.alphaMap,rt=i.alphaTest>0,it=!!i.alphaHash,at=!!i.extensions,ot=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ot=e.toneMapping);let st=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ct={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:J.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?st.length-1:null,envMapSize:re?st[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:F,displacementMap:I,emissiveMap:se,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:L,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:ge,sheenColorMap:we,sheenRoughnessMap:R,specularMap:Te,specularColorMap:z,specularIntensityMap:B,transmission:_e,transmissionMap:Ee,thicknessMap:et,gradientMap:tt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:nt,alphaTest:rt,alphaHash:it,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:I&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:L&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:R&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:z&&p(i.specularColorMap.channel),specularIntensityMapUv:B&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:et&&p(i.thicknessMap.channel),alphaMapUv:nt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||nt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&J.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&J.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=_y[t];n=f1.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new E6(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ib(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ab(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ob(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sb(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ab),r.length>1&&r.sort(t||ob),i.length>1&&i.sort(t||ob)}}}function cb(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new sb,e.set(t,[i])):n>=r.length?(i=new sb,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function lb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new Y};break;case`SpotLight`:n={position:new K,direction:new K,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function ub(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var db=0;function fb(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function pb(e){let t=new lb,n=ub(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new lu,o=new lu;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(fb);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=db++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function mb(e){let t=new pb(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function hb(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new mb(e),t.set(n,[a])):r>=i.length?(a=new mb(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var gb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_b=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,vb=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],yb=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],bb=new lu,xb=new K,Sb=new K;function Cb(e,t,n){let r=new ng,i=new G,a=new G,o=new iu,s=new v1,c=new y1,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new h1({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:gb,fragmentShader:_b}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new _p;m.setAttribute(`position`,new tp(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ph(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ou(i.x,i.y,{format:yo,type:ao,minFilter:Sa,magFilter:Sa,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new e_(i.x,i.y,io),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ho,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ya,d.map.depthTexture.magFilter=ya}else l.isPointLight?(d.map=new oy(i.x),d.map.depthTexture=new t_(i.x,ro)):(d.map=new ou(i.x,i.y),d.map.depthTexture=new e_(i.x,i.y,ro)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ho,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Sa,d.map.depthTexture.magFilter=Sa):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ya,d.map.depthTexture.magFilter=ya);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),xb.setFromMatrixPosition(l.matrixWorld),e.position.copy(xb),Sb.copy(e.position),Sb.add(vb[t]),e.up.copy(yb[t]),e.lookAt(Sb),e.updateMatrixWorld(),n.makeTranslation(-xb.x,-xb.y,-xb.z),bb.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(bb,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ou(i.x,i.y,{format:yo,type:ao}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function wb(e,t){let n=new function(){let t=!1,n=new iu,r=null,i=new iu(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tl[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new iu().fromArray(P),re=new iu().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),oe(e.CULL_FACE),ce(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function F(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let I={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};I[103]=e.MIN,I[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(F(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(I[n],I[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?F(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):F(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:F,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?F(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):F(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Tb(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new G,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):xc(`canvas`)}function v(e,t,n){let r=1,i=ve(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?mc:J.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let N=0;function P(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function te(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ne(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let re={[ga]:e.REPEAT,[_a]:e.CLAMP_TO_EDGE,[va]:e.MIRRORED_REPEAT},ie={[ya]:e.NEAREST,[ba]:e.NEAREST_MIPMAP_NEAREST,[xa]:e.NEAREST_MIPMAP_LINEAR,[Sa]:e.LINEAR,[Ca]:e.LINEAR_MIPMAP_NEAREST,[wa]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function oe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Ec(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=ya,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ba:ya),e.texParameteri(n,e.TEXTURE_WRAP_S,re[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function F(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=P(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function I(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=I(n.start,r.width,4),c=I(t.start,r.width,4);n.start<=i+1&&a===c&&I(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=F(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=J.getPrimaries(J.workingColorSpace),r=o.colorSpace===``?null:J.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=_e(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);oe(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===go,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&se(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=ny(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=ny(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ve(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ve(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function le(t,o,s){if(o.image.length!==6)return;let c=F(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=J.getPrimaries(J.workingColorSpace),r=o.colorSpace===``?null:J.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=_e(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(oe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===go,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ve(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,he(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ne(i.depthTexture,0):te(i.depthTexture,0);let u=c.__webglTexture,d=he(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(i.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(J.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=N;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=te,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ne,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ge(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),de(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),oe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),oe(c,a),ue(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),oe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Eb(e,t){return{convert:function(n,r=``){let i,a=J.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var e8=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t8=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,n8=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new n_(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new h1({vertexShader:e8,fragmentShader:t8,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ph(new r1(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},r8=class extends nl{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new n8,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new G,C=null,w=null,T=new ov;T.viewport=new iu;let E=new ov;E.viewport=new iu;let D=[T,E],O=new hv,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new md,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new md,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new md,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?go:ho,a=_.stencil?co:ro);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ou(d.textureWidth,d.textureHeight,{format:mo,type:Ta,depthTexture:new e_(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ou(f.framebufferWidth,f.framebufferHeight,{format:mo,type:Ta,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;N(O,i);for(let e=0;e<a.length;e++)N(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),P(e,O,i)};function P(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ol*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,ne=new iy;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new ov,o.layers.enable(n),o.viewport=new iu,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new n_,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},i8=new lu,a8=new q;a8.set(-1,0,0,0,1,0,0,0,1);function o8(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(i8.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(a8),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,d1(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function s8(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var c8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),l8=null;function u8(){return l8===null&&(l8=new gh(c8,16,16,yo,ao),l8.name=`DFG_LUT`,l8.minFilter=Sa,l8.magFilter=Sa,l8.wrapS=_a,l8.wrapT=_a,l8.generateMipmaps=!1,l8.needsUpdate=!0),l8}var d8=class{constructor(e={}){let{canvas:t=Sc(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ta}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([xo,bo,vo]),g=new Set([Ta,ro,to,co,oo,so]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=fc;let j=0,ee=0,M=null,N=-1,P=null,te=new iu,ne=new iu,re=null,ie=new Y(0),ae=0,oe=t.width,F=t.height,I=1,se=null,ce=null,le=new iu(0,0,oe,F),ue=new iu(0,0,oe,F),de=!1,fe=new ng,pe=new ig,me=!1,he=!1,ge=new lu,_e=new K,ve=new iu,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function xe(){return M===null?I:1}let L=n;function Se(e,n){return t.getContext(e,n)}let Ce,we,R,Te,z,B,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,vt,!1),t.addEventListener(`webglcontextrestored`,yt,!1),t.addEventListener(`webglcontextcreationerror`,bt,!1),L===null){let t=`webgl2`;if((L=Se(t,e))===null)throw Se(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}gt()}catch(e){throw t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,yt,!1),t.removeEventListener(`webglcontextcreationerror`,bt,!1),U(`WebGLRenderer: `+e.message),e}function gt(){Ce=new f2(L),Ce.init(),pt=new Eb(L,Ce),we=new wy(L,Ce,e,pt),R=new wb(L,Ce),we.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),A=L.createFramebuffer(),Te=new h2(L),z=new ib,B=new Tb(L,Ce,R,z,we,pt,Te),Ee=new d2(T),et=new ay(L),mt=new Sy(L,et),tt=new p2(L,et,Te,mt),nt=new _2(L,tt,et,mt,Te),ut=new g2(L,we,B),st=new Ty(z),rt=new rb(T,Ee,Ce,we,mt,st),it=new o8(T,z),at=new cb,ot=new hb(Ce),lt=new xy(T,Ee,R,nt,p,s),ct=new Cb(T,nt,we),ht=new s8(L,Te,we,R),dt=new Cy(L,Ce,Te),ft=new m2(L,Ce,Te),Te.programs=rt.programs,T.capabilities=we,T.extensions=Ce,T.properties=z,T.renderLists=at,T.shadowMap=ct,T.state=R,T.info=Te}m!==1009&&(w=new y2(m,t.width,t.height,o,r,i));let _t=new r8(T,L);this.xr=_t,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(e){e!==void 0&&e!==I&&(I=e,this.setSize(oe,F,!1))},this.getSize=function(e){return e.set(oe,F)},this.setSize=function(e,n,r=!0){_t.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,F=n,t.width=Math.floor(e*I),t.height=Math.floor(n*I),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*I,F*I).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,F=n,I=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),R.viewport(te.copy(le).multiplyScalar(xe()).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),R.scissor(ne.copy(ue).multiplyScalar(xe()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){R.setScissorTest(de=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=lt.getClearColor(),r=lt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,yt,!1),t.removeEventListener(`webglcontextcreationerror`,bt,!1),w!==null&&w.dispose(),lt.dispose(),at.dispose(),ot.dispose(),B.dispose(),z.dispose(),Ee.dispose(),nt.dispose(),tt.dispose(),mt.dispose(),ht.dispose(),rt.dispose(),_t.dispose(),_t.removeEventListener(`sessionstart`,wt),_t.removeEventListener(`sessionend`,Tt),Et.stop()};function vt(e){e.preventDefault(),wc(`WebGLRenderer: Context Lost.`),E=!0}function yt(){wc(`WebGLRenderer: Context Restored.`),E=!1;let e=Te.autoReset,t=ct.enabled,n=ct.autoUpdate,r=ct.needsUpdate,i=ct.type;gt(),Te.autoReset=e,ct.enabled=t,ct.autoUpdate=n,ct.needsUpdate=r,ct.type=i}function bt(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function xt(e){let t=e.target;t.removeEventListener(`dispose`,xt),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){rt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&rt.releaseShaderCache(e)})(e),z.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ye);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=dn(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=tt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;mt.setup(i,r,s,n,c);let h,g=dt;if(c!==null&&(h=et.get(c),(g=ft).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*xe()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*xe()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Ce.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?et.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function St(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),me===!0&&st.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,sn(e,t,r),e.side=0,e.needsUpdate=!0,sn(e,t,r),e.side=2):sn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ot.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),he=this.localClippingEnabled,(me=st.init(this.clippingPlanes,he))===!0&&st.setGlobalState(this.clippingPlanes,t),D!==null&&ct.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];St(o,n,t,e),r.add(o)}else St(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ce.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ct=null;function wt(){Et.stop()}function Tt(){Et.start()}let Et=new iy;Et.setAnimationLoop(function(e){Ct&&Ct(e)}),typeof self<`u`&&Et.setContext(self),this.setAnimationLoop=function(e){Ct=e,_t.setAnimationLoop(e),e===null?Et.stop():Et.start()},_t.addEventListener(`sessionstart`,wt),_t.addEventListener(`sessionend`,Tt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=_t.enabled===!0&&_t.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(t),t=_t.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=ot.get(e,C.length),x.init(t),x.state.textureUnits=B.getTextureUnits(),C.push(x),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):fe.setFromProjectionMatrix(ge,vc,t.reversedDepth),he=this.localClippingEnabled,me=st.init(this.clippingPlanes,he),b=at.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&en(e,t,-1/0,T.sortObjects)}en(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(se,ce),(be=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1)&&lt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),me===!0&&st.beginShadows();let i=x.state.shadowsArray;if(ct.render(i,e,t),me===!0&&st.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)nn(n,r,e,i[t]);be&&lt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];tn(b,e,n,n.viewport)}}else r.length>0&&nn(n,r,e,t),be&&lt.render(e),tn(b,e,t)}M!==null&&ee===0&&(B.updateMultisampleRenderTarget(M),B.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),mt.resetDefaultState(),N=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],B.setTextureUnits(x.state.textureUnits),me===!0&&st.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function en(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ve.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let i=nt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ve.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=nt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ve.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ve.copy(e.boundingSphere.center)),ve.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ve.z,s,t)}}else a.visible&&b.push(e,i,a,n,ve.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)en(i[e],t,n,r)}function tn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),me===!0&&st.setGlobalState(T.clippingPlanes,n),r&&R.viewport(te.copy(r)),i.length>0&&rn(i,t,n),a.length>0&&rn(a,t,n),o.length>0&&rn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function nn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ce.has(`EXT_color_buffer_half_float`)||Ce.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ou(1,1,{generateMipmaps:!0,type:e?ao:Ta,minFilter:wa,samples:Math.max(4,we.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:J.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),be&&lt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),me===!0&&st.setGlobalState(T.clippingPlanes,r),rn(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),Ce.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,an(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function rn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&an(o,t,n,s,l,c)}}function an(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function on(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function sn(e,t,n){t.isScene!==!0&&(t=ye);let r=z.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=rt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=rt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ee.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,xt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return un(e,s),d}else s.uniforms=rt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=rt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=st.uniform),un(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=on(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function cn(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ln(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=t6.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function un(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function dn(e,t,n,r,i){t.isScene!==!0&&(t=ye),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:J.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ee.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),b=x.state.lights;if(me===!0&&(he===!0||e!==P)){let t=e===P&&r.id===N;st.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==st.numPlanes||v.numIntersection!==st.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===on(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?cn(r,t,i,s,h):sn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(R.useProgram(w.program)&&(k=O=E=!0),r.id!==N&&(N=r.id,O=!0),E||P!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,_e.setFromMatrixPosition(e.matrixWorld)),we.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,b.state.sunShadowMap,B),b.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,B),b.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,b.state.spotShadowMap,B),b.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,b.state.pointShadowMap,B)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,B),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,B),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,B));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ut.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=u8()),O){if(A.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&fn(j,k),a&&r.fog===!0&&it.refreshFogUniforms(j,a),it.refreshMaterialUniforms(j,r,I,F,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}t6.upload(L,ln(v),j,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(t6.upload(L,ln(v),j,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ht.update(n,w),ht.bind(n,w)}}return w}function fn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,R.viewport(te),R.scissor(ne),R.setScissorTest(re),N=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else te.copy(le).multiplyScalar(I).round(),ne.copy(ue).multiplyScalar(I).round(),re=de;if(n!==0&&(r=O),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(te),R.scissor(ne),R.setScissorTest(re),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}N=-1};function pn(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=we.textureFormatReadable(e.format),t.__typeReadable=we.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=pn(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,pt.convert(c),pt.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=pn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,pt.convert(u),pt.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await el(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=pt.convert(t.format),_=pt.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,k),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,R.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=J._getDrawingBufferColorSpace(e),t.unpackColorSpace=J._getUnpackColorSpace()}};function f8(e){let t=typeof e==`number`?e>>>0:[...e].reduce((e,t)=>Math.imul(e^t.charCodeAt(0),16777619),0x811c9dc5)>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var p8=(e,t,n)=>t+(n-t)*e();function m8(e=256){let t=f8(`grain`),n=new Uint8Array(e*e*4),r=n=>{let r=Float32Array.from({length:n*n},()=>t());return(t,i)=>{let a=t/e*n,o=i/e*n,s=Math.floor(a),c=Math.floor(o),l=e=>e*e*(3-2*e),u=l(a-s),d=l(o-c),f=(e,t)=>r[t%n*n+e%n];return(f(s,c)*(1-u)+f(s+1,c)*u)*(1-d)+(f(s,c+1)*(1-u)+f(s+1,c+1)*u)*d}},i=[4,8,16,32,64].map(r),a=[32,64,128].map(r),o=Array.from({length:144},()=>[t(),t()]);for(let t=0;t<e;t++)for(let r=0;r<e;r++){let s=(t*e+r)*4,c=0,l=.5;for(let e of i)c+=e(r,t)*l,l/=2;let u=0;l=.5;for(let e of a)u+=e(r,t)*l,l*=.7;let d=r/e*12,f=t/e*12,p=Math.floor(d),m=Math.floor(f),h=9,g=9;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let n=o[(m+e+12)%12*12+(p+t+12)%12],r=Math.hypot(p+t+n[0]-d,m+e+n[1]-f);r<h?(g=h,h=r):r<g&&(g=r)}n[s]=Math.min(255,Math.max(0,((c-.48)*1.9+.5)*255)),n[s+1]=Math.min(255,u/1.095*255),n[s+2]=Math.min(255,(g-h)*300),n[s+3]=255}let s=new gh(n,e,e);return s.wrapS=s.wrapT=ga,s.magFilter=Sa,s.minFilter=wa,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}var h8=()=>({value:new K}),g8={uSun:h8(),uHorizon:h8(),uZenith:h8(),uGlow:h8(),uHaze:{value:6e-5},uFall:{value:.0012},uBase:{value:0},uClouds:{value:.35},uTime:{value:0},uNoise:{value:null}},_8=()=>g8.uNoise.value??=m8(),v8=`
uniform vec3 uSun, uHorizon, uZenith, uGlow; uniform float uHaze, uFall, uBase, uClouds, uTime; uniform sampler2D uNoise;
vec3 airColour(vec3 d) {
  float h = max(d.y, 0.0), s = max(dot(d, uSun), 0.0);
  float low = exp(-h * 5.5), side = dot(normalize(d.xz + 1e-5), normalize(uSun.xz + 1e-5)) * .5 + .5;
  vec3 c = mix(uZenith, uHorizon, exp(-h * 3.2));
  c += uGlow * (low * (.08 + .5 * side * side * side) + .34 * pow(s, 9.0) + .5 * pow(s, 90.0)) * .62;
  return c;
}`;function y8(e,{grain:t,sway:n=0}={}){if(e.userData.dressed||e.isShaderMaterial)return e;e.userData.dressed=!0,_8();let r=t&&{contrast:.35,size:3,bump:.02,growth:`#7d8258`,grown:0,streaks:0,beds:0,...t},i=r?{uG:{value:new iu(r.contrast,1/r.size,r.bump,r.grown)},uGrowth:{value:new Y(r.growth)},uH:{value:new G(r.streaks,r.beds)}}:{},a=e.onBeforeCompile;return e.onBeforeCompile=(t,o)=>{a.call(e,t,o),Object.assign(t.uniforms,g8,i),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWorld; varying vec3 vWorldN; uniform float uTime;`).replace(`#include <project_vertex>`,`
vec4 wPos = vec4(transformed, 1.0); vec3 wN = normal;
#ifdef USE_INSTANCING
  wPos = instanceMatrix * wPos; wN = mat3(instanceMatrix) * wN;
#endif
wPos = modelMatrix * wPos; ${n?`wPos.xz += ${n.toFixed(3)} * max(position.y, 0.0) * vec2(sin(uTime * 1.7 + wPos.x * .21 + wPos.z * .13), cos(uTime * 1.3 + wPos.z * .17)) * .12;`:``}
vWorld = wPos.xyz; vWorldN = mat3(modelMatrix) * wN + vec3(0.0, 1e-5, 0.0);
vec4 mvPosition = viewMatrix * wPos; gl_Position = projectionMatrix * mvPosition;`);let s=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWorld; varying vec3 vWorldN; ${v8}
${r?`uniform vec4 uG; uniform vec3 uGrowth; uniform vec2 uH;
vec3 grainAt(vec3 p) { vec3 w = pow(abs(normalize(vWorldN)), vec3(4.0)) + 1e-5; w /= w.x + w.y + w.z; return texture2D(uNoise, p.zy).rgb * w.x + texture2D(uNoise, p.xz).rgb * w.y + texture2D(uNoise, p.xy).rgb * w.z; }`:``}`);r&&(s=s.replace(`#include <color_fragment>`,`#include <color_fragment>
vec3 gA = grainAt(vWorld * uG.y * .25), gB = grainAt(vWorld * uG.y * 1.9 + .37); float gFar = 1.0 / (1.0 + length(vWorld - cameraPosition) * .012);
float gLum = 1.0 + uG.x * ((gA.r - .5) * 1.5 + (gB.g - .5) * 1.3 * gFar);
gLum *= 1.0 - uH.x * smoothstep(.5, .9, texture2D(uNoise, vec2((vWorld.x + vWorld.z) * .19, vWorld.y * .012)).r) * .75 * (1.0 - abs(vWorldN.y));
gLum *= 1.0 - uH.y * (.5 - texture2D(uNoise, vec2(vWorld.x * .003, vWorld.y * uG.y * .5)).r) * .9;
diffuseColor.rgb *= max(gLum, .08);
float gGrow = smoothstep(.62, .78, gA.r * .75 + gB.g * .35 + uG.w * .45 - .2 + vWorldN.y * .1) * min(uG.w * 1.6, 1.0);
diffuseColor.rgb = mix(diffuseColor.rgb, uGrowth * (.6 + .8 * gB.g), gGrow);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
{ float gH = (gB.r * .55 + gB.g * .6 + gB.b * .12) * uG.z * (1.0 + .6 * uH.y); vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1);
  vec3 gr = sign(det) * (dFdx(gH) * r1 + dFdy(gH) * r2); vec3 gn = abs(det) * normal - gr * smoothstep(.02, .2, gFar); float gl2 = dot(gn, gn); if (gl2 > 1e-16) normal = gn / sqrt(gl2); }`)),s=s.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
{ vec2 cs = vWorld.xz + uSun.xz / max(uSun.y, .15) * 900.0; float cloud = texture2D(uNoise, cs * .00009 + uTime * .00035).r * .7 + texture2D(uNoise, cs * .00031 + uTime * .0005).r * .3;
  reflectedLight.directDiffuse *= 1.0 - .62 * smoothstep(.62 - uClouds * .4, .8 - uClouds * .3, cloud) * min(uClouds * 2.0, 1.0); }`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
{ vec3 v = vWorld - cameraPosition; float d = length(v); v /= max(d, 1e-4); float c = v.y * uFall;
  float a = uHaze * exp(-max(cameraPosition.y - uBase, 0.0) * uFall) * (abs(c) > 1e-6 ? (1.0 - exp(-d * c)) / c : d);
  gl_FragColor.rgb = min(mix(gl_FragColor.rgb, airColour(vec3(v.x, max(v.y, 0.0), v.z)), clamp(1.0 - exp(-a), 0.0, 1.0)), vec3(60.0)); }`),t.fragmentShader=s},e.customProgramCacheKey=()=>`dress${+!!r}${n}`,e}function b8({colour:e=`#a39a88`,rough:t=.93,...n}={}){return y8(new _1({color:e,roughness:t,vertexColors:!0}),{grain:n})}function x8(e){e.traverse(e=>{let t=e.material;if(t&&!e.isPoints&&!e.isLine&&!e.isSprite)for(let e of Array.isArray(t)?t:[t])e.userData.plain||y8(e)})}var S8=(e,t,n)=>e.min+e.data[si(n,0,e.n-1)*e.n+si(t,0,e.n-1)]*e.step;function C8(e,t,n){let r=si((t/e.size+.5)*(e.n-1),0,e.n-1.001),i=si((n/e.size+.5)*(e.n-1),0,e.n-1.001),a=Math.floor(r),o=Math.floor(i),s=(e,t,n,r,i)=>t+.5*i*(n-e+i*(2*e-5*t+4*n-r+i*(3*(t-n)+r-e)));return s(...[-1,0,1,2].map(t=>s(S8(e,a-1,o+t),S8(e,a,o+t),S8(e,a+1,o+t),S8(e,a+2,o+t),r-a)),i-o)}function w8(e,t,n){let r=t-e.x,i=n-e.z;if(e.r!==void 0)return Math.max(0,Math.hypot(r,i)-e.r);let a=(e.turn??0)*Math.PI/180,o=r*Math.cos(a)+i*Math.sin(a),s=-r*Math.sin(a)+i*Math.cos(a);return Math.hypot(Math.max(0,Math.abs(o)-(e.w??0)/2),Math.max(0,Math.abs(s)-(e.d??0)/2))}function T8(e,t,n,r){for(let i of r){let r=i.soft??8,a=w8(i,t,n);a<r&&(e=ci(i.y,e,li(0,1,a/r)))}return e}function E8(e,t,n,r,i=0){let[a,o,s,c]=t,l=[];for(let t=o;t<c;t+=n)for(let o=a;o<s;o+=n){let a=[e(o,t),e(o+n,t),e(o+n,t+n),e(o,t+n)];if(a.some(e=>e===null))continue;let s=a,c=Math.min(...s),u=Math.max(...s),d=[[o,t],[o+n,t],[o+n,t+n],[o,t+n]];for(let e=Math.ceil((c-i)/r);i+e*r<u;e++){let t=i+e*r,n=[];for(let e=0;e<4;e++){let r=s[e],i=s[(e+1)%4];if(r<t!=i<t){let a=(t-r)/(i-r),o=d[e],s=d[(e+1)%4];n.push([o[0]+(s[0]-o[0])*a,o[1]+(s[1]-o[1])*a])}}if(n.length!==2)continue;let[a,o]=n,c=s[1]+s[2]-s[0]-s[3],u=s[2]+s[3]-s[0]-s[1],f=o[0]-a[0],p=o[1]-a[1],m=-p,h=f;m*c+h*u>0&&(m=-m,h=-h),l.push({x:(a[0]+o[0])/2,z:(a[1]+o[1])/2,length:Math.hypot(f,p),turn:-Math.atan2(m,h)*180/Math.PI,level:t})}}return l}var ex=class e{info;near;far;pics;group=new fd;levels=[];shape;constructor(e,t,n,r){this.info=e,this.near=t,this.far=n,this.pics=r}static async load(t){let n=`data/places/${t}`,r=await(await fetch(`${n}/ground.json`)).json(),i=async e=>({...r[e],data:new Uint16Array(await(await fetch(`${n}/${e}.bin`)).arrayBuffer())}),a=async e=>{let t=await new y0().loadAsync(`${n}/${e}.jpg`);return t.colorSpace=fc,t.anisotropy=8,t},[o,s,c,l]=await Promise.all([i(`near`),i(`far`),a(`near`),a(`far`)]);return new e(r,o,s,[c,l])}raw(e,t){let n=this.near.size/2,r=Math.max(Math.abs(e),Math.abs(t)),i=C8(r<n?this.near:this.far,e,t),a=r<n&&r>n-200?(r-n+200)/200:0;return(a?i*(1-a)+C8(this.far,e,t)*a:i)-this.info.elevation}height(e,t){let n=T8(this.raw(e,t),e,t,this.levels);return this.shape?this.shape(e,t,n):n}build(e,t){this.levels=e.levels??[],this.shape=e.shape;let n=e.core??800,r=t.tier===`low`?160:256,i=null;if(e.paint){let n=Math.min(e.paint.px??2048,t.tier===`low`?1024:4096),r=document.createElement(`canvas`);r.width=r.height=n;let a=n/e.paint.size;e.paint.draw(r.getContext(`2d`),(e,t)=>[n/2+e*a,n/2+t*a],a),i=new Eg(r),i.colorSpace=fc,i.anisotropy=8}let a=t=>this.skin(t,e,i),o=a(this.pics[0]),s=a(this.pics[1]);this.group.add(this.sheet(n,r,0,o),this.sheet(this.near.size,t.tier===`low`?128:256,n,o),this.sheet(this.far.size,t.tier===`low`?192:384,this.near.size,s))}sheet(e,t,n,r){let i=t+1,a=e/t,o=new Float32Array(i*i*3),s=new Float32Array(i*i*3),c=new Float32Array(i*i*2),l=new Float32Array((i+2)*(i+2)),u=(e,t)=>{let r=Math.max(Math.abs(e),Math.abs(t));return n&&r<n/2?Math.min(a*.6,(n/2-r)*.5):0};for(let t=-1;t<=i;t++)for(let n=-1;n<=i;n++)l[(t+1)*(i+2)+n+1]=this.height(-e/2+n*a,-e/2+t*a);let d=(e,t)=>l[(t+1)*(i+2)+e+1],f=e>this.near.size?this.far.size:this.near.size;for(let t=0;t<i;t++)for(let n=0;n<i;n++){let r=t*i+n,l=-e/2+n*a,p=-e/2+t*a,m=(d(n+1,t)-d(n-1,t))/(2*a),h=(d(n,t+1)-d(n,t-1))/(2*a),g=Math.hypot(m,1,h);o.set([l,d(n,t)-u(l,p),p],r*3),s.set([-m/g,1/g,-h/g],r*3),c.set([l/f+.5,.5-p/f],r*2)}let p=[],m=(t,r)=>{let i=-e/2+t*a,o=-e/2+r*a;return n&&Math.max(Math.abs(i),Math.abs(i+a),Math.abs(o),Math.abs(o+a))<n/2-a*.5};for(let e=0;e<t;e++)for(let n=0;n<t;n++){if(m(n,e))continue;let t=e*i+n,r=t+1,a=t+i,o=a+1;(n+e)%2?p.push(t,a,r,r,a,o):p.push(t,a,o,t,o,r)}let h=new _p;h.setAttribute(`position`,new tp(o,3)),h.setAttribute(`normal`,new tp(s,3)),h.setAttribute(`uv`,new tp(c,2)),h.setIndex(p);let g=new ph(h,r);return g.receiveShadow=!0,g.castShadow=e<this.near.size,g.name=`ground`,g}skin(e,t,n){let r=new _1({map:e,roughness:1}),[i,a]=t.near??[`#6d6a45`,`#8a7a55`];y8(r);let o={uA:{value:new Y(i)},uB:{value:new Y(a)},uR:{value:new Y(t.rock??`#7b7468`)},uK:{value:new K(t.gain??1.7,t.cover??.6,1/(t.paint?.size??1))},uPaint:{value:n}},s=r.onBeforeCompile;return r.onBeforeCompile=(e,t)=>{s.call(r,e,t),Object.assign(e.uniforms,o),e.fragmentShader=e.fragmentShader.replace(v8,`${v8} uniform vec3 uA, uB, uR, uK; ${n?`uniform sampler2D uPaint;`:``}`).replace(`#include <color_fragment>`,`
{ float d = length(vWorld - cameraPosition), close = uK.y / (1.0 + d * d * 1.6e-6); vec2 p = vWorld.xz;
  float n1 = texture2D(uNoise, p * .0043).r, n2 = texture2D(uNoise, p * .031 + .4).r, n3 = texture2D(uNoise, p * .23).g, n4 = texture2D(uNoise, p * 1.7).g;
  float fine = 1.0 / (1.0 + d * .02), mid = 1.0 / (1.0 + d * .0025);
  vec3 sat = pow(max(diffuseColor.rgb, 0.0), vec3(.82)) * uK.x * .72; float slope = 1.0 - clamp(vWorldN.y, 0.0, 1.0);
  vec3 own = mix(uA, uB, smoothstep(.3, .7, n1 * .5 + n2 * .5)); own = mix(own, uR, smoothstep(.22, .42, slope + (n2 - .5) * .18));
  vec3 c = mix(sat, own * (.62 + 1.3 * min(dot(sat, vec3(.33)), .6)), close);
  c *= 1.0 + (n2 - .5) * .55 * mid + (n3 - .5) * .7 * mid + (n4 - .5) * .75 * fine;
  ${n?`vec2 q = p * uK.z + .5; if (q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1.) { vec4 t = texture2D(uPaint, vec2(q.x, 1. - q.y)); c = mix(c, t.rgb * (1.0 + (n3 - .5) * .5 * mid + (n4 - .5) * .6 * fine), t.a); }`:``}
  diffuseColor.rgb = max(c, 0.0); }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
{ float d = length(vWorld - cameraPosition); vec2 p = vWorld.xz, g = vec2(0.0); float e = .5 / 64.0;
  float far = smoothstep(80.0, 700.0, d) * smoothstep(.06, .3, 1.0 - vWorldN.y) * (1.0 - smoothstep(6000.0, 20000.0, d)), mid = 1.0 - smoothstep(200.0, 1600.0, d), near = 1.0 - smoothstep(15.0, 120.0, d);
  if (far > .01) { vec2 q = p * .0061; float h0 = texture2D(uNoise, q).r; g += far * .55 * vec2(texture2D(uNoise, q + vec2(e, 0.)).r - h0, texture2D(uNoise, q + vec2(0., e)).r - h0) / e * .16; }
  if (mid > .01) { vec2 q = p * .031; float h0 = texture2D(uNoise, q).r; g += mid * .03 * vec2(texture2D(uNoise, q + vec2(e, 0.)).r - h0, texture2D(uNoise, q + vec2(0., e)).r - h0) / e; }
  if (near > .01) { vec2 q = p * .31; float h0 = texture2D(uNoise, q).g; g += near * .02 * vec2(texture2D(uNoise, q + vec2(e, 0.)).g - h0, texture2D(uNoise, q + vec2(0., e)).g - h0) / e; }
  normal = normalize(normal - (viewMatrix * vec4(g.x, 0.0, g.y, 0.0)).xyz); }`)},r.customProgramCacheKey=()=>`ground${+!!n}`,r}},tx=class{camera=new ov(50,1,.15,6e4);focus=new K;floor=()=>-1/0;reach=2500;clearance=1.5;minDist=.6;maxDist=6e3;keys=new Set;pointers=new Map;flight=null;spin=new G;pinch=0;off=new AbortController;onTake=()=>{};taken=!1;calm=!1;constructor(e){let t=(t,n,r={})=>e.addEventListener(t,n,{...r,signal:this.off.signal});t(`pointerdown`,t=>{e.setPointerCapture(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.pinch=0}),t(`pointermove`,e=>{let t=this.pointers.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,this.pointers.size===1)e.buttons&2||e.shiftKey?this.pan(n,r):(this.take(),this.spin.set(n,r),this.turn(n*.0045,r*.0035));else if(this.pointers.size===2){let[e,t]=[...this.pointers.values()],i=Math.hypot(e.x-t.x,e.y-t.y);this.pinch&&this.zoom(this.pinch/i),this.pinch=i,this.pan(n/2,r/2)}});let n=e=>{this.pointers.delete(e.pointerId),this.pinch=0};t(`pointerup`,n),t(`pointercancel`,n),t(`contextmenu`,e=>e.preventDefault()),t(`wheel`,e=>{e.preventDefault(),this.zoom(Math.exp(si(e.deltaY,-120,120)*.0016))},{passive:!1}),t(`keydown`,e=>{let t=e.key.toLowerCase();[`w`,`a`,`s`,`d`,`q`,`e`,`arrowup`,`arrowdown`,`arrowleft`,`arrowright`,`+`,`-`,`=`].includes(t)&&(this.keys.add(t),this.take(),e.preventDefault())}),t(`keyup`,e=>{this.keys.delete(e.key.toLowerCase())}),t(`blur`,()=>this.keys.clear())}get flying(){return this.flight!==null}take(){this.flight=null,this.taken||(this.taken=!0,this.onTake())}turn(e,t){let n=this.camera.position.clone().sub(this.focus),r=new ty().setFromVector3(n);r.theta-=e,r.phi=si(r.phi-t,.06,Math.PI-.25),this.camera.position.copy(this.focus).add(n.setFromSpherical(r)),this.settle()}zoom(e){this.take();let t=this.camera.position.clone().sub(this.focus),n=si(t.length()*e,this.minDist,this.maxDist);if(e<1&&t.length()*e<this.minDist){let e=t.clone().normalize().multiplyScalar(-this.minDist*.4);this.focus.add(e),this.camera.position.add(e)}else this.camera.position.copy(this.focus).add(t.setLength(n));this.settle()}pan(e,t){this.take();let n=this.camera.position.distanceTo(this.focus)*.0016;this.walk(-e*n,t*n)}walk(e,t,n=0){let r=this.focus.clone().sub(this.camera.position).setY(0).normalize(),i=new K(-r.z,0,r.x).multiplyScalar(e).addScaledVector(r,t);i.y=n;let a=this.floor(this.focus.x,this.focus.z);if(this.focus.add(i),Math.hypot(this.focus.x,this.focus.z)>this.reach){this.focus.sub(i);return}let o=this.floor(this.focus.x,this.focus.z),s=Number.isFinite(a)&&Number.isFinite(o)?o-a:0;this.focus.y+=s,i.y+=s,this.camera.position.add(i),this.settle()}settle(){let e=this.camera.position,t=this.floor(e.x,e.z)+this.clearance;e.y<t&&(e.y=t),this.camera.lookAt(this.focus)}jump(e,t){this.flight=null,this.taken=!1,this.camera.position.copy(e),this.focus.copy(t),this.settle()}fly(e,t,n,r){let i=e.distanceTo(this.camera.position);this.calm?(this.jump(e,t),r?.()):(this.taken=!1,this.flight={from:this.camera.position.clone(),to:e.clone(),f0:this.focus.clone(),f1:t.clone(),t:0,s:n??si(1.6+Math.log10(1+i)*1.3,1.6,6),lift:i>12?i*.12:0,done:r})}update(e){let t=this.flight;if(t){t.t=Math.min(1,t.t+e/t.s);let n=li(0,1,li(-.05,1.05,t.t)),r=li(0,.85,t.t);this.camera.position.lerpVectors(t.from,t.to,n),this.camera.position.y+=Math.sin(Math.PI*n)*t.lift,this.focus.lerpVectors(t.f0,t.f1,r),this.settle(),t.t>=1&&(this.flight=null,t.done?.());return}let n=this.keys;if(n.size){let t=si(this.camera.position.distanceTo(this.focus),6,900)*e*.75,r=(...e)=>+!!e.some(e=>n.has(e));this.walk((r(`d`)-r(`a`))*t,(r(`w`,`arrowup`)-r(`s`,`arrowdown`))*t,(r(`e`)-r(`q`))*t);let i=r(`arrowleft`)-r(`arrowright`);i&&this.turn(i*e*1.2,0);let a=r(`+`,`=`)-r(`-`);a&&this.zoom(Math.exp(-a*e*1.5))}!this.pointers.size&&this.spin.lengthSq()>.02&&!this.calm&&(this.turn(this.spin.x*.0045,this.spin.y*.0035),this.spin.multiplyScalar(Math.exp(-e*7)))}aside=!0;size={w:1,h:1};resize(e=this.size.w,t=this.size.h){this.size={w:e,h:t};let n=this.camera;n.aspect=e/t,n.fov=e<t?64:50,this.aside&&e>900?n.setViewOffset(e,t,Math.min(.17*e,230),0,e,t):this.aside&&e<t?n.setViewOffset(e,t,0,t*.2,e,t):n.clearViewOffset(),n.updateProjectionMatrix()}dispose(){this.off.abort()}},nx=[[-18,{zenith:[.0022,.0042,.012],horizon:[.007,.011,.023],glow:[0,0,0],light:[.16,.22,.36],sky:[.05,.075,.14],bounce:[.012,.014,.02],stars:1,exposure:1.75}],[-9,{zenith:[.007,.015,.05],horizon:[.045,.055,.11],glow:[.3,.1,.05],light:[.1,.13,.22],sky:[.11,.14,.27],bounce:[.03,.03,.045],stars:.72,exposure:1.55}],[-3,{zenith:[.03,.055,.15],horizon:[.27,.19,.2],glow:[1,.33,.12],light:[0,0,0],sky:[.34,.36,.55],bounce:[.1,.08,.08],stars:.12,exposure:1.3}],[0,{zenith:[.055,.1,.25],horizon:[.47,.32,.26],glow:[1.5,.56,.17],light:[1.5,.55,.2],sky:[.5,.52,.72],bounce:[.2,.14,.11],stars:.02,exposure:1.12}],[7,{zenith:[.085,.18,.42],horizon:[.6,.49,.41],glow:[1.35,.76,.34],light:[3.6,2.05,1],sky:[.62,.74,1],bounce:[.34,.26,.18],stars:0,exposure:.95}],[22,{zenith:[.09,.23,.56],horizon:[.53,.63,.74],glow:[.75,.62,.45],light:[4.2,3.4,2.5],sky:[.68,.88,1.2],bounce:[.4,.36,.28],stars:0,exposure:.85}],[70,{zenith:[.075,.21,.56],horizon:[.47,.62,.8],glow:[.45,.42,.36],light:[4.7,4.3,3.7],sky:[.7,.92,1.25],bounce:[.42,.4,.33],stars:0,exposure:.8}]],rx=(e,t,n)=>[ci(e[0],t[0],n),ci(e[1],t[1],n),ci(e[2],t[2],n)];function ix(e){let t=1;for(;t<nx.length-1&&nx[t][0]<e;)t++;let[n,r]=nx[t-1],[i,a]=nx[t],o=si((e-n)/(i-n),0,1);return{zenith:rx(r.zenith,a.zenith,o),horizon:rx(r.horizon,a.horizon,o),glow:rx(r.glow,a.glow,o),light:rx(r.light,a.light,o),sky:rx(r.sky,a.sky,o),bounce:rx(r.bounce,a.bounce,o),stars:ci(r.stars,a.stars,o),exposure:ci(r.exposure,a.exposure,o)}}var ax=e=>e<-3,ox=Si(192.859,27.128),sx=Si(266.405,-28.936),cx=class{stars;figures;group=new fd;sun=new dv;fill=new x0;sunDir=[0,1,0];sunAlt=90;exposure=1;moment={hour:12,day:0,year:2e3};turnM={value:new q};uStars={value:0};uScale={value:1};gal={uPole:{value:new K},uMid:{value:new K}};starYear=NaN;points;lines;linePairs=[];lit=new Set;lineAlpha={value:0};constructor(e,t,n){this.stars=e,this.figures=t,_8();let r=new ph(new i1(1,48,32),new h1({side:1,depthWrite:!1,depthTest:!1,uniforms:{...g8,...this.gal,uStars:this.uStars},vertexShader:`varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vDir; uniform vec3 uPole, uMid; uniform float uStars; ${v8}
void main(){ vec3 d = normalize(vDir); vec3 c = airColour(vec3(d.x, max(d.y, 0.0), d.z)); float up = smoothstep(-.02, .06, d.y);
  float b = dot(d, uPole), m = dot(d, uMid); vec2 q = vec2(atan(dot(d, cross(uPole, uMid)), m) * .955, b * 1.6);
  float n = texture2D(uNoise, q * .55).r, n2 = texture2D(uNoise, q * 1.7 + .3).r;
  float band = exp(-b * b * 22.0) * (.35 + .65 * smoothstep(-.6, 1.0, m)); band *= .35 + n * 1.1; band *= 1.0 - .8 * exp(-b * b * 260.0) * smoothstep(.35, .75, n2) * smoothstep(-.3, .6, m);
  c += band * uStars * vec3(.026, .028, .036) * smoothstep(.0, .35, d.y) * 1.5;
  float s = dot(d, uSun); vec3 sc = uGlow + .25;
  if (uClouds > .001 && d.y > .005) { vec2 p = d.xz / (d.y + .09); float k = texture2D(uNoise, p * .055 + uTime * .0005).r * .62 + texture2D(uNoise, p * .17 + uTime * .0011).r * .26 + texture2D(uNoise, p * .52 + uTime * .002).g * .16;
    float cov = smoothstep(.78 - uClouds * .55, 1.02 - uClouds * .4, k) * smoothstep(.005, .16, d.y); float edge = 1.0 - smoothstep(.0, .5, cov);
    vec3 lit = uHorizon * 1.05 + sc * (.12 + .5 * pow(max(s, 0.0), 6.0) * (edge + .25)) + uZenith * .15; c = mix(c, lit, cov * .82); c += sc * edge * cov * pow(max(s, 0.0), 20.0) * .9; }
  float disc = smoothstep(.99992, .99998, s) * step(-.02, uSun.y); c += disc * (uGlow * 26.0 + 6.0) * up;
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`}));r.frustumCulled=!1,r.renderOrder=-10;let i=new _p,a=new Float32Array(e.count*3),o=new Float32Array(e.count);for(let t=0;t<e.count;t++){let n=ha(e.bv[t]),r=10**(-.4*(e.mag[t]-1.2));o[t]=1.15+2.5*Math.min(1.7,r**.42);let i=Math.min(3,.16+1.3*r**.6);for(let e=0;e<3;e++)a[t*3+e]=n[e]*i}i.setAttribute(`position`,new tp(new Float32Array(e.count*3),3)),i.setAttribute(`color`,new tp(a,3)),i.setAttribute(`size`,new tp(o,1));let s={uTurn:this.turnM,uStars:this.uStars,uScale:this.uScale,uTime:g8.uTime};this.points=new Cg(i,new h1({transparent:!0,depthWrite:!1,blending:2,uniforms:s,vertexShader:`attribute vec3 color; attribute float size; uniform mat3 uTurn; uniform float uStars, uScale, uTime; varying vec3 vC;
void main(){ vec3 d = uTurn * position; float air = smoothstep(-.01, .22, d.y); float tw = ${n.calm?`1.0`:`1.0 + .28 * (1.0 - air * .7) * sin(uTime * (5.0 + fract(position.x * 91.7) * 6.0) + position.z * 400.0)`};
  vC = color * mix(vec3(.35,.18,.08), vec3(1.0), air) * air * uStars * tw; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * d, 1.0); gl_Position = p.xyww; gl_PointSize = size * uScale; }`,fragmentShader:`varying vec3 vC; void main(){ vec2 p = gl_PointCoord * 2.0 - 1.0; float a = exp(-dot(p, p) * 3.2); if (a < .05) discard; gl_FragColor = vec4(vC * a, 1.0);
#include <colorspace_fragment>
}`})),this.lines=new _g(new _p,new h1({transparent:!0,depthWrite:!1,uniforms:{uTurn:this.turnM,uA:this.lineAlpha},vertexShader:`uniform mat3 uTurn; varying float vUp; void main(){ vec3 d = uTurn * position; vUp = smoothstep(-.02,.05,d.y); vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * d, 1.0); gl_Position = p.xyww; }`,fragmentShader:`uniform float uA; varying float vUp; void main(){ gl_FragColor = vec4(.87,.72,.42, uA * vUp); }`}));for(let e of[this.points,this.lines])e.frustumCulled=!1,e.renderOrder=-9;this.lines.visible=!1,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(n.shadow,n.shadow),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.06,this.sun.shadow.radius=2.5,this.group.add(r,this.points,this.lines,this.sun,this.sun.target,this.fill),this.uScale.value=n.dpr*(n.tier===`low`?1.15:1)}showFigures(e){this.lit=new Set(e),this.linePairs=this.figures.figures.filter(e=>this.lit.has(e.id)).flatMap(e=>e.lines.flatMap(e=>e.slice(1).map((t,n)=>[e[n],t]))),this.lines.visible=this.linePairs.length>0,this.starYear=NaN,this.set(this.moment,this.lat)}lat=0;set(e,t){if(this.moment={...e},this.lat=t,Math.abs(e.year-this.starYear)>40||Number.isNaN(this.starYear)){this.starYear=e.year;let t=this.points.geometry.getAttribute(`position`);for(let n=0;n<this.stars.count;n++)t.setXYZ(n,...ma(this.stars,n,e.year));t.needsUpdate=!0,this.lines.geometry.dispose(),this.lines.geometry=new _p().setAttribute(`position`,new X(this.linePairs.flatMap(([t,n])=>[...ma(this.stars,t,e.year),...ma(this.stars,n,e.year)]),3))}let n=ta(e,t);this.turnM.value.set(...n[0],...n[1],...n[2]),this.gal.uPole.value.set(...xi(n,ox)),this.gal.uMid.value.set(...xi(n,sx)),this.sunDir=na(e,t),this.sunAlt=ra(this.sunDir).alt;let r=ix(this.sunAlt),i=ax(this.sunAlt);g8.uSun.value.set(...this.sunDir),g8.uHorizon.value.set(...r.horizon),g8.uZenith.value.set(...r.zenith),g8.uGlow.value.set(...r.glow),this.uStars.value=r.stars,this.lineAlpha.value=.55*r.stars,this.exposure=r.exposure,this.sun.color.setRGB(...r.light),this.sun.intensity=1,this.fill.color.setRGB(...r.sky),this.fill.groundColor.setRGB(...r.bounce),this.fill.intensity=1,this.lightDir.set(...i?[-.45,.72,.52]:[this.sunDir[0],Math.max(this.sunDir[1],.03),this.sunDir[2]]).normalize(),this.aim()}lightDir=new K(0,1,0);focus=new K;reach=100;shadowsAt(e,t){e.distanceTo(this.focus)<t*.04&&Math.abs(t/this.reach-1)<.15||(this.focus.copy(e),this.reach=t,this.aim())}aim(){let e=this.sun.shadow.camera,t=this.reach,n=Math.max(600,t*6);this.sun.target.position.copy(this.focus),this.sun.position.copy(this.focus).addScaledVector(this.lightDir,n/2),e.left=e.bottom=-t,e.right=e.top=t,e.near=1,e.far=n,e.updateProjectionMatrix(),this.sun.shadow.normalBias=t/1800}},lx=class e{place;ground;quality;scene=new bd;sky;rig;toys=[];moment;bloom=.14;stop=``;onMoment=()=>{};ticks=[];arrivals=[];fade=null;constructor(e,t,n,r,i,a){this.place=e,this.ground=t,this.quality=a,this.sky=new cx(r,i,a),this.rig=new tx(n),this.rig.calm=a.calm,this.moment={...e.when},this.scene.add(this.sky.group)}get camera(){return this.rig.camera}static async open(t,n,r,i,a,o){let s=new e(t,await ex.load(t.id),r,i,a,o);g8.uHaze.value=1/22e3,g8.uFall.value=1/900,g8.uBase.value=0,g8.uClouds.value=.35;let c=!1,l={scene:s.scene,quality:o,sky:s.sky,rig:s.rig,r:f8(t.id),ground:s.ground,land:e=>{s.ground.build(e,o),s.scene.add(s.ground.group),c=!0},height:(e,t)=>s.ground.height(e,t),add:(...e)=>{for(let t of e)x8(t),s.scene.add(t)},tick:e=>s.ticks.push(e),arrive:e=>s.arrivals.push(e),setMoment:e=>s.setMoment(e),haze:(e,t=900,n=0)=>{g8.uHaze.value=1/e,g8.uFall.value=1/t,g8.uBase.value=n},clouds:e=>{g8.uClouds.value=e}};return s.sky.set(s.moment,t.lat),s.toys=await n(l)??[],c||l.land({}),s.rig.floor=(e,t)=>s.ground.height(e,t),s}spot(e){return new K(e[0],this.ground.height(e[0],e[2])+e[1],e[2])}go(e,t=!1){this.stop=e.id;let n=this.spot(e.eye),r=this.spot(e.look);this.camera.aspect<1&&n.sub(r).multiplyScalar(1.25).add(r),t?this.rig.jump(n,r):this.rig.fly(n,r);let i={...this.place.when,...e.when};t||this.quality.calm?this.setMoment(i):this.fade={from:{...this.moment},to:i,t:0};for(let t of this.arrivals)t(e.id)}setMoment(e){this.fade=null,this.moment={...this.moment,...e},this.sky.set(this.moment,this.place.lat),this.onMoment()}get settled(){return!this.fade&&!this.rig.flying}update(e,t){if(this.fade){let t=this.fade;t.t=Math.min(1,t.t+e/3.2);let n=t.t*t.t*(3-2*t.t),r=(e,t)=>e+(t-e)*n;this.moment={hour:r(t.from.hour,t.to.hour),day:r(t.from.day,t.to.day),year:r(t.from.year,t.to.year)},this.sky.set(this.moment,this.place.lat),this.onMoment(),t.t>=1&&(this.fade=null)}this.rig.update(e);let n=this.camera.position.distanceTo(this.rig.focus);this.sky.shadowsAt(this.rig.focus,Math.min(900,Math.max(14,n*1.5)));for(let n of this.ticks)n(e,t)}exposure(){return this.sky.exposure}resize(e,t){this.rig.resize(e,t)}dispose(){this.rig.dispose(),this.sky.sun.shadow.map?.dispose(),this.scene.traverse(e=>{let t=e;t.geometry?.dispose();for(let e of t.material?Array.isArray(t.material)?t.material:[t.material]:[])e.map?.dispose(),e.dispose()})}},ux={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},dx=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},fx=new lv(-1,1,1,-1,0,1),px=new class extends _p{constructor(){super(),this.setAttribute(`position`,new X([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new X([0,2,0,0,2,0],2))}},mx=class{constructor(e){this._mesh=new ph(px,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,fx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},hx=class extends dx{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof h1?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=f1.clone(e.uniforms),this.material=new h1({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new mx(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},gx=class extends dx{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},_x=class extends dx{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},vx=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new G);this._width=n.width,this._height=n.height,t=new ou(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ao}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hx(ux),this.copyPass.material.blending=0,this.timer=new gv}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}gx!==void 0&&(r instanceof gx?n=!0:r instanceof _x&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new G);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},yx={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},bx=class extends dx{constructor(){super(),this.isOutputPass=!0,this.uniforms=f1.clone(yx.uniforms),this.material=new g1({name:yx.name,uniforms:this.uniforms,vertexShader:yx.vertexShader,fragmentShader:yx.fragmentShader}),this._fsQuad=new mx(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},J.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},xx=class extends dx{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Y}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Sx={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Y(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Cx=class e extends dx{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new G(256,256):new G(e.x,e.y),this.clearColor=new Y(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ou(i,a,{type:ao,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new ou(i,a,{type:ao,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new ou(i,a,{type:ao,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Sx;this.highPassUniforms=f1.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new h1({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new G(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=f1.clone(ux.uniforms),this.blendMaterial=new h1({uniforms:this.copyUniforms,vertexShader:ux.vertexShader,fragmentShader:ux.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Y,this._oldClearAlpha=1,this._basic=new Sm,this._fsQuad=new mx(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new G(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new h1({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new G(.5,.5)},direction:{value:new G(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new h1({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Cx.BlurDirectionX=new G(1,0),Cx.BlurDirectionY=new G(0,1);var wx=e=>({tier:e,dpr:Math.min(globalThis.devicePixelRatio??1,e===`high`?2:e===`medium`?1.5:1),shadow:e===`high`?4096:e===`medium`?2048:1024,post:e!==`low`,amount:e===`high`?1:e===`medium`?.7:.35,calm:globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1});function Tx(e){let t=new URLSearchParams(location.search).get(`q`);if(t===`low`||t===`medium`||t===`high`)return wx(t);let n=e.getExtension(`WEBGL_debug_renderer_info`),r=n?String(e.getParameter(n.UNMASKED_RENDERER_WEBGL)):``;return/swiftshader|llvmpipe|software/i.test(r)?wx(`low`):matchMedia(`(pointer: coarse)`).matches?wx(/adreno \(tm\) [1-5]|mali-[t4]|powervr/i.test(r)?`low`:`medium`):/intel|uhd|iris/i.test(r)&&!/arc/i.test(r)?wx(`medium`):wx(`high`)}var Ex=class{canvas;renderer;quality;stage=null;frames=0;composer=null;bloom=null;pass=null;last=0;t=0;slow=0;scale=1;exposure=1;constructor(e){this.canvas=e,this.renderer=new d8({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.quality=Tx(this.renderer.getContext()),this.renderer.toneMapping=4,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,new ResizeObserver(()=>this.resize()).observe(e),this.renderer.setAnimationLoop(e=>this.frame(e))}show(e){this.stage?.dispose(),this.stage=e,this.makeComposer(),this.resize(),this.frames=0,this.exposure=e.exposure()}makeComposer(){if(this.composer?.dispose(),this.composer=null,this.bloom=null,!this.quality.post||!this.stage)return;let e=this.renderer.getDrawingBufferSize(new G);this.composer=new vx(this.renderer,new ou(e.x,e.y,{type:ao,samples:this.quality.tier===`high`?4:2})),this.pass=new xx(this.stage.scene,this.stage.camera),this.bloom=new Cx(new G(e.x/2,e.y/2),this.stage.bloom??.16,.7,1),this.composer.addPass(this.pass),this.composer.addPass(this.bloom),this.composer.addPass(new bx)}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;let n=this.quality.dpr*this.scale;this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.composer?.setPixelRatio(n),this.composer?.setSize(e,t),this.stage?.resize(e,t)}frame(e){let t=(e-this.last)/1e3,n=Math.min(.1,t||.016);this.last=e;let r=this.stage;r&&!document.hidden&&(this.t+=n,this.quality.calm||(g8.uTime.value=this.t),r.update(n,this.t),this.exposure+=(r.exposure()-this.exposure)*Math.min(1,n*3),this.renderer.toneMappingExposure=this.exposure,this.composer?this.composer.render(n):this.renderer.render(r.scene,r.camera),this.frames++,this.frames>30&&(this.slow=t>1/26?this.slow+t:Math.max(0,this.slow-t),this.slow>2&&this.scale>.55&&(this.scale*=.8,this.slow=0,this.resize())))}},e5=6371.0088,t5=({lat:e,lon:t})=>[Math.cos(e*V)*Math.cos(t*V),Math.sin(e*V),-Math.cos(e*V)*Math.sin(t*V)],n5=e=>{let t=ai(e);return{lat:Math.asin(si(t[1],-1,1))/V,lon:Math.atan2(-t[2],t[0])/V}},r5=(e,t)=>ai(ii(t5(e),t5(t)));function i5(e,t,n=48,r=.15){let i=t5(e),a=t5(t),o=Math.acos(si(ri(i,a),-1,1)),s=Math.sin(o)||1;return Array.from({length:n+1},(e,t)=>{let c=t/n,l=Math.sin((1-c)*o)/s,u=Math.sin(c*o)/s,d=1+r*Math.sin(Math.PI*c);return[0,1,2].map(e=>(o<1e-6?i[e]:l*i[e]+u*a[e])*d)})}var a5=`
uniform sampler2D uDay, uRelief, uShelf, uIceMap; uniform float uSea, uIce, uTime, uChart; uniform vec3 uLight, uEye; varying vec3 vN; varying vec2 vUv;
float height(vec2 uv) { float s = texture2D(uShelf, uv).r; if (s > .004 && s < .996) return s * 150.0 - 140.0; float r = (texture2D(uRelief, uv).r * 255.0 - 128.0) / 127.0; return s <= .004 ? min(-140.0, -11000.0 * r * r) : max(10.0, 8848.0 * r * r); }
void main() {
  vec3 n = normalize(vN), v = normalize(uEye - vN); vec2 uv = vUv; float h = height(uv) - uSea; float px = 1.0 / 2048.0;
  float c = max(cos((uv.y - .5) * 3.14159), .15), r0 = texture2D(uRelief, uv).r;
  vec2 g = vec2((texture2D(uRelief, uv + vec2(px / c, 0.)).r - texture2D(uRelief, uv - vec2(px / c, 0.)).r), texture2D(uRelief, uv + vec2(0., px)).r - texture2D(uRelief, uv - vec2(0., px)).r);
  vec3 east = normalize(vec3(n.z, 0.0, -n.x) + 1e-5), north = cross(n, east);
  float land = smoothstep(-1.5, 1.5, h), now = smoothstep(-1.5, 1.5, h + uSea), bared = land * (1.0 - now);
  vec3 b = normalize(n - (east * g.x + north * g.y) * mix(1.1, 4.5, land));
  float sun = dot(n, uLight), lit = smoothstep(-.12, .35, sun), shade = max(dot(b, uLight), 0.0);
  float deep = clamp(-h / 6000.0, 0.0, 1.0);
  vec3 sea = mix(vec3(.035, .145, .16), vec3(.006, .025, .05), pow(deep, .45)); sea += vec3(.03, .09, .08) * exp(h / 90.0) * (1.0 - land); sea *= .75 + (dot(b, uLight) - sun) * 2.4 + .25;
  vec3 day = texture2D(uDay, uv).rgb; float grey = dot(day, vec3(.3, .55, .15)); vec3 ground = mix(vec3(grey), day, .82) * vec3(1.08, 1.0, .88) * 1.25;
  float lake = smoothstep(.015, .09, day.b - max(day.r, day.g)); ground = mix(ground, vec3(.03, .12, .14), lake); // inland water in the photograph, in the sea's own colour
  vec3 newLand = mix(vec3(.36, .33, .17), vec3(.2, .25, .1), smoothstep(-40.0, 60.0, h)); ground = mix(ground, newLand * 1.1, bared);
  vec3 col = mix(sea, ground * (.25 + 1.15 * shade), land);
  float ice = texture2D(uIceMap, uv).r, there = smoothstep(1.02 - uIce * .94 - .03, 1.02 - uIce * .94 + .05, ice) * step(.02, ice); col = mix(col, vec3(.82, .88, .93) * (.35 + .8 * shade), there * .94);
  float edge = exp(-abs(h) / (3.0 + 8.0 * fwidth(h) * .1)) * (1.0 - there); col += vec3(.5, .4, .2) * edge * .16 * step(uSea, -8.0);
  vec3 hv = normalize(uLight + v); col += vec3(.45, .75, .8) * pow(max(dot(b, hv), 0.0), 40.0) * .035 * (1.0 - land) * (1.0 - there);
  vec2 deg = vec2(uv.x * 360.0, uv.y * 180.0) / 15.0, f = abs(fract(deg - .5) - .5) / fwidth(deg); float line = (1.0 - min(min(f.x, f.y), 1.0)) * smoothstep(.0, .25, c); col += vec3(.75, .65, .42) * line * .13 * uChart;
  float rim = pow(1.0 - max(dot(n, v), 0.0), 3.2); col = mix(col, vec3(.2, .42, .6), rim * .6);
  col *= mix(.055, 1.0, lit); gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,o5=class e{q;scene=new bd;camera=new ov(38,1,.01,100);bloom=.22;year;onFrame=()=>{};onTake=()=>{};shift=0;u={uDay:{value:null},uRelief:{value:null},uShelf:{value:null},uIceMap:{value:null},uSea:{value:0},uIce:{value:0},uTime:{value:0},uChart:{value:1},uLight:{value:new K},uEye:{value:new K}};lights;dots;arcs=new fd;clouds;uCloud={value:.6};lat;lon;dist;goal=null;spin={x:0,y:0};idle=0;pointers=new Map;off=new AbortController;w=1;h=1;pinch=0;keys=new Set;constructor(e,t,n,r,i,a){this.q=i,this.lights=t,this.year=a.year,this.lat=a.lat,this.lon=a.lon,this.dist=3.6,[this.u.uDay.value,this.u.uRelief.value,this.u.uShelf.value,this.u.uIceMap.value]=r;let o=new ph(new i1(1,128,96),new h1({uniforms:this.u,vertexShader:`varying vec3 vN; varying vec2 vUv; void main(){ vN = position; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:a5})),s={uMap:{value:r[4]},uLight:this.u.uLight,uA:this.uCloud,uTime:this.u.uTime};this.clouds=new ph(new i1(1.006,96,64),new h1({transparent:!0,depthWrite:!1,uniforms:s,vertexShader:`varying vec3 vN; varying vec2 vUv; void main(){ vN = position; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D uMap; uniform vec3 uLight; uniform float uA, uTime; varying vec3 vN; varying vec2 vUv; void main(){ float c = texture2D(uMap, vUv + vec2(uTime * .0004, 0.)).r; float l = smoothstep(-.15, .5, dot(normalize(vN), uLight)); gl_FragColor = vec4(vec3(1.0, .97, .92) * (.06 + l), smoothstep(.12, .9, c) * uA);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));let c=new ph(new i1(1.09,96,64),new h1({side:1,transparent:!0,depthWrite:!1,blending:2,uniforms:{uLight:this.u.uLight,uEye:this.u.uEye},vertexShader:`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uLight, uEye; varying vec3 vP; void main(){ vec3 d = normalize(vP - uEye); float b = length(cross(uEye, d)); float a = smoothstep(1.085, 1.0, b); vec3 near = normalize(uEye + d * max(-dot(uEye, d), 0.0)); float l = smoothstep(-.35, .6, dot(near, uLight)); gl_FragColor = vec4(mix(vec3(.7, .3, .12), vec3(.22, .5, .8), l) * pow(a, 2.2) * (.05 + l) * .55, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));this.scene.add(o,this.clouds,c,this.arcs,this.heavens(n));let l=new _p;l.setAttribute(`position`,new X(t.flatMap(e=>t5(e).map(e=>e*1.004)),3)),l.setAttribute(`glow`,new tp(new Float32Array(t.length),1)),l.setAttribute(`port`,new X(t.map(e=>+!!e.port),1)),this.dots=new Cg(l,new h1({transparent:!0,depthWrite:!1,blending:2,uniforms:{uTime:this.u.uTime,uEye:this.u.uEye,uPx:{value:i.dpr}},vertexShader:`attribute float glow, port; uniform float uTime, uPx; uniform vec3 uEye; varying vec3 vC; void main(){ vec3 n = normalize(position); float up = smoothstep(0.0, .25, dot(n, normalize(uEye - position))); vC = mix(vec3(.55, .62, .6), vec3(1.0, .68, .3), port) * glow * up * (1.0 + port * .18 * sin(uTime * 2.0 + position.x * 40.0)); vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uPx * mix(9.0, 24.0, port) * clamp(2.6 / -mv.z, .7, 2.2); }`,fragmentShader:`varying vec3 vC; void main(){ vec2 p = gl_PointCoord * 2.0 - 1.0; float d = dot(p, p); if (d > 1.0) discard; gl_FragColor = vec4(vC * (exp(-d * 24.0) * 2.4 + exp(-d * 4.0) * .4 * (1.0 - d)), 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.dots.frustumCulled=!1,this.scene.add(this.dots),this.listen(e),this.setYear(a.year),this.place()}static async open(t,n,r,i,a){let o=new y0,s=await Promise.all([`day.jpg`,`relief.jpg`,`shelf.png`,`ice.png`,`clouds.jpg`].map(e=>o.loadAsync(`data/globe/${e}`)));return s.forEach((e,t)=>{e.wrapS=ga,e.anisotropy=8,t===0&&(e.colorSpace=fc),t===2&&(e.generateMipmaps=!1,e.minFilter=Sa)}),new e(t,n,r,s,i,a)}heavens(e){let t=Math.min(e.count,5200),n=new Float32Array(t*3),r=new Float32Array(t*3);for(let i=0;i<t;i++){let t=ma(e,i),a=Math.min(1.6,.12+.9*10**(-.22*e.mag[i])),o=ha(e.bv[i]);n.set([t[0]*50,t[2]*50,-t[1]*50],i*3),r.set(o.map(e=>e*a),i*3)}let i=new _p;return i.setAttribute(`position`,new tp(n,3)),i.setAttribute(`color`,new tp(r,3)),new Cg(i,new vg({size:1.7*this.q.dpr,sizeAttenuation:!1,vertexColors:!0,transparent:!0,depthWrite:!1}))}listen(e){let t=(t,n,r={})=>e.addEventListener(t,n,{...r,signal:this.off.signal});t(`pointerdown`,t=>{e.setPointerCapture(t.pointerId),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.goal=null,this.spin={x:0,y:0},this.pinch=0,this.onTake()}),t(`pointermove`,e=>{let t=this.pointers.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,this.idle=0,this.pointers.size===2){let[e,t]=[...this.pointers.values()],n=Math.hypot(e.x-t.x,e.y-t.y);this.pinch&&this.zoom(this.pinch/n),this.pinch=n;return}let i=(this.dist-1)*.055;this.spin={x:-n*i,y:r*i},this.lon+=this.spin.x,this.lat=si(this.lat+this.spin.y,-85,85)});let n=e=>{this.pointers.delete(e.pointerId),this.pinch=0};t(`pointerup`,n),t(`pointercancel`,n),t(`wheel`,e=>{e.preventDefault(),this.goal=null,this.idle=0,this.zoom(Math.exp(si(e.deltaY,-120,120)*.0014))},{passive:!1}),t(`keydown`,e=>{[`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`+`,`-`,`=`].includes(e.key)&&(this.keys.add(e.key),this.goal=null,e.preventDefault())}),t(`keyup`,e=>{this.keys.delete(e.key)}),t(`blur`,()=>this.keys.clear())}zoom(e){this.dist=si(1+(this.dist-1)*e,1.25,6)}turnTo(e,t=2.7){let n=e.lon;for(;n-this.lon>180;)n-=360;for(;n-this.lon<-180;)n+=360;this.goal={lat:si(e.lat,-80,80),lon:n,dist:t},this.idle=0,this.q.calm&&(this.lat=this.goal.lat,this.lon=n,this.dist=t,this.goal=null)}get view(){return n5(t5({lat:this.lat,lon:this.lon}))}setYear(e){this.year=e,this.u.uSea.value=ti(e),this.u.uIce.value=ni(e);let t=this.dots.geometry.getAttribute(`glow`);this.lights.forEach((e,n)=>t.setX(n,this.lit(e))),t.needsUpdate=!0}lit(e){return e.from<=this.year?1:.1}showArcs(e,t=`#e8b45c`,n=!1){for(let e of[...this.arcs.children])this.arcs.remove(e),e.geometry.dispose(),e.material.dispose();for(let r=1;r<e.length;r++){let i=e[n?0:r-1],a=e[r],o=new o1(new __(i5(i,a,48,.02+.2*Math.min(1,new K(...t5(i)).angleTo(new K(...t5(a)))/2)).map(e=>new K(...e))),64,.0028,5);this.arcs.add(new ph(o,new h1({transparent:!0,depthWrite:!1,blending:2,uniforms:{uTime:this.u.uTime,uC:{value:new Y(t)}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float uTime; uniform vec3 uC; varying vec2 vUv; void main(){ float w = fract(vUv.x * 2.0 - uTime * .16); gl_FragColor = vec4(uC * (.42 + 1.5 * pow(w, 6.0)), .9);
#include <colorspace_fragment>
}`})))}}showCircle(e,t=`#e8b45c`){this.showArcs([]);let n=new K(...e).normalize(),r=new K(1,.3,.2).cross(n).normalize(),i=n.clone().cross(r),a=Array.from({length:180},(e,t)=>r.clone().multiplyScalar(Math.cos(t/180*Math.PI*2)).addScaledVector(i,Math.sin(t/180*Math.PI*2)).multiplyScalar(1.006));this.arcs.add(new ph(new o1(new __(a,!0),360,.0032,5,!0),new Sm({color:t,transparent:!0,opacity:.9})))}place(){let e=t5({lat:this.lat,lon:this.lon}),t=this.h>this.w?1+(this.dist-1)*1.5:this.dist;this.camera.position.set(e[0]*t,e[1]*t,e[2]*t),this.camera.up.set(0,1,0),this.camera.lookAt(0,0,0),this.camera.updateMatrixWorld(),this.u.uEye.value.copy(this.camera.position);let n=new K().setFromMatrixColumn(this.camera.matrixWorld,0),r=new K().setFromMatrixColumn(this.camera.matrixWorld,1);this.u.uLight.value.copy(this.camera.position).normalize().multiplyScalar(.62).addScaledVector(n,-.72).addScaledVector(r,.42).normalize()}get settled(){return!this.goal}update(e,t){if(this.u.uTime.value=this.q.calm?0:t,this.idle+=e,this.goal){let t=this.goal,n=1-Math.exp(-e*2.4);this.lat+=(t.lat-this.lat)*n,this.lon+=(t.lon-this.lon)*n,this.dist+=(t.dist-this.dist)*n,Math.abs(t.lat-this.lat)+Math.abs(t.lon-this.lon)<.15&&Math.abs(t.dist-this.dist)<.01&&(this.goal=null)}else if(!this.pointers.size){this.lon+=this.spin.x,this.lat=si(this.lat+this.spin.y,-85,85);let t=Math.exp(-e*4);this.spin.x*=t,this.spin.y*=t,this.idle>6&&!this.q.calm&&this.dist>2.4&&(this.lon+=e*1.1)}if(this.keys.size){let t=e*45*(this.dist-.9)*.6,n=e=>+!!this.keys.has(e);this.lon+=(n(`ArrowRight`)-n(`ArrowLeft`))*t,this.lat=si(this.lat+(n(`ArrowUp`)-n(`ArrowDown`))*t,-85,85),this.zoom(Math.exp((n(`-`)-Math.max(n(`+`),n(`=`)))*e)),this.idle=0}this.uCloud.value=.55*si((this.dist-1.4)/1.4,0,1),this.place();let n=this.camera.position,r=new K;this.onFrame(this.lights.map(e=>{let t=t5(e);r.set(...t);let i=r.dot(n)>1.02;return r.project(this.camera),{light:e,x:(r.x*.5+.5)*this.w,y:(.5-r.y*.5)*this.h,front:i,lit:this.lit(e)}}))}exposure(){return 1.15}resize(e,t){this.w=e,this.h=t,this.camera.aspect=e/t,this.shift&&e>t?this.camera.setViewOffset(e,t,e*this.shift,0,e,t):this.shift?this.camera.setViewOffset(e,t,0,t*.2,e,t):t>e?this.camera.setViewOffset(e,t,0,t*.09,e,t):this.camera.clearViewOffset(),this.camera.updateProjectionMatrix()}dispose(){this.off.abort(),this.scene.traverse(e=>{let t=e;t.geometry?.dispose(),t.material?.dispose()});for(let e of[`uDay`,`uRelief`,`uShelf`,`uIceMap`])this.u[e].value?.dispose()}},s5=`modulepreload`,c5=function(e,t){return new URL(e,t).href},l5={},u5={},d5=function(e){return e.pathname.endsWith(`.css`)},f5=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},p5=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=c5(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=d5(i);return f5(l5,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?u5[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:s5,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete u5[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(u5[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},m5=Object.assign({"./gobekli-tepe/index.ts":()=>p5(()=>import(`./gobekli-tepe-DBCfLP39.js`),__vite__mapDeps([0,1]),import.meta.url),"./machu-picchu/index.ts":()=>p5(()=>import(`./machu-picchu-Dpuh774O.js`),__vite__mapDeps([2,1]),import.meta.url)}),h5=Object.keys(m5).map(e=>e.split(`/`)[1]);async function g5(e){let t=m5[`./${e}/index.ts`];return t?(await t()).build:null}var _5={title:`The Prehistoric Alignment of World Wonders`,by:`Jim Alison`,url:`https://home.hiwaay.net/~jalison/`},v5=[{id:`nine-near`,label:`measured`,text:`Nine of our 79 places, from Giza to Easter Island, lie within 50 km of one circle round the whole Earth.`,why:`You can check it above with nothing but latitudes and longitudes. Alison names every one of them, or a near neighbour. Giza is about 29 km off his line, Easter Island 32 km and Mohenjo-daro 6 km.`,by:`Jim Alison`,sources:[_5,{title:`World Heritage List`,by:`UNESCO`,url:`https://whc.unesco.org/en/list/86`}]},{id:`steered`,label:`speculative`,text:`The places were set on the line on purpose, by people who knew the size and shape of the Earth or had inherited its map.`,why:`Building there and knowing you were on the line needs a survey across oceans. No text, map or marker that speaks of one has been found, and the places run from about 2600 BC to the AD 1400s. Nobody has shown that it is impossible either.`,by:`Jim Alison and others after him`,sources:[_5]},{id:`fresh-sites`,label:`against`,text:`Places that nobody used to draw the line also crowd on to it.`,why:`In our list, none of the places Alison left out falls within 50 km. A 2026 preprint asked the same of 1,198 World Heritage properties. Without the seven used to fix the line, it found 5 within 30 km, where chance would give 5.6.`,sources:[{title:`Is the “Alison great circle” remarkable? A statistical test of an alignment of ancient sites against the neutral UNESCO World Heritage list (preprint)`,by:`Karim Adamini El Ghouili`,url:`https://globalresearchspace.com/space?star=W7241641205`,year:2026}]},{id:`monuments-crowd`,label:`debated`,text:`In far larger lists of sites, monuments gather near the line while ordinary villages of the same age do not.`,why:`Deep Time Lab reports this from databases of many thousands of sites. It is self-published and unrefereed, and the same group found about 1,200 other sets of three famous sites that do as well or better. It still deserves an independent repeat.`,by:`Deep Time Lab`,sources:[{title:`The Settlement Test: Why Geography Can’t Explain the Great Circle (self-published)`,by:`Deep Time Lab`,url:`https://deeptimelab.substack.com/p/the-settlement-test-why-geography`},{title:`Part 7: The Alignment Survived. The Lost Civilization Didn’t. (self-published)`,by:`Deep Time Lab`,url:`https://deeptimelab.substack.com/p/part-7-the-alignment-survived-the`}]},{id:`dots-line-up`,label:`accepted`,text:`Scatter enough dots and some of them will fall in long straight lines, with nobody arranging them.`,why:`Seventy-nine places make 3,081 pairs, so 3,081 lines to choose from. Statisticians worked this out for ley lines, and you can see it happen in the shuffled maps.`,sources:[{title:`Alignments of random points`,by:`Wikipedia`,url:`https://en.wikipedia.org/wiki/Alignments_of_random_points`}]}],y5={title:`The Great Pyramid’s Footprint: Results from our 2015 Survey`,by:`Glen Dash, AERAgram 16-2`,url:`https://www.aeraweb.org/wp-content/uploads/2009/09/AERAgram_16-2.pdf`,year:2015},b5={title:`Seked`,by:`Wikipedia`,url:`https://en.wikipedia.org/wiki/Seked`},x5={title:`Pi and the Great Pyramid`,by:`Ralph Greenberg, University of Washington`,url:`https://sites.math.washington.edu/~greenber/PiPyr.html`},S5={title:`The Slopes of the Egyptian Pyramids`,by:`Ralph Greenberg, University of Washington`,url:`https://sites.math.washington.edu/%7Egreenber/pyressay.html`},C5={title:`Mathematics in Egyptian Papyri`,by:`MacTutor, University of St Andrews`,url:`https://mathshistory.st-andrews.ac.uk/HistTopics/Egyptian_papyri/`},w5={title:`Pyramid metrologists`,by:`Physics World`,url:`https://physicsworld.com/a/pyramid-metrologists/`},T5={title:`The Riddle of the Pyramids`,by:`Kurt Mendelssohn`,year:1974},E5={title:`Kurt Mendelssohn`,by:`Wikipedia`,url:`https://en.wikipedia.com/wiki/Kurt_Mendelssohn`},e7={title:`The Great Pyramid (on Mendelssohn, Connolly and the rolled drum)`,by:`Michael Behrend’s reprints`,url:`https://cantab.net/users/michael.behrend/repubs/ulro/pages/pyramid.html`},t7={title:`On the variation from perfect accuracy of the Great Pyramid of Giza`,by:`grahamhancock.com`,url:`https://grahamhancock.com/watta1/`},n7={hunt:[{id:`pi-there`,label:`measured`,text:`The way round the Great Pyramid, divided by twice its first height, comes to pi within about a twentieth of one per cent.`,why:`The mean side was surveyed at 230.363 m in 2015. The height is the softer number: the top is gone, and 146.6 m is worked out from the slope of the few casing stones left.`,by:`John Taylor, 1859`,sources:[y5,w5]}],slope:[{id:`seked-gives-pi`,label:`accepted`,text:`The builders set the slope by a simple rule of 5½ palms across for each cubit up, and a fair pi drops out by itself.`,why:`Slopes were written this way in the Rhind papyrus, and 5½ palms fits the casing. The papyrus is about a thousand years younger than the pyramid, so the rule is read back in time. Four times 5½ over 7 is exactly 22/7.`,sources:[b5,x5]},{id:`meidum-too`,label:`accepted`,text:`The pyramid at Meidum, a generation older, has the same slope to within what we can measure.`,why:`About 51° 50′ for both. If pi was a secret, it was already in use at Meidum. If it was a mason’s rule, this is what you would expect to see.`,sources:[b5,S5]},{id:`pi-meant`,label:`speculative`,text:`Pi was meant: the pyramid says, in stone, that its base goes round its height as a circle goes round its radius.`,why:`The fit is real, and nothing rules it out. But the one Egyptian working for circles that we have, in the Rhind papyrus, amounts to 3.16. A pyramid built on that would stand almost a metre lower, and no text links pyramids to circles.`,by:`John Taylor and Charles Piazzi Smyth`,sources:[x5,C5]},{id:`rolling-drum`,label:`speculative`,text:`They measured heights in cubits, and paced out the base by rolling a drum one cubit wide. Pi came along inside the drum.`,why:`A lovely way to get pi without knowing it: a rolled drum measures out pi widths every turn. No such drum has been found, and Egyptian pictures show surveyors stretching cords instead.`,by:`Connolly, reported by Kurt Mendelssohn`,sources:[T5,E5,e7]}],earth:[{id:`scale-fits`,label:`measured`,text:`Multiply the Great Pyramid by 43,200 and you get the northern half of the Earth: its height within 0.4%, its girth within 0.7%.`,why:`The sums are right, as you can see. At this scale the pyramid is 24 km short of the pole and 268 km short round the equator.`,sources:[t7,y5]},{id:`scale-meant`,label:`speculative`,text:`The scale was chosen: 43,200 is 600 times 72, and the Earth’s axis shifts one degree in about 72 years.`,why:`It needs somebody who had measured the Earth and its slow wobble before 2500 BC, and no Egyptian text says so. The two fits are also one fit. Any solid with pi in its slope matches a round Earth in both ways as soon as it matches in one.`,by:`Graham Hancock and Robert Bauval`,sources:[t7,{title:`A Critique of Graham Hancock’s Forced Numerical Relationship between the Great Pyramid of Giza and Earth’s Dimensions`,by:`The Hall of Ma’at`,url:`https://www.hallofmaat.com/numerology/a-critique-of-graham-hancocks-forced-numerical-relationship-between-the-great-pyramid-of-giza-and-earths-dimensions-1/`}]}],light:[{id:`light-line`,label:`measured`,text:`The line of latitude 29.9792458° north, the digits of the speed of light, really does cross the Great Pyramid.`,why:`It passes about 8 metres north of the centre. The base is 230 metres wide, so every latitude from about 29.9781° to 29.9802° crosses it too. Only the first four or five digits are doing any work.`,sources:[{title:`The Great Pyramid of Giza and the Speed of Light`,by:`John D. Cook`,url:`https://www.johndcook.com/blog/2026/04/09/pyramid-speed-of-light/`,year:2026}]},{id:`light-meant`,label:`against`,text:`The pyramid was placed to record the speed of light.`,why:`The number is 299,792,458 only if you count in metres and seconds. The metre was first set in France in the 1790s. The speed was fixed at those very digits in 1983. The builders would have had to know our units as well as the speed.`,sources:[{title:`Resolution 1 of the 17th CGPM: definition of the metre`,by:`BIPM`,url:`https://www.bipm.org/en/-/resolution-cgpm-17-1`,year:1983},{title:`Great Pyramid and the Speed of Light`,by:`Archaeology Review`,url:`https://ahotcupofjoe.net/2017/05/great-pyramid-speed-light/`,year:2017}]}]},r7={title:`Almagest, Book VII, chapters 1 to 3`,by:`Ptolemy, about AD 150, in translation`,url:`https://www.originalsources.com/Document.aspx?DocID=56JSR85842WZNLW`},i7={title:`Axial precession`,by:`Wikipedia`,url:`https://en.wikipedia.org/wiki/Axial_precession`},a7={title:`New precession expressions, valid for long time intervals`,by:`Vondrák, Capitaine and Wallace, Astronomy & Astrophysics 534, A22`,url:`https://www.aanda.org/10.1051/0004-6361/201117274`,year:2011},o7={title:`Hamlet’s Mill`,by:`Giorgio de Santillana and Hertha von Dechend`,url:`https://en.wikipedia.org/wiki/Hamlet%27s_Mill`,year:1969},s7={title:`Bedtime Story (review of Hamlet’s Mill)`,by:`Edmund Leach, New York Review of Books`,url:`https://www.nybooks.com/articles/1970/02/12/bedtime-story/`,year:1970},c7={title:`The Alleged Babylonian Discovery of the Precession of the Equinoxes`,by:`Otto Neugebauer`,url:`https://www.semanticscholar.org/paper/The-Alleged-Babylonian-Discovery-of-the-Precession-Neugebauer/82b2d3423ee14a5277fdc2bc5daf103d43a92fc0`,year:1950},l7={title:`Fingerprints of the Gods`,by:`Graham Hancock`,year:1995},u7={title:`More than a vulture: a response to Sweatman and Tsikritsis`,by:`Notroff and others, Göbekli Tepe Research Project`,url:`https://www.dainst.blog/the-tepe-telegrams/2017/07/03/more-than-a-vulture-a-response-to-sweatman-and-tsikritsis/`,year:2017},d7={title:`Grímnismál, translated by Henry Adams Bellows`,url:`https://wevikings.com/library/poetry/grimnismal/henry-adams-bellows/`},f7={title:`Satapatha Brahmana X, 4, 2`,by:`translated by Julius Eggeling`,url:`https://sacred-texts.com/hin/sbr/sbe43/sbe4362.htm`},p7={title:`Berossos`,by:`Encyclopaedia Iranica`,url:`https://www.iranicaonline.org/?p=6968`},m7={title:`The Five Gateways of Angkor Thom`,by:`Cambodianess`,url:`https://cambodianess.com/article/the-five-gateways-of-angkor-thom`},h7={title:`The Osiris Numbers, in Fingerprints of the Gods`,by:`Graham Hancock, after Jane B. Sellers`,url:`https://erenow.org/ancient/fingerprints-of-the-gods-the-quest-continues/31.php`,year:1995},g7={title:`Valhǫll`,by:`Encyclopedia of Religion`,url:`https://www.encyclopedia.com/environment/encyclopedias-almanacs-transcripts-and-maps/valholl`},_7={wheel:[{id:`one-turn`,label:`measured`,text:`The Earth’s axis leans round in a slow circle, once in about 25,772 years at today’s rate. That is one degree in 71.6 years.`,why:`It is timed today against far-off galaxies. The rate itself drifts, so no turn is quite like the last. The wheel above follows a fit made to hold for 200,000 years either way.`,sources:[a7,i7]}],found:[{id:`hipparchus`,label:`accepted`,text:`Hipparchus of Nicaea caught the drift about 130 BC, by setting his own place for the star Spica beside one taken some 150 years earlier.`,why:`His books are lost. We have it from Ptolemy, writing nearly three centuries later, who says Timocharis put Spica 8° from the autumn point and Hipparchus put it 6°. Our sky maths, which knows nothing of either man, gives 8.0° and 5.7°.`,sources:[r7,i7]},{id:`babylon-first`,label:`debated`,text:`Astronomers in Babylon noticed the drift before he did.`,why:`They had the records for it. A claim in the 1920s that Kidinnu found it was taken apart by Neugebauer in 1950. Later scholars have allowed that Babylonians may have met its effects without naming them. No tablet describes it.`,sources:[c7,i7]}],myth:[{id:`mill-code`,label:`speculative`,text:`Far older people knew the wheel, and hid its numbers in myths of a great mill or a churned sea that wears out and slips from its peg.`,why:`It takes one long-lived culture, or many, watching for centuries, which is quite possible. But the myths come to us in late copies, the numbers are picked from thousands, and no early text says what they count. When it appeared, the anthropologist Edmund Leach was scathing.`,by:`Giorgio de Santillana and Hertha von Dechend`,sources:[o7,s7]},{id:`lost-source`,label:`speculative`,text:`The same numbers turn up from Iceland to Cambodia because all had them from one lost civilisation, older than the end of the Ice Age.`,why:`It would explain a lot at once. But India, Greece and Babylon were in touch in historical times, so a shared love of 432,000 may be much younger. No site has yet been shown to belong to the lost source.`,by:`Graham Hancock`,sources:[l7]},{id:`vulture-stone`,label:`debated`,text:`A carved pillar at Göbekli Tepe marks a date near 10,950 BC, by where the Sun stood among the stars.`,why:`If so, somebody was reading the wheel nearly 11,000 years before Hipparchus. The excavators answer that the pillars were moved and reused, that the dates do not match, and that nobody knows which animals stood for stars, if any did.`,by:`Martin Sweatman and Dimitrios Tsikritsis`,sources:[u7]},{id:`counting-house`,label:`accepted`,text:`These numbers belong to people who counted in twelves, thirties and sixties, sky or no sky.`,why:`Berossus gives his 432,000 years as 120 sars of 3,600, and that is plain Babylonian counting. The Satapatha Brahmana ties 10,800 to the hours of a 360-day year. A calendar explains them without any wobble. Valhalla fits less well: if its hundreds are Norse long ones of 120, the sum is 614,400.`,sources:[p7,f7,g7]}]},v7=[{id:`giza`,name:`Giza`,where:`Egypt`,lat:29.979,lon:31.134,list:86,alison:!0},{id:`karnak`,name:`Karnak and Luxor`,where:`Egypt`,lat:25.719,lon:32.657,list:87},{id:`abu-simbel`,name:`Abu Simbel`,where:`Egypt`,lat:22.337,lon:31.626,list:88},{id:`meroe`,name:`Meroë`,where:`Sudan`,lat:16.938,lon:33.749,list:1336},{id:`aksum`,name:`Aksum`,where:`Ethiopia`,lat:14.13,lon:38.719,list:15},{id:`lalibela`,name:`Lalibela`,where:`Ethiopia`,lat:12.033,lon:39.042,list:18},{id:`great-zimbabwe`,name:`Great Zimbabwe`,where:`Zimbabwe`,lat:-20.271,lon:30.933,list:364},{id:`senegambia`,name:`Senegambian stone circles`,where:`The Gambia`,lat:13.692,lon:-15.523,list:1226},{id:`carthage`,name:`Carthage`,where:`Tunisia`,lat:36.853,lon:10.324,list:37},{id:`leptis`,name:`Leptis Magna`,where:`Libya`,lat:32.638,lon:14.293,list:183},{id:`tassili`,name:`Tassili n’Ajjer`,where:`Algeria`,lat:25.5,lon:9,list:179,alison:!0},{id:`stonehenge`,name:`Stonehenge`,where:`England`,lat:51.179,lon:-1.826,list:373},{id:`newgrange`,name:`Newgrange`,where:`Ireland`,lat:53.695,lon:-6.475,list:659},{id:`orkney`,name:`Orkney`,where:`Scotland`,lat:58.996,lon:-3.188,list:514},{id:`carnac`,name:`Carnac`,where:`France`,lat:47.593,lon:-3.078,list:1725},{id:`lascaux`,name:`Lascaux`,where:`France`,lat:45.054,lon:1.168,list:85},{id:`altamira`,name:`Altamira`,where:`Spain`,lat:43.377,lon:-4.12,list:310},{id:`antequera`,name:`Antequera dolmens`,where:`Spain`,lat:37.025,lon:-4.546,list:1501},{id:`malta`,name:`Ġgantija and Malta’s temples`,where:`Malta`,lat:35.827,lon:14.437,list:132},{id:`pompeii`,name:`Pompeii`,where:`Italy`,lat:40.751,lon:14.486,list:829},{id:`athens`,name:`Acropolis of Athens`,where:`Greece`,lat:37.971,lon:23.726,list:404},{id:`delphi`,name:`Delphi`,where:`Greece`,lat:38.481,lon:22.496,list:393},{id:`knossos`,name:`Knossos`,where:`Crete`,lat:35.298,lon:25.163,list:1733},{id:`troy`,name:`Troy`,where:`Türkiye`,lat:39.956,lon:26.239,list:849},{id:`hattusha`,name:`Hattusha`,where:`Türkiye`,lat:40.014,lon:34.615,list:377},{id:`gobekli`,name:`Göbekli Tepe`,where:`Türkiye`,lat:37.223,lon:38.922,list:1572},{id:`baalbek`,name:`Baalbek`,where:`Lebanon`,lat:34.007,lon:36.204,list:294},{id:`palmyra`,name:`Palmyra`,where:`Syria`,lat:34.554,lon:38.267,list:23},{id:`jericho`,name:`Jericho`,where:`Palestine`,lat:31.871,lon:35.444,list:1687},{id:`petra`,name:`Petra`,where:`Jordan`,lat:30.329,lon:35.444,list:326,alison:!0},{id:`ashur`,name:`Ashur`,where:`Iraq`,lat:35.457,lon:43.261,list:1130},{id:`babylon`,name:`Babylon`,where:`Iraq`,lat:32.542,lon:44.421,list:278},{id:`ur`,name:`Ur`,where:`Iraq`,lat:30.963,lon:46.103,list:1481,alison:!0},{id:`susa`,name:`Susa`,where:`Iran`,lat:32.189,lon:48.256,list:1455},{id:`persepolis`,name:`Persepolis`,where:`Iran`,lat:29.934,lon:52.89,list:114,alison:!0},{id:`mohenjo-daro`,name:`Mohenjo-daro`,where:`Pakistan`,lat:27.329,lon:68.139,list:138,alison:!0},{id:`taxila`,name:`Taxila`,where:`Pakistan`,lat:33.746,lon:72.788,list:139},{id:`dholavira`,name:`Dholavira`,where:`India`,lat:23.888,lon:70.213,list:1645},{id:`ellora`,name:`Ellora`,where:`India`,lat:20.026,lon:75.179,list:243},{id:`sanchi`,name:`Sanchi`,where:`India`,lat:23.479,lon:77.74,list:524},{id:`khajuraho`,name:`Khajuraho`,where:`India`,lat:24.852,lon:79.921,list:240,alison:!0},{id:`hampi`,name:`Hampi`,where:`India`,lat:15.335,lon:76.462,list:241},{id:`bodh-gaya`,name:`Bodh Gaya`,where:`India`,lat:24.695,lon:84.994,list:1056},{id:`konark`,name:`Konark`,where:`India`,lat:19.887,lon:86.095,list:246},{id:`sigiriya`,name:`Sigiriya`,where:`Sri Lanka`,lat:7.957,lon:80.76,list:202},{id:`bagan`,name:`Bagan`,where:`Myanmar`,lat:21.172,lon:94.86,list:1588},{id:`sukhothai`,name:`Sukhothai`,where:`Thailand`,lat:17.017,lon:99.703,list:574,alison:!0},{id:`angkor`,name:`Angkor`,where:`Cambodia`,lat:13.412,lon:103.867,list:668,alison:!0},{id:`my-son`,name:`Mỹ Sơn`,where:`Vietnam`,lat:15.764,lon:108.124,list:949},{id:`plain-of-jars`,name:`Plain of Jars`,where:`Laos`,lat:19.431,lon:103.153,list:1587},{id:`borobudur`,name:`Borobudur`,where:`Java`,lat:-7.608,lon:110.204,list:592},{id:`qin`,name:`Tomb of the First Emperor`,where:`China`,lat:34.381,lon:109.254,list:441},{id:`yinxu`,name:`Yinxu`,where:`China`,lat:36.127,lon:114.314,list:1114},{id:`liangzhu`,name:`Liangzhu`,where:`China`,lat:30.396,lon:119.991,list:1592},{id:`mogao`,name:`Mogao Caves`,where:`China`,lat:40.04,lon:94.804,list:440},{id:`gyeongju`,name:`Gyeongju`,where:`Korea`,lat:35.835,lon:129.219,list:976},{id:`mozu`,name:`Daisen Kofun`,where:`Japan`,lat:34.564,lon:135.488,list:1593},{id:`sannai`,name:`Sannai-Maruyama`,where:`Japan`,lat:40.811,lon:140.697,list:1632},{id:`nan-madol`,name:`Nan Madol`,where:`Pohnpei`,lat:6.842,lon:158.332,list:1503},{id:`budj-bim`,name:`Budj Bim eel traps`,where:`Australia`,lat:-38.081,lon:141.885,list:1577},{id:`taputapuatea`,name:`Taputapuātea`,where:`Raiatea`,lat:-16.841,lon:-151.372,list:1529},{id:`rapa-nui`,name:`Rapa Nui (Easter Island)`,where:`Chile`,lat:-27.125,lon:-109.277,list:715,alison:!0},{id:`teotihuacan`,name:`Teotihuacan`,where:`Mexico`,lat:19.692,lon:-98.844,list:414},{id:`monte-alban`,name:`Monte Albán`,where:`Mexico`,lat:17.044,lon:-96.768,list:415},{id:`palenque`,name:`Palenque`,where:`Mexico`,lat:17.484,lon:-92.046,list:411},{id:`chichen-itza`,name:`Chichén Itzá`,where:`Mexico`,lat:20.683,lon:-88.569,list:483},{id:`tikal`,name:`Tikal`,where:`Guatemala`,lat:17.222,lon:-89.624,list:64},{id:`copan`,name:`Copán`,where:`Honduras`,lat:14.838,lon:-89.142,list:129},{id:`chaco`,name:`Chaco Canyon`,where:`New Mexico`,lat:36.06,lon:-107.959,list:353},{id:`cahokia`,name:`Cahokia`,where:`Illinois`,lat:38.659,lon:-90.061,list:198},{id:`hopewell`,name:`Newark Earthworks`,where:`Ohio`,lat:40.052,lon:-82.444,list:1689},{id:`poverty-point`,name:`Poverty Point`,where:`Louisiana`,lat:32.637,lon:-91.406,list:1435},{id:`san-agustin`,name:`San Agustín`,where:`Colombia`,lat:1.887,lon:-76.298,list:744},{id:`chavin`,name:`Chavín de Huántar`,where:`Peru`,lat:-9.593,lon:-77.178,list:330},{id:`chan-chan`,name:`Chan Chan`,where:`Peru`,lat:-8.108,lon:-79.075,list:366},{id:`caral`,name:`Caral`,where:`Peru`,lat:-10.892,lon:-77.521,list:1269},{id:`nazca`,name:`Nazca lines`,where:`Peru`,lat:-14.726,lon:-75.149,list:700,alison:!0},{id:`machu-picchu`,name:`Machu Picchu`,where:`Peru`,lat:-13.163,lon:-72.546,list:274,alison:!0},{id:`tiwanaku`,name:`Tiwanaku`,where:`Bolivia`,lat:-16.555,lon:-68.673,list:567}],y7=e=>`https://whc.unesco.org/en/list/${e.list}`,b7={lat:59+53/60,lon:-138.6};function x7(e){let t=2*e()-1,n=2*Math.PI*e(),r=Math.sqrt(1-t*t);return[r*Math.cos(n),t,r*Math.sin(n)]}(1+Math.sqrt(5))/2,((1+Math.sqrt(5))/2)**2;var S7=e=>Math.sin(e/e5),C7=(e,t,n)=>{let r=0;for(let i of t){let t=e[0]*i[0]+e[1]*i[1]+e[2]*i[2];t<=n&&t>=-n&&r++}return r},w7=(e,t,n)=>C7(e,t,S7(n));function T7(e,t){let n=S7(t),r={a:0,b:1,pole:[0,1,0],count:0};for(let t=0;t<e.length;t++)for(let i=t+1;i<e.length;i++){let a=ii(e[t],e[i]),o=Math.hypot(a[0],a[1],a[2]);if(o<1e-6)continue;let s=C7(a,e,o*n);s>r.count&&(r={a:t,b:i,pole:[a[0]/o,a[1]/o,a[2]/o],count:s})}return r}function E7(e,t,n){return e.map(e=>{let r=ai(ii(e,x7(n))),i=t/e5*Math.sqrt(n()),a=Math.cos(i),o=Math.sin(i);return[e[0]*a+r[0]*o,e[1]*a+r[1]*o,e[2]*a+r[2]*o]})}function e9(e,t,n,r,i){let a=0;for(let o=0;o<r;o++)w7(x7(i),e,t)>=n&&a++;return a/r}var t9=(e,t)=>e*S7(t);function n9(e,t,n){let r=t5(n),i=t5(t),a=t=>{let n=ri(t,e);return ai([t[0]-e[0]*n,t[1]-e[1]*n,t[2]-e[2]*n])},o=a(i),s=ii(e,o),c=a(r);return{km:ui(Math.atan2(ri(c,s),ri(c,o))*180/Math.PI)/360*2*Math.PI*e5,off:Math.asin(Math.max(-1,Math.min(1,ri(e,r))))*e5}}function r9(e,t,n,r){let i=ai(ii(Math.abs(e[1])<.9?[0,1,0]:[1,0,0],e)),a=ii(e,i),o=t/e5,s=[];for(let t=0;t<=n;t++){let c=t/n*2*Math.PI;for(let t of[-1,1])for(let n=0;n<3;n++)s.push(r*(Math.cos(o)*(i[n]*Math.cos(c)+a[n]*Math.sin(c))+t*Math.sin(o)*e[n]))}return s}var i9=(e,t)=>{let n=function(e,t){let n=t5(e),r=t5(t);return Math.atan2(Math.hypot(...ii(n,r)),ri(n,r))*e5}(e,t);return n>1&&n<Math.PI*6371.0088-1};function a9(e,t){if(e<=0)return`fewer than 1 in ${t.toLocaleString(`en-GB`)}`;if(e>.9)return`nearly always`;if(e>=.4)return`${Math.round(e*10)} times in 10`;let n=1/e,r=n<20?1:10**Math.floor(Math.log10(n)-.3);return`about 1 in ${(Math.round(n/r)*r).toLocaleString(`en-GB`)}`}var o9={measured:{name:`Measured`,means:`Somebody measured or dated it, and you could check.`},accepted:{name:`Widely accepted`,means:`Most specialists agree. The evidence is strong but indirect.`},debated:{name:`Debated`,means:`Specialists disagree, or the evidence is thin.`},speculative:{name:`Speculative`,means:`Not ruled out, not shown. Follow it and see.`},against:{name:`Evidence against`,means:`A lovely idea that the evidence we have speaks against.`}};function $(e,t,...n){let[r,...i]=e.split(`.`),a=document.createElement(r);i.length&&(a.className=i.join(` `));for(let[e,n]of Object.entries(t??{}))n!=null&&n!==!1&&(e.startsWith(`on`)?a.addEventListener(e.slice(2),n):e in a&&!e.includes(`-`)&&e!==`list`?a[e]=n:a.setAttribute(e,String(n)));return a.append(...n.flat().filter(e=>e!=null&&e!==!1)),a}var s9=e=>e.map(e=>$(`p`,null,e)),c9={measured:`<circle cx="8" cy="8" r="6" fill="currentColor"/>`,accepted:`<circle cx="8" cy="8" r="5.2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="8" cy="8" r="2.4" fill="currentColor"/>`,debated:`<path d="M8 2a6 6 0 0 0 0 12z" fill="currentColor"/><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/>`,speculative:`<path d="M8 1.2l1.7 5.1 5.1 1.7-5.1 1.7L8 14.8 6.3 9.7 1.2 8l5.1-1.7z" fill="currentColor"/>`,against:`<circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4.2 11.8l7.6-7.6" stroke="currentColor" stroke-width="1.6"/>`};function l9(e){let t=$(`span.badge`,{"data-label":e,title:o9[e].means});return t.innerHTML=`<svg viewBox="0 0 16 16" aria-hidden="true">${c9[e]}</svg>`,t.append(o9[e].name),t}function u9(e){let t=e.url?$(`a`,{href:e.url,target:`_blank`,rel:`noopener`},e.title):$(`cite`,null,e.title),n=[e.by,e.year].filter(Boolean).join(`, `);return $(`li`,null,t,n?` (${n})`:null)}function d9(e,t=!1){return $(`details.claim`,{open:t,"data-claim":e.id},$(`summary`,null,l9(e.label),$(`span.text`,null,e.text)),$(`div.why`,null,$(`p`,null,e.why),e.by?$(`p.by`,null,`Idea: ${e.by}`):null,$(`ul.sources`,null,e.sources.map(u9))))}var f9=()=>$(`dl.legend`,null,Object.keys(o9).flatMap(e=>[$(`dt`,null,l9(e)),$(`dd`,null,o9[e].means)])),p9=0;function m9(e){let t=`r${++p9}`,n=$(`output`,{htmlFor:t},e.show(e.value)),r=$(`input`,{type:`range`,id:t,min:String(e.min),max:String(e.max),step:String(e.step),"data-toy":e.id,"aria-valuetext":e.show(e.value)});r.value=String(e.value);let i=t=>{n.textContent=e.show(t),r.setAttribute(`aria-valuetext`,e.show(t))};return r.addEventListener(`input`,()=>{let t=Number(r.value);e.set(t),i(t)}),Object.assign($(`div.slider`,null,$(`label`,{htmlFor:t},e.label),n,r),{put:e=>{r.value=String(e),i(e)}})}function h9(e){let t=e.note?$(`p.note`,{"aria-live":`polite`},e.note()):null,n=()=>{t&&(t.textContent=e.note())},r;if(e.kind===`slider`)r=m9({...e,set:t=>{e.value=t,e.set(t),n()}});else if(e.kind===`choice`){let t=`c${++p9}`;r=$(`fieldset.choice`,null,$(`legend`,null,e.label),e.options.map(r=>$(`label`,null,$(`input`,{type:`radio`,name:t,value:r.id,checked:r.id===e.value,"data-toy":`${e.id}:${r.id}`,onchange:()=>{e.value=r.id,e.set(r.id),n()}}),$(`span`,null,r.label))))}else r=e.kind===`toggle`?$(`label.toggle`,null,$(`input`,{type:`checkbox`,checked:e.value,"data-toy":e.id,onchange:t=>{e.value=t.target.checked,e.set(e.value),n()}}),$(`span`,null,e.label)):$(`button.act`,{type:`button`,"data-toy":e.id,onclick:()=>{e.press(),n()}},e.label);return $(`div.toy.toy-${e.kind}`,null,r,t)}var g9=t({default:()=>w9}),_9=v7.map(t5),v9=40030,y9=1e3,b9=4e5,x9=[...v7.keys()].sort((e,t)=>v7[e].name.localeCompare(v7[t].name)),S9=e=>v7.findIndex(t=>t.id===e),C9=(e,t,n,r)=>{let i=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);return i.setAttribute(`viewBox`,`0 0 ${e} ${t}`),i.setAttribute(`class`,`chart`),i.setAttribute(`role`,`img`),i.setAttribute(`aria-label`,r),i.innerHTML=n,i},w9={id:`circles`,title:`The line through the ancient world`,globe:!0,hook:`Giza, Petra, Persepolis, Mohenjo-daro, Nazca, Easter Island. One circle round the Earth goes past them all.`,open(e,t){let n=t.globe,r=t.theatre.quality.calm,i=null,a=t5(b7),o=50,s=0,c=[],l=-1,u=1500,d=0,f=null,p=$(`div`,{id:`sites`}),m=v7.map((e,t)=>$(`button`,{type:`button`,tabIndex:-1,"data-site":e.id,"aria-hidden":`true`,onclick:()=>function(e){D(s,e),s=1-s}(t)},$(`span`,null,e.name)));p.append(...m),document.getElementById(`marks`).after(p),document.body.classList.add(`own-marks`);let h=new ph(new _p,new Sm({color:`#e3b566`,transparent:!0,opacity:.42,side:2,depthWrite:!1}));n.scene.add(h);let g=n.onFrame,_=new K;n.onFrame=e=>{g(e);let t=n.camera.position,r=p.clientWidth,i=p.clientHeight,a=[],o=f?.dirs??_9,s=[],l=[...m.keys()].sort((e,t)=>Number(c.includes(t))-Number(c.includes(e)));for(let e of l){let a=o[e],l=m[e];_.set(...a);let u=_.dot(t)>1.03;if(l.classList.toggle(`back`,!u),!u)continue;_.multiplyScalar(1.004).project(n.camera);let d=(_.x*.5+.5)*r,f=(.5-_.y*.5)*i;l.style.transform=`translate(${d.toFixed(1)}px, ${f.toFixed(1)}px)`,c.includes(e)?s.push([e,d,f,v7[e].name.length*7.4+12]):l.classList.remove(`named`,`up`)}for(let[e,t,n,r]of s){let i=(t,n)=>!a.some(([e,i,a])=>Math.abs(i-n)<20&&t<e+a&&e<t+r)&&!s.some(([i,a,o])=>i!==e&&Math.abs(o-n)<16&&a>t-9&&a<t+r+9),o=i(t+10,n),c=!o&&i(t-r/2,n-22);m[e].classList.toggle(`named`,o||c),m[e].classList.toggle(`up`,c),(o||c)&&a.push(o?[t+10,n,r]:[t-r/2,n-22,r])}};let v=(e,t,r)=>{n.showCircle(e,r),h.material.color.set(r);let a=new _p;a.setAttribute(`position`,new X(r9(e,o,256,1.0045),3)),a.setIndex(Array.from({length:256},(e,t)=>[0,1,2,1,3,2].map(e=>e+t*2)).flat()),h.geometry.dispose(),h.geometry=a,m.forEach((e,n)=>{e.classList.toggle(`on`,t.includes(n)),e.classList.toggle(`end`,!f&&!!i?.includes(n))}),p.classList.toggle(`dream`,!!f)},y=e=>$(`option`,{value:String(e)},v7[e].name),b=[0,1].map(e=>$(`select.pick`,{"data-toy":e?`to`:`from`,onchange:t=>D(e,Number(t.target.value))},$(`option`,{value:`-1`},`Alison’s line`),x9.map(y))),x=$(`p.tally`,{"aria-live":`polite`}),S=$(`div`),C=$(`ol.onway`),w=$(`p`),T=m9({id:`width`,label:`Counts as “on the line” within`,min:10,max:300,step:10,value:o,show:e=>`${e} km`,set:e=>{o=e,j()}}),E=e=>{l=e,n.turnTo(v7[e],2.4),[...C.children].forEach((t,n)=>{let r=t.querySelector(`button`);c[n]===e?r.setAttribute(`aria-current`,`true`):r.removeAttribute(`aria-current`)})};function D(e,t){if(t<0)return k();let n=i?.[+!e]??(t===S9(`giza`)?S9(`nazca`):S9(`giza`));i9(v7[t],v7[n])?O(e?[n,t]:[t,n]):j()}function O(e,t=!0){i=e,a=r5(v7[e[0]],v7[e[1]]),j(),t&&n.turnTo(v7[e[0]],3.7)}function k(){i=null,a=t5(b7),j(),n.turnTo({lat:22,lon:52},3.7)}let A=()=>v7[i?i[0]:S9(`giza`)];function j(){f=null,re();let e=A(),t=t=>n9(a,e,v7[t]);c=v7.map((e,t)=>t).filter(e=>Math.abs(t(e).off)<=o||i?.includes(e)).sort((e,n)=>t(e).km%40029-t(n).km%40029),l=-1,b.forEach((e,t)=>{e.value=String(i?i[t]:-1)}),v(a,c,`#e8b45c`),x.replaceChildren(`This circle passes within `,$(`b`,null,`${o} km`),` of `,$(`b`,null,`${c.length} of our ${v7.length}`),` places.`);let n=i?new Set(i):new Set(v7.map((e,t)=>e.alison?t:-1)),r=c.filter(e=>!n.has(e)).length,s=t9(v7.length-n.size+ +!i,o);w.textContent=`${i?`Two of those are the ones you drew it through.`:c.length?`Alison names every one of these, or a near neighbour.`:``} Places that nobody used to draw it: ${r}. A circle thrown at the globe blindfold would catch about ${s<1.95?s.toFixed(1):Math.round(s)}.`,S.replaceChildren(ee(e)),C.replaceChildren(...c.map(e=>$(`li`,null,$(`button`,{type:`button`,onclick:()=>E(e)},$(`strong`,null,v7[e].name),$(`span`,null,i?.includes(e)?`you chose it`:`${Math.max(1,Math.round(Math.abs(t(e).off)))} km off`))))),ie()}function ee(e){let t=Math.max(200,o*2.5),n=e=>6+e/v9*368,r=e=>74-e/t*48,i=r(-o)-r(o),s=`<rect x="0" y="${r(o)}" width="380" height="${i}" fill="#e3b566" opacity=".2"/><path d="M0 74H380" stroke="#e3b566" stroke-width="1.5"/>`;v7.forEach((i,o)=>{let l=n9(a,e,i);if(Math.abs(l.off)>t)return;let u=c.includes(o);s+=`<circle cx="${n(l.km%40029).toFixed(1)}" cy="${r(l.off).toFixed(1)}" r="${u?4.5:3}" fill="${u?`#ffcf74`:`#a9a99c`}" stroke="#0a1216" stroke-width="2"><title>${i.name}, ${Math.round(Math.abs(l.off))} km off</title></circle>`});for(let e of[0,1e4,2e4,3e4,4e4])s+=`<text x="${n(Math.min(e,v9))}" y="140" text-anchor="${e===0?`start`:e===4e4?`end`:`middle`}">${e===0?`0 km`:e.toLocaleString(`en-GB`)}</text>`;return C9(380,146,`<text class="key" x="0" y="13">The circle, unrolled from ${e.name}</text>${s}`,`The circle laid flat, 40,000 km long, with ${c.length} places inside the ${o} km band.`)}let M=$(`p.verdict`,{"aria-live":`polite`}),N=$(`div`),P=$(`button.act`,{type:`button`,"data-toy":`shuffle`,onclick:()=>void oe()},`Shuffle the map ${y9.toLocaleString(`en-GB`)} times`),te=$(`button.act.quiet`,{type:`button`,"data-toy":`peek`,onclick:()=>ae()},`Show me one made-up map`),ne=11;function re(){d++,P.disabled=!1}function ie(){te.textContent=`Show me one made-up map`,M.textContent=`Move every place a random way, by up to ${u.toLocaleString(`en-GB`)} km. Find the best line on that made-up map. Do it again and again. How often does blind chance do as well as your ${c.length}?`,N.replaceChildren(F(new Map,0))}function ae(){if(re(),f){j();return}let e=E7(_9,u,f8(ne++)),t=T7(e,o);f={dirs:e,line:t};let r=e.map((e,t)=>t).filter(n=>w7(t.pole,[e[n]],o));v(t.pole,r,`#a5c8e4`),n.turnTo(n5(e[t.a]),3.7),te.textContent=`Back to the real map`,M.replaceChildren(`A map that never was. Its places are scattered by dice, and its best line still catches `,$(`strong`,null,`${t.count}`),`. Yours has ${c.length}.`)}async function oe(){f&&j(),re();let t=d,n=f8(ne++),i=new Map,a=c.length,s=y9;P.disabled=!0;let l=e9(_9,o,a,b9,f8(3)),p=0,m=performance.now();for(;p<s;){let a=performance.now(),c=a+Math.min(400,Math.max(24,a-m));for(m=a;p<s&&performance.now()<c;p++){let e=T7(E7(_9,u,n),o).count;i.set(e,(i.get(e)??0)+1)}if(N.replaceChildren(F(i,p)),P.textContent=`${p.toLocaleString(`en-GB`)} maps so far`,await new Promise(e=>setTimeout(e,r?0:16)),t!==d||!e.isConnected){P.textContent=`Shuffle the map ${y9.toLocaleString(`en-GB`)} times`;return}}P.disabled=!1,P.textContent=`Shuffle ${y9.toLocaleString(`en-GB`)} more`;let h=[...i].reduce((e,[t,n])=>e+(t>=a?n:0),0)/s;M.replaceChildren(`Throw one circle at the globe blindfold, and it does as well as yours `,$(`strong`,null,a9(l,b9)),`. Amazing! But look for the best line, as anybody would, and made-up maps do as well `,$(`strong`,null,a9(h,s)),h>.05?`. That is the difference between finding a line and choosing one.`:h>.001?`. That is rare. Worth a second look, with a list somebody else has chosen.`:`. That would be really striking. Check the width you chose, then go and tell somebody.`)}function F(e,t){let n=c.length,r=[...e.keys()],i=Math.max(2,Math.min(n,...r.length?r:[n-3])-1),a=Math.max(n,...r.length?r:[n+3])+1,o=a-i+1,s=380/Math.max(o,9),l=(380-s*o)/2,u=Math.min(24,s-2),d=Math.max(1,...e.values()),f=e=>l+(e-i+.5)*s,p=`<path d="M0 154H380" stroke="#ece4d255"/>`;for(let r=i;r<=a;r++){let a=e.get(r)??0,c=a/d*104,l=154-c,m=f(r)-u/2,h=Math.min(4,c);p+=`<g><rect class="hit" x="${f(r)-s/2}" y="34" width="${s}" height="120"/>${a?`<path class="mark" d="M${m} 154V${l+h}q0 ${-h} ${h} ${-h}h${u-2*h}q${h} 0 ${h} ${h}V154z" fill="${r>=n?`#cf9738`:`#7f8a88`}"/>`:``}<title>${r} places: ${a} of ${t} maps</title></g>`,(o<14||(r-i)%2==0)&&(p+=`<text x="${f(r)}" y="171" text-anchor="middle">${r}</text>`)}let m=f(n)-s/2,h=m>235.6;return p+=`<path d="M${m} 28V154" stroke="#b4b3a4" stroke-width="1.5" stroke-dasharray="6 4"/><text class="key" x="${m+(h?-6:6)}" y="37" text-anchor="${h?`end`:`start`}">As good as yours (${n})${h?` →`:` or better →`}</text>`,C9(380,194,`<text x="0" y="13">Made-up maps</text>${p}<text x="190" y="190" text-anchor="middle">places caught by the best line</text>`,t?`Of ${t} made-up maps, ${[...e].reduce((e,[t,r])=>e+(t>=n?r:0),0)} have a line that catches ${n} or more.`:`An empty chart, waiting for the shuffle.`)}return e.append(...s9([`Jim Alison found it: a ring tilted about 30° to the equator. Spin the globe and follow the gold band. Then draw a ring of your own: pick two places here, or tap them on the globe.`]),$(`div.toy`,null,$(`div.ends2`,null,$(`label`,null,`From`,b[0]),$(`label`,null,`Through`,b[1])),T),$(`div.acts`,null,$(`button.act`,{type:`button`,"data-toy":`sail`,onclick:()=>{let e=c.indexOf(l);f&&j(),c.length&&E(c[(e+1)%c.length])}},`Sail along it`),$(`button.act.quiet`,{type:`button`,"data-toy":`best`,onclick:()=>{let e=T7(_9,o);O([e.a,e.b])}},`Find the best line`),$(`button.act.quiet`,{type:`button`,"data-toy":`random`,onclick:()=>{for(;;){let e=Math.floor(Math.random()*v7.length),t=Math.floor(Math.random()*v7.length);if(e!==t&&i9(v7[e],v7[t])){O([e,t]);return}}}},`Any two`),$(`button.act.quiet`,{type:`button`,"data-toy":`alison`,onclick:k},`Alison’s line`)),x,S,C,w,$(`section`,null,$(`h2`,null,`Now make it fair`),$(`p`,null,`You have seen the line. Would a world with no plan in it have one too?`),M,N,$(`div.acts`,null,P,te),h9({kind:`choice`,id:`move`,label:`How far each place may move`,options:[{id:`500`,label:`500 km`},{id:`1500`,label:`1,500 km`},{id:`3000`,label:`3,000 km`}],value:`1500`,set:e=>{u=Number(e),f?j():(re(),ie())}})),$(`section`,null,$(`h2`,null,`The catch, in plain words`),...s9([`The line was drawn after the places were known. With 79 dots there are 3,081 lines to choose from, and we only hear about the best.`,`The width is a choice too. Slide it from 50 km to 100 km and Alison’s line gains one place, while the made-up maps gain two or three.`,`A small nudge keeps each place among its neighbours. A big one breaks up the busy belt from Egypt to India, which any good line will want to follow. So the odds change with the shuffle. No single number is the answer.`])),$(`section`,null,$(`h2`,null,`How sure is anyone?`),$(`div.claims`,null,v5.map(e=>d9(e)))),$(`section`,null,$(`h2`,null,`What would be really striking`),$(`ul`,null,[`Somebody names an empty spot on the line, says what lies there, and digs it up. One such find would outweigh every ring on this page.`,`A list of sites, chosen by people who have never heard of the line, that beats 999 shuffled maps in every 1,000 at a width fixed beforehand.`,`An old text, map or marker that says where the line runs.`].map(e=>$(`li`,null,e))),$(`p`,null,`Until then it is a ring worth following for its own sake. Few journeys would show you more.`)),$(`details.more`,null,$(`summary`,null,`The ${v7.length} places, and where they came from`),$(`p.small`,null,`We chose them from the World Heritage List, for fame and spread, before measuring anything, and have not changed them since. We did know the story of the line, and its best-known places are too famous to leave out. That tips the test a little in its favour. Some, like Tassili, cover hundreds of kilometres and get one dot.`),$(`table`,null,$(`thead`,null,$(`tr`,null,$(`th`,null,`Place`),$(`th`,null,`Lat, lon`))),$(`tbody`,null,x9.map(e=>{let t=v7[e];return $(`tr`,null,$(`td`,null,$(`a`,{href:y7(t),target:`_blank`,rel:`noopener`},t.name),`, ${t.where}`),$(`td`,null,`${t.lat.toFixed(2)}, ${t.lon.toFixed(2)}`))}))))),k(),()=>{d++,n.onFrame=g,n.scene.remove(h),h.geometry.dispose(),h.material.dispose(),p.remove(),document.body.classList.remove(`own-marks`)}}},T9=[{id:`pi`,sign:`π`,name:`how many times a circle’s width goes round it`,value:Math.PI},{id:`phi`,sign:`φ`,name:`the golden ratio`,value:(1+Math.sqrt(5))/2},{id:`e`,sign:`e`,name:`the number of steady growth`,value:Math.E},{id:`root2`,sign:`√2`,name:`the diagonal of a square`,value:Math.SQRT2},{id:`root3`,sign:`√3`,name:`the long diagonal of a cube`,value:Math.sqrt(3)},{id:`root5`,sign:`√5`,name:`the diagonal of a double square`,value:Math.sqrt(5)},{id:`year`,sign:`365.24`,name:`the days in a year, wherever the decimal point falls`,value:3.652422},{id:`c`,sign:`c`,name:`the speed of light in metres a second, wherever the decimal point falls`,value:2.99792458}],E9=[1,2,4];function eS(e,t,n=T9){let r=[];for(let i=0;i<e.length;i++)for(let a=0;a<e.length;a++)if(i!==a)for(let o of E9){let s=o*e[i].m/e[a].m;for(let e of n){let n=e.id===`year`||e.id===`c`?s/10**Math.round(Math.log10(s/e.value)):s,c=Math.abs(n/e.value-1);c<=t&&r.push({target:e,times:o,a:i,b:a,value:s,off:c})}}return r.sort((e,t)=>e.off-t.off)}function tS(e,t){let n=e.map(e=>Math.log(e.m)),r=Math.min(...n),i=Math.max(...n);return e.map(e=>({name:e.name,m:Math.exp(r+t()*(i-r))}))}function nS(e,t,n=200,r=7){let i=f8(r),a=0;for(let r=0;r<n;r++)a+=eS(tS(e,i),t).length;return a/n}var rS=e=>Math.atan(7/e)*180/Math.PI,iS=e=>4*e/7,aS=6356.752,oS=2*Math.PI*6378.137,sS={side:230.363,height:146.6};function cS(e){let t=e*Math.PI/180;return 111132.92-559.82*Math.cos(2*t)+1.175*Math.cos(4*t)}var lS=299792458,uS=29.97917,dS=e=>cS(uS)/10**e,fS=()=>(lS/1e7-uS)*cS(uS),pS=t({default:()=>TS}),mS=[{name:`side of the base`,m:sS.side},{name:`height`,m:sS.height},{name:`slope of a face`,m:Math.hypot(sS.height,sS.side/2)},{name:`Grand Gallery, length`,m:46.68},{name:`King’s Chamber, length`,m:10.47},{name:`King’s Chamber, width`,m:5.23},{name:`King’s Chamber, height`,m:5.8},{name:`stone coffer, length`,m:2.276}],hS=[{name:`length`,m:2.39},{name:`width`,m:1.88},{name:`eaves`,m:1.55},{name:`ridge`,m:1.98},{name:`door, height`,m:1.65},{name:`door, width`,m:.74},{name:`window`,m:.61},{name:`spade`,m:1.02}],gS=(e,t,n,r,i=[])=>{let a=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);a.setAttribute(`viewBox`,`0 0 ${e} ${t}`),a.setAttribute(`class`,`draw`),a.setAttribute(`role`,`img`),a.setAttribute(`aria-label`,r),a.innerHTML=n;for(let e of i){let t=document.createElementNS(`http://www.w3.org/2000/svg`,`text`);t.setAttribute(`class`,`tag`),t.setAttribute(`x`,String(e.x)),t.setAttribute(`y`,String(e.y)),t.dataset.size=String(e.i),t.textContent=e.text,a.append(t)}return a},_S=(e,t,n,r,i,a,o,s,c=`middle`)=>`<path class="size" data-size="${e}" d="M${t} ${n}L${r} ${i}"/><text class="tag" data-size="${e}" x="${o}" y="${s}" text-anchor="${c}">${a}</text>`;function vS(){let e=250/230.363,t=186-146.6*e,n=10*e,r=186-21*e,i=46.68*e,a=26*Math.PI/180,o=179+i*Math.cos(a),s=r-i*Math.sin(a);return gS(380,330,`<path class="face" d="M66 186L191 ${t}V186z"/><path class="shade" d="M191 ${t}L316 186H191z"/><clipPath id="stone"><path d="M66 186L191 ${t}L316 186z"/></clipPath><path clip-path="url(#stone)" stroke="#0a1216" stroke-width=".5" opacity=".28" d="${Array.from({length:36},(e,t)=>`M66 ${(186-t*4.4).toFixed(1)}h250`).join(``)}"/><path d="M14 186H366" class="line" opacity=".5"/><path d="M34 186v-1.9" stroke="#ece4d2" stroke-width=".8"/><text class="soft" x="34" y="179" text-anchor="middle">you</text>
    <path d="M179 ${r}L${o} ${s}h10" stroke="#0a1216" stroke-width="7" fill="none"/><rect x="${o+8}" y="${s-5}" width="10" height="7" fill="#0a1216"/>
    ${_S(0,66,195,316,195,`230.36 m`,191,213)}${_S(1,191,186,191,t,``,0,0)}<text class="tag" data-size="1" x="205" y="30.90327005638926">146.6 m high, when new</text>${_S(2,191,t,66,186,`face, 186.4 m`,114,78.90327005638926,`end`)}${_S(3,179,r,o,s,`gallery, 46.7 m`,374,86.90327005638926,`end`)}<path d="M${o-18} ${s+5}L292 90.90327005638926" stroke="#ece4d244"/>
    <path d="M${o+13} ${s+3}L179.62501790652146 237.05586400593847M${o+9} ${s+3}L66 237.05586400593847" stroke="#ece4d233" fill="none"/>
    <rect x="66" y="237.05586400593847" width="113.62501790652145" height="62.94413599406154" fill="#1b2529" stroke="#ece4d255"/><rect x="74" y="${300-1.05*n}" width="${2.276*n}" height="${1.05*n}" fill="#7d6240"/><path d="M147.81001289269545 300v${-1.1*n}M144.81001289269545 ${300-.8*n}h6" stroke="#ece4d2" stroke-width="4" stroke-linecap="round"/><circle cx="147.81001289269545" cy="${300-1.55*n}" r="2.6" fill="#ece4d2"/>
    ${_S(4,66,305,179.62501790652146,305,`King’s Chamber, 10.47 m`,122.81250895326073,322)}${_S(6,59,300,59,237.05586400593847,`5.8 m`,53,272.52793200296924,`end`)}${_S(5,191.62501790652146,300,231.35579064346274,300-5.23*n*.7,`width, 5.23 m`,237.62501790652146,286,`start`)}${_S(7,74,300-1.05*n-6,98.70014715904898,300-1.05*n-6,`coffer, 2.28 m`,74,300-1.05*n-13,`start`)}`,`The Great Pyramid cut open, with its King’s Chamber drawn ten times larger, and eight sizes marked.`)}function yS(){let e=.5,t=-.13,n=2.39*80*e,r=2.39*80*t,i=153.2,a=228.39999999999998,o=59.2,s=i-o/2,c=260.4,l=48.8;return gS(380,268,`<path d="M10 226H370" class="line" opacity=".5"/><path d="M${a} 226l${n} ${r}v-124L${a} 102z" fill="#5d4a34"/>${[.2,.4,.6,.8,1,1.2,1.4].map(e=>`<path d="M78 ${226-e*80}H${a}l${n} ${r}" stroke="#0a121640" fill="none"/>`).join(``)}<path d="M78 226V102L${i} 67.6L${a} 102V226z" fill="#8a6b45" fill-opacity=".9"/>
    <path d="M${i} 64.6l${n} ${r}L332 80.144L236.39999999999998 105z" fill="#46564f"/><path d="M70 105L${i} 64.6L236.39999999999998 105" stroke="#2c3733" stroke-width="5" fill="none"/>${[.2,.4,.6,.8,1,1.2,1.4].map(e=>`<path d="M78 ${226-e*80}H${a}" stroke="#0a121633"/>`).join(``)}
    <rect x="${s}" y="94" width="${o}" height="132" fill="#6b5133" stroke="#3d2f1e"/><circle cx="174.8" cy="150" r="2.5" fill="#d8c9a4"/><path d="M${c} 149.68l${l*e*1.6} ${l*t*1.6}v-36l${-48.8*e*1.6} ${-48.8*t*1.6}z" fill="#9db7bd" stroke="#3d2f1e"/>
    <g transform="translate(350 226)"><path d="M0 -20V-81.6M-6 -81.6h12" stroke="#a58456" stroke-width="4"/><path d="M-8 -30h16v18q-8 12 -16 0z" fill="#93a1a3"/></g>
    ${_S(0,231.39999999999998,234,327,209.144,`length, 2.39 m`,290.2,253)}${_S(1,78,235,a,235,`width, 1.88 m`,i,253)}${_S(2,64,226,64,102,`eaves`,58,116,`end`)}<text class="tag" data-size="2" x="58" y="132" text-anchor="end">1.55</text>${_S(3,16,226,16,67.6,`ridge, 1.98 m`,12,67.6-8,`start`)}<path d="M16 67.6H${i}" stroke="#ece4d233"/>
    ${_S(4,117.6,226,117.6,94,`door`,i,150)}<text class="tag" data-size="4" x="${i}" y="167" text-anchor="middle">1.65</text>${_S(5,s,214,182.8,214,`0.74`,i,207)}${_S(6,c,155.68,299.44,145.52960000000002,`window, 0.61`,278.4,175.68)}${_S(7,364,226,364,144.4,`spade`,352,120.4)}<text class="tag" data-size="7" x="352" y="136.4" text-anchor="middle">1.02</text>`,`An ordinary garden shed and a spade, with eight sizes marked.`)}function bS(e){let t=Math.max(...e.map(e=>e.m),0),n=e.slice(0,8);return gS(380,268,n.map((e,n)=>`<path class="size rod" data-size="${n}" d="M20 ${38+n*28}h${(e.m/t*340).toFixed(1)}"/>`).join(``)||`<text x="190" y="130" text-anchor="middle">Nothing measured yet</text>`,`${n.length} sizes of your own, drawn as rods.`,n.map((e,t)=>({x:20,y:30+t*28,i:t,text:`${e.name}, ${e.m}`})))}function xS(){let e=`pyramid`,t=`pi`,n=0,r=[{name:`door, height`,m:1.98},{name:`door, width`,m:.76},{name:`table, length`,m:0},{name:`table, height`,m:0},{name:`book, height`,m:0},{name:`you, height`,m:0},{name:``,m:0},{name:``,m:0}],i=()=>e===`pyramid`?mS:e===`shed`?hS:r.filter(e=>e.m>0).map(e=>({...e,name:e.name.trim()||`something`})),a=$(`div`),o=$(`div.pic`),s=$(`div.found`,{"aria-live":`polite`}),c=$(`div.signs`,{role:`group`,"aria-label":`Hunt for`}),l=$(`div`),u=$(`button.act.quiet`,{type:`button`,"data-toy":`next-find`,onclick:()=>{n++,f()}},`Next nearest`),d=e=>e.times===1?`The `:e.times===2?`Twice the `:`Four times the `;function f(){let r=i(),a=T9.find(e=>e.id===t),l=eS(r,.05,[a]),f=e===`pyramid`&&t===`pi`?l.findIndex(e=>e.a===0&&e.b===1&&e.times===2):0,p=n%Math.max(1,l.length),m=f>0?p===0?l[f]:l[p<=f?p-1:p]:l[p],h=f>0&&m?.a===1&&m.b===3;for(let e of c.children)e.setAttribute(`aria-pressed`,String(e.dataset.toy===`hunt:${t}`));if(u.hidden=l.length<2,o.querySelectorAll(`[data-size]`).forEach(e=>{let t=Number(e.dataset.size);e.classList.toggle(`top`,m?.a===t),e.classList.toggle(`under`,m?.b===t)}),!m){s.replaceChildren($(`p.recipe`,null,r.length<2?`Type in two sizes or more, and we will hunt.`:`No ${a.sign} within 5% here. Measure one more thing.`));return}let g=m.value>=100?2:4,_=m.off*100;s.replaceChildren($(`p.recipe`,null,d(m),$(`span.t`,null,r[m.a].name),`, divided by the `,$(`span.u`,null,r[m.b].name)),$(`p.big`,null,m.value.toFixed(g),` `,$(`small`,null,`${a.sign===`c`?`speed of light, 299,792,458`:a.sign===`365.24`?`days in a year, 365.2422`:`${a.sign} is ${a.value.toFixed(4)}`}`)),$(`p`,null,`${_<.1?`Out by less than one part in a thousand.`:_<1?`Out by ${_.toFixed(1)}%.`:`Out by ${_.toFixed(1)}%. A stretch.`} ${h?`It beats the famous one, and nobody has ever written a book about it.`:f>0&&p===0?`This is the one the books are about.`:`${a.name[0].toUpperCase()}${a.name.slice(1)}.`}`))}function p(){let t=.01,n=(e,t,n,r)=>[$(`dt${r?`.me`:``}`,null,e),$(`dd${r?`.me`:``}`,null,$(`i`,{style:`width:${Math.min(100,t/u*100)*.8}%`}),n)],r=i(),a=eS(mS,t).length,o=eS(hS,t).length,s=nS(mS,t),c=e===`room`&&r.length>1?eS(r,t).length:0,u=Math.max(a,o,s,c,1);l.replaceChildren($(`dl.bars`,null,n(`Great Pyramid`,a,String(a),e===`pyramid`),n(`Garden shed`,o,String(o),e===`shed`),c||e===`room`?n(`Your room (${r.length} sizes)`,c,String(c),!0):[],n(`Eight sizes from a hat`,s,`about ${Math.round(s)}`,!1)))}let m=()=>o.replaceChildren(e===`pyramid`?vS():e===`shed`?yS():bS(i()));function h(t){e=t,n=0,a.replaceChildren(),t===`room`&&a.append($(`p`,null,`Fetch a tape measure. Metres, feet or hands will do, as long as you use the same one throughout.`),$(`table.sizes`,null,$(`thead`,null,$(`tr`,null,$(`th`,null,`What`),$(`th`,null,`Size`))),$(`tbody`,null,r.map((e,t)=>$(`tr`,null,$(`td`,null,$(`input`,{type:`text`,value:e.name,"aria-label":`Thing ${t+1}`,"data-toy":`name-${t}`,oninput:t=>{e.name=t.target.value,m(),f()}})),$(`td`,null,$(`input`,{type:`number`,min:`0`,step:`any`,inputMode:`decimal`,value:e.m?String(e.m):``,"aria-label":`Size ${t+1}`,"data-toy":`size-${t}`,oninput:t=>{let r=Number(t.target.value);e.m=Number.isFinite(r)&&r>0?r:0,n=0,m(),f(),p()}}))))))),m(),f(),p()}c.append(...T9.map(e=>$(`button`,{type:`button`,"data-toy":`hunt:${e.id}`,"aria-label":e.name,title:e.name,onclick:()=>{t=e.id,n=0,f()}},e.sign)));let g=h9({kind:`choice`,id:`where`,label:`Where shall we look?`,options:[{id:`pyramid`,label:`Great Pyramid`},{id:`shed`,label:`Garden shed`},{id:`room`,label:`Your room`}],value:`pyramid`,set:e=>h(e)});return h(`pyramid`),$(`section`,null,g,a,o,$(`p.small`,null,`Hunt for`),c,s,u,$(`h3`,null,`Famous numbers found to within 1%, any of the eight`),l,s9([`Each place gets eight sizes and the same rule: divide one by another, and you may double or quadruple the top. That makes 168 sums. Chance fills in the rest.`,`The pyramid does have one thing the shed has not. Its famous π and its φ both come out of the one great outside slope, and they come as a pair. So the slope is the thing to ask about.`]),$(`div.claims`,null,n7.hunt.map(e=>d9(e))),$(`p.small`,null,`Pyramid: base from the 2015 survey, the height and rooms as usually given. Shed: a shop’s own sizes for an eight foot by six. The window and the spade are ours.`))}function SS(){let e=5.5,t=$(`div.pic`),n=$(`p`,{"aria-live":`polite`}),r=()=>{let r=e*19,i=iS(e),a=e===5.5,o=``;for(let e=0;e<=7;e++)o+=`<path d="M${60+r} ${176-e*19}h7" stroke="#8fd0b9" stroke-width="1.5"/>`;for(let t=0;t<=Math.floor(e);t++)o+=`<path d="M${60+r-t*19} 176v7" stroke="#ffcf74" stroke-width="1.5"/>`;let s=7/e*59;t.replaceChildren(gS(380,216,`<path class="face" d="M60 176L${60+r} 43V176z"/><path d="M${60+r} 176V43" class="under size"/><path d="M60 176H${60+r}" class="top size"/>${o}<text x="${60+r+12}" y="113.5" fill="#8fd0b9">7 up</text><text x="${60+r/2}" y="200" text-anchor="middle">${String(e).replace(`.5`,`½`).replace(`.25`,`¼`).replace(`.75`,`¾`)} palms across</text>
      <path class="face" d="M241 176L300 ${176-s}V176z"/><path class="shade" d="M300 ${176-s}L359 176H300z"/><text x="300" y="200" text-anchor="middle">${rS(e).toFixed(1)}°</text>${a?`<circle cx="300" cy="${176-s}" r="${s}" fill="none" stroke="#ffcf74" stroke-width="1.5" stroke-dasharray="3 4" clip-path="inset(0)"/>`:``}`,`A slope of ${e} palms across for 7 up: ${rS(e).toFixed(1)} degrees.`)),n.replaceChildren(`Way round ÷ twice the height = `,$(`strong`,null,`4 × ${e} ÷ 7 = ${i.toFixed(3)}`),`. ${a?`There it is: 22/7, the pi of every schoolroom. The ring has the pyramid’s height for its radius, and is as long as the way round the base.`:e===5.25?`That is exactly 3. Khafre’s pyramid next door was built like this.`:e===5?`Nothing anybody would write a book about.`:Math.abs(i-Math.PI)<.2?`Near pi, and no nearer than its neighbours.`:`No famous number here. Try another.`}`)};return r(),$(`section`,null,$(`h2`,null,`Where the pi came from, perhaps`),$(`p`,null,`An Egyptian mason had no degrees. He gave a slope as so many palms across for one cubit up, and a cubit is seven palms. Slide it, and stop at the pyramids.`),t,$(`div.toy`,null,m9({id:`seked`,label:`Palms across for each cubit up`,min:4,max:7,step:.25,value:e,show:e=>`${e}`,set:t=>{e=t,r()}}),n),$(`p`,null,`There are only thirteen stops on this slider. One of them had to be the nearest to pi.`),$(`div.claims`,null,n7.slope.map(e=>d9(e))))}function CS(){let e=2e4,t=$(`div.pic`),n=$(`div.twin`),r=$(`p`,{"aria-live":`polite`}),i=()=>{var i=e,a=sS.height*i/1e3,o=4*sS.side*i/1e3;let s={height:a,round:o,heightOff:a/aS-1,roundOff:o/oS-1},c=s.height/aS*128,l=s.round/(2*Math.PI)/6378.137*128*(Math.PI/4),u=e=>`${Math.abs(e*100).toFixed(1)}% ${e<0?`short`:`over`}`,d=Math.abs(s.heightOff)<.01&&Math.abs(s.roundOff)<.01;t.replaceChildren(gS(380,186,`<defs><radialGradient id="sea" cx=".4" cy=".25" r=".9"><stop offset="0" stop-color="#3f7f8c"/><stop offset="1" stop-color="#0d2a36"/></radialGradient></defs><path d="M62 158A128 128 0 0 1 318 158z" fill="url(#sea)"/>${[.5,.866].map((e,t)=>{let n=158-e*128,r=[.866,.5][t]*128;return`<path d="M${190-r} ${n}H${190+r}" stroke="#ece4d226"/>`}).join(``)}
      <path d="M${190-l} 158L190 ${158-c}L${190+l} 158z" fill="#d9a552" opacity=".82"/><path d="M190 ${158-c}L${190+l} 158H190z" fill="#0a1216" opacity=".28"/><path d="M48 158H332" stroke="#ece4d2" stroke-width="1.2"/><circle cx="190" cy="30" r="3.5" fill="#ece4d2"/><text x="199" y="26">pole</text><text x="190" y="178" text-anchor="middle">equator</text>`,`The pyramid enlarged ${e} times, standing inside the northern half of the Earth.`)),n.replaceChildren($(`p`,null,$(`span`,null,`Height, against pole to centre`),$(`b`,null,`${Math.round(s.height).toLocaleString(`en-GB`)} km`),$(`span`,null,`${Math.round(aS).toLocaleString(`en-GB`)}: ${u(s.heightOff)}`)),$(`p`,null,$(`span`,null,`Way round, against the equator`),$(`b`,null,`${Math.round(s.round).toLocaleString(`en-GB`)} km`),$(`span`,null,`${Math.round(oS).toLocaleString(`en-GB`)}: ${u(s.roundOff)}`))),r.textContent=d?e===43200?`Here it is: 43,200, or 600 × 72. The tip touches the pole and the base goes round the equator. Notice that both came right together.`:`The tip is at the pole. Any scale from about 43,060 to 43,790 fits both to within 1%.`:e<43056?`Grow it until the tip meets the pole.`:`Too big. It has burst through the top of the world.`},a=m9({id:`scale`,label:`Blow the pyramid up`,min:1e4,max:6e4,step:100,value:e,show:e=>`${e.toLocaleString(`en-GB`)} times`,set:t=>{e=t,i()}});return i(),$(`section`,null,$(`h2`,null,`The Earth in the pyramid`),$(`p`,null,`Graham Hancock and Robert Bauval see a scale model of the northern half of the world, 43,200 times smaller. Try it.`),t,$(`div.toy`,null,a,n,r),$(`div.acts`,null,$(`button.act`,{type:`button`,"data-toy":`hancock`,onclick:()=>{e=43200,a.put(e),i()}},`Set it to 43,200`)),$(`p`,null,`Two bull’s-eyes with one arrow. A globe’s girth is 2π times its radius, and so is the pyramid’s to its height. Once one fits, the other must. What is left to explain is the slope, and the roundness of one number.`),$(`div.claims`,null,n7.earth.map(e=>d9(e))))}function wS(){let e=2,t=$(`div.pic`),n=$(`p.digits`),r=$(`p`,{"aria-live":`polite`}),i=`29.9792458`,a=e=>e>=1e3?`${(e/1e3).toFixed(+(e<1e4))} km`:e>=10?`${Math.round(e)} m`:e>=1?`${e.toFixed(1)} m`:`${(e*100).toFixed(0)} cm`,o=()=>{let o=dS(e),s=150/230.4,c=fS()*s,l=o*s,u=100-c;n.replaceChildren($(`b`,null,i.slice(0,3+e)),$(`i`,null,i.slice(3+e)),`° N`),t.replaceChildren(gS(380,200,`<rect width="380" height="200" fill="#a98f62"/><rect x="115" y="25" width="150" height="150" fill="#d2b27a"/><path d="M115 175L190 100L265 175z" fill="#ead09a"/><path d="M265 25L190 100L265 175z" fill="#8d7347"/><path d="M115 25L190 100L265 25z" fill="#725c38"/>
      <clipPath id="plan"><rect width="380" height="200"/></clipPath><rect clip-path="url(#plan)" x="0" y="${u-l/2}" width="380" height="${Math.max(1.5,l)}" fill="#7fe0ff" opacity="${e<3?.35:.8}"/><text x="370" y="190" text-anchor="end" style="fill:#0a1216">230 m across, from above</text>`,`The pyramid from above, with a strip ${a(o)} tall marking every latitude that starts with these digits.`)),r.textContent=`With ${e===0?`no decimals`:`${e} decimal${e===1?``:`s`}`}, the strip of ground is ${a(o)} from north to south. ${e<=1?`Half of Cairo would fit in it.`:e===2?`Room enough for Khufu’s pyramid and Khafre’s beside it.`:e===3?`About half the pyramid. This much is a real hit: a one-in-many chance.`:e===4?`A strip along the middle, 8 metres north of the centre. Any latitude on the base could have been claimed.`:`Finer than the target. A pyramid 230 metres wide cannot point to it.`}`};return o(),$(`section`,null,$(`h2`,null,`The speed of light, in the address`),$(`p`,null,`Light goes ${299792458 .toLocaleString(`en-GB`)} metres in a second. The Great Pyramid stands at 29.979° north. Add digits, and see how much ground each one leaves you.`),n,t,$(`div.toy`,null,m9({id:`decimals`,label:`Decimals of latitude`,min:0,max:7,step:1,value:e,show:e=>String(e),set:t=>{e=t,o()}}),r),$(`p`,null,`It is a splendid coincidence, and the metre gives it away. Count in cubits, or feet, and the digits are gone.`),$(`div.claims`,null,n7.light.map(e=>d9(e))))}var TS={id:`numbers`,title:`Pi in the pyramid, and in the shed`,hook:`The Great Pyramid has pi in it. Before you gasp, let us go and look in a garden shed.`,open(e,t){t.globe?.turnTo({lat:29.98,lon:31.13},2.4),e.classList.add(`numbers`),e.append(xS(),SS(),CS(),wS(),$(`section`,null,$(`h2`,null,`What would settle it`),$(`ul`,null,[`A papyrus, or a mason’s mark, that ties a pyramid to a circle.`,`A row of pyramids whose slopes creep towards pi as the builders learned. So far they jump between simple counts of palms.`,`A measurement predicted first and found afterwards, inside a space nobody has opened.`].map(e=>$(`li`,null,e))),$(`p`,null,`There may well be such a space. In 2017 cosmic rays showed a hidden void at least 30 metres long above the Grand Gallery, and nobody knows what it is for. `,$(`a`,{href:`https://arxiv.org/abs/1711.01576`,target:`_blank`,rel:`noopener`},`Discovery of a big void in Khufu’s Pyramid by observation of cosmic-ray muons`),` (Morishima and others, Nature).`)));let n=$(`div`,{id:`bench`});document.getElementById(`marks`).after(n),document.body.classList.add(`own-marks`);let r=[...e.querySelectorAll(`.pic`)],i=r[0],a=()=>{let e=i.firstElementChild;e&&n.replaceChildren(e.cloneNode(!0))},o=e=>{e&&e!==i&&(i=e,a())};e.addEventListener(`scroll`,()=>{let t=e.getBoundingClientRect().top+e.clientHeight*.45;o(r.filter(e=>e.closest(`section`).getBoundingClientRect().top<t).at(-1)??r[0])},{passive:!0}),e.addEventListener(`input`,e=>o(e.target.closest(`section`)?.querySelector(`.pic`)??void 0));let s=new MutationObserver(a);for(let e of r)s.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`class`]});return a(),()=>{s.disconnect(),n.remove(),document.body.classList.remove(`own-marks`)}}},ES=25772,eC=23.4392911*V,tC=e=>[e[0],e[1]*Math.cos(eC)+e[2]*Math.sin(eC),-e[1]*Math.sin(eC)+e[2]*Math.cos(eC)],nC=e=>{let t=ai(tC(e));return{lon:ui(Math.atan2(t[1],t[0])/V),lat:Math.asin(Math.max(-1,Math.min(1,t[2])))/V}};function rC(e,t){let n=Math.tan((90-t)/2*V),r=e*V;return[n*Math.sin(r),-n*Math.cos(r)]}var iC=e=>{let{lon:t,lat:n}=nC(e);return rC(t,n)},aC=e=>iC(_i(e));function oC(e,t=120){let n=_i(e),r=ai(ii([1,0,0],n)),i=ii(n,r);return Array.from({length:t+1},(e,n)=>{let a=n/t*2*Math.PI,o=Math.cos(a),s=Math.sin(a);return iC([r[0]*o+i[0]*s,r[1]*o+i[1]*s,r[2]*o+i[2]*s])})}function sC(e=.1){let t=[];for(let n=0;n<360;n+=e){let r=la(n),i=t[t.length-1];i?.name===r?i.to=n+e:t.push({name:r,from:n,to:n+e})}let n=t[0],r=t[t.length-1];return n.name===r.name&&t.length>1&&(r.to=n.to+360,t.shift()),t}var cC=[{name:`Polaris`,ra:37.955,dec:89.264},{name:`Kochab`,ra:222.676,dec:74.156},{name:`Thuban`,ra:211.097,dec:64.376},{name:`Edasich`,ra:231.232,dec:58.966},{name:`Vega`,ra:279.235,dec:38.784},{name:`Deneb`,ra:310.358,dec:45.28},{name:`Alderamin`,ra:319.645,dec:62.586},{name:`Errai`,ra:354.837,dec:77.632},{name:`Iota Herculis`,ra:264.866,dec:46.006},{name:`Tau Herculis`,ra:244.935,dec:46.313}],lC=nC(Si(201.298,-11.161)).lon,uC=e=>di(ca(e)+180,lC),dC=(e,t)=>{let n=Math.max(1,Math.ceil(Math.abs(t-e)/5e3)),r=0;for(let i=0;i<n;i++)r+=di(ca(e+(t-e)*i/n),ca(e+(t-e)*(i+1)/n));return r},fC=e=>e/360*ES;function pC(e){if(e<1||!Number.isInteger(e))return!1;for(let t of[2,3,5])for(;e%t===0;)e/=t;return e===1}var mC=e=>e%72==0||e%54==0;function hC(e,t){let n=0,r=0;for(let i=e;i<=t;i++)pC(i)&&(n++,mC(i)&&r++);return{all:n,hailed:r}}var gC=t({default:()=>SC}),_C=r(12e3),vC=_C+25772,yC=e=>Math.min(vC,Math.max(_C,e)),bC=(e,t,n,r)=>{let i=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);return i.setAttribute(`viewBox`,`0 0 ${e} ${t}`),i.setAttribute(`class`,`draw`),i.setAttribute(`role`,`img`),i.setAttribute(`aria-label`,r),i.innerHTML=n,i},xC=[{n:72,where:`Seventy-two plotters shut Osiris in his chest, in Plutarch’s telling.`,sky:`72 years for one degree`,house:`360 ÷ 5: a fifth of a round year`,source:h7},{n:108,where:`Fifty-four gods and fifty-four demons pull the serpent at each gate of Angkor Thom.`,sky:`72 + half of 72`,house:`12 × 9: twelve months or signs, nine planets of Indian sky lore`,source:m7},{n:540,where:`Valhalla has five hundred doors and forty more.`,sky:`72 × 7½`,house:`9 × 60. But a Norse “hundred” could be 120, and then the doors are 640`,source:g7},{n:2160,where:`The age of one zodiac sign, in Hamlet’s Mill and Hancock’s books. We have found no ancient text that uses it so.`,sky:`72 × 30 degrees`,house:`6 × 360: six round years of days`,source:h7},{n:10800,where:`Bricks in the Vedic fire altar.`,sky:`72 × 150`,house:`360 days × 30 hours: the text says so itself`,source:f7},{n:25920,where:`The whole turn, in Hancock’s reckoning. The real figure today is nearer 25,772.`,sky:`72 × 360`,house:`12 × 2,160`,source:h7},{n:432e3,where:`Years of the kings before the Flood, in Berossus. Syllables in the Rigveda, by the Satapatha Brahmana. And 540 doors × 800 warriors.`,sky:`72 × 6,000`,house:`120 × 3,600: Babylon’s own way of writing a big round number`,source:p7}],SC={id:`precession`,title:`The slowest wheel`,hook:`The whole sky turns once in 26,000 years. Somebody noticed. The question is who, and when.`,async open(e,t){let n=t.theatre.quality.calm,o=$(`canvas`,{id:`wheel`,role:`img`}),s=$(`div`,{id:`wheel-says`}),c=o.getContext(`2d`),l=i,u=!1,d=0,f=1,p=1,m=1,h=0,g=0,_=null,v=!1;document.body.classList.add(`own-marks`),document.getElementById(`marks`).after(o,s);let y=new AbortController,[b,x]=await Promise.all([fetch(`data/stars.bin`).then(e=>e.arrayBuffer()).then(fa),fetch(`data/figures.json`).then(e=>e.json())]),S=()=>{u=!0,d++,y.abort(),o.remove(),s.remove(),document.body.classList.remove(`own-marks`)};if(!e.isConnected){S();return}let C=Array.from({length:b.count},(e,t)=>iC([b.dir[t*3],b.dir[t*3+1],b.dir[t*3+2]])),w=Array.from({length:301},(e,t)=>aC(_C+(vC-_C)*t/300)),T=sC(),E=e=>h+e[0]*m,D=e=>g+e[1]*m;function O(e){let t=$(`canvas`,{width:f*e,height:p*e}),n=t.getContext(`2d`);n.scale(e,e);let r=n.createRadialGradient(h,g,0,h,g,m*1.9);r.addColorStop(0,`#13293a`),r.addColorStop(.5,`#0c1a26`),r.addColorStop(1,`#060b10`),n.fillStyle=r,n.fillRect(0,0,f,p),n.lineWidth=1,n.strokeStyle=`#8fb4c936`,n.beginPath();for(let e of x.figures)for(let t of e.lines)t.forEach((e,r)=>{let i=C[e];Math.hypot(...i)>1.6||(r&&Math.hypot(...C[t[r-1]])<=1.6?n.lineTo(E(i),D(i)):n.moveTo(E(i),D(i)))});n.stroke();for(let e=0;e<b.count;e++){let t=C[e],r=b.mag[e];if(r>(m<200?4.8:5.8))continue;let i=E(t),a=D(t);if(i<-5||a<-5||i>f+5||a>p+5)continue;let o=Math.max(.5,(m<200?2.2:3)*10**(-.13*r)),s=ha(b.bv[e]).map(e=>Math.round(255*e**(1/2.2)));n.globalAlpha=Math.min(1,1.15-r*.14),n.fillStyle=`rgb(${s.join()})`,n.beginPath(),n.arc(i,a,o,0,7),n.fill(),r<1.6&&(n.globalAlpha=.13,n.beginPath(),n.arc(i,a,o*3.4,0,7),n.fill())}n.globalAlpha=1;let i=e=>(e-90)*Math.PI/180,a=Math.max(13,m*.075);T.forEach((e,t)=>{n.beginPath(),n.arc(h,g,m+a/2,i(e.from)+.004,i(e.to)-.004),n.lineWidth=a,n.strokeStyle=t%2?`#e3b5662e`:`#e3b5661c`,n.stroke()}),n.lineWidth=1.2,n.strokeStyle=`#e3b566aa`,n.beginPath(),n.arc(h,g,m,0,7),n.stroke(),n.fillStyle=`#ece4d2`,n.textAlign=`center`,n.textBaseline=`middle`,n.font=`italic ${Math.max(11,Math.min(17,m*.052))}px "IM Fell English", serif`;for(let e of T){if(e.to-e.from<12)continue;let t=((e.from+e.to)/2%360+360)%360,r=m<200?e.name.slice(0,3):e.name,o=t>95&&t<265,s=[...r].map(e=>n.measureText(e).width+1),c=s.reduce((e,t)=>e+t,0),l=m+a/2,u=-c/2;for(let[e,a]of[...r].entries()){let r=s[e],c=i(t)+(o?-1:1)*(u+r/2)/l;n.save(),n.translate(h+Math.cos(c)*l,g+Math.sin(c)*l),n.rotate(c+Math.PI/2*(o?-1:1)),n.fillText(a,0,1),n.restore(),u+=r}}return t}function k(){let t=Math.min(2,devicePixelRatio||1);f=o.clientWidth,p=o.clientHeight,o.width=f*t,o.height=p*t,c.setTransform(t,0,0,t,0,0);let n=e.getBoundingClientRect().left,r=n<60,i=r?0:Math.max(0,f-n),a=r?42:56;m=Math.min(f-i,p-a)*(r?.42:.405),h=(f-i)/2,g=a+(p-a)/2-(r?4:6),_=O(t),j()}let A=(e,t,n,r,i=`left`)=>{c.textAlign=i,c.textBaseline=`middle`,c.lineWidth=4,c.strokeStyle=`#0a1216cc`,c.strokeText(e,t,n),c.fillStyle=r,c.fillText(e,t,n)};function j(){if(u||!_)return;c.drawImage(_,0,0,f,p);let e=m<200,t=aC(l),n=ca(l),r=function(e){let t=_i(e);return cC.map(e=>({name:e.name,off:oi(t,Si(e.ra,e.dec))})).sort((e,t)=>e.off-t.off)[0]}(l);c.beginPath(),oC(l).forEach((e,t)=>t?c.lineTo(E(e),D(e)):c.moveTo(E(e),D(e))),c.strokeStyle=`#8fd0b98c`,c.lineWidth=1.4,c.stroke();let i=Math.round((l-_C)/(vC-_C)*300);for(let[e,n,r,a]of[[i,300,`#ece4d255`,1.2],[0,i,`#e3b566`,2.4]]){c.beginPath();for(let t=e;t<=n;t++){let n=w[t];t===e?c.moveTo(E(n),D(n)):c.lineTo(E(n),D(n))}n===i&&c.lineTo(E(t),D(t)),c.strokeStyle=r,c.lineWidth=a,c.stroke()}c.beginPath(),c.moveTo(h,g),c.lineTo(E(t),D(t)),c.strokeStyle=`#ece4d240`,c.lineWidth=1,c.stroke(),c.fillStyle=`#ece4d2aa`,c.beginPath(),c.arc(h,g,2.2,0,7),c.fill(),c.font=`${e?12:15}px "Alegreya Sans", sans-serif`;for(let t of cC){let n=iC(Si(t.ra,t.dec)),i=t.name===r.name;if(!i&&(e||![`Polaris`,`Thuban`,`Vega`,`Alderamin`,`Deneb`,`Kochab`].includes(t.name)))continue;let a=n[0]<0;i&&(c.beginPath(),c.arc(E(n),D(n),8,0,7),c.strokeStyle=`#ffcf74`,c.lineWidth=1.5,c.stroke()),A(t.name,E(n)+(a?-13:13),D(n),i?`#ffcf74`:`#ece4d2b8`,a?`right`:`left`)}let d=c.createRadialGradient(E(t),D(t),0,E(t),D(t),22);d.addColorStop(0,`#fff3d6`),d.addColorStop(.2,`#ffcf74cc`),d.addColorStop(1,`#ffcf7400`),c.fillStyle=d,c.beginPath(),c.arc(E(t),D(t),22,0,7),c.fill();let v=rC(n,0),y=E(v),b=D(v);c.beginPath(),c.moveTo(h+v[0]*m*.62,g+v[1]*m*.62),c.lineTo(y,b),c.strokeStyle=`#ffcf7466`,c.lineWidth=1.2,c.setLineDash([4,5]),c.stroke(),c.setLineDash([]);let x=c.createRadialGradient(y,b,0,y,b,e?24:40);if(x.addColorStop(0,`#fff6df`),x.addColorStop(.2,`#ffd784`),x.addColorStop(.32,`#ffb84a66`),x.addColorStop(1,`#ffb84a00`),c.fillStyle=x,c.beginPath(),c.arc(y,b,e?24:40,0,7),c.fill(),!e){let e=.83;A(`spring Sun`,h+v[0]*m*e,g+v[1]*m*e,`#ffcf74`,`center`)}let S=`The Sun of spring stands in ${ua(l)}.`,C=r.off<.8?`${r.name} marks the pole.`:r.off<6?`${r.name} is ${r.off.toFixed(1)}° from the pole.`:`No bright star marks the pole. The nearest is ${r.name}, ${r.off.toFixed(0)}° away.`;s.replaceChildren($(`b`,null,a(l)),$(`p`,null,S),$(`p.extra`,null,C)),o.setAttribute(`aria-label`,`The turning sky in ${a(l)}. ${S} ${C}`)}let ee=()=>{v||u||(v=!0,requestAnimationFrame(()=>{v=!1,j()}))},M=m9({id:`wheel-year`,label:`Year`,min:_C,max:vC,step:10,value:l,show:e=>a(e),set:e=>{te(),l=e,ee()}}),N=e=>{l=yC(e),M.put(l),ee()},P=$(`button.act`,{type:`button`,"data-toy":`turn`,"aria-pressed":`false`,onclick:()=>P.getAttribute(`aria-pressed`)===`true`?te():re()},`Let it turn`);function te(){d++,P.setAttribute(`aria-pressed`,`false`),P.textContent=`Let it turn`}function ne(e,t){let r=++d,i=l,a=0;if(n){N(e);return}let o=n=>{if(r!==d||u)return;a||=n;let s=Math.min(1,(n-a)/1e3/t),c=s*s*(3-2*s);N(i+(e-i)*c),s<1&&requestAnimationFrame(o)};requestAnimationFrame(o)}function re(){te();let e=++d;P.setAttribute(`aria-pressed`,`true`),P.textContent=`Hold it there`,l>vC-200&&(l=_C);let t=0,n=r=>{if(e!==d||u)return;let i=t?Math.min(.1,(r-t)/1e3):0;t=r,N(l+i*850),l>=vC?te():requestAnimationFrame(n)};requestAnimationFrame(n)}let ie=null,ae=e=>{let t=o.getBoundingClientRect();return Math.atan2(e.clientY-t.top-g,e.clientX-t.left-h)*180/Math.PI},oe={signal:y.signal};o.addEventListener(`pointerdown`,e=>{te(),o.setPointerCapture(e.pointerId),ie={a:ae(e),year:l,id:e.pointerId}},oe),o.addEventListener(`pointermove`,e=>{if(!ie||e.pointerId!==ie.id)return;let t=ae(e);ie.year=yC(ie.year+fC(di(ie.a,t))),ie.a=t,N(ie.year)},oe);for(let e of[`pointerup`,`pointercancel`])o.addEventListener(e,()=>{ie=null},oe);let F=new ResizeObserver(()=>{u||k()});F.observe(o),y.signal.addEventListener(`abort`,()=>F.disconnect());let I=(e,t,n)=>$(`button`,{type:`button`,"data-toy":`visit:${e}`,onclick:()=>{te(),ne(n,1.6)}},t);return e.append(...s9([`Gold is the road of the north pole among the stars. As it goes round, the spring Sun slides backwards through the zodiac on the rim. Take hold of the wheel and drag it, a quarter turn for every 6,400 years.`]),$(`div.toy`,null,M),$(`div.acts`,null,P),$(`div.stops`,{role:`group`,"aria-label":`Go to a year`},I(`vega`,`12,000 BC`,_C),I(`gobekli`,`Göbekli Tepe, 9500 BC`,r(9500)),I(`giza`,`Great Pyramid, 2560 BC`,r(2560)),I(`hipparchus`,`Hipparchus, 130 BC`,r(130)),I(`now`,`Today`,i),I(`later`,`AD 13,700`,13700)),$(`p`,null,`When the Great Pyramid went up, Thuban in the Dragon stood close to the pole. Polaris is ours only for a while. Around AD 14,000 it will be the turn of brilliant Vega.`),$(`div.claims`,null,_7.wheel.map(e=>d9(e))),CC(),wC(),$(`section`,null,$(`h2`,null,`What would settle it`),$(`ul`,null,[`A tablet, wall or bone older than 130 BC that gives the spring Sun two different places among the stars, with dates.`,`A number that only the sky can explain. The true rate is a degree in 71.6 years. Seventy-two is what you get by rounding, and also what you get by counting in twelves.`,`A star picture from the deep past, securely dated, whose pole or spring point is right for its own time and wrong for later ones.`].map(e=>$(`li`,null,e))))),k(),n||(l=i-5200,ne(i,3.2)),S}};function CC(){let e=$(`div`),t=$(`p`,{"aria-live":`polite`}),n=r(290),i=160,a=()=>{let r=dC(n,n+i),a=uC(n),o=uC(n+i),s=e=>336-e*30,c=o>-1.2;e.replaceChildren(bC(380,128,`<rect width="380" height="128" rx="3" fill="#0e1f2b"/>${[0,2,4,6,8,10].map(e=>`<path d="M${s(e)} 28V92" stroke="#ece4d222"/><text class="soft" x="${s(e)}" y="110" text-anchor="middle">${e}°</text>`).join(``)}<path d="M336 14V98" stroke="#8fd0b9" stroke-width="2"/><text x="330" y="18" text-anchor="end">autumn equinox</text>
      <path d="M${s(a)} 60H${c?s(o):376}" stroke="#ffcf74" stroke-width="1.5" stroke-dasharray="3 4"/><circle cx="${s(a)}" cy="60" r="5" fill="none" stroke="#dfe9ff" stroke-width="1.6"/><text class="soft" x="${s(a)}" y="82" text-anchor="middle">Spica, first look</text>${c?`<circle cx="${s(o)}" cy="60" r="6" fill="#dfe9ff"/><circle cx="${s(o)}" cy="60" r="13" fill="#dfe9ff" opacity=".18"/>`:``}<circle cx="26" cy="42" r="7.800000000000001" fill="#e9e2cf"/><text class="soft" x="40" y="47">Moon, for size</text>`,`Spica stands ${a.toFixed(1)} degrees west of the autumn equinox at the first look, and ${o.toFixed(1)} after ${i} years.`)),t.textContent=`In ${i} years the star slips ${r.toFixed(r<1?2:1)}°, ${r<.5?`less than the width of the Moon`:`about ${Math.round(r/.52)} Moon-width${Math.round(r/.52)===1?``:`s`}`}. ${i<=30?`One working life. Nobody would trust their eyes.`:i<120?`You would need your grandmother’s notes, and faith in them.`:i<=200?`This is what Hipparchus had: his own look, and one a century and a half old. From about 8° it had shrunk to about 6°.`:i<700?`Any patient people with good records could see this.`:`Impossible to miss, if anybody has kept count for so long. That is the real question about older skywatchers.`}`};return a(),$(`section`,null,$(`h2`,null,`Catch it yourself`),$(`p`,null,`You are in Alexandria in 290 BC. You note where Spica stands, west of the point where the Sun crosses in autumn. Now somebody has to wait. How long, before the change shows?`),e,$(`div.toy`,null,m9({id:`wait`,label:`Years you wait`,min:10,max:1e3,step:10,value:i,show:e=>`${e} years`,set:e=>{i=e,a()}}),t),$(`div.claims`,null,_7.found.map(e=>d9(e))))}function wC(){let e=hC(50,5e5),t=Math.round(e.hailed/e.all*100),n=$(`div.codes`,{role:`group`,"aria-label":`Numbers in the old stories`}),r=$(`div`,{"aria-live":`polite`}),i=e=>{for(let t of n.children)t.setAttribute(`aria-pressed`,String(t.dataset.toy===`code:${e.n}`));r.replaceChildren($(`p`,null,e.where),$(`div.two`,null,$(`div`,null,$(`h3`,null,`If it is the sky`),$(`p.sum`,null,e.sky)),$(`div`,null,$(`h3`,null,`If it is the counting-house`),$(`p.sum`,null,e.house))),$(`ul.sources`,null,u9(e.source),e.n===432e3?[u9(f7),u9(d7)]:null))};return n.append(...xC.map(e=>$(`button`,{type:`button`,"data-toy":`code:${e.n}`,onclick:()=>i(e)},e.n.toLocaleString(`en-GB`)))),i(xC[6]),$(`section`,null,$(`h2`,null,`The numbers in the old stories`),...s9([`In 1969 Giorgio de Santillana and Hertha von Dechend made a bold case. Long before Hipparchus, they said, people knew this wheel and told of it in myth: a mill that grinds out the ages, a churned ocean, a peg that slips. Graham Hancock carried the idea on.`,`Their best evidence is numbers. The sky moves one degree in about 72 years, and 72 and its kin turn up in tales from Iceland to Cambodia. Pick one.`]),n,r,$(`p`,null,`Here is the difficulty. Take every tidy number from 50 to 500,000, the ones made only of twos, threes and fives. ${t} in every 100 divide by 72 or by 54. A people that counts in twelves and sixties will hit the sky’s numbers half the time without looking up.`),$(`p`,null,`And here is the wonder. A Norse poet gives Odin’s hall 540 doors and sends 800 warriors out of each. Nobody in the poem multiplies them. Do it, and you have Berossus’s years before the Flood, to the last one.`),$(`div.claims`,null,_7.myth.map(e=>d9(e))))}var TC=Object.values(Object.assign({"./circles.ts":g9,"./numbers.ts":pS,"./precession.ts":gC})).map(e=>e.default).sort((e,t)=>e.title.localeCompare(t.title)),EC=`ogygia-log`,ew=()=>({seen:{},hunches:{},notes:{}}),tw=class{store;log;constructor(e){this.store=e,this.log=this.read()}read(){try{let e=JSON.parse(this.store?.getItem(EC)??`null`),t=e=>e&&typeof e==`object`&&!Array.isArray(e)?e:{};return e?{seen:Object.fromEntries(Object.entries(t(e.seen)).filter(([,e])=>Array.isArray(e))),hunches:t(e.hunches),notes:t(e.notes)}:ew()}catch{return ew()}}save(){try{this.store?.setItem(EC,JSON.stringify(this.log))}catch{}}see(e,t){let n=this.log.seen[e]??=[];n.includes(t)||(n.push(t),this.save())}seen(e){return this.log.seen[e]??[]}get visited(){return Object.keys(this.log.seen)}hunch(e){return this.log.hunches[e]}setHunch(e,t){this.log.hunches[e]=Math.round(Math.min(100,Math.max(0,t))),this.save()}note(e){return this.log.notes[e]??``}setNote(e,t){t.trim()?this.log.notes[e]=t.slice(0,4e3):delete this.log.notes[e],this.save()}clear(){this.log=ew();try{this.store?.removeItem(EC)}catch{}}},nw=()=>{try{return window.localStorage}catch{return null}};function rw(e){let t=[],n=0;for(let r of e.matchAll(/\[([^\]]+)\]\((https?:[^)\s]+)\)|`([^`]+)`/g))t.push(e.slice(n,r.index)),t.push(r[3]?$(`code`,null,r[3]):$(`a`,{href:r[2],target:`_blank`,rel:`noopener`},r[1])),n=r.index+r[0].length;return t.push(e.slice(n)),t}function iw(e){let t=$(`div.credits`),n=e=>e.trim().replace(/^\||\|$/g,``).split(`|`).map(e=>e.trim());for(let r of e.trim().split(/\n{2,}|\n(?=\|)(?<!\|\n)|(?<=^#.*)\n/m)){let e=r.split(`
`).filter(Boolean);if(!e.length)continue;let i=/^(#+) (.*)$/.exec(e[0]);if(i&&(t.append($(`h2`,null,i[2])),e.shift()),e[0]?.startsWith(`|`)){let[r,,...i]=e;t.append($(`div.scroll`,{tabIndex:0,role:`region`,"aria-label":`Credits table`},$(`table`,null,$(`thead`,null,$(`tr`,null,n(r).map(e=>$(`th`,null,...rw(e))))),$(`tbody`,null,i.map(e=>$(`tr`,null,n(e).map(e=>$(`td`,null,...rw(e)))))))))}else e.length&&t.append($(`p`,null,...rw(e.join(` `))))}return t}var aw=[`places`,`threads`,`workshops`,`logbook`,`about`];function ow(e){let[t=``,n=``,r]=e.replace(/^#\/?/,``).split(`/`).map(e=>{try{return decodeURIComponent(e)}catch{return``}});return(t===`place`||t===`thread`||t===`workshop`)&&/^[a-z0-9-]+$/.test(n)?{kind:t,id:n,...r&&/^[a-z0-9-]+$/.test(r)?{stop:r}:{}}:aw.includes(t)?{kind:`page`,id:t}:{kind:`globe`,id:``}}var sw=e=>e.kind===`globe`?`#/`:e.kind===`page`?`#/${e.id}`:`#/${e.kind}/${e.id}${e.stop?`/${e.stop}`:``}`,cw=class{ctx=null;out=null;wind=null;sea=null;on=!1;levels=[.8,.2];build(){let e=this.ctx=new AudioContext,t=e.sampleRate*6,n=e.createBuffer(2,t,e.sampleRate);for(let e=0;e<2;e++){let r=n.getChannelData(e),i=0;for(let e=0;e<t;e++)i=(i+(Math.random()*2-1)*.02)/1.02,r[e]=i*3.2;for(let e=0;e<4e3;e++){let n=e/4e3;r[e]=r[e]*n+r[t-4e3+e]*(1-n)}}this.out=new GainNode(e,{gain:0}),this.out.connect(e.destination);let r=(t,r,i,a,o)=>{let s=new AudioBufferSourceNode(e,{buffer:n,loop:!0,loopEnd:6-4e3/e.sampleRate}),c=new BiquadFilterNode(e,{type:t,frequency:r,Q:i}),l=new GainNode(e,{gain:.6}),u=new GainNode(e,{gain:0});for(let[t,n]of[[a,.35],[a*.37,.2]]){let r=new OscillatorNode(e,{frequency:t}),i=new GainNode(e,{gain:n});r.connect(i).connect(l.gain);let a=new GainNode(e,{gain:o*n});r.connect(a).connect(c.frequency),r.start()}return s.connect(c).connect(l).connect(u).connect(this.out),s.start(),u};this.wind=r(`bandpass`,420,1.1,.07,420),this.sea=r(`lowpass`,520,.3,.11,500)}toggle(){return this.on=!this.on,this.on&&!this.ctx&&this.build(),this.on&&this.ctx.resume(),this.out?.gain.setTargetAtTime(this.on?.5:0,this.ctx.currentTime,.6),this.mood(...this.levels),this.on}mood(e,t){this.levels=[e,t],this.ctx&&(this.sea.gain.setTargetAtTime(e*.7,this.ctx.currentTime,1.5),this.wind.gain.setTargetAtTime(t*1.2,this.ctx.currentTime,1.5))}},lw=e=>document.getElementById(e),uw=r(2e4),dw=new class{theatre;log=new tw(nw());route={kind:`globe`,id:``};globe=null;stage=null;canvas=lw(`view`);main=lw(`app`);marks=lw(`marks`);veil=lw(`veil`);stars;figures;year=i;seat={lat:18,lon:-38};turnNo=0;leave=null;booted=!1;ready=!1;constructor(){this.theatre=new Ex(this.canvas),this.header(),addEventListener(`hashchange`,()=>void this.go(ow(location.hash))),addEventListener(`keydown`,e=>this.key(e))}async start(){let[e,t]=await Promise.all([fetch(`data/stars.bin`).then(e=>e.arrayBuffer()),fetch(`data/figures.json`).then(e=>e.json())]);this.stars=fa(e),this.figures=t,await this.go(ow(location.hash))}say(e){lw(`say`).textContent=e}header(){let e=(e,t)=>$(`a`,{href:`#/${e}`,"data-page":e},t);lw(`top`).append($(`a.mark`,{href:`#/`,"aria-label":`Ogygia, back to the globe`},`Ogygia`),$(`nav`,{"aria-label":`Main`},e(`places`,`Places`),e(`threads`,`Threads`),e(`workshops`,`Workshops`),e(`logbook`,`Logbook`),e(`about`,`About`),this.soundButton()))}sound=new cw;soundButton(){let e=$(`button.sound`,{type:`button`,"aria-pressed":`false`,title:`Wind and water, made in your browser`,onclick:()=>{let t=this.sound.toggle();e.setAttribute(`aria-pressed`,String(t))}},`Sound`);return e}key(e){if(!(e.target.closest(`input, textarea, select`)||e.metaKey||e.ctrlKey||e.altKey)&&(e.key===`Escape`&&this.route.kind!==`globe`&&(location.hash=`#/`),this.route.kind===`place`&&(e.key===`n`||e.key===`p`)&&this.step(e.key===`n`?1:-1),e.key===`h`)){let e=document.body.classList.toggle(`bare`);this.stage&&(this.stage.rig.aside=!e,this.stage.rig.resize())}}async go(e){let t=++this.turnNo;this.ready=!1;let n=e.kind===`place`&&this.route.kind===`place`&&this.route.id===e.id&&this.stage;this.route=e,document.body.dataset.kind=e.kind;for(let t of document.querySelectorAll(`#top a[data-page]`))t.dataset.page===e.id||e.kind!==`page`&&t.dataset.page===`${e.kind}s`?t.setAttribute(`aria-current`,`page`):t.removeAttribute(`aria-current`);if(n)this.arrive(e.stop,!1),this.ready=!0;else{this.leave?.(),this.leave=null,document.body.classList.remove(`bare`);try{if(e.kind===`place`)await this.openPlace(e,t);else{if(await this.needGlobe(t,e.kind!==`globe`),t!==this.turnNo)return;e.kind===`thread`?this.openThread(e.id):e.kind===`workshop`?await this.openWorkshop(e.id):e.kind===`page`?this.openPage(e.id):this.home()}}catch(e){if(t!==this.turnNo)return;console.error(e),this.main.replaceChildren($(`section.panel`,{id:`panel`},$(`h1`,null,`We ran aground`),$(`p`,null,`This part would not load. Check your connection and try again.`),$(`p`,null,$(`a.act`,{href:`#/`,onclick:()=>location.reload()},`Back to the globe`))))}t===this.turnNo&&(this.veil.classList.remove(`on`),this.ready=!0,this.booted&&this.main.querySelector(`h1`)?.focus({preventScroll:!0}),this.booted=!0,document.title=`${this.main.querySelector(`h1`)?.textContent??`Ogygia`}${e.kind===`globe`?`: voyages to the ancient world`:` · Ogygia`}`)}}lights(){return[...Cr.map(e=>({id:e.id,name:e.name,lat:e.lat,lon:e.lon,from:e.from,port:h5.includes(e.id),hint:e.hook})),..._.map(e=>({...e,port:!1,hint:e.hook}))]}async needGlobe(e,t){if(!this.globe){this.booted&&this.veil.classList.add(`on`),this.stage=null;let t=await o5.open(this.canvas,this.lights(),this.stars,this.theatre.quality,{...this.seat,year:this.year});if(e!==this.turnNo){t.dispose();return}this.globe=t,this.theatre.show(t),this.buildMarks(t),this.sound.mood(.8,.2)}this.globe.shift=t?.17:0,this.globe.showArcs([]),this.theatre.resize()}buildMarks(e){let t=new Map;this.marks.replaceChildren();for(let n of this.lights()){let r=n.port?$(`a.spot.port`,{href:sw({kind:`place`,id:n.id})},$(`span`,null,n.name)):$(`button.spot`,{type:`button`,"aria-label":n.name,onclick:()=>this.landfall(n.id)},$(`span`,null,n.name));r.addEventListener(`focus`,()=>{r.matches(`:focus-visible`)&&e.turnTo(n)}),t.set(n.id,r),this.marks.append(r)}let n=[];e.onFrame=e=>{n.length=0;for(let r of[...e].sort((e,t)=>Number(t.light.port)-Number(e.light.port))){let e=t.get(r.light.id);if(e.classList.toggle(`back`,!r.front),e.classList.toggle(`dark`,r.lit<.5),!r.front)continue;e.style.transform=`translate(${r.x.toFixed(1)}px, ${r.y.toFixed(1)}px)`;let i=r.light.name.length*7.2+26,a=n.some(e=>Math.abs(e.y-r.y)<17&&r.x<e.x+e.w&&e.x<r.x+i);e.classList.toggle(`mute`,a||!r.light.port),!a&&r.light.port&&n.push({x:r.x,y:r.y,w:i})}}}landfall(e){let t=_.find(t=>t.id===e);if(!t)return;this.globe?.turnTo(t,2.3),this.main.querySelector(`.card`)?.remove();let n=$(`aside.card`,{"aria-label":t.name},$(`button.close`,{type:`button`,"aria-label":`Close`,onclick:()=>n.remove()},`×`),$(`p.eyebrow`,null,`${t.where} · ${a(t.from)}`),$(`h2`,null,t.name),$(`p`,null,t.hook),$(`p`,null,l9(t.label)),$(`p.small`,null,t.source.url?$(`a`,{href:t.source.url,target:`_blank`,rel:`noopener`},t.source.title):t.source.title,t.source.by?` (${t.source.by})`:``));this.main.append(n)}home(){let e=this.globe,t=$(`p.sea`,{"aria-live":`polite`}),n=Cr.length+_.length,a=r=>{this.year=r,e.setYear(r);let i=Math.round(-ti(r)),a=this.lights().filter(e=>e.from<=r).length;t.textContent=`${i>1?`The sea stands ${i} m lower than today.`:`The sea stands about where it does today.`} ${a===0?`None of our places has been built yet.`:a>=n?n===1?`The one light is lit.`:`All ${n} lights are lit.`:`${a} of ${n} lights ${a===1?`is`:`are`} lit.`}`},o=e=>e<=50?uw+e/50*(r(4e3)-uw):r(4e3)+(e-50)/50*(i-r(4e3)),c=e=>e<=r(4e3)?(e-uw)/(r(4e3)-uw)*50:50+(e-r(4e3))/(i-r(4e3))*50,l=Cr.find(e=>h5.includes(e.id)&&!this.log.seen(e.id).length)??Cr[0];this.main.replaceChildren($(`section.title`,{id:`panel`},$(`h1`,{tabIndex:-1},`Ogygia`),$(`p.sub`,null,`voyages to the ancient world`),$(`p.lead`,null,`Every light is a place where somebody did something hard to explain. Pick one.`),l?$(`p`,null,$(`a.act`,{href:sw({kind:`place`,id:l.id})},`Set sail for ${l.name}`)):null),$(`section.time`,{"aria-label":`Time`},m9({id:`year`,label:`Year`,min:0,max:100,step:.1,value:c(this.year),show:e=>e>=99.9?`Today`:s(o(e)),set:e=>a(o(e))}),t)),a(this.year),this.leave=()=>{this.seat=e.view}}openThread(e){let t=Er(e);if(!t)return this.lost();let n=this.globe;n.setYear(this.year=i),n.showArcs(t.ties);let r=0,a=$(`ol.ties`,null,t.ties.map((e,t)=>$(`li`,null,$(`button`,{type:`button`,onclick:()=>o(t),"aria-pressed":String(t===0)},$(`strong`,null,e.name),$(`span.when`,null,e.when)),$(`div.what`,{hidden:t!==0},$(`p`,null,e.what),e.place&&h5.includes(e.place)?$(`a`,{href:sw({kind:`place`,id:e.place})},`Go there`):null)))),o=e=>{r=e,[...a.children].forEach((e,t)=>{e.querySelector(`button`).setAttribute(`aria-pressed`,String(t===r)),e.querySelector(`.what`).hidden=t!==r}),n.turnTo(t.ties[e],2.6)};n.turnTo(t.ties[0],2.9);let s=(e,t,n)=>$(`section`,null,$(`h2`,null,e),$(`p.small`,null,t),n.map(e=>d9(e)));this.main.replaceChildren($(`article.panel`,{id:`panel`},$(`p.eyebrow`,null,`Thread`),$(`h1`,{tabIndex:-1},t.title),$(`p.hook`,null,t.hook),s9(t.intro),a,$(`p.lead`,null,`Three ways it could have come about:`),s(`They met`,`Somebody crossed the water and showed somebody else.`,t.cases.contact),s(`They inherited it`,`Both had it from an older source, long gone or long walked away.`,t.cases.inheritance),s(`They thought alike`,`The same problem, sky or stone led different people to one answer.`,t.cases.coincidence),$(`section`,null,$(`h2`,null,`Our own weighing`),$(`p`,null,t.weigh)),$(`section`,null,$(`h2`,null,`What would settle it`),$(`ul`,null,t.settle.map(e=>$(`li`,null,e)))),this.hunch(`thread:${t.id}`,`They thought alike`,`Someone carried it`))),this.log.see(`thread:${t.id}`,`read`),this.leave=()=>n.showArcs([])}async openWorkshop(e){let t=TC.find(t=>t.id===e);if(!t)return this.lost();this.globe.setYear(this.year=i);let n=$(`article.panel.workshop`,{id:`panel`},$(`p.eyebrow`,null,`Workshop`),$(`h1`,{tabIndex:-1},t.title),$(`p.hook`,null,t.hook));this.main.replaceChildren(n);let r=await t.open(n,this);this.log.see(`workshop:${e}`,`tried`),this.leave=()=>{r?.(),this.globe?.showArcs([])}}hunch(e,t,n){let r=m9({id:`hunch`,label:`Your hunch`,min:0,max:100,step:1,value:this.log.hunch(e)??50,show:e=>e<20?t:e>80?n:e<42?`Leaning: ${t.toLowerCase()}`:e>58?`Leaning: ${n.toLowerCase()}`:`Undecided`,set:t=>this.log.setHunch(e,t)}),i=$(`textarea`,{rows:3,placeholder:`What would you look for?`,"aria-label":`Your own note`,value:this.log.note(e),oninput:t=>this.log.setNote(e,t.target.value)});return $(`section.hunch`,null,r,$(`div.ends`,{"aria-hidden":`true`},$(`span`,null,t),$(`span`,null,n)),i,$(`p.small`,null,`Kept in your logbook, in this browser only.`))}lost(){this.main.replaceChildren($(`section.panel`,{id:`panel`},$(`h1`,{tabIndex:-1},`Off the edge of the chart`),$(`p`,null,`There is nothing at this address.`),$(`p`,null,$(`a.act`,{href:`#/`},`Back to the globe`))))}openPage(e){let t=(e,t,n,r,i)=>$(`li`,null,$(`a.tile`,{href:e},$(`span.eyebrow`,null,r),$(`strong`,null,t),$(`span`,null,n),i?$(`span.seen`,null,`Visited`):null)),r=(e,...t)=>this.main.replaceChildren($(`article.page`,{id:`panel`},$(`h1`,{tabIndex:-1},e),...t)),i=[...Cr].sort((e,t)=>e.from-t.from).filter(e=>h5.includes(e.id));e===`places`?r(`Places`,$(`p.lead`,null,`Oldest first, by the usual dating.`),$(`ul.tiles`,null,i.map(e=>t(sw({kind:`place`,id:e.id}),e.name,e.hook,`${e.where} · ${a(e.from)}`,!!this.log.seen(e.id).length)))):e===`threads`?r(`Threads`,$(`p.lead`,null,`The same thing, in places that never met. Or did they?`),$(`ul.tiles`,null,wr.map(e=>t(sw({kind:`thread`,id:e.id}),e.title,e.hook,`${e.ties.length} places`,!!this.log.seen(`thread:${e.id}`).length)))):e===`workshops`?r(`Workshops`,$(`p.lead`,null,`Do not take anyone’s word for it. Try it.`),$(`ul.tiles`,null,TC.map(e=>t(sw({kind:`workshop`,id:e.id}),e.title,e.hook,`Try it`,!!this.log.seen(`workshop:${e.id}`).length)))):e===`logbook`?this.logbook(r):r(`About Ogygia`,$(`blockquote`,null,$(`p`,null,`Named after the far-off island where Calypso, “the concealer”, keeps Odysseus. Plutarch later placed it out in the ocean, on the way to a great unknown mainland. Kepler translated that essay, and it was published in the same 1634 volume as his `,$(`a`,{href:`https://pkaeding.github.io/somnium/`},`Somnium`),`.`)),$(`h2`,null,`Explore, then weigh`),s9([`This is a place for wondering. The boldest ideas about the ancient world get a full hearing here, as the people who hold them would put it.`,`Wondering works best when you know what you are standing on, so every claim wears a label. The usual story gets labels too: “debated” and “speculative” turn up on both sides.`,`People built these things. How, when, and who taught whom are open to question. That the ancestors of the people who live there could do it is not.`]),f9(),$(`h2`,null,`What is real in the pictures`),s9([`The land is real: measured heights, coloured from satellite pictures. The stars are real, and move as they did. The buildings are our own models, as close to survey sizes as we could make them. Each place says what was guessed.`]),$(`h2`,null,`Keys`),$(`p`,null,`Drag to look, scroll or pinch to move in. W A S D to walk, N and P for the next and previous stop, H to hide the words, Escape for the globe.`),iw(n))}logbook(e){let t=Cr.filter(e=>this.log.seen(e.id).length),n=Cr.filter(e=>h5.includes(e.id)&&!this.log.seen(e.id).length);e(`Logbook`,$(`p.lead`,null,t.length?`You have landed at ${t.length} of ${Cr.length} places.`:`Nothing here yet. Your first landfall will be.`),t.length?$(`ul.log`,null,t.map(e=>{let t=this.log.note(e.id),n=this.log.hunch(e.id);return $(`li`,null,$(`a`,{href:sw({kind:`place`,id:e.id})},e.name),` · ${Math.min(e.stops.length,this.log.seen(e.id).filter(t=>e.stops.some(e=>e.id===t)).length)} of ${e.stops.length} stops`,n===void 0?null:$(`div.gauge`,{title:`Your hunch`,role:`img`,"aria-label":`Your hunch: ${n} of 100 towards something missing`},$(`i`,{style:`left:${n}%`})),t?$(`p.mine`,null,t):null)})):null,n.length?$(`p`,null,`Unvisited shores: `,...n.flatMap((e,t)=>[t?`, `:``,$(`a`,{href:sw({kind:`place`,id:e.id})},e.name)])):null,$(`p.small`,null,`This book is kept in your browser and sent nowhere.`),t.length?$(`button.act.quiet`,{type:`button`,onclick:()=>{confirm(`Clear every visit, hunch and note?`)&&(this.log.clear(),this.openPage(`logbook`))}},`Clear the logbook`):null)}async openPlace(e,t){let n=Tr(e.id),r=n&&await g5(n.id);if(!n||!r){await this.needGlobe(t,!0),t===this.turnNo&&this.lost();return}this.veil.classList.add(`on`),this.say(`Sailing to ${n.name}`),this.globe&&(this.seat={lat:n.lat,lon:n.lon});let i=await lx.open(n,r,this.canvas,this.stars,this.figures,this.theatre.quality);t===this.turnNo?(this.globe=null,this.marks.replaceChildren(),this.stage=i,this.theatre.show(i),this.placePanel(n,i),this.arrive(e.stop,!0),this.sound.mood(i.ground.info.elevation<60?.6:.05,Math.min(1,.35+i.ground.info.elevation/3e3))):i.dispose()}placePanel(e,t){let n=$(`div.body`),r=$(`div.steps`),i=$(`div.tabs`,{role:`tablist`}),a=a=>{this.tab=a;for(let e of i.children){let t=e.dataset.tab===a;e.setAttribute(`aria-selected`,String(t)),e.tabIndex=t?0:-1}this.fill(e,t,n,r)};for(let[e,t]of[[`walk`,`Walk`],[`idea`,`The bold idea`],[`weigh`,`Weigh it`]])i.append($(`button`,{type:`button`,role:`tab`,id:`tab-${e}`,"data-tab":e,"aria-controls":`panel-body`,onclick:()=>a(e),onkeydown:e=>{let t=[...i.children],n=t.indexOf(e.currentTarget),r=e.key===`ArrowRight`?1:e.key===`ArrowLeft`?-1:0;if(r){let e=t[(n+r+3)%3];e.focus(),e.click()}}},t));n.id=`panel-body`,n.setAttribute(`role`,`tabpanel`),this.reshow=()=>a(this.tab),this.tab=`walk`,this.main.replaceChildren($(`article.panel.place`,{id:`panel`},$(`button.fold`,{type:`button`,"aria-expanded":`true`,"aria-controls":`panel-body`,onclick:e=>{let t=e.currentTarget,n=t.getAttribute(`aria-expanded`)===`true`;t.setAttribute(`aria-expanded`,String(!n)),t.textContent=n?`Show the words`:`Hide the words`,t.closest(`.panel`).classList.toggle(`folded`,n)}},`Hide the words`),$(`header`,null,$(`p.eyebrow`,null,`${e.where} · ${e.people} · ${o(e.from,e.to)}`),$(`h1`,{tabIndex:-1},e.name)),i,n,r),this.skyBar(e,t))}tab=`walk`;reshow=()=>{};fill(e,t,n,r){let i=Math.max(0,e.stops.findIndex(e=>e.id===t.stop)),a=e.stops[i],o=t=>t.map(t=>e.claims.find(e=>e.id===t)).filter(e=>!!e);n.setAttribute(`aria-labelledby`,`tab-${this.tab}`),this.tab===`walk`?n.replaceChildren(...[i===0?$(`p.hook`,null,e.hook):null,$(`h2`,null,a.title),...s9(a.text),...t.toys.filter(e=>!e.stops||e.stops.includes(a.id)).map(h9),a.claims?.length?$(`div.claims`,null,$(`h3`,null,`How sure is anyone?`),o(a.claims).map(e=>d9(e))):null].filter(e=>e!==null)):this.tab===`idea`?n.replaceChildren($(`h2`,null,e.idea.title),$(`p.by`,null,e.idea.by),...s9(e.idea.text),$(`div.claims`,null,$(`h3`,null,`What it rests on`),o(e.idea.claims).map(e=>d9(e)))):n.replaceChildren($(`p.hook`,null,e.question),$(`div.claims`,null,e.claims.map(e=>d9(e))),$(`h2`,null,`What would settle it`),$(`ul`,null,e.settle.map(e=>$(`li`,null,e))),this.hunch(e.id,`The usual story`,`Something is missing`),$(`h2`,null,`What we built, and guessed`),$(`p`,null,e.rebuilt),...e.threads?.length?[$(`h2`,null,`Threads from here`),$(`ul`,null,e.threads.map(Er).filter(e=>!!e).map(e=>$(`li`,null,$(`a`,{href:sw({kind:`thread`,id:e.id})},e.title))))]:[]),n.scrollTop=0;let s=(t,n,r)=>{let i=e.stops[t];return i?$(`a.${r}`,{href:sw({kind:`place`,id:e.id,stop:i.id}),"aria-label":`${n}: ${i.title}`},n):$(`span`)};r.replaceChildren(s(i-1,`Back`,`prev`),$(`ol.dots`,null,e.stops.map((t,n)=>$(`li`,null,$(`a`,{href:sw({kind:`place`,id:e.id,stop:t.id}),"aria-label":t.title,title:t.title,"aria-current":n===i?`step`:void 0,class:this.log.seen(e.id).includes(t.id)?`been`:``})))),i<e.stops.length-1?s(i+1,`Onward`,`next`):$(`a.next`,{href:`#/`},`Set sail`))}arrive(e,t){let n=this.stage,r=n.place.stops.find(t=>t.id===e)??n.place.stops[0];n.go(r,t),this.log.see(n.place.id,r.id),this.tab=`walk`,this.reshow(),t||this.say(r.title)}step(e){let t=this.stage?.place;if(!t)return;let n=t.stops.findIndex(e=>e.id===this.stage.stop),r=t.stops[n+e];r&&(location.hash=sw({kind:`place`,id:t.id,stop:r.id}))}skyBar(e,t){let n=t.moment,r=$(`p.note`),a=i-Math.min(uw,e.from),o=m9({id:`hour`,label:`Hour by the Sun`,min:0,max:24,step:.05,value:n.hour,show:d,set:e=>t.setMoment({hour:e})}),c=m9({id:`day`,label:`Season`,min:0,max:365,step:1,value:n.day,show:u,set:e=>t.setMoment({day:e})}),l=e=>Math.round(i-a*((100-e)/100)**2),f=e=>100-100*Math.sqrt((i-e)/a),p=m9({id:`sky-year`,label:`Year`,min:0,max:100,step:.1,value:f(n.year),show:e=>s(l(e)),set:e=>t.setMoment({year:l(e)})}),m=0,h=()=>{let e=t.moment;r.textContent=`Midsummer Sun in ${da(91.3,e.year)}. Age of ${ua(e.year)}. Earth tilts ${yi(e.year).toFixed(2)}°.`};return t.onMoment=()=>{let e=t.moment,n=performance.now(),r=document.activeElement;r!==o.querySelector(`input`)&&o.put(e.hour),r!==c.querySelector(`input`)&&c.put(e.day),r!==p.querySelector(`input`)&&p.put(f(e.year)),n-m>120&&(m=n,h())},h(),$(`details.skybar`,{open:innerWidth>900},$(`summary`,null,`Sky and season`),o,c,p,r)}};window.__ogygia=dw,dw.start().catch(e=>{console.error(e),document.getElementById(`app`).innerHTML=`<section class="panel" id="panel"><h1>The tide is out</h1><p>This page draws in 3D with WebGL 2, and could not start. Try another browser, or turn on hardware graphics.</p></section>`,document.getElementById(`veil`).classList.remove(`on`)});export{na as $,_1 as A,np as B,ag as C,lu as D,ml as E,fc as F,xi as G,G as H,i1 as I,ia as J,ra as K,hm as L,r1 as M,cv as N,ph as O,hl as P,ta as Q,tm as R,pg as S,wa as T,K as U,rp as V,ma as W,Si as X,bi as Y,aa as Z,io as _,f8 as a,ri as at,Th as b,_p as c,a as ct,a_ as d,Ti as et,Y as f,X as g,yu as h,p8 as i,si as it,dd as j,Sm as k,Eg as l,gh as m,y8 as n,Ci as nt,r_ as o,ai as ot,o_ as p,ca as q,b8 as r,V as rt,tp as s,li as st,E8 as t,oa as tt,i_ as u,fd as v,Sa as w,n1 as x,t1 as y,a1 as z};