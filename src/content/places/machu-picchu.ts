import type { Place } from '../types';

const quake = { title: 'Did earthquakes strike Machu Picchu? (Rodríguez-Pascua, Benavente and others, Journal of Seismology, 2019)', url: 'https://www.earth.ox.ac.uk/2019/10/did-earthquakes-strike-machu-picchu/', year: 2019 };
const dates = { title: 'New AMS dates for Machu Picchu: results and implications', by: 'Burger and others, Antiquity', url: 'https://doi.org/10.15184/aqy.2021.99', year: 2021 };
const protzen = { title: 'Inca Stonemasonry', by: 'Jean-Pierre Protzen, Scientific American', url: 'https://www.scientificamerican.com/article/inca-stonemasonry/', year: 1986 };
const torreon = { title: 'Machu Picchu, Ancient Observatories', by: 'NASA Sun-Earth Day', url: 'https://science.gsfc.nasa.gov/attic/sunearthday.nasa.gov/2005/locations/machupichu.htm', year: 2005 };
const hancock = { title: 'Fingerprints of the Gods', by: 'Graham Hancock', year: 1995 };

const place: Place = {
  id: 'machu-picchu', name: 'Machu Picchu', where: 'Peru', lat: -13.1633, lon: -72.5456, people: 'Inca', from: 1420, to: 1530,
  hook: 'The best stonework is at the bottom. The higher you look, the rougher it gets.',
  question: 'Why are the largest, most perfect stones underneath the small ones?',
  when: { hour: 7.1, day: 60, year: 1450 },
  stops: [
    {
      id: 'ridge', title: 'A city in the clouds', eye: [118, 9, 232], look: [-30, 40, -190], when: { hour: 8.1 },
      text: [
        'You are standing 2,450 metres up, on a saddle between two peaks. The river loops round the mountain 450 metres below, on three sides.',
        'No wheels, no iron, no writing that anyone can read yet. About 200 buildings, and channels that still carry spring water.',
        'Somebody looked at this ridge, split by faults and drenched by two metres of rain a year, and said: here.',
      ],
      claims: ['faults', 'dates'],
    },
    {
      id: 'wall', title: 'The upside-down wall', eye: [-7.4, 1.9, -0.4], look: [-4.4, 1.8, 9.2], when: { hour: 9.8 },
      text: [
        'Get close. At the foot, blocks as big as a fridge, many-sided, joined so tightly that a knife will not go in. Above them, small stones in mud.',
        'If you were learning a craft, you would get better as you went up. This wall gets worse.',
        'Shake it, and see which half is still standing. Then colour it by the way it was made.',
      ],
      claims: ['styles', 'quake', 'older', 'softened'],
    },
    {
      id: 'sun-temple', title: 'The window that waits for June', eye: [38.2, 6.4, 78.5], look: [46.5, 2.6, 73], when: { hour: 7.05, day: 92 },
      text: [
        'A curved wall grows out of a living boulder. It is the finest masonry in the city, and it has a window facing the June sunrise.',
        'On the shortest day of the southern year, light comes over the mountains, through the window, and lands along an edge cut in the rock.',
        'Move the year back to 4000 BC. The beam shifts by about the width of the Sun. That small shift is what a bold idea about this place hangs on.',
      ],
      claims: ['solstice', 'muller'],
    },
    {
      id: 'hitching-post', title: 'Where the Sun was tied', eye: [-36, 4.5, -84], look: [-45.5, 1.2, -93.5], when: { hour: 16.6, day: 92 },
      text: [
        'The Intihuatana: one piece of granite, carved out of the hilltop without being moved. Its name means something like "the place where the Sun is tied".',
        'Look past it. The shape of the stone seems to answer the shape of Huayna Picchu behind. Whether that is design or your own eye at work is hard to say. Both would be interesting.',
      ],
      claims: ['shape', 'carved'],
    },
    {
      id: 'river-of-stars', title: 'The river overhead', eye: [16, 1.7, -46], look: [4, 90, 6], when: { hour: 23.6, day: 95 },
      text: [
        'The Inca saw a river in the sky, and in the dark gaps between the stars they saw animals: a llama, a fox, a toad, a serpent.',
        'In June the river stands overhead at midnight, and below you the Urubamba runs through its gorge. In Quechua tradition the one on the ground and the one in the sky are the same water, going round.',
      ],
      claims: ['mayu'],
    },
    {
      id: 'below', title: 'The city under the city', eye: [212, 26, 150], look: [128, 0, 118], when: { hour: 10.5 },
      text: [
        'What you see is the smaller part. Under the terraces lie layers of soil, sand, gravel and broken rock that swallow the rain and let it out gently.',
        'The engineer Kenneth Wright put more than half of all the work underground, where no visitor would ever look at it.',
        'That is worth holding on to. Whoever built this knew what water does to a mountain over centuries.',
      ],
      claims: ['drains'],
    },
  ],
  claims: [
    { id: 'dates', label: 'measured', text: 'People were living and dying at Machu Picchu from about AD 1420 to 1530.', why: 'Radiocarbon dates from the bones and teeth of 26 people buried there. This dates the people. It does not directly date the walls.', sources: [dates] },
    { id: 'styles', label: 'measured', text: 'In several buildings large, closely fitted blocks lie under smaller, rougher stonework.', why: 'You can see it, and a survey of three temples recorded it.', sources: [quake] },
    { id: 'quake', label: 'debated', text: 'One or two earthquakes struck while the city was being built, and the builders switched to a quicker, cheaper style to finish it.', why: 'Over 140 marks of damage, such as chipped corners and opened joints, lean in two main directions. The change of style fits a crisis part-way through. The date, somewhere between 1438 and 1491, is worked out, not measured.', by: 'Carlos Benavente, Miguel Ángel Rodríguez-Pascua and others', sources: [quake] },
    { id: 'older', label: 'speculative', text: 'The great fitted stones were already old when the Inca arrived, who then built on top of them.', why: 'It would explain the order of the layers neatly, and stone itself is hard to date. Against it: no tools, bones or pottery from an earlier great builder have turned up here, and the same fitted style runs right through Inca towns that are well dated.', by: 'Jesús Gamarra, Graham Hancock and others', sources: [hancock, dates] },
    { id: 'softened', label: 'speculative', text: 'Masons softened the faces of the stones with acid mud from mines, so that the joints settled into each other.', why: 'A chemist has shown that such mud could turn the surface of volcanic rock to gel, and some Inca joints are oddly glossy. Nobody has yet built a wall this way, and Machu Picchu is granite, which resists more.', by: 'Helmut Tributsch', sources: [{ title: 'On the reddish, glittery mud the Inca used for perfecting their stone masonry', by: 'Helmut Tributsch', url: 'https://independent.academia.edu/HTributsch' }] },
    { id: 'pounded', label: 'accepted', text: 'The stones were shaped by pounding with harder stones, and fitted by trial and error.', why: 'Jean-Pierre Protzen did it himself, and the pits he made match the pits on the walls. He could not say how blocks of 100 tonnes, at other sites, were lifted in and out for fitting.', sources: [protzen] },
    { id: 'faults', label: 'debated', text: 'The Inca chose this spot on purpose because faults cross beneath it.', why: 'The faults are mapped, and they split the granite into ready-made blocks. That it was the reason for coming here is one geologist’s reading, shown at a meeting in 2019.', by: 'Rualdo Menegat', sources: [{ title: 'Machu Picchu was purposely built atop intersecting fault lines', by: 'Smithsonian Magazine', url: 'https://www.smithsonianmag.com/smart-news/machu-picchu-was-purposely-built-top-intersecting-fault-lines-180973216/', year: 2019 }] },
    { id: 'solstice', label: 'accepted', text: 'A window of the Temple of the Sun was built to catch the sunrise at the June solstice.', why: 'The beam falls along a cut edge in the rock inside. The match was measured by David Dearborn and Raymond White in the 1980s.', sources: [torreon] },
    { id: 'muller', label: 'against', text: 'The layout of Machu Picchu lines up best with the sky of 4000 to 2000 BC.', why: 'Graham Hancock gives this as the finding of the astronomer Rolf Müller, who worked here around 1930. We have not seen Müller’s own figures. The Earth’s tilt does change, but in all that time it moves the solstice sunrise here by only about half a degree, less than these windows can resolve. Try it with the year slider.', by: 'Rolf Müller, by way of Graham Hancock', sources: [hancock] },
    { id: 'carved', label: 'measured', text: 'The Intihuatana is carved from the bedrock of the hilltop, all in one piece.', why: 'There is no joint between it and the hill.', sources: [torreon] },
    { id: 'shape', label: 'speculative', text: 'The Intihuatana was carved to echo the mountains around it.', why: 'Carved stones that copy the skyline are known from other Inca sites, but no record says what this one was for, and our eyes find likenesses easily.', sources: [torreon] },
    { id: 'mayu', label: 'accepted', text: 'Andean people saw the Milky Way as a river, and animals in its dark patches.', why: 'Farming families near Cusco still told it this way in the 1970s, and Spanish writers noted dark star-animals in the 1500s and 1600s.', sources: [{ title: 'At the Crossroads of the Earth and the Sky: An Andean Cosmology', by: 'Gary Urton', year: 1981 }] },
    { id: 'drains', label: 'accepted', text: 'More than half of the building work at Machu Picchu is underground, in foundations and drains.', why: 'An estimate from years of survey and digging by the engineers Kenneth Wright and Alfredo Valencia Zegarra: 50 to 60 percent.', sources: [{ title: 'A Marvel of Inca Engineering', by: 'NOVA', url: 'https://www.pbs.org/wgbh/nova/article/wright-inca-engineering/' }] },
  ],
  idea: {
    title: 'An older city beneath the Inca one', by: 'Jesús Gamarra, Rolf Müller, Graham Hancock',
    text: [
      'Look at the walls as a geologist would. Deeper layers are older. Here the deepest layer is also the best, and it is often more worn than what sits on it.',
      'The Inca told the Spanish that some great works were there before them, raised by giants or by the first people. Perhaps they were being modest. Perhaps they were being accurate.',
      'On this view the Inca found a ruined city of fitted stone, honoured it, and mended it as best they could with small stones and mud. The two styles are not a master and a bad day. They are two peoples.',
      'The bones say people lived here from about 1420. Bones cannot say what they moved into.',
    ],
    claims: ['older', 'muller', 'quake', 'dates'],
  },
  settle: [
    'Date the last time sunlight touched the hidden faces between the great blocks. The method, optically stimulated luminescence, has worked on stone walls elsewhere.',
    'Dig to the base of the finest walls and date charcoal trapped beneath them.',
    'Map the damage: if quakes explain the change of style, the break should run at one level through buildings that were half built at the same time.',
  ],
  rebuilt: 'The land is measured. The buildings are ours: the main temples stand about where they should, at roughly their real size, but individual stones are invented, and the housing is simplified. The upside-down wall gathers in one place what is spread over several.',
  threads: ['fitted-stones', 'sky-watchers'],
};
export default place;
