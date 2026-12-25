import type { Thread } from '../types';

const mill = { title: 'Hamlet’s Mill', by: 'Wikipedia, on Giorgio de Santillana and Hertha von Dechend', url: 'https://en.wikipedia.org/wiki/Hamlet%27s_Mill' };
const eusebius = { title: 'Chronicle: the kings before the flood, after Berossus', by: 'Eusebius', url: 'https://www.attalus.org/translate/eusebius4.html' };
const pingree = { title: 'On Aryabhata’s Planetary Constants', by: 'Subhash Kak, discussing David Pingree’s theory', url: 'https://arxiv.org/pdf/physics/0110029', year: 2001 };
const angkor = { title: 'The Solar Numbers in Angkor Wat', by: 'Subhash Kak', url: 'https://arxiv.org/pdf/physics/9811040', year: 1998 };
const grim = { title: 'Grímnismál 23: the doors of Valhalla', by: 'Germanic Mythology', url: 'https://www.germanicmythology.com/PoeticEdda/GRM23.html' };
const brute = { title: 'Old Norse numbers', by: 'Brute Norse', url: 'https://www.brutenorse.com/blog/tag/numbers' };
const altar = { title: 'Satapatha Brahmana: the bricks of the fire altar', by: 'Translated by Julius Eggeling', url: 'https://sacred-texts.com/hin/sbr/sbe43/sbe4362.htm', year: 1897 };
const hipp = { title: 'Hipparchus', by: 'MacTutor History of Mathematics', url: 'https://mathshistory.st-andrews.ac.uk/Biographies/Hipparchus' };
const sixty = { title: 'Babylonian numerals', by: 'MacTutor History of Mathematics', url: 'https://mathshistory.st-andrews.ac.uk/HistTopics/Babylonian_numerals/' };
const maat = { title: 'A Critique of Graham Hancock’s Forced Numerical Relationship', by: 'Jeff Brooks', url: 'https://es.slideshare.net/JeffBrooks50/a-critique-of-graham-hancock-s-forced-numerical-relationship-between-the-great-pyramid-of-giza-and-earth-s-dimensions' };
const hancock = { title: 'Fingerprints of the Gods', by: 'Graham Hancock', url: 'https://archive.org/details/fingerprintsofthegodsbygrahamhancock', year: 1995 };
const boro = { title: 'Borobudur Temple Compounds', by: 'UNESCO', url: 'https://en.unesco.org/silkroad/silk-road-themes/world-heritage-sites/borobudur-temple-compounds' };

