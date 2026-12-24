import type { Claim, Source } from './types';

const alison: Source = { title: 'The Prehistoric Alignment of World Wonders', by: 'Jim Alison', url: 'https://home.hiwaay.net/~jalison/' };
const heritage: Source = { title: 'World Heritage List', by: 'UNESCO', url: 'https://whc.unesco.org/en/list/86' };
const elGhouili: Source = { title: 'Is the “Alison great circle” remarkable? A statistical test of an alignment of ancient sites against the neutral UNESCO World Heritage list (preprint)', by: 'Karim Adamini El Ghouili', url: 'https://globalresearchspace.com/space?star=W7241641205', year: 2026 };
const deepTime: Source = { title: 'The Settlement Test: Why Geography Can’t Explain the Great Circle (self-published)', by: 'Deep Time Lab', url: 'https://deeptimelab.substack.com/p/the-settlement-test-why-geography' };
const deepTime7: Source = { title: 'Part 7: The Alignment Survived. The Lost Civilization Didn’t. (self-published)', by: 'Deep Time Lab', url: 'https://deeptimelab.substack.com/p/part-7-the-alignment-survived-the' };
const chance: Source = { title: 'Alignments of random points', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Alignments_of_random_points' };

export const CIRCLE_CLAIMS: Claim[] = [
  { id: 'nine-near', label: 'measured', text: 'Nine of our 79 places, from Giza to Easter Island, lie within 50 km of one circle round the whole Earth.',
    why: 'You can check it above with nothing but latitudes and longitudes. Alison names every one of them, or a near neighbour. Giza is about 29 km off his line, Easter Island 32 km and Mohenjo-daro 6 km.', by: 'Jim Alison', sources: [alison, heritage] },
  { id: 'steered', label: 'speculative', text: 'The places were set on the line on purpose, by people who knew the size and shape of the Earth or had inherited its map.',
    why: 'Building there and knowing you were on the line needs a survey across oceans. No text, map or marker that speaks of one has been found, and the places run from about 2600 BC to the AD 1400s. Nobody has shown that it is impossible either.', by: 'Jim Alison and others after him', sources: [alison] },
  { id: 'fresh-sites', label: 'against', text: 'Places that nobody used to draw the line also crowd on to it.',
    why: 'In our list, none of the places Alison left out falls within 50 km. A 2026 preprint asked the same of 1,198 World Heritage properties. Without the seven used to fix the line, it found 5 within 30 km, where chance would give 5.6.', sources: [elGhouili] },
  { id: 'monuments-crowd', label: 'debated', text: 'In far larger lists of sites, monuments gather near the line while ordinary villages of the same age do not.',
    why: 'Deep Time Lab reports this from databases of many thousands of sites. It is self-published and unrefereed, and the same group found about 1,200 other sets of three famous sites that do as well or better. It still deserves an independent repeat.', by: 'Deep Time Lab', sources: [deepTime, deepTime7] },
  { id: 'dots-line-up', label: 'accepted', text: 'Scatter enough dots and some of them will fall in long straight lines, with nobody arranging them.',
    why: 'Seventy-nine places make 3,081 pairs, so 3,081 lines to choose from. Statisticians worked this out for ley lines, and you can see it happen in the shuffled maps.', sources: [chance] },
];

const dash: Source = { title: 'The Great Pyramid’s Footprint: Results from our 2015 Survey', by: 'Glen Dash, AERAgram 16-2', url: 'https://www.aeraweb.org/wp-content/uploads/2009/09/AERAgram_16-2.pdf', year: 2015 };
const seked: Source = { title: 'Seked', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Seked' };
const greenberg: Source = { title: 'Pi and the Great Pyramid', by: 'Ralph Greenberg, University of Washington', url: 'https://sites.math.washington.edu/~greenber/PiPyr.html' };
const slopes: Source = { title: 'The Slopes of the Egyptian Pyramids', by: 'Ralph Greenberg, University of Washington', url: 'https://sites.math.washington.edu/%7Egreenber/pyressay.html' };
const macTutor: Source = { title: 'Mathematics in Egyptian Papyri', by: 'MacTutor, University of St Andrews', url: 'https://mathshistory.st-andrews.ac.uk/HistTopics/Egyptian_papyri/' };
const metrologists: Source = { title: 'Pyramid metrologists', by: 'Physics World', url: 'https://physicsworld.com/a/pyramid-metrologists/' };
const drum: Source = { title: 'The Riddle of the Pyramids', by: 'Kurt Mendelssohn', year: 1974 };
const drumWeb: Source = { title: 'Kurt Mendelssohn', by: 'Wikipedia', url: 'https://en.wikipedia.com/wiki/Kurt_Mendelssohn' };
const connolly: Source = { title: 'The Great Pyramid (on Mendelssohn, Connolly and the rolled drum)', by: 'Michael Behrend’s reprints', url: 'https://cantab.net/users/michael.behrend/repubs/ulro/pages/pyramid.html' };
const watta: Source = { title: 'On the variation from perfect accuracy of the Great Pyramid of Giza', by: 'grahamhancock.com', url: 'https://grahamhancock.com/watta1/' };
const maat: Source = { title: 'A Critique of Graham Hancock’s Forced Numerical Relationship between the Great Pyramid of Giza and Earth’s Dimensions', by: 'The Hall of Ma’at', url: 'https://www.hallofmaat.com/numerology/a-critique-of-graham-hancocks-forced-numerical-relationship-between-the-great-pyramid-of-giza-and-earths-dimensions-1/' };
const bipm: Source = { title: 'Resolution 1 of the 17th CGPM: definition of the metre', by: 'BIPM', url: 'https://www.bipm.org/en/-/resolution-cgpm-17-1', year: 1983 };
const cook: Source = { title: 'The Great Pyramid of Giza and the Speed of Light', by: 'John D. Cook', url: 'https://www.johndcook.com/blog/2026/04/09/pyramid-speed-of-light/', year: 2026 };
const ahotcup: Source = { title: 'Great Pyramid and the Speed of Light', by: 'Archaeology Review', url: 'https://ahotcupofjoe.net/2017/05/great-pyramid-speed-light/', year: 2017 };

export const NUMBER_CLAIMS: Record<'hunt' | 'slope' | 'earth' | 'light', Claim[]> = {
  hunt: [
    { id: 'pi-there', label: 'measured', text: 'The way round the Great Pyramid, divided by twice its first height, comes to pi within about a twentieth of one per cent.',
      why: 'The mean side was surveyed at 230.363 m in 2015. The height is the softer number: the top is gone, and 146.6 m is worked out from the slope of the few casing stones left.', by: 'John Taylor, 1859', sources: [dash, metrologists] },
  ],
  slope: [
    { id: 'seked-gives-pi', label: 'accepted', text: 'The builders set the slope by a simple rule of 5½ palms across for each cubit up, and a fair pi drops out by itself.',
      why: 'Slopes were written this way in the Rhind papyrus, and 5½ palms fits the casing. The papyrus is about a thousand years younger than the pyramid, so the rule is read back in time. Four times 5½ over 7 is exactly 22/7.', sources: [seked, greenberg] },
    { id: 'meidum-too', label: 'accepted', text: 'The pyramid at Meidum, a generation older, has the same slope to within what we can measure.',
      why: 'About 51° 50′ for both. If pi was a secret, it was already in use at Meidum. If it was a mason’s rule, this is what you would expect to see.', sources: [seked, slopes] },
    { id: 'pi-meant', label: 'speculative', text: 'Pi was meant: the pyramid says, in stone, that its base goes round its height as a circle goes round its radius.',
      why: 'The fit is real, and nothing rules it out. But the one Egyptian working for circles that we have, in the Rhind papyrus, amounts to 3.16. A pyramid built on that would stand almost a metre lower, and no text links pyramids to circles.', by: 'John Taylor and Charles Piazzi Smyth', sources: [greenberg, macTutor] },
    { id: 'rolling-drum', label: 'speculative', text: 'They measured heights in cubits, and paced out the base by rolling a drum one cubit wide. Pi came along inside the drum.',
      why: 'A lovely way to get pi without knowing it: a rolled drum measures out pi widths every turn. No such drum has been found, and Egyptian pictures show surveyors stretching cords instead.', by: 'Connolly, reported by Kurt Mendelssohn', sources: [drum, drumWeb, connolly] },
  ],
  earth: [
    { id: 'scale-fits', label: 'measured', text: 'Multiply the Great Pyramid by 43,200 and you get the northern half of the Earth: its height within 0.4%, its girth within 0.7%.',
      why: 'The sums are right, as you can see. At this scale the pyramid is 24 km short of the pole and 268 km short round the equator.', sources: [watta, dash] },
    { id: 'scale-meant', label: 'speculative', text: 'The scale was chosen: 43,200 is 600 times 72, and the Earth’s axis shifts one degree in about 72 years.',
      why: 'It needs somebody who had measured the Earth and its slow wobble before 2500 BC, and no Egyptian text says so. The two fits are also one fit. Any solid with pi in its slope matches a round Earth in both ways as soon as it matches in one.', by: 'Graham Hancock and Robert Bauval', sources: [watta, maat] },
  ],
  light: [
    { id: 'light-line', label: 'measured', text: 'The line of latitude 29.9792458° north, the digits of the speed of light, really does cross the Great Pyramid.',
      why: 'It passes about 8 metres north of the centre. The base is 230 metres wide, so every latitude from about 29.9781° to 29.9802° crosses it too. Only the first four or five digits are doing any work.', sources: [cook] },
    { id: 'light-meant', label: 'against', text: 'The pyramid was placed to record the speed of light.',
      why: 'The number is 299,792,458 only if you count in metres and seconds. The metre was first set in France in the 1790s. The speed was fixed at those very digits in 1983. The builders would have had to know our units as well as the speed.', sources: [bipm, ahotcup] },
  ],
};

const ptolemy: Source = { title: 'Almagest, Book VII, chapters 1 to 3', by: 'Ptolemy, about AD 150, in translation', url: 'https://www.originalsources.com/Document.aspx?DocID=56JSR85842WZNLW' };
const precession: Source = { title: 'Axial precession', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Axial_precession' };
const vondrak: Source = { title: 'New precession expressions, valid for long time intervals', by: 'Vondrák, Capitaine and Wallace, Astronomy & Astrophysics 534, A22', url: 'https://www.aanda.org/10.1051/0004-6361/201117274', year: 2011 };
const mill: Source = { title: 'Hamlet’s Mill', by: 'Giorgio de Santillana and Hertha von Dechend', url: 'https://en.wikipedia.org/wiki/Hamlet%27s_Mill', year: 1969 };
const leach: Source = { title: 'Bedtime Story (review of Hamlet’s Mill)', by: 'Edmund Leach, New York Review of Books', url: 'https://www.nybooks.com/articles/1970/02/12/bedtime-story/', year: 1970 };
const neugebauer: Source = { title: 'The Alleged Babylonian Discovery of the Precession of the Equinoxes', by: 'Otto Neugebauer', url: 'https://www.semanticscholar.org/paper/The-Alleged-Babylonian-Discovery-of-the-Precession-Neugebauer/82b2d3423ee14a5277fdc2bc5daf103d43a92fc0', year: 1950 };
const fingerprints: Source = { title: 'Fingerprints of the Gods', by: 'Graham Hancock', year: 1995 };
const tepe: Source = { title: 'More than a vulture: a response to Sweatman and Tsikritsis', by: 'Notroff and others, Göbekli Tepe Research Project', url: 'https://www.dainst.blog/the-tepe-telegrams/2017/07/03/more-than-a-vulture-a-response-to-sweatman-and-tsikritsis/', year: 2017 };
export const grimnismal: Source = { title: 'Grímnismál, translated by Henry Adams Bellows', url: 'https://wevikings.com/library/poetry/grimnismal/henry-adams-bellows/' };
export const satapatha: Source = { title: 'Satapatha Brahmana X, 4, 2', by: 'translated by Julius Eggeling', url: 'https://sacred-texts.com/hin/sbr/sbe43/sbe4362.htm' };
export const berossus: Source = { title: 'Berossos', by: 'Encyclopaedia Iranica', url: 'https://www.iranicaonline.org/?p=6968' };
export const angkorThom: Source = { title: 'The Five Gateways of Angkor Thom', by: 'Cambodianess', url: 'https://cambodianess.com/article/the-five-gateways-of-angkor-thom' };
export const osiris: Source = { title: 'The Osiris Numbers, in Fingerprints of the Gods', by: 'Graham Hancock, after Jane B. Sellers', url: 'https://erenow.org/ancient/fingerprints-of-the-gods-the-quest-continues/31.php', year: 1995 };
export const valholl: Source = { title: 'Valhǫll', by: 'Encyclopedia of Religion', url: 'https://www.encyclopedia.com/environment/encyclopedias-almanacs-transcripts-and-maps/valholl' };

export const WHEEL_CLAIMS: Record<'wheel' | 'found' | 'myth', Claim[]> = {
  wheel: [
    { id: 'one-turn', label: 'measured', text: 'The Earth’s axis leans round in a slow circle, once in about 25,772 years at today’s rate. That is one degree in 71.6 years.',
      why: 'It is timed today against far-off galaxies. The rate itself drifts, so no turn is quite like the last. The wheel above follows a fit made to hold for 200,000 years either way.', sources: [vondrak, precession] },
  ],
  found: [
    { id: 'hipparchus', label: 'accepted', text: 'Hipparchus of Nicaea caught the drift about 130 BC, by setting his own place for the star Spica beside one taken some 150 years earlier.',
      why: 'His books are lost. We have it from Ptolemy, writing nearly three centuries later, who says Timocharis put Spica 8° from the autumn point and Hipparchus put it 6°. Our sky maths, which knows nothing of either man, gives 8.0° and 5.7°.', sources: [ptolemy, precession] },
    { id: 'babylon-first', label: 'debated', text: 'Astronomers in Babylon noticed the drift before he did.',
      why: 'They had the records for it. A claim in the 1920s that Kidinnu found it was taken apart by Neugebauer in 1950. Later scholars have allowed that Babylonians may have met its effects without naming them. No tablet describes it.', sources: [neugebauer, precession] },
  ],
  myth: [
    { id: 'mill-code', label: 'speculative', text: 'Far older people knew the wheel, and hid its numbers in myths of a great mill or a churned sea that wears out and slips from its peg.',
      why: 'It takes one long-lived culture, or many, watching for centuries, which is quite possible. But the myths come to us in late copies, the numbers are picked from thousands, and no early text says what they count. When it appeared, the anthropologist Edmund Leach was scathing.', by: 'Giorgio de Santillana and Hertha von Dechend', sources: [mill, leach] },
    { id: 'lost-source', label: 'speculative', text: 'The same numbers turn up from Iceland to Cambodia because all had them from one lost civilisation, older than the end of the Ice Age.',
      why: 'It would explain a lot at once. But India, Greece and Babylon were in touch in historical times, so a shared love of 432,000 may be much younger. No site has yet been shown to belong to the lost source.', by: 'Graham Hancock', sources: [fingerprints] },
    { id: 'vulture-stone', label: 'debated', text: 'A carved pillar at Göbekli Tepe marks a date near 10,950 BC, by where the Sun stood among the stars.',
      why: 'If so, somebody was reading the wheel nearly 11,000 years before Hipparchus. The excavators answer that the pillars were moved and reused, that the dates do not match, and that nobody knows which animals stood for stars, if any did.', by: 'Martin Sweatman and Dimitrios Tsikritsis', sources: [tepe] },
    { id: 'counting-house', label: 'accepted', text: 'These numbers belong to people who counted in twelves, thirties and sixties, sky or no sky.',
      why: 'Berossus gives his 432,000 years as 120 sars of 3,600, and that is plain Babylonian counting. The Satapatha Brahmana ties 10,800 to the hours of a 360-day year. A calendar explains them without any wobble. Valhalla fits less well: if its hundreds are Norse long ones of 120, the sum is 614,400.', sources: [berossus, satapatha, valholl] },
  ],
};
