import type { Place, Source } from '../types';

const nature: Source = { title: 'A Scottish provenance for the Altar Stone of Stonehenge (Clarke and others, Nature)', by: 'UCL News', url: 'https://www.ucl.ac.uk/news/2024/aug/stonehenge-altar-stone-came-scotland-not-wales', year: 2024 };
const pirrie: Source = { title: 'Searching for the origin of the Stonehenge Altar Stone', by: 'Pirrie and others, Journal of the Geological Society', url: 'https://www.lyellcollection.org/doi/full/10.1144/jgs2026-090', year: 2026 };
const highlands: Source = { title: 'From Highlands to Henge: Refining the Provenance and Transport Pathways of Stonehenge’s Altar Stone', by: 'Clarke and others, Journal of Quaternary Science', url: 'https://onlinelibrary.wiley.com/doi/full/10.1002/jqs.70080', year: 2026 };
const zircon: Source = { title: 'Detrital zircon-apatite fingerprinting challenges glacial transport of Stonehenge’s megaliths', by: 'Clarke and Kirkland, Communications Earth & Environment', url: 'https://www.nature.com/articles/s43247-025-03105-3', year: 2026 };
const union: Source = { title: 'Stonehenge and its Altar Stone: the significance of distant stone sources', by: 'Parker Pearson and others, Archaeology International', url: 'https://research.aber.ac.uk/en/publications/stonehenge-and-its-altar-stone-the-significance-of-distant-stone-/', year: 2024 };
const hoyle: Source = { title: 'Stonehenge: an Eclipse Predictor', by: 'Fred Hoyle, Nature 211', url: 'https://www.nature.com/articles/211454a0', year: 1966 };
const hawkins: Source = { title: 'Stonehenge Decoded', by: 'Gerald Hawkins', year: 1965 };
const aubrey: Source = { title: 'Aubrey holes', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Aubrey_holes' };
const history: Source = { title: 'History of Stonehenge', by: 'English Heritage', url: 'https://www.english-heritage.org.uk/visit/places/stonehenge/history-and-stories/history/' };
const building: Source = { title: 'Building Stonehenge', by: 'English Heritage', url: 'https://www.english-heritage.org.uk/visit/places/stonehenge/history-and-stories/building-stonehenge/' };
const meeus: Source = { title: 'Astronomical Algorithms, used for our own sums', by: 'Jean Meeus', year: 1998 };
const standstill: Source = { title: 'Stonehenge and the major standstill moon', by: 'Clive Ruggles', url: 'https://web.cliveruggles.com/research/stonehenge-and-the-major-standstill-moon' };
const lunar: Source = { title: 'Stonehenge and the moon: exploring a Neolithic monument’s lunar links', by: 'The Past', url: 'https://the-past.com/feature/stonehenge-and-the-moon-exploring-a-neolithic-monuments-lunar-links/' };
const waun: Source = { title: 'Waun Mawn', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Waun_Mawn' };
const posts: Source = { title: 'Stonehenge car park post holes, in a study of the landscape before Stonehenge (Pollard and others)', by: 'University of Southampton', url: 'https://eprints.soton.ac.uk/412730/1/2017_009_POLLARD_final.pdf', year: 2017 };

const place: Place = {
  id: 'stonehenge', name: 'Stonehenge', where: 'England', lat: 51.1789, lon: -1.8262, people: 'Neolithic Britons', from: -2999, to: -1999,
  hook: 'One stone in the middle seems to have come from the far end of the island: Scotland.',
  question: 'Why would anybody bring a six-tonne stone 700 kilometres, when there were good stones just up the road?',
  when: { hour: 5.6, day: 91, year: -2499 },
  stops: [
    {
      id: 'ring', title: 'The hanging stones', eye: [16.5, 1.7, -30.5], look: [-0.5, 3.1, -2], when: { hour: 5.6 },
      text: [
        'It is a midsummer morning in about 2500 BC, and the chalk dust is still on the grass. Thirty uprights, thirty lintels, one ring in the air.',
        'There are more than 900 stone circles in Britain. This is the only one with lintels, and the only one whose stones all came from far away.',
        'Now run the clock. The ring you know from photographs is what is left after 4,500 years of falling and thieving.',
      ],
      claims: ['when', 'finished', 'woods'],
    },
    {
      id: 'altar', title: 'The stone that should not be here', eye: [1.9, 1.75, -4.2], look: [-3.9, 2.3, 3.6], when: { hour: 6.6 },
      text: [
        'At the foot of the tallest stones lies a long slab of grey-green sandstone. Everybody took it for Welsh. Then, in 2024, a team dated the tiny crystals inside it.',
        'They do not fit Wales, or England. They fit the far north-east of Scotland. That is farther than from Aberdeen to London. There were no wheels here, and no roads.',
        'In 2026 another team went looking for the very cliff it came from, and could not find it. So one of the greatest journeys of the Stone Age has an end, and no beginning.',
      ],
      claims: ['scotland', 'nosource', 'ice', 'union'],
    },
    {
      id: 'joints', title: 'Carpentry in stone', eye: [21.6, 3.1, -7.4], look: [14.7, 4.9, -2.4], when: { hour: 7.4 },
      text: [
        'Look up at the lintels, and then take them off.',
        'Pegs rise from the uprights. Sockets are cut under the lintels to take them. The ends of the lintels lock together, tongue into groove. Each one is even shaped to the curve of the ring.',
        'These are the joints of a woodworker. Somebody knew how to build a great house of oak, and built it in one of the hardest stones in Britain.',
      ],
      claims: ['wood', 'ancestors', 'yard', 'calendar'],
    },
    {
      id: 'raise', title: 'Raise one yourself', eye: [-131.5, 3, 54.5], look: [-110, 3.4, 38], when: { hour: 16.8 },
      text: [
        'Here is the problem. Two stones of 40 tonnes, and one of ten to go on top of them, six metres up. You have oak, rope, grease and friends.',
        'Drag the slider and do it. The number of people is worked out as you go, and set to match a real try in the 1990s, when 130 volunteers pulled a 40-tonne copy up a slope.',
        'It can be done. That is almost the stranger answer. Hundreds of people chose to.',
      ],
      claims: ['pull', 'merlin'],
    },
    {
      id: 'midsummer', title: 'The longest day', stay: true, eye: [-2.14, 1.65, 1.34], look: [60, 3.4, -49], when: { hour: 3.965, day: 91 },
      text: [
        'Stand in the middle and look out along the Avenue. On the longest day the Sun comes up beside the Heel Stone, that rough giant outside the ring.',
        'Under the Avenue, diggers found ridges and gullies left by the Ice Age, running along almost the same line. The land itself may have pointed at the Sun, thousands of years before anybody marked it.',
        'Move the day. Near midsummer the sunrise stops, stands still for a week or two, and turns back.',
      ],
      claims: ['axis', 'ridges', 'bulford'],
    },
    {
      id: 'midwinter', title: 'The shortest day', eye: [7.94, 1.5, -7.65], look: [-5.66, 2.6, 4.77], when: { hour: 15.59, day: 273.9 },
      text: [
        'Turn round, and wait half a year. The same line points the other way, to the last light of the shortest day, falling through the slot in the tallest trilithon and on to the Altar Stone.',
        'Many archaeologists now think this was the great moment. The biggest stones stand at this end, and laser scans show that extra care went into the faces you see as you walk in from the Avenue.',
        'Shut in by stone, voices grow stronger here. A model of the whole ring, one twelfth of the size, showed that it held sound like a room.',
      ],
      claims: ['winter', 'sound', 'ancestors'],
    },
    {
      id: 'eclipse', title: 'The eclipse machine', eye: [47, 14, -36], look: [-4, 6, 3], when: { hour: 4, day: 0 },
      text: [
        'Fifty-six pits ring the stones. Why fifty-six? In 1966 the astronomer Fred Hoyle gave an answer that still raises the hair on your neck.',
        'Move a marker for the Sun two holes every 13 days. Move one for the Moon two holes a day. Move two more, for the places where their roads cross, three holes a year, backwards. When they fall into line at full moon, the Moon will go dark.',
        'We built it, and ran it for 56 years against the true sky. Try it. Then stop putting the Sun’s marker right each midsummer, and watch it go mad.',
      ],
      claims: ['machine', 'fiftysix', 'pits'],
    },
    {
      id: 'moonrise', title: 'The year the Moon goes wild', eye: [-18.4, 5, -53.7], look: [13.8, 2, -11.6], when: { hour: 21.35, day: 91.3 },
      text: [
        'Every 18.6 years the Moon breaks its bounds. It rises farther south than the Sun ever does, and farther north. It did so in 2024 and 2025, and astronomers stood here to watch.',
        'Four outer stones mark a long box. Its short sides point at the midsummer Sun. Its long sides point close to that wild Moon.',
        'Here is the odd thing. Those two directions make a right angle only near this latitude. Slide Stonehenge up and down the map, and see where the box would fit best.',
      ],
      claims: ['box', 'latitude', 'stand'],
    },
    {
      id: 'before', title: 'Before the before', eye: [-189, 1.8, -221], look: [-158, 3.4, -190], when: { hour: 6.4, year: -7999 },
      text: [
        'Under the old car park, diggers found three pits that had held pine posts as thick as a barrel, in a line from east to west. The dates came back at around 8000 BC.',
        'That is as far before the great stones as the great stones are before us, and more. There were no farmers in Britain yet. You could still walk to France.',
        'Then nothing here that we know of for thousands of years. Then a ring. Step through the ages from this spot, and ask who remembered what.',
      ],
      claims: ['posts', 'memory', 'bluestones', 'waunmawn', 'ring-of-pits'],
    },
  ],
  claims: [
    { id: 'when', label: 'accepted', text: 'The great sarsen stones went up in about 2500 BC, inside a ditch and bank some 500 years older.', why: 'Radiocarbon dates from antler picks and bone in the ditch and stone pits. The ditch is well dated. The sarsens rest on far fewer finds, so give or take a century.', sources: [history] },
    { id: 'finished', label: 'debated', text: 'The outer ring was finished, with all thirty uprights and thirty lintels.', why: 'In the dry July of 2013 the grass went brown where missing stones may have stood, which filled several gaps. But stone 11 is far too small for the job, and later surveyors called the case by no means closed.', sources: [{ title: 'Parchmarks at Stonehenge, July 2013', by: 'Banton, Bowden, Daw and others, Antiquity', url: 'https://cambridge.org/core/journals/antiquity/article/parchmarks-at-stonehenge-july-2013/69AAE39C702A5B844CFDD84EA0B3F26C', year: 2014 }, { title: 'Analytical Surveys of Stonehenge and its Environs, 2009 to 2013: Part 2, the Stones', by: 'Proceedings of the Prehistoric Society', url: 'https://www.cambridge.org/core/journals/proceedings-of-the-prehistoric-society/article/abs/analytical-surveys-of-stonehenge-and-its-environs-20092013-part-2-the-stones/5EA6E761CCA1B30E29EA0E7C97C4C33C' }] },
    { id: 'woods', label: 'accepted', text: 'Most of the big sarsens came from West Woods, 25 km to the north.', why: 'Fifty of the 52 that remain share one chemistry, and a core drilled from stone 58 matches West Woods better than anywhere else tested. The other two are from somewhere nobody has found.', sources: [{ title: 'Origins of the sarsen megaliths at Stonehenge', by: 'Nash and others, Science Advances', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7439454', year: 2020 }] },
    { id: 'scotland', label: 'accepted', text: 'The Altar Stone came from the Orcadian Basin in north-east Scotland, about 700 km away in a straight line.', why: 'The ages of its zircon, apatite and rutile grains fit that basin and nowhere else in Britain or Ireland that was tested. Mainland Orkney has since been ruled out. The match is to a region: nobody has found the outcrop.', by: 'Anthony Clarke and others', sources: [nature, highlands] },
    { id: 'nosource', label: 'measured', text: 'No outcrop in north-east Scotland tested so far matches the Altar Stone on every count.', why: 'A 2026 study compared rock after rock and ruled out many of them. Some newspapers took that to mean that Scotland was wrong. The paper itself says that the place is still to be found.', by: 'Duncan Pirrie and others', sources: [pirrie, { title: 'Stonehenge’s Altar Stone Still Has No Home, Geologists Say', by: 'Sci.News', url: 'https://www.sci.news/archaeology/stonehenges-altar-stone-15179.html', year: 2026 }] },
    { id: 'ice', label: 'speculative', text: 'Ice carried the Altar Stone part of the way, to land that now lies under the North Sea, and people found it there.', why: 'Models of the ice sheets allow a ride as far as Dogger Bank. That would still leave some 400 km for people to do. It needs the right rock in the right stream of ice, and Dogger Bank was drowned long before 2500 BC.', by: 'Clarke and others', sources: [highlands] },
    { id: 'union', label: 'speculative', text: 'Stonehenge was built to join the peoples of Britain together, and the Altar Stone was a gift or a pledge from the north.', why: 'Its stones come from Wales, the Marlborough Downs and probably Scotland, which is true of no other circle. A stone laid flat between tall ones is also the hallmark of circles in north-east Scotland. The motive itself leaves no trace in the ground.', by: 'Mike Parker Pearson and others', sources: [union] },
    { id: 'bluestones', label: 'accepted', text: 'People carried the smaller bluestones here from the Preseli Hills in Wales, about 220 km.', why: 'Quarries there match some of the stones. A 2026 study of sand grains in rivers near Stonehenge found no sign that ice ever brought rock this far. A few geologists still argue for the ice.', sources: [zircon] },
    { id: 'waunmawn', label: 'debated', text: 'Some bluestones first stood in a Welsh circle at Waun Mawn, which was taken down and brought here.', why: 'It would make Stonehenge a second-hand monument, and it is a wonderful thought. But the geology of the stones at Waun Mawn does not match those here, and Timothy Darvill doubts there was ever a full circle.', by: 'Mike Parker Pearson and others', sources: [waun, { title: 'Mythical rings? Waun Mawn and Stonehenge Stage 1', by: 'Timothy Darvill, Antiquity', url: 'https://www.cambridge.org/core/journals/antiquity/article/mythical-rings-waun-mawn-and-stonehenge-stage-1/2F089B76AA2411BB09DBAFE79060101F', year: 2022 }] },
    { id: 'wood', label: 'measured', text: 'The lintels sit on pegs cut from the uprights, and lock to each other with tongue and groove.', why: 'You can see the peg on top of stone 56 from the path. English Heritage describes both kinds of joint.', sources: [building] },
    { id: 'ancestors', label: 'debated', text: 'Timber was for the living and stone was for the dead: Stonehenge was the place of the ancestors.', why: 'The idea came from Ramilisonina, an archaeologist from Madagascar, where that rule still holds. It fits the burials here and the timber circles and houses up the river at Durrington. It is an analogy, as its authors say, and cannot be dug up.', by: 'Mike Parker Pearson and Ramilisonina', sources: [{ title: 'Stonehenge for the ancestors: the stones pass on the message', by: 'Parker Pearson and Ramilisonina, Antiquity', url: 'https://cambridge.org/core/journals/antiquity/article/stonehenge-for-the-ancestors-the-stones-pass-on-the-message/F784FCD4FE7A68816EF4B7AB491A1E93', year: 1998 }] },
    { id: 'yard', label: 'debated', text: 'The builders of Britain’s stone circles shared one exact measure, the megalithic yard of 0.829 metres.', why: 'Alexander Thom, an engineer, surveyed hundreds of sites with great care to find it. Two later checks of his figures by statisticians called the evidence marginal. It may be no more than the length of a pace.', by: 'Alexander Thom', sources: [{ title: 'Megalithic yard', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Megalithic_yard' }] },
    { id: 'calendar', label: 'debated', text: 'The stones are a calendar of 365 and a quarter days: thirty for the days of a month, twelve times round, five trilithons for the days left over, four station stones for the leap year.', why: 'The numbers fit well. Giulio Magli and Juan Antonio Belmonte answered that nothing at the site stands for the twelve, and that a ring cannot show a leap day. Darvill has replied to them.', by: 'Timothy Darvill', sources: [{ title: 'Keeping time at Stonehenge', by: 'Timothy Darvill, Antiquity', url: 'https://www.cambridge.org/core/journals/antiquity/article/keeping-time-at-stonehenge/792A5E8E091C8B7CB9C26B4A35A6B399', year: 2022 }, { title: 'Archaeoastronomy and the alleged Stonehenge calendar', by: 'Magli and Belmonte, Antiquity', url: 'https://dx.doi.org/10.15184/aqy.2023.33', year: 2023 }] },
    { id: 'pull', label: 'measured', text: 'About 130 people can pull a 40-tonne stone up a gentle slope on greased timber.', why: 'Mark Whitby and Julian Richards did it with a concrete copy, for the television series Secrets of Lost Empires, though the stone stuck at first. It shows one way that works. It cannot show that it was the way.', sources: [{ title: 'Secrets of Lost Empires: Stonehenge, transcript', by: 'NOVA', url: 'https://www.pbs.org/wgbh/nova/transcripts/2403stone.html' }, { title: 'The Engineering of Stonehenge', by: 'Proceedings of the British Academy 92', url: 'https://www.thebritishacademy.ac.uk/documents/3921/92p231.pdf' }] },
    { id: 'merlin', label: 'against', text: 'Giants brought the stones out of Africa to Ireland, and Merlin moved them here with his arts.', why: 'Geoffrey of Monmouth wrote it down in about 1136. The stones are British. And yet he said they came from far in the west, from a circle that stood there before, and that is not so far from what the Waun Mawn team has argued.', by: 'Geoffrey of Monmouth', sources: [{ title: 'Giant’s Dance', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Giant%27s_Dance' }] },
    { id: 'axis', label: 'accepted', text: 'Stonehenge was laid out along the line from midwinter sunset to midsummer sunrise.', why: 'The Avenue, the entrance, the Heel Stone and the tallest trilithon all share it. In 2500 BC the Sun came up about one degree farther north than now, so a gap between the Heel Stone and a lost partner would have framed it.', sources: [history, meeus] },
    { id: 'ridges', label: 'debated', text: 'Ice Age ridges in the chalk already pointed to the solstice, and that is why Stonehenge is here.', why: 'The 2008 dig found deep natural gullies between two low ridges along the line of the Avenue. Matthew Canti and others ask whether anybody in 3000 BC could have seen them through the turf.', by: 'Mike Parker Pearson and others', sources: [{ title: 'Researching Stonehenge', by: 'Parker Pearson, Archaeology International', url: 'https://journals.uclpress.co.uk/ai/article/id/2110/' }, { title: 'Neolithic Visibility of Avenue Stripes', by: 'Tim Daw', url: 'https://sarsen.substack.com/p/neolithic-visibility-of-avenue-stripes' }] },
    { id: 'bulford', label: 'debated', text: 'Two great posts at Bulford, 5 km away, marked the same line of Sun some 500 years before the big stones.', why: 'Announced in June 2026: two post pits about 120 metres apart, dated to about 3000 BC. The dates are measured. Two posts make a line whatever you do, and the full report is not out yet.', by: 'Phil Harding and Wessex Archaeology', sources: [{ title: 'New discovery may have been Stonehenge prototype', by: 'CNN', url: 'https://www.cnn.com/2026/06/18/science/stonehenge-prototype-discovery-scli-intl', year: 2026 }] },
    { id: 'winter', label: 'debated', text: 'Midwinter sunset, more than midsummer sunrise, was the moment Stonehenge was built for.', why: 'The monument grows taller towards the south-west. Scans show that the stones facing the Avenue were dressed bright and clean, while some at the back were left rough. But one line serves both days, so the stones alone cannot say.', sources: [{ title: 'Stonehenge Laser Scan: Archaeological Analysis', by: 'Abbott and Anderson-Whymark, English Heritage', url: 'https://historicengland.org.uk/research/results/reports/6075/StonehengeLaserScan_ArchaeologicalAnalysis', year: 2012 }] },
    { id: 'sound', label: 'measured', text: 'Inside the finished ring, speech was about 4 decibels stronger and sounds hung on for 0.6 seconds.', why: 'Measured in a scale model, one twelfth of true size, with sound pitched twelve times higher to match. That people came for the sound is a guess. Moving the bluestones about made little difference to it.', by: 'Trevor Cox, Bruno Fazenda and Susan Greaney', sources: [{ title: 'Using scale modelling to assess the prehistoric acoustics of Stonehenge', by: 'Journal of Archaeological Science 122', url: 'https://salford-repository.worktribe.com/output/1353633/using-scale-modelling-to-assess-the-prehistoric-acoustics-of-stonehenge', year: 2020 }] },
    { id: 'machine', label: 'speculative', text: 'The 56 Aubrey holes were a counting ring for foretelling eclipses.', why: 'It works: in our run, warning when markers are within two holes of each other caught 85 of 88 eclipses in 56 years, with 40 false alarms. But that needs its markers reset by watching the sky, no markers have been found, and people were burying their dead in the holes.', by: 'Fred Hoyle, after Gerald Hawkins', sources: [hoyle, hawkins, meeus] },
    { id: 'fiftysix', label: 'measured', text: 'Three rounds of the Moon’s 18.61-year swing make 55.83 years, only 0.17 short of 56.', why: 'That is plain arithmetic, and Hawkins saw it first. Whether the diggers knew it is another matter. If you space pits about 4.9 metres apart on a ring this size, you also get 56.', by: 'Gerald Hawkins', sources: [aubrey, hawkins] },
    { id: 'pits', label: 'debated', text: 'The Aubrey holes first held the Welsh bluestones, in about 2950 BC.', why: 'Crushed chalk at the foot of one hole suggests a heavy load. Darvill and others think they held posts, or nothing. What they did hold later is certain: the burnt bones of the dead.', by: 'Mike Parker Pearson and others', sources: [aubrey, { title: 'How Waun Mawn stone circle was designed and built: a response to Darvill', by: 'Parker Pearson and others, Antiquity', url: 'https://www.cambridge.org/core/journals/antiquity/article/abs/how-waun-mawn-stone-circle-was-designed-and-built-and-when-the-bluestones-arrived-at-stonehenge-a-response-to-darvill/5678888DF6FEE308A55BA0AA5BB41CF2', year: 2022 }] },
    { id: 'box', label: 'debated', text: 'The long sides of the station stone box were set on purpose to the farthest rising and setting of the Moon.', why: 'They point close to it. But the box is square to the solstice line, so if you draw a neat box here the Moon comes free. Two of the four stones are gone, and none is well dated.', by: 'C. A. Newham and Gerald Hawkins', sources: [standstill, lunar] },
    { id: 'latitude', label: 'measured', text: 'In 2500 BC the midsummer sunrise and the farthest southern moonrise stood 93 degrees apart here, and exactly 90 degrees at about 50 degrees north.', why: 'Our own sum, for a level horizon. So the famous right angle is real but not perfect: the best fit lies in the English Channel, about 130 km south. Hills on the skyline would shift it a little.', sources: [meeus, { title: 'Archaeoastronomy and Stonehenge', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Archaeoastronomy_and_Stonehenge' }] },
    { id: 'stand', label: 'accepted', text: 'The Moon reached its widest swing in 2024 and 2025, and will not do so again until the 2040s.', why: 'The 18.6-year swing is well measured. Clive Ruggles, Fabio Silva and Amanda Chadburn led a watch at the stones. We could not find their final results in print.', sources: [lunar, { title: 'Moon may have influenced Stonehenge builders', by: 'University of Leicester', url: 'https://le.ac.uk/news/2024/april/moon-stonehenge', year: 2024 }] },
    { id: 'posts', label: 'measured', text: 'Large pine posts stood 250 metres from Stonehenge in about 8000 BC.', why: 'Three pits were found in 1966, with pine charcoal that gave the dates. The posts rotted where they stood. No tools or bones were with them, and nothing like them is known in Britain from that age.', sources: [posts] },
    { id: 'memory', label: 'speculative', text: 'The place was held sacred without a break from the pine posts to the great stones, more than 5,000 years.', why: 'Graham Hancock and others see seeds here that flowered later. People did camp at Blick Mead, by the river 2 km off, for thousands of those years. But the posts were gone long before the ditch was dug, and no find joins the two.', by: 'Graham Hancock and others', sources: [{ title: 'Before Karahan Tepe: The Most Ancient of Solstices', by: 'grahamhancock.com', url: 'https://grahamhancock.com/newmanh4/' }, { title: 'Discoveries at Vespasian’s Camp, near Stonehenge', by: 'University of Buckingham', url: 'https://buckingham.ac.uk/research/hri/fellows/jacques/stonehenge-discoveries' }] },
    { id: 'ring-of-pits', label: 'debated', text: 'A ring of giant pits, each up to 10 metres wide and 5 deep, was dug around Durrington Walls, 3 km away.', why: 'At least 16 have been traced, and a study in 2025 found the same kind of filling in one after another. Critics say that some are natural hollows in the chalk. If they were dug, they mark a circle more than 2 km across.', by: 'Vincent Gaffney and others', sources: [{ title: 'The Perils of Pits: further research at Durrington Walls henge', by: 'Internet Archaeology 69', url: 'https://intarch.ac.uk/journal/issue69/19/ia.69.19.pdf', year: 2025 }] },
  ],
  idea: {
    title: 'A computer made of holes', by: 'Gerald Hawkins and Fred Hoyle',
    text: [
      'An eclipse of the Moon is the most frightening thing in the calm night sky. If you knew when one was coming, you would be the most important person in the land.',
      'You cannot learn it by watching for a year, or for ten. The danger moves round the seasons once in 18.6 years. To catch it you must hand your count on to your children.',
      'So dig it into the ground. Take 56 holes. The Sun’s marker goes round in a year at two holes every 13 days. The Moon’s goes round at two a day. The two danger points creep backwards at three holes a year, and come home in 18.7. One ring, one rule for each, and every number comes out nearly whole. Try it with 50 holes, or 60, and at least one marker goes astray.',
      'Hoyle was one of the great astronomers of his century, and he put his name to this in Nature. If he was right, then the first scientific instrument in Britain is a circle of chalk pits, and the priests who kept it had been taking notes for a lifetime before they dug.',
    ],
    claims: ['machine', 'fiftysix', 'pits', 'box'],
  },
  settle: [
    'Find the Altar Stone’s own cliff. One outcrop with the same grains and the same cement would end the argument, and a dig at its foot might show who came for it.',
    'Search the floor of the North Sea and the east coast for blocks of the same sandstone, dropped by the ice.',
    'Open the twenty or so Aubrey holes that have never been dug. Wear from posts moved again and again would speak for Hoyle. Crushed chalk under every one would speak for the bluestones.',
    'Date all four station stones, and find other boxes like this at other latitudes. If the Moon mattered, they should not be square.',
  ],
  rebuilt: 'The land is measured, but we have wiped away the modern roads and fields. The layout and sizes follow published surveys, to about half a metre. The faces of the stones are invented, and so are the exact places of the bluestones in each age, the way some stones lie today, the height of the pine posts, and the partner stones at the entrance. The Moon is drawn four times too big. In 2950 BC we show the bluestones in the Aubrey holes, which is debated.',
  threads: ['sky-watchers', 'fitted-stones'],
};
export default place;