const thread: Thread = {
  id: 'great-year', title: 'The number in the stories',
  hook: 'Valhalla’s warriors: 432,000. The years of Babylon’s first kings: 432,000. The years of our present age in India: 432,000. The sky itself moves one degree in 72 years. 72 times 6,000 is 432,000.',
  intro: [
    'The Earth wobbles, very slowly, like a top. One turn takes about 25,800 years. As it goes, the pole star changes and the Sun slides backwards through the zodiac, one degree in about 72 years.',
    'You would need to watch for several lifetimes to notice, and to write everything down. The books say that Hipparchus found it out, about 130 BC.',
    'Then why do its numbers, 72, 108, 432, keep turning up in much older places? In 1969 two professors, Giorgio de Santillana and Hertha von Dechend, wrote a strange and wonderful book that asked exactly that.',
  ],
  ties: [
    { name: 'Valhalla, Iceland', lat: 64.2559, lon: -21.1295, when: 'Written down in the 1200s', what: 'The hall of the dead has 540 doors, and 800 fighters will march out of each on the last day. Multiply. You get 432,000.' },
    { name: 'The Great Pyramid, Egypt', lat: 29.9792, lon: 31.1342, when: 'About 2560 BC', place: 'giza', what: 'Make it 43,200 times bigger and its height comes close to the Earth’s radius at the pole, and its edge close to the equator.' },
    { name: 'Dendera, Egypt', lat: 26.1418, lon: 32.6702, when: 'About 50 BC', place: 'dendera', what: 'A round ceiling with the whole sky on it. In Paris people read ages from 2,000 to 15,000 years off it, by asking where spring began among its signs.' },
    { name: 'Hipparchus, Rhodes', lat: 36.4341, lon: 28.2176, when: 'About 130 BC', what: 'He compares his own star positions with ones 150 years old, finds that everything has shifted, and works out that the sky turns by at least one degree in a century.' },
    { name: 'Berossus, Babylon', lat: 32.5421, lon: 44.421, when: 'About 280 BC, from older lists', what: 'Ten kings ruled before the flood, he says, for 120 sars. A sar is 3,600 years. That makes 432,000.' },
    { name: 'The fire altar, India', lat: 28.6, lon: 77.2, when: 'Before about 500 BC', what: 'It is to be built with 10,800 bricks, one for every moment in the year. The verses of the Rig Veda are counted at 432,000 syllables. The present age of the world will last 432,000 years.' },
    { name: 'Phnom Bakheng and Angkor Wat', lat: 13.4241, lon: 103.856, when: 'AD 900 to 1150', place: 'angkor', what: 'Around the central tower on the hill of Bakheng stand 108 smaller ones. At Angkor Wat, distances on the way in seem to count off the four ages of the world, in the Khmer yard.' },
    { name: 'Borobudur, Java', lat: -7.6079, lon: 110.2038, when: 'About AD 800', what: 'At the top, 72 Buddhas sit inside 72 stone bells, in rings round one great empty one. In all there are 504 Buddhas. That is 7 times 72.' },
  ],
  cases: {
    contact: [
      { id: 'babylon-india', label: 'debated', text: 'India’s great age of 432,000 years came from Babylon, some time around 300 BC.', why: 'The historian David Pingree argued it: the same huge number, the right date, open roads. Others point out that India had been building with 10,800 and 432,000 on its own for centuries.', by: 'David Pingree', sources: [pingree, altar] },
      { id: 'india-java', label: 'accepted', text: 'The 108s and 72s of Angkor and Borobudur came by sea from India, along with the gods.', why: 'The temples are Hindu and Buddhist and their numbers belong to those faiths. Here nobody needs to guess: this is what a travelling number looks like.', sources: [boro, angkor] },
      { id: 'norse-babylon', label: 'speculative', text: 'Valhalla’s number reached Iceland from the East, passed on by traders or soldiers.', why: 'Viking traders did reach Baghdad. But an old Norse "hundred" was usually 120. Counted that way, the hall holds 614,400, and the match disappears.', sources: [grim, brute] },
    ],
    inheritance: [
      { id: 'mill', label: 'speculative', text: 'Myths of a broken mill, a fallen tree or a tilted pole are a code for the slow turning of the sky, thousands of years older than Greece.', why: 'The authors were real scholars, and the book is full of treasure. Most reviewers found that it leapt over gaps in time and language that ought to have been bridged. Nobody has found the key written down.', by: 'Giorgio de Santillana and Hertha von Dechend', sources: [mill] },
      { id: 'pyramid-scale', label: 'speculative', text: 'The Great Pyramid was built on purpose as a model of half the Earth, at 1 to 43,200.', why: 'The builders could certainly measure. But we have no sign that they knew the size of the Earth, and no text gives the scale. The number was found by dividing, after we knew the answer.', by: 'Graham Hancock', sources: [hancock, maat] },
      { id: 'older-than-hipparchus', label: 'speculative', text: 'Someone had noticed the drift of the stars long before Hipparchus.', why: 'We rather like this one. Any temple pointed at a star goes wrong after a few centuries, and priests would see it. To notice is not yet to measure, though, and nobody left us a figure.', sources: [hipp, mill] },
    ],
    coincidence: [
      { id: 'pyramid-sum', label: 'measured', text: 'The sum works to within one per cent: 146.6 metres and 921 metres, times 43,200, give about 6,330 and 39,800 kilometres.', why: 'The Earth’s polar radius is 6,357 km and its equator 40,075. And the two matches are really one: the pyramid’s edge is 2π times its height, so once one fits, so must the other.', sources: [maat] },
      { id: 'sixty', label: 'accepted', text: '432,000 is a round number, if you count in sixties.', why: 'It is 2 times 60 times 60 times 60. Babylon counted that way. To them it would look as plain as two million does to us.', sources: [sixty, eusebius] },
      { id: 'friendly-numbers', label: 'accepted', text: '72, 108, 360 and 432 are favourites because they divide so easily.', why: 'They are made only of twos, threes and a five. Calendar makers and altar builders love that. Pick any family of friendly numbers, and you will find it in every temple.', sources: [sixty] },
      { id: 'not-quite-72', label: 'measured', text: 'The sky’s real figure is not quite 72.', why: 'Today it is one degree in 71.6 years, and a full turn of about 25,770. The famous 25,920 is 72 times 360: a tidy number, which nature did not choose.', sources: [hipp] },
      { id: 'vedic-count', label: 'accepted', text: 'India’s 10,800 has its own local reason: it is the number of 48-minute hours in a 360-day year.', why: 'The old text says so itself: 30 to a day, 360 days, one brick for each. No drifting stars are needed.', sources: [altar] },
    ],
  },
  weigh: 'Most of these numbers come from counting in sixties and from a year of 360 days, and some of them clearly travelled. We do not believe there was a secret code. We do suspect that the sky’s slow drift was noticed earlier than the books allow, by someone standing at an old temple door, wondering why the star was late.',
  settle: [
    'Find a Babylonian or Egyptian text in which someone complains that a temple no longer faces its star.',
    'Count all the numbers in the old poems, and not just the ones we like. Is 432 really more common than 400?',
    'Trace the first use of 432,000 in India. If it is older than 300 BC, the loan from Babylon falls.',
  ],
};
export default thread;
