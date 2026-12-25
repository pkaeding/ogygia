import type { Place } from '../types';

const wiki = { title: 'Yonaguni Monument', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Yonaguni_Monument' };
const natgeo = { title: 'Japan’s Ancient Underwater “Pyramid” Mystifies Scholars', by: 'National Geographic', url: 'https://www.nationalgeographic.com/history/article/yonaguni-jima-japan-underwater-city', year: 2007 };
const kimura = { title: 'Ancient megalithic construction beneath the sea off Ryukyu islands in Japan, submerged by post glacial sea-level change', by: 'Masaaki Kimura, OCEANS ’04', url: 'https://ieeexplore.ieee.org/abstract/document/1405617/', year: 2004 };
const kimuraNews = { title: '与那国島海底遺跡の現状、保護のあり方 (the present state of the Yonaguni ruins, and how to protect them)', by: 'Masaaki Kimura, Ocean Newsletter', url: 'https://www.spf.org/opri/newsletter/103_2.html' };
const kimuraReport = { title: 'Report', by: 'Masaaki Kimura’s own site', url: 'https://kimuramasaaki.sakura.ne.jp/Site1/Report.html' };
const fossils = { title: '琉球列島の古地理と与那国島海底遺跡 (the old geography of the Ryukyus and the Yonaguni ruins)', by: 'Kaseki Kenkyukai Kaishi 36(2)', url: 'https://www.kasekiken.jp/kaishi/kaishi_36(2)/kasekiken_36(2)_33-42.pdf', year: 2003 };
const schoch = { title: 'Yonaguni Enigmatic Underwater Monuments', by: 'Robert M. Schoch, on his own site' };
const horizon = { title: 'Transcript for episode 2 (BBC Horizon, Atlantis Reborn)', by: 'Graham Hancock Official Website', url: 'https://grahamhancock.com/horizon_script_2/', year: 1999 };
const underworld = { title: 'Underworld', by: 'Graham Hancock', url: 'https://grahamhancock.com/underworld/', year: 2002 };
const confronting = { title: 'Confronting Yonaguni, chapter 27 of Underworld', by: 'Graham Hancock, copied at Biblioteca Pleyades', url: 'https://bibliotecapleyades.net/arqueologia/esp_ruinas_yonaguni_4.htm' };
const seabed = { title: '与那国島沿岸の海底における砂岩の侵食地形 (sandstone erosion on the sea floor around Yonaguni)', by: 'Association of Japanese Geographers, spring meeting', url: 'https://www.jstage.jst.go.jp/article/ajg/2024s/0/2024s_121/_article/-char/ja/', year: 2024 };
const seabed20 = { title: '与那国島沿岸の海底地形 (the sea floor around Yonaguni)', by: 'Association of Japanese Geographers, spring meeting', url: 'https://www.jstage.jst.go.jp/article/ajg/2020s/0/2020s_114/_article/-char/ja/', year: 2020 };
const cliff = { title: '与那国島における中新統堆積岩の海食崖地形 (sea cliffs in the Miocene rocks of Yonaguni)', by: 'Association of Japanese Geographers, spring meeting', url: 'https://www.jstage.jst.go.jp/article/ajg/2020s/0/2020s_139/_article/-char/ja', year: 2020 };
const sciencealert = { title: 'Mysterious Underwater ‘Atlantis’ Is Like a Lost City in The Ocean', by: 'ScienceAlert', url: 'https://www.sciencealert.com/mysterious-underwater-atlantis-is-like-a-lost-city-in-the-ocean' };
const sanninu = { title: 'サンニヌ台 (Sanninudai)', by: 'Cultural Heritage Online, Japan', url: 'https://bunka.nii.ac.jp/heritages/detail/600013' };
const lambeck = { title: 'Sea level and global ice volumes from the Last Glacial Maximum to the Holocene', by: 'Kurt Lambeck and others, PNAS', url: 'https://doi.org/10.1073/pnas.1411762111', year: 2014 };
const boulders = { title: 'Reassessment of hydrodynamic equations: Minimum flow velocity to initiate boulder transport by high energy events (storms, tsunamis)', by: 'N. A. K. Nandasena, Raphaël Paris and Norio Tanaka, Marine Geology', url: 'https://www.researchgate.net/publication/241073998_Reassessment_of_hydrodynamic_equations_Minimum_flow_velocity_to_initiate_boulder_transport_by_high_energy_events_storms_tsunamis', year: 2011 };
const canoe = { title: 'Scientists Built a Canoe Using Only Prehistoric Tools. Then, They Sailed the Dangerous 140-Mile Route Early Humans Traveled 30,000 Years Ago', by: 'Smithsonian Magazine', url: 'https://www.smithsonianmag.com/smart-news/scientists-built-a-canoe-using-only-prehistoric-tools-then-they-sailed-the-dangerous-140-mile-route-early-humans-traveled-30000-years-ago-180986900/', year: 2025 };
const crust = { title: 'Research and study of the age of submarine ruins at Yonaguni Islanda in Okinawa, Japan', by: 'Masaaki Kimura and others, listed at CiNii Research', url: 'https://cir.nii.ac.jp/crid/1390009224404524928?lang=en' };
const chatan = { title: '沖縄県北谷沖の海底構造物の年代測定と与那国海底遺跡年代の再検討 (dating the structures off Chatan, and a second look at the age of the Yonaguni ruins)', by: 'Nagoya University accelerator report, listed at CiNii Research', url: 'https://cir.nii.ac.jp/crid/1390853649334708096', year: 2006 };
const finder = { title: '日本最西端、神秘の孤島・与那国で海底遺跡を発見した男の波瀾万丈の半生 (the eventful life of the man who found the Yonaguni ruins)', by: 'Shukan Josei Prime', url: 'https://www.jprime.jp/articles/-/10164' };

const place: Place = {
  id: 'yonaguni', name: 'The Yonaguni Monument', where: 'Yonaguni, Japan', lat: 24.4353, lon: 123.0111, people: 'The sea, or somebody', from: -7999, to: 1,
  hook: 'Great steps with sharp corners go down into the blue off the last island of Japan. A shark-watcher swam into them by accident.',
  question: 'Can the sea cut a staircase?',
  when: { hour: 13.2, day: 330, year: 2020 },
  stops: [
    {
      id: 'cliffs', title: 'The last cape of Japan', eye: [-72, 20, -78], look: [-20, 5, -136], when: { hour: 15.4 },
      text: [
        'You are off Arakawabana, the south cape of Yonaguni. On a few very clear days a year you can see the mountains of Taiwan from this island. Tokyo is about 2,000 kilometres the other way.',
        'Look at the rock before you go under. It was laid down flat, bed on bed of sandstone and mud, then cracked by straight joints. Where the waves pull it apart, it leaves ledges.',
        'In 1986 a local diver, Kihachiro Aratake, was looking below these cliffs for a good place to watch hammerhead sharks. He found something else. Come down.',
      ],
      claims: ['found', 'cliffs', 'sanninudai'],
    },
    {
      id: 'arch', title: 'The way in', eye: [-100.6, 6.2, 3.6], look: [-103.2, 2.2, -8], stay: true,
      text: [
        'Divers call it the castle gate. The gap is low and narrow, so you go through one at a time.',
        'Masaaki Kimura, a marine geologist at the University of the Ryukyus, has studied the site since the 1990s. To him this is an entrance: big stones set to make you slow down and duck.',
        'To other geologists it is a heap of blocks that came down and jammed. Both are looking at the same hole.',
      ],
      claims: ['gate', 'kimura'],
    },
    {
      id: 'twins', title: 'The twins', eye: [-81.6, 2.7, -6.2], look: [-84, 3.1, -20], stay: true,
      text: [
        'You come out of the gate, look up, and there they are. Two slabs, side by side, about six metres tall. The gap between them is about as wide as your fist.',
        'Graham Hancock has made more than a hundred dives here, and he always comes back to these two. What are the odds, he asks, of a pair like that arriving by chance, upright, in a niche that fits them?',
        'Here is the other answer. Take one block. Crack it down the middle, along a joint. Now you have twins.',
      ],
      claims: ['twins', 'one-block', 'odds'],
    },
    {
      id: 'terrace', title: 'The great steps', eye: [14, 17.6, 15.5], look: [-8, 15.6, -1], stay: true,
      text: [
        'This is the picture that went round the world. A floor as big as a school hall, two steps each as high as a door, corners you could cut yourself on. The divers show you the size.',
        'Kimura sees a stepped monument cut from living rock, with roads, drains and a temple. The whole mass is often given as 150 metres long and 40 wide.',
        'Now look along the edges. Every tread follows a bed of the sandstone. Every riser follows a crack. The question is not whether the lines are natural. It is who chose which blocks to take.',
      ],
      claims: ['carved', 'natural', 'size', 'tools'],
    },
    {
      id: 'road', title: 'Who swept the road?', eye: [-30, 2.2, 22.5], look: [-5, 9.4, 24.2], stay: true,
      text: [
        'You are 25 metres down, at the foot of the wall. A flat path about three metres wide runs along it, with a low bank on the far side. Kimura calls it a road.',
        'He asks a very good question. If the sea broke all that rock off the terrace above, where is it? It ought to be lying here. Put it back with the control below and see.',
        'The sea has an answer too. A current runs hard past this wall, and typhoons stir it to the bottom. People have watched blocks loosen and gravel form down here. Small pieces go. It is the big ones that need explaining.',
        'In winter, look up. The hammerheads are still here.',
      ],
      claims: ['rubble', 'swept', 'road', 'sharks'],
    },
    {
      id: 'pool', title: 'A turtle and a pool', eye: [37, 40, -4], look: [37.6, 19.5, -16.4], when: { hour: 12.4 },
      text: [
        'Come up for air and look straight down. On the roof, five metres under the waves, two shapes stop everyone. One is a low platform with points like a star, about ten metres across. Kimura calls it a turtle.',
        'The other is a three-cornered basin with two round holes beside it. Kimura’s view is that it held water. Holes like that also drill themselves: a pebble caught in a hollow, turning in the surf for years.',
      ],
      claims: ['turtle', 'potholes', 'pool'],
    },
    {
      id: 'mason', title: 'Nature or mason?', eye: [35, 25, 257], look: [-1, 8.5, 214],
      text: [
        'Here is a plain slab of the same rock, 48 metres long. No plan and no builder. You choose how far apart the cracks are, how thick the beds, how steep the tilt and where the sea stands. Then let the storms have it.',
        'Each wave pushes on each block with the force that geologists work out for boulders on real coasts. If it is loose enough and light enough, it goes.',
        'Watch what you get: terraces, tall steps, square corners. Watch what you never get: a pair of twins, a star, a round hole. That is partly our model being simple. The sea has more tricks than we gave it.',
      ],
      claims: ['model', 'model-limits', 'surf'],
    },
    {
      id: 'ice', title: 'Pull out the plug', eye: [50, 34, 58], look: [2, 12, 2], when: { hour: 15.2 },
      text: [
        'This is about 7150 BC, with the ice sheets melting and the sea at the foot of the rock. Slide forward and it drowns. Slide back and it stands on a hill above the shore.',
        'So people could have stood here, and there were people. Folk were buried in a cave on Ishigaki, some 120 kilometres east, about 27,000 years ago. Others made fish hooks from shell on Okinawa 23,000 years ago. To reach any of these islands you had to be good at boats.',
        'If this was ever a sacred place, a quarry or a lookout, that is when. Nobody has found a hearth or a tool here yet. Nobody has looked very hard, either.',
      ],
      claims: ['drowned', 'dates', 'crust', 'islanders', 'voyage', 'bridge'],
    },
  ],
  claims: [
    { id: 'found', label: 'accepted', text: 'Kihachiro Aratake, a diver from Yonaguni, found the monument in 1986 while looking for places to see hammerheads.', why: 'It is his own account and nobody disputes it. Some books say 1987. Fishermen may well have known the spot before him.', sources: [finder, wiki] },
    { id: 'cliffs', label: 'measured', text: 'The cliffs at Arakawabana are about 80 metres high, and their beds lean about 8 degrees towards the sea. Shelves near the waterline lean the same way.', why: 'Mapped from a drone in three dimensions. It is the same family of rock as the monument, about 100 metres away.', sources: [cliff] },
    { id: 'sanninudai', label: 'accepted', text: 'Steps much like these stand in the open air at Sanninudai, on the same island, and nobody claims that they were built.', why: 'The government of Japan listed Sanninudai as a natural monument in 2024, and describes faulted and jointed sandstone worn by weather and sea. Robert Schoch pointed to it in the 1990s. The drowned steps are bigger and cleaner, and that is where the argument lives.', sources: [sanninu, schoch] },
    { id: 'gate', label: 'speculative', text: 'The narrow arch at the west end was made as a gateway.', why: 'It does work like one, and Kimura reads it so. But blocks fallen across a gap do the same, and no cut mark or fitted joint has been published that would tell the two apart.', by: 'Masaaki Kimura', sources: [kimura, confronting] },
    { id: 'kimura', label: 'speculative', text: 'The rock was cut by people into a stepped monument, with roads, drains and holy places round it.', why: 'Kimura has mapped the site by sonar and by diving since the 1990s, longer than anyone, and that work deserves respect. What is missing is anything a digger could date or hold: a tool, a pot, a hearth. The state and the prefecture do not list the site as a work of people.', by: 'Masaaki Kimura', sources: [kimura, natgeo, wiki] },
    { id: 'twins', label: 'measured', text: 'Two slabs about 6 metres tall stand upright together, with a gap about a fist wide between them.', why: 'Every diver sees them. Heights of 6 and 7 metres are both given. The weight often quoted, 100 tonnes each, is an estimate.', sources: [confronting, wiki] },
    { id: 'one-block', label: 'debated', text: 'The twins are one block that split along a joint, and slid or were left where they are.', why: 'It explains the match, the narrow gap and the flat faces in one go. It has not been tested. Matching the beds across the gap would go a long way to settle it.', sources: [schoch, wiki] },
    { id: 'odds', label: 'debated', text: 'So many odd shapes in so small a place are too much for chance.', why: 'This is Hancock’s strongest point, and it is hard to put a number on. The shapes share one cause, which is the same cracked rock, so they are not separate strokes of luck. And we notice the odd ones, not the thousand plain ones.', by: 'Graham Hancock', sources: [confronting, underworld] },
    { id: 'carved', label: 'speculative', text: 'Nature made the block and people improved it: they squared a terrace, cut a step, cleared a path.', why: 'This is where both sides nearly meet. Schoch dived here from 1997, calls the structure natural in the main, and still allows that people may have used and changed it. Kimura now accepts that the base is natural and says that it was reshaped. It would be very hard to see and has not been shown.', by: 'Robert Schoch, and later Masaaki Kimura', sources: [schoch, wiki, natgeo] },
    { id: 'natural', label: 'accepted', text: 'The steps are sandstone that came apart along its flat beds and upright joints.', why: 'Most geologists who have looked say so. In 2024 a team who mapped the sea floor with sonar and robot cameras reported joints bounding the sides of the terraces, and no trace of people. What we could find is a conference summary, not a full paper.', sources: [horizon, seabed, sciencealert, wiki] },
    { id: 'size', label: 'debated', text: 'The main body is about 150 metres long, 40 wide and 25 to 27 high, with its top about 5 metres down.', why: 'The depths agree well. The lengths do not: 50, 100, 150 and 270 metres are all in print, because nobody agrees where the monument ends and the hillside begins. That is a clue in itself.', sources: [wiki, kimura] },
    { id: 'tools', label: 'debated', text: 'There are tool marks and wedge holes in the rock.', why: 'Kimura and Hancock point to rows of small holes like a quarryman’s. Schoch looked for tool marks and did not find any he could trust. Sea creatures and falling grit also make holes, so it needs close-up casts that others can study.', by: 'Masaaki Kimura', sources: [kimura, schoch, confronting] },
    { id: 'rubble', label: 'debated', text: 'If waves had cut the terraces, the path below would be choked with fallen blocks. It is clear, so people cleared it.', why: 'It is a fair test and natural explanations must pass it. They have two ways: storms can drag blocks off down the slope, and rock that fell when the sea was lower fell into the surf. We found no published count of the blocks further down.', by: 'Masaaki Kimura', sources: [confronting] },
    { id: 'swept', label: 'measured', text: 'The sea floor here is wearing away today: rock comes loose, grinds down and turns to gravel, and round potholes are being drilled.', why: 'Divers saw it and mapped it. One pothole is reported at 20 metres across and 12 deep. It shows that the sea can do such work at these depths. It does not show that it did all of it.', sources: [seabed, seabed20, sciencealert] },
    { id: 'road', label: 'speculative', text: 'The flat path round the foot of the monument was made as a road.', why: 'It is level, narrow and handy, as a road should be. A softer bed worn back at the foot of a wall leaves the same shape. Its width is given as about three metres by Hancock and five by others.', by: 'Masaaki Kimura', sources: [confronting, wiki] },
    { id: 'turtle', label: 'speculative', text: 'The star-shaped platform is a carved turtle.', why: 'The shape is there. The turtle is in the eye. Joints meeting at two angles can leave points like these, and no carved detail, such as an eye or a shell, has been shown.', by: 'Masaaki Kimura', sources: [kimuraNews, wiki] },
    { id: 'potholes', label: 'accepted', text: 'Round holes in a rocky sea floor can be ground out by loose stones that the water spins.', why: 'Potholes are known on rocky shores and river beds all over the world, and they are forming near here now. That these two were made so is likely, not proven. A core of what lies at the bottom would help.', sources: [seabed20, seabed] },
    { id: 'pool', label: 'speculative', text: 'The three-cornered basin was cut to hold water.', why: 'It would hold water on dry land. So would any hollow. Nothing has been found in it, and a wedge of rock lifted from between crossing joints would leave the same three sides.', by: 'Masaaki Kimura', sources: [wiki, kimuraNews] },
    { id: 'sharks', label: 'accepted', text: 'Schools of hammerheads gather off Yonaguni in winter, from about December to May.', why: 'It is what the island’s diving is best known for. Guides differ by a month or so at each end.', sources: [{ title: 'Yonaguni', by: 'Marine Diving Web', url: 'https://en.marinediving.com/area/okinawa/yonaguni/' }] },
    { id: 'model', label: 'measured', text: 'In our wave model, rock with straight joints breaks into level terraces, square corners and steps of 1.5 to 2.5 metres without any plan.', why: 'You can run it yourself. The flow under the waves and the push on each block are standard sums. How often a joint works loose is our guess, so the number of storms is not a number of years.', by: 'this site', sources: [boulders] },
    { id: 'model-limits', label: 'accepted', text: 'Our model cannot settle the question. It shows that waves can make steps like these, and not that they made these ones.', why: 'We gave it straight joints, so straight edges come free. It has no potholes, no slabs that tip upright, no pebbles. A real test would measure every joint at the site and ask whether any edge ignores them. An edge that ignores the joints would be a mason’s.', sources: [boulders, schoch] },
    { id: 'surf', label: 'debated', text: 'Most of the breaking was done when the rock stood in the surf, as the sea came up.', why: 'In our model, waves that pull a slab apart at the surface hardly stir it with 20 metres of water on top. Yet divers report blocks coming loose at depth today, so the sums may be missing something. The sea has also been here in earlier warm ages.', by: 'this site', sources: [boulders, seabed] },
    { id: 'drowned', label: 'accepted', text: 'The foot of the monument last stood dry about 7150 BC, and its top went under about 4900 BC.', why: 'Read from the world’s sea level curve at 25 and 5 metres down. It is good to about five metres, so to several centuries, and this coast may have moved up or down as well.', sources: [lambeck] },
    { id: 'dates', label: 'debated', text: 'The monument was made about 10,000 years ago, or 5,000, or 2,000 to 3,000.', why: 'All three are Kimura’s, from different years. The oldest rests on when the rock was last dry. The youngest needs the land to have sunk since, because by then the sea stood close to where it is now. His team argued for that from radiocarbon dates of crust on the rock and of caves on the sea floor. Yet one crust they dated is over 6,000 years old, so that spot was under water long before. A scientist changing his mind is a good sign. It does mean that no date is settled, and the years at the head of this page are only the span of his.', by: 'Masaaki Kimura', sources: [kimuraNews, natgeo, wiki, kimuraReport, crust, chatan] },
    { id: 'crust', label: 'measured', text: 'The oldest dated sea life growing on the rock is about 6,200 years old.', why: 'About thirty pieces of coral-like algae and other shells were dated by radiocarbon. They say when sea creatures moved in, not when the steps were made. It fits the sea level curve: the water had covered the top some centuries before.', sources: [fossils] },
    { id: 'islanders', label: 'measured', text: 'People were on the southern islands in the ice age. A burial cave on Ishigaki goes back about 27,000 years, and shell fish hooks from Okinawa about 23,000.', why: 'Both are dated by radiocarbon. The bones on Ishigaki are of at least 19 people. So the question here is not whether anyone was about.', sources: [{ title: 'Shiraho Saonetabaru Cave Ruins confirmed as first graveyard during Old Stone Age in the country', by: 'Ryukyu Shimpo', url: 'https://english.ryukyushimpo.jp/2017/05/25/27049/', year: 2017 }, { title: 'World’s Oldest Fish Hooks Discovered in Okinawa', by: 'Smithsonian Magazine', url: 'https://www.smithsonianmag.com/smart-news/worlds-oldest-fish-hooks-discovered-okinawa-180960529/', year: 2016 }] },
    { id: 'voyage', label: 'debated', text: 'The first people came from Taiwan by dugout canoe, across one of the strongest currents in the world.', why: 'In 2019 five paddlers landed on Yonaguni after 45 hours and 225 kilometres in a cedar log cut with stone tools, with no compass. That shows it can be done. No boat of that age has been found.', by: 'Yousuke Kaifu and others', sources: [canoe] },
    { id: 'bridge', label: 'against', text: 'In the ice age you could walk to Yonaguni from Taiwan and China.', why: 'Some older maps draw a land bridge along these islands. But the gap between Taiwan and Yonaguni is about 800 metres deep, and the sea fell only about 130. Models of the ice age keep the great current running through it. The people who came here crossed open water.', sources: [{ title: 'The Kuroshio Current at the Last Glacial Maximum and implications for coral palaeobiogeography', by: 'Noam Vogt-Vincent and Satoshi Mitarai, EGU', url: 'https://meetingorganizer.copernicus.org/EGU22/EGU22-10696.html', year: 2022 }, { title: 'A persistent Kuroshio in the glacial East China Sea and implications for coral paleobiogeography', by: 'Noam Vogt-Vincent and Satoshi Mitarai', url: 'https://ora.ox.ac.uk/objects/uuid:8850eb61-35ef-43cf-87fa-3e5da33503b3', year: 2020 }] },
    { id: 'survey', label: 'accepted', text: 'Nobody has carried out a full archaeological excavation of the site.', why: 'It is deep for digging, the current is fierce, and no government body lists it as an ancient site. So “nothing has been found” is true, and it is also weaker than it sounds.', sources: [wiki] },
  ],
  idea: {
    title: 'A sacred rock, remade by the first sailors', by: 'Masaaki Kimura and Graham Hancock',
    text: [
      'Swim along it from west to east, as Hancock asks. First a gate that lets one person through. Then two matched slabs. Then a road along the foot of a wall. Then a terrace with great steps, and on the roof a turtle, a basin and a pair of round holes. Each has a natural explanation. But they come one after another, like stations on a pilgrim’s path.',
      'Kimura asks us to look at what is missing as well. A cliff that breaks up by itself leaves a slope of broken rock. Here the floor is clean. Somebody, he says, carried the waste away.',
      'And there were people who could have done it. Their ancestors had crossed the Kuroshio in small boats and lived on these islands for more than 20,000 years. When the ice melted they watched the sea take the shore, a little more each lifetime. If they had a holy place on this headland, it would have gone under between 7000 and 5000 BC.',
      'We do not need to choose between nature and people. In many places a strange rock comes first, and the shrine comes after. The strongest form of this idea is a small one: a natural staircase that somebody noticed, loved and tidied.',
    ],
    claims: ['kimura', 'carved', 'odds', 'rubble', 'drowned', 'islanders', 'survey'],
  },
  settle: [
    'Map every joint and bed at the site, and look for one straight edge that follows neither. That edge would be the work of a hand.',
    'Match the beds across the gap between the twins. If they line up, it was one block.',
    'Count and measure the blocks on the slope below the road. If the missing rock is there, the sea took it.',
    'Dig the sediment in the niches and the caves near by. One hearth, one stone flake, one shell midden under the sea would change everything.',
    'Date how long the faces have been bare, with the rays from space that mark exposed rock, on many faces and by several laboratories.',
  ],
  rebuilt: 'The land, its heights and its colours are measured, from satellites. Under water it is a sketch. The depths, the rough length and width of the main mass, the height of the wall and the two great steps, the height of the twins, and the width of the road and the turtle are published. Every other size, the exact plan, the gate, the shape and depth of the pool, the points of the turtle, the width and thickness of the twins and the bank beyond the road are ours, made by eye. So are the weed, the fish, the number of sharks and where the divers swim. The sea bed follows two published slopes near the shore and is invented further out. The sides of the cliffs are drawn as beds, not mapped, and the ledges at their foot were cut by our own wave model. The water is clearer than on most real days. The people on the dry rock are a guess about who might have stood there. The pile of fallen blocks on the road is a guess at how it might look, not a count. In the storm toy, the waves have a typical height of 9 metres and come 13 seconds apart, which is our choice.',
  threads: ['drowned-lands'],
};
export default place;
