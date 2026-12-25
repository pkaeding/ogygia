import type { Thread } from '../types';

const protzen = { title: 'Inca Stonemasonry', by: 'Jean-Pierre Protzen, Scientific American', url: 'https://www.scientificamerican.com/article/inca-stonemasonry/', year: 1986 };
const vinapu = { title: 'Ahu Vinapu', by: 'NOVA', url: 'https://www.pbs.org/wgbh/nova/easter/explore/ahuvinapu.html' };
const clamps = { title: 'Unlocking Mysteries of the Parthenon', by: 'Smithsonian Magazine', url: 'https://www.smithsonianmag.com/history/unlocking-mysteries-of-the-parthenon-16621015' };
const cramp = { title: 'Builder’s cramp, reign of Amenemhat I', by: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/art/collection/search/544307' };
const vranich = { title: 'Reconstructing ancient architecture at Tiwanaku, Bolivia: the potential and promise of 3D printing', by: 'Alexei Vranich, Heritage Science', url: 'https://doi.org/10.1186/s40494-018-0231-0', year: 2018 };
const genomes = { title: 'Ancient Rapanui genomes reveal resilience and pre-European contact with the Americas', by: 'Moreno-Mayar and others, Nature', url: 'https://ideas.repec.org/a/nat/nature/v633y2024i8029d10.1038_s41586-024-07881-4.html', year: 2024 };
const dates = { title: 'New AMS dates for Machu Picchu: results and implications', by: 'Burger and others, Antiquity', url: 'https://doi.org/10.15184/aqy.2021.99', year: 2021 };
const quakes = { title: 'Rectangular Blocks vs Polygonal Walls in Archaeoseismology', by: 'Klaus-G. Hinzen and Arnaud Montabert, Annals of Geophysics', url: 'https://doaj.org/article/795f7b6e94bb43fdba2859d7033d9892', year: 2017 };
const hancock = { title: 'Fingerprints of the Gods', by: 'Graham Hancock', url: 'https://archive.org/details/fingerprintsofthegodsbygrahamhancock', year: 1995 };
const nubs = { title: 'Nubs essay (one independent writer’s idea, not a reviewed paper)', url: 'https://jonatanrydh.github.io/nubs-essay' };

const thread: Thread = {
  id: 'fitted-stones', title: 'Stones that fit like skin',
  hook: 'Huge blocks, no mortar, no two alike, and joints too tight for a knife. In Peru. In Greece. In Japan. On the loneliest island on Earth.',
  intro: [
    'Cutting stone into neat bricks is easy to explain. Cutting it into giant, many-sided shapes that lock together in three dimensions is not. It is slower, harder, and it has to be right first time.',
    'Yet people did it again and again, on different oceans. Some of them tied the blocks with metal clamps shaped like a capital I. Some left odd little knobs on the faces, as if they had stopped in the middle of a sentence.',
    'Follow the line west from Cusco, all the way round to Delphi.',
  ],
  ties: [
    { name: 'Cusco and Sacsayhuamán, Peru', lat: -13.5086, lon: -71.9817, when: 'AD 1400s', place: 'sacsayhuaman', what: 'Zigzag walls of limestone blocks, the greatest of them over 100 tonnes, each cut to its neighbours. One stone in a Cusco street has twelve corners. In 1650 an earthquake flattened much of Spanish Cusco. Most Inca walls stood.' },
    { name: 'Puma Punku, Bolivia', lat: -16.5617, lon: -68.68, when: 'After about AD 536', place: 'puma-punku', what: 'Blocks so alike that they look cast. Some have I-shaped sockets that once held metal. The analysed cramps from this city are an unusual bronze of copper, arsenic and nickel.' },
    { name: 'Ahu Vinapu, Rapa Nui', lat: -27.1767, lon: -109.4058, when: 'Before European contact; exact date argued over', place: 'rapa-nui', what: 'A platform for statues, faced with great slabs of basalt. The joints curve and meet so finely that sailors and scholars have thought of Peru ever since. It even has small stones plugged into the corners.' },
    { name: 'Osaka Castle, Japan', lat: 34.6873, lon: 135.5259, when: 'AD 1620s', what: 'The Octopus Stone shows a face of about 60 square metres and weighs about 108 tonnes. It came by sea from quarries over 100 km away, and we know the name of the clan that set it: Ikeda.' },
    { name: 'Angkor, Cambodia', lat: 13.4125, lon: 103.867, when: 'AD 1100s', place: 'angkor', what: 'Millions of sandstone blocks, laid without mortar in joints you can hardly find. Many carry pairs of round holes, a few centimetres deep, thought to be for lifting.' },
    { name: 'Giza, Egypt', lat: 29.9753, lon: 31.1376, when: 'About 2550 BC', place: 'giza', what: 'In Khafre’s Valley Temple the granite blocks turn the corner: the angle of the wall is cut out of the stone itself. On Menkaure’s pyramid the granite casing still carries its knobs.' },
    { name: 'Baalbek, Lebanon', lat: 34.0069, lon: 36.2039, when: 'About the first century BC or AD', place: 'baalbek', what: 'Three blocks of roughly 800 tonnes each lie end to end in the podium of a Roman temple. Bigger ones wait in the quarry, up to about 1,650 tonnes.' },
    { name: 'Alaca Höyük, Türkiye', lat: 40.2344, lon: 34.6953, when: '1300s to 1200s BC', what: 'Beside a gate guarded by sphinxes runs a short stretch of Hittite wall in many-sided blocks. Put a photograph of it next to one from Cusco and most people cannot tell which is which.' },
    { name: 'Delphi, Greece', lat: 38.4824, lon: 22.501, when: '500s BC', what: 'The wall below Apollo’s temple is built of blocks with flowing, curved joints, like a jigsaw cut from dough. About 800 inscriptions were later carved across it, most of them freeing slaves.' },
    { name: 'The Osireion, Egypt', lat: 26.1842, lon: 31.9187, when: 'About 1280 BC, or older', place: 'osireion', what: 'Ten bare granite pillars of some fifty tonnes, standing in ground water behind a painted temple. Keys shaped like swallows’ tails held the blocks together, and some carry the name of a king.' },
  ],
  cases: {
    contact: [
      { id: 'vinapu-peru', label: 'debated', text: 'The wall at Vinapu was built by people from Peru, or by people they had taught.', why: 'Thor Heyerdahl compared it with Sacsayhuamán, and the likeness is real. We now know from DNA that Rapa Nui’s people did have some Native American ancestors. Against it: no Inca objects have been found here, and the islanders were master stoneworkers in their own right.', by: 'Thor Heyerdahl', sources: [vinapu, genomes] },
      { id: 'timing', label: 'debated', text: 'The meeting of Polynesians and Americans came too early for Inca masons to have taken part.', why: 'The mixing is dated to between about 1250 and 1430. Machu Picchu was first lived in from about 1420, and the great Cusco walls are usually put in the same century. The ranges only just touch. But the walls of Cusco are dated by history more than by science.', sources: [genomes, dates] },
      { id: 'clamps-spread', label: 'accepted', text: 'Around the eastern Mediterranean, tying blocks together was a trade secret that travelled.', why: 'Egyptians were joining blocks with double-dovetail cramps of wood by about 1950 BC. Greek builders later used iron in the same way, sealed in lead. These peoples traded and hired each other. The step from one to the other is likely, though nobody can show the moment.', sources: [cramp, clamps] },
      { id: 'clamps-ocean', label: 'speculative', text: 'The I-shaped clamps of Tiwanaku and Egypt share a single origin.', why: 'The shape is the same, and it is a striking sight. The metal, the dates and the method are different, and between them lie an ocean and well over a thousand years. The I is also the simplest shape that stops two blocks from sliding apart.', by: 'Graham Hancock and others', sources: [hancock, cramp] },
    ],
    inheritance: [
      { id: 'elder-school', label: 'speculative', text: 'All these walls remember one older school of masons, from a civilisation lost at the end of the last ice age.', why: 'It would explain why the finest work is sometimes the earliest. But no such wall has been dated anywhere near the ice age, and the dated ones are spread over four thousand years. A school that old should have left a school-house.', by: 'Graham Hancock', sources: [hancock] },
      { id: 'nubs-code', label: 'speculative', text: 'The knobs left on blocks in Egypt, Peru and elsewhere are the fingerprint of one shared method.', why: 'They do look alike. One plain idea is that they gave ropes and levers something to hold. Another is that they are the stumps of stone legs that held a block during quarrying. Either could be found twice. No text from any of these peoples explains them.', sources: [nubs, protzen] },
    ],
    coincidence: [
      { id: 'pounding', label: 'accepted', text: 'Inca joints can be made with nothing but harder stones, patience and trying again.', why: 'Jean-Pierre Protzen did it, and his marks match the ones on the walls. He used small blocks. How 100-tonne stones were lifted in and out for testing is still an open question.', by: 'Jean-Pierre Protzen', sources: [protzen] },
      { id: 'quake-logic', label: 'debated', text: 'Peoples of earthquake country found the same answer because the ground kept asking the same question.', why: 'Peru, Greece, Türkiye and Japan all shake. In computer models, plain rectangular blocks did worst and an Inca-type wall did better. But Rapa Nui, Egypt and Angkor are fairly quiet, so shaking cannot be the whole story.', sources: [quakes] },
      { id: 'no-waste', label: 'speculative', text: 'Odd shapes are what you get when you refuse to waste stone: each block keeps as much of its natural form as it can.', why: 'It makes sense of the way big blocks set the pattern and small ones follow. Nobody has yet measured quarry waste at enough sites to test it.', sources: [protzen] },
      { id: 'punku-modules', label: 'measured', text: 'Many blocks at Puma Punku are near copies of each other, made to fit together in repeating ways.', why: 'Alexei Vranich’s team turned a century and a half of field notes into 157 printed models and played with them like a puzzle. The standard pieces are plain to see.', by: 'Alexei Vranich', sources: [vranich] },
    ],
  },
  weigh: 'We think most of these builders found the trick for themselves. Stone teaches the same lessons everywhere. But we would not bet the house on Vinapu. An ocean was crossed, people did meet, and nobody has pinned down the year that wall went up.',
  settle: [
    'Date the hidden faces at Vinapu by the last sunlight they saw. If the wall is older than 1250, Peru is out. If it dates from the 1400s, the question is wide open.',
    'Scan joints in Cusco, Delphi and Alaca Höyük at the same fine scale and compare the tool marks, blind.',
    'Find one metal clamp in a place where its ore could not have come from nearby.',
  ],
};
export default thread;
