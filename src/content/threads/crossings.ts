import type { Thread } from '../types';

const ioannidis = { title: 'Native American gene flow into Polynesia predating Easter Island settlement', by: 'Ioannidis and others, Nature', url: 'https://pubmed.ncbi.nlm.nih.gov/32641827/', year: 2020 };
const rapanui = { title: 'Ancient Rapanui genomes reveal resilience and pre-European contact with the Americas', by: 'Moreno-Mayar and others, Nature', url: 'https://ideas.repec.org/a/nat/nature/v633y2024i8029d10.1038_s41586-024-07881-4.html', year: 2024 };
const potato = { title: 'Historical collections reveal patterns of diffusion of sweet potato in Oceania', by: 'Roullier and others, PNAS', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3568348', year: 2013 };
const nprPotato = { title: 'How the Sweet Potato Crossed the Pacific Way Before the Europeans Did', by: 'NPR', url: 'https://www.npr.org/sections/thesalt/2013/01/22/169980441/how-the-sweet-potato-crossed-the-pacific-before-columbus', year: 2013 };
const norse = { title: 'Evidence for European presence in the Americas in AD 1021', by: 'Kuitems and others, Nature', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8770119', year: 2021 };
const ra = { title: 'Ra (1969) and Ra II (1970)', by: 'The Kon-Tiki Museum', url: 'https://kon-tiki.no/en/heyerdahls-expeditions/ra-1969-ra-ii-1970' };
const kontiki = { title: 'Wood raft makes 4,300-mile voyage', by: 'History', url: 'https://www.history.com/this-day-in-history/august-7/wood-raft-makes-4300-mile-voyage' };
const cerutti = { title: 'A 130,000-year-old archaeological site in southern California, USA', by: 'Holen and others, Nature', url: 'https://pubs.usgs.gov/publication/70192834', year: 2017 };
const ceruttiNo = { title: 'Were Hominins in California ~130,000 Years Ago?', by: 'Braje and others, PaleoAmerica', url: 'https://experts.arizona.edu/en/publications/were-hominins-in-california-130000-years-ago/', year: 2017 };
const sands = { title: 'Study confirms age of oldest fossil human footprints in North America', by: 'US Geological Survey', url: 'https://www.usgs.gov/news/national-news-release/study-confirms-age-oldest-fossil-human-footprints-north-america', year: 2023 };
const sands25 = { title: 'Earliest evidence of humans in the Americas confirmed in new study', by: 'University of Arizona', url: 'https://news.arizona.edu/news/earliest-evidence-humans-americas-confirmed-new-u-study', year: 2025 };
const popY = { title: 'American history 2.0', by: 'Harvard Medical School, on Skoglund and others', url: 'https://hms.harvard.edu/news/american-history-201', year: 2015 };
const popY2 = { title: 'Deep genetic affinity between coastal Pacific and Amazonian natives evidenced by Australasian ancestry', by: 'Castro e Silva and others, PNAS', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8040822', year: 2021 };
const meggers = { title: 'The Transpacific Origin of Mesoamerican Civilization', by: 'Betty Meggers, American Anthropologist', url: 'https://research.si.edu/publication-details/?id=131861', year: 1975 };
const pots = { title: 'Anthropologists claim pottery shows transpacific pre-Columbian contact', by: 'EBSCO Research Starters', url: 'https://www.ebsco.com/research-starters/anthropology/anthropologists-claim-pottery-shows-transpacific-pre-columbian' };

const thread: Thread = {
  id: 'crossings', title: 'Who crossed the water?',
  hook: 'About AD 1200, on some beach that nobody has found, a Polynesian and a Native American met and had a child. We know, because their descendants are still alive.',
  intro: [
    'Not long ago, "ancient people crossed the oceans" was a sentence to be said quietly. Some of it was wrong. Some of it turned out to be true, and the proof was in a vegetable, a tree ring and a drop of spit.',
    'Here are the crossings that are settled, the ones that are being fought over, and the ones that are still only a splendid idea.',
  ],
  ties: [
    { name: 'Safi, Morocco', lat: 32.2994, lon: -9.2372, when: '17 May 1970', what: 'Thor Heyerdahl and seven others push off in Ra II, a boat made of papyrus reeds. Fifty-seven days later they land in Barbados. The first Ra had fallen apart on the way.' },
    { name: 'L’Anse aux Meadows, Newfoundland', lat: 51.5962, lon: -55.5333, when: 'AD 1021', what: 'Norse people felled trees here with metal axes. A burst of radiation from the Sun in 993 marked one ring of the wood, and it is 28 rings from there to the bark. So we have the exact year.' },
    { name: 'White Sands, New Mexico', lat: 32.78, lon: -106.33, when: '23,000 to 21,000 years ago', what: 'Children and teenagers ran about at the edge of a lake, among mammoths. Their footprints are still soft-looking. At that time ice walled off the way from Alaska.' },
    { name: 'The Cerutti Mastodon, San Diego', lat: 32.66, lon: -117.04, when: 'About 130,000 years ago', what: 'Broken mastodon bones lie round big stones, as though somebody had been after the marrow. If it was people, everything we know about the Americas is wrong.' },
    { name: 'The Suruí and Karitiana, Brazil', lat: -10.9, lon: -61.6, when: 'Older than about 10,000 years', what: 'A faint trace in their DNA is closer to people of Australia and New Guinea than to anybody in Siberia or North America. Nobody knows how it got there.' },
    { name: 'The Pacific coast of Colombia', lat: 2.5, lon: -78.6, when: 'About AD 1200', what: 'The nearest match to the American ancestors of the Polynesians is a people of Colombia. Somebody went out from here, or somebody came in.' },
    { name: 'Carnac and the Gulf of Morbihan, France', lat: 47.5966, lon: -3.0599, when: 'About 4500 BC', place: 'carnac', what: 'Axes of green jade came here from a mountain in Italy, 800 kilometres away. And one idea says that building with great stones set out from this coast by boat.' },
    { name: 'La Venta, Mexico', lat: 18.1042, lon: -94.0407, when: 'About 900 to 400 BC', place: 'la-venta', what: 'The Olmec city that everybody wants to have visited. Sailors from China, from Africa and from a lost land have all been put ashore here. No foreign object has been dug up yet.' },
    { name: 'Callao, Peru', lat: -12.05, lon: -77.15, when: '28 April 1947', what: 'Kon-Tiki, nine great balsa logs tied with rope, drifts out on the current. It reaches the reef at Raroia after 101 days, with a parrot fewer.' },
    { name: 'Rapa Nui', lat: -27.1127, lon: -109.3497, when: 'Mixing about AD 1250 to 1430', place: 'rapa-nui', what: 'DNA from fifteen early islanders shows about a tenth Native American ancestry. These sailors found one of the loneliest islands on Earth. South America is rather harder to miss.' },
    { name: 'Mangaia, Cook Islands', lat: -21.92, lon: -157.92, when: 'By about AD 1400', what: 'Burnt sweet potato, from a cooking fire. The plant is South American. So, it seems, is its name: kumara here, kumara or something like it in the Andes.' },
    { name: 'Mohenjo-daro, Pakistan', lat: 27.3274, lon: 68.1395, when: 'About 2300 to 2000 BC', place: 'mohenjo-daro', what: 'A crossing that did happen. Indus seals and beads turn up in the cities of Iraq, whose kings boasted of ships from Meluhha, and one man there had a seal that made him an interpreter of its language.' },
  ],
  cases: {
    contact: [
      { id: 'polynesia-america', label: 'accepted', text: 'Polynesians and Native Americans met about AD 1200, three hundred years before Columbus.', why: 'Matching strands of DNA were found in people from several island groups, and their lengths give the date. A second team found the same in much older Rapa Nui bones. This is as firm as it gets.', by: 'Alexander Ioannidis and others', sources: [ioannidis, rapanui] },
      { id: 'who-sailed', label: 'debated', text: 'It was the Polynesians who sailed to America, and home again.', why: 'They had the ships, the star knowledge and the habit. The DNA cannot tell us who did the travelling: one raft from Colombia would leave the same trace.', sources: [ioannidis, kontiki] },
      { id: 'sweet-potato', label: 'accepted', text: 'People carried the sweet potato from South America to Polynesia.', why: 'It was growing on islands well before Europeans came, and it seems to have brought its name with it. A few botanists think seeds could have floated or flown there much earlier. The name did not float.', sources: [potato, nprPotato] },
      { id: 'norse-1021', label: 'measured', text: 'Europeans were cutting wood in Newfoundland in the year 1021.', why: 'Three pieces of wood from three trees give the same year. It is one of the neatest pieces of dating ever done, and it began with a storm on the Sun.', by: 'Margot Kuitems and others', sources: [norse] },
      { id: 'reed-atlantic', label: 'speculative', text: 'Ancient Egyptians or Phoenicians reached America in ships like Ra II.', why: 'Heyerdahl proved that a reed boat can do it, which is much more than his critics expected. That it could be done is not proof that it was. No Egyptian object has come from a sound dig in the Americas.', by: 'Thor Heyerdahl', sources: [ra] },
      { id: 'shang-olmec', label: 'speculative', text: 'Sailors from Shang China helped to spark the Olmec, Mexico’s first great civilisation.', why: 'Betty Meggers saw the likeness in jade, big cats and signs. Most of her colleagues did not. The Olmec grew step by step from villages on the same soil.', by: 'Betty Meggers', sources: [meggers, pots] },
    ],
    inheritance: [
      { id: 'population-y', label: 'debated', text: 'Some of the first people in the Amazon had kin among the ancestors of Aboriginal Australians.', why: 'Several teams find the trace, always faint. It turns up on Peru’s coast too. The likeliest path is by land and shore from Asia, very long ago, in a group that has otherwise vanished. A Pacific crossing is not needed.', by: 'Pontus Skoglund, David Reich and others', sources: [popY, popY2] },
      { id: 'white-sands', label: 'accepted', text: 'People were in New Mexico about 22,000 years ago, at the height of the ice age.', why: 'First seeds were dated, then pollen, then the mud, in different laboratories, and they agree. A few experts still hold out. It means that people came before the ice, or round it by boat.', sources: [sands, sands25] },
      { id: 'cerutti', label: 'debated', text: 'Somebody was breaking mastodon bones in California 130,000 years ago.', why: 'The date of the bones is good. The question is what broke them: hands, or heavy machines on the road works where they were found. Most archaeologists doubt it. The team has answered each objection so far.', by: 'Steven Holen, Thomas Deméré and others', sources: [cerutti, ceruttiNo] },
    ],
    coincidence: [
      { id: 'two-farmings', label: 'accepted', text: 'The Old World and the New invented farming, cities and writing separately.', why: 'Their crops, animals and signs are nearly all different: maize and llamas on one side, wheat and cattle on the other. If there had been much traffic, somebody would have brought a pig, a horse or a cold.', sources: [pots] },
      { id: 'current-does-it', label: 'accepted', text: 'You can cross an ocean without meaning to.', why: 'Kon-Tiki and Ra II both rode winds and currents that run like moving pavements. A storm and a broken mast would be enough. A lost crew leaves no empire behind, and perhaps no trace at all.', by: 'Thor Heyerdahl', sources: [kontiki, ra] },
    ],
  },
  weigh: 'The oceans were never walls. They were more like deserts: few people crossed, and seldom, and some never came back to tell of it. We think the settled list will grow. We would look for the next one in the Pacific.',
  settle: [
    'Find a Polynesian fish-hook, or a grave, on the coast of Colombia or Ecuador.',
    'Test ancient bones from the Amazon and from Peru for the Australasian trace, and see if it was stronger once.',
    'Find a second site as old as Cerutti. One alone can always be a mistake.',
  ],
};
export default thread;
