import type { Thread } from '../types';

const curve = { title: 'Sea level and global ice volumes from the Last Glacial Maximum to the Holocene', by: 'Kurt Lambeck and others, PNAS', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4217469', year: 2014 };
const timaeus = { title: 'Timaeus, on Atlantis', by: 'Plato, translated by Benjamin Jowett', url: 'https://sourcebooks.web.fordham.edu/ancient/plato-timeaus-atlantis.asp' };
const critias = { title: 'Critias', by: 'Plato, translated by Benjamin Jowett', url: 'https://classics.mit.edu/Plato/critias.html' };
const myth = { title: 'Designer history: Plato’s Atlantis story and fourth-century ideology', by: 'Journal of Hellenic Studies', url: 'https://www.cambridge.org/core/journals/journal-of-hellenic-studies/article/abs/designer-history-platos-atlantis-story-and-fourthcentury-ideology/828B7BB540EB710BF9F9D6E3840F2456' };
const dogger = { title: 'Doggerland and the great wave', by: 'University of Bradford', url: 'https://bradford.ac.uk/news/archive/2020/doggerland-tsunami.php', year: 2020 };
const islands = { title: 'Tiny islands survived the tsunami that almost separated Britain from Europe', by: 'Smithsonian Magazine', url: 'https://www.smithsonianmag.com/smart-news/tiny-islands-survived-tsunami-almost-separated-britain-europe-study-finds-180976430/', year: 2020 };
const sunda = { title: 'Prehistoric human migration out of Sundaland driven by rapid sea level rise', by: 'Kim and others', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9899273', year: 2023 };
const eden = { title: 'Eden in the East: The Drowned Continent of Southeast Asia', by: 'Stephen Oppenheimer', url: 'https://www.bradshawfoundation.com/books/eden_in_the_east.php', year: 1998 };
const bering = { title: 'Post-glacial flooding of the Bering Land Bridge dated to 11 cal ka BP', by: 'Jakobsson and others, Climate of the Past', url: 'https://cp.copernicus.org/articles/13/991/2017/', year: 2017 };
const pause = { title: 'On way to New World, first Americans made a 10,000-year pit stop', by: 'National Geographic', url: 'https://www.nationalgeographic.com/culture/article/140227-native-americans-beringia-bering-strait-pit-stop', year: 2014 };
const bimini = { title: 'Bimini Road', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Bimini_Road' };
const kumari = { title: 'Kumari Kandam', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Kumari_Kandam' };
const sein = { title: 'Archaeologists discover mysterious 7,000-year-old stone wall beneath the waves off the coast of France', by: 'Smithsonian Magazine', url: 'https://www.smithsonianmag.com/smart-news/archaeologists-discover-mysterious-7000-year-old-stone-wall-beneath-the-waves-off-the-coast-of-france-180987930/', year: 2025 };
const cbs = { title: 'Divers discover massive 7,000-year-old undersea wall off coast of France', by: 'CBS News', url: 'https://www.cbsnews.com/news/ancient-undersea-wall-found-coast-of-france', year: 2025 };
const hancock = { title: 'Magicians of the Gods', by: 'Graham Hancock', url: 'https://us.macmillan.com/books/9781466846067', year: 2015 };

const thread: Thread = {
  id: 'drowned-lands', title: 'The countries under the sea',
  hook: 'Plato said that a great land sank beneath the ocean about 9600 BC. At about that time, great lands really were sinking beneath the ocean. As far as we can tell, he had no way to know.',
  intro: [
    'Turn the clock on the globe back to 19,000 BC and look at the coasts. The sea is 134 metres lower. Britain is a hill in Europe. Java, Sumatra and Borneo are one land. You can walk from Siberia to Alaska.',
    'Then the ice melts. An area about the size of South America goes under, most of it flat, warm, coastal country: just where people like to live. We have hardly looked at it.',
    'Now read Plato again. His island was "larger than Libya and Asia put together". It vanished "in a single day and night of misfortune", 9,000 years before his hero Solon. When Solon lived, that meant about 9600 BC.',
  ],
  ties: [
    { name: 'Atlantis, outside the Strait of Gibraltar', lat: 34.5, lon: -15, when: 'Plato’s date: about 9600 BC', what: 'The real sea then: about 60 metres lower than now, and climbing more than a metre in a lifetime. Plato says the drowned island left an "impassable barrier of mud".' },
    { name: 'Ys, Brittany', lat: 48.04, lon: -4.87, when: 'Legend; the real wall is from about 5800 to 5300 BC', what: 'Bretons tell of a city behind a sea wall, lost when a princess took the key to its gate. In 2025 divers reported a stone wall 120 metres long, nine metres down, off the island of Sein. The sea rose over it 7,000 years ago.' },
    { name: 'Doggerland, North Sea', lat: 54.7, lon: 2.5, when: 'Gone by about 5000 BC', what: 'Trawlers kept pulling up harpoons and mammoth teeth from the middle of the sea. It was a land of rivers and lakes and hunters. By 6150 BC only islands were left, and then a giant wave came.' },
    { name: 'Kumari Kandam, India', lat: 7.9, lon: 77.6, when: 'Legend, with real drowned coast', what: 'Old Tamil writers speak of cities and schools of poetry lost to the sea in the south. The sea did take land there at the end of the ice age, and Sri Lanka was joined to India.' },
    { name: 'Carnac and the Gulf of Morbihan, France', lat: 47.5966, lon: -3.0599, when: 'Going under since about 4600 BC', place: 'carnac', what: 'The Gulf was a valley when people set up its stones. Now one ring of them stands under water, and some 1,500 more lie off the coast.' },
    { name: 'Gunung Padang and Sundaland, Java', lat: -6.9944, lon: 107.0564, when: 'Flooded about 14,000 to 6,000 years ago', place: 'gunung-padang', what: 'Half of a vast, warm, green country became the floor of the Java Sea. Java’s mountains are what is left standing. On one of them is Gunung Padang.' },
    { name: 'The Eye of the Sahara, Mauritania', lat: 21.124, lon: -11.402, when: 'Never drowned by the sea', place: 'richat', what: 'Rings of rock, 40 kilometres across, that some take for Plato’s Atlantis. It is the odd one out here: the sea is 500 kilometres away and 400 metres below. But rain once filled hollows like these.' },
    { name: 'Beringia, between Siberia and Alaska', lat: 65.5, lon: -169, when: 'Cut through about 9000 BC', what: 'Do not picture a bridge. It was a country, up to 1,600 kilometres from north to south, with shrubs, bison and perhaps people who stayed for thousands of years.' },
    { name: 'The Bahama Banks', lat: 24.2, lon: -77.8, when: 'Flooded after about 10,000 years ago', what: 'That bright turquoise shallow is a drowned plateau. In the ice age the islands had about ten times as much land. Nobody is known to have been there to see it.' },
  ],
  cases: {
    contact: [
      { id: 'sunda-seeds', label: 'speculative', text: 'Refugees from drowned Sundaland carried farming, boats and flood stories to India and the Middle East.', why: 'Stephen Oppenheimer brought together genes, words and myths to argue it. That people fled the rising water in all directions is now well supported. That they reached Iraq with a civilisation is not.', by: 'Stephen Oppenheimer', sources: [eden, sunda] },
      { id: 'solon-egypt', label: 'speculative', text: 'Egyptian priests really did tell Solon about a drowned land, and Plato wrote it down.', why: 'Greek writers agree that Solon went to Egypt, and Plato insists that the story is true. But no Egyptian text mentions it, and no Greek does either before Plato.', by: 'Plato', sources: [timaeus, critias] },
    ],
    inheritance: [
      { id: 'atlantis-memory', label: 'speculative', text: 'Atlantis is a real memory of the ice age’s end, kept for 9,000 years.', why: 'The date is uncanny: it is within a century or two of the moment when the last great cold snap ended. But Plato gives Athens an army at the same date, when there was no Athens. The land we know went under slowly.', by: 'Graham Hancock', sources: [hancock, timaeus] },
      { id: 'ys-memory', label: 'speculative', text: 'The legend of Ys remembers the drowned stone wall off Sein.', why: 'The team who found the wall raised the idea themselves, with care. A tale would have to cross 7,000 years and at least two changes of language. In Australia, that seems to have happened.', by: 'Yves Fouquet and others', sources: [sein, cbs] },
      { id: 'kumari', label: 'debated', text: 'Behind the Tamil legend lies a true loss of coast, but not a lost continent.', why: 'Old poems, and medieval notes on them, speak of land taken by the sea. The giant continent was added in the 1800s, when a zoologist invented "Lemuria" to explain where lemurs live. Drifting continents explain it better.', sources: [kumari] },
    ],
    coincidence: [
      { id: 'sea-curve', label: 'measured', text: 'The sea rose about 134 metres between 21,000 years ago and today, and most of that was over by 7,000 years ago.', why: 'It comes from about a thousand dated corals, shells and drowned peats from all over the world. The sea on our globe follows this curve.', by: 'Kurt Lambeck and others', sources: [curve] },
      { id: 'plato-fable', label: 'accepted', text: 'Plato made up Atlantis, to show how a proud empire falls.', why: 'It is what nearly all classicists think. The story does just the job his argument needs, and he liked to dress ideas as old tales. It is hard to prove that nothing at all lies behind it.', sources: [myth] },
      { id: 'dogger-wave', label: 'accepted', text: 'About 6150 BC a tsunami from a landslide off Norway struck what was left of Doggerland.', why: 'Its sand has been found in Scotland, and now in cores from the sea bed. So in one real place, land truly was swept away in a day. Some islands seem to have lived through it.', sources: [dogger, islands] },
      { id: 'bimini', label: 'against', text: 'The "Bimini Road" in the Bahamas is a pavement of Atlantis.', why: 'It is beach rock, which cracks into blocks all by itself, and it formed within the last 3,500 years or so. By then the Bahamas had long had their present shape.', sources: [bimini] },
      { id: 'beringia-stay', label: 'debated', text: 'The ancestors of the first Americans lived in Beringia for thousands of years, cut off from everyone.', why: 'Their DNA points to a long time alone, somewhere cold. Beringia is the best candidate. The camps, if there were any, are under the sea.', sources: [pause, bering] },
    ],
  },
  weigh: 'Plato was writing a fable. We are nearly sure of that. And still: the greatest loss of land that people ever saw had just happened, over the very stretch of time he named. Whole ways of life are down there, in the mud, where nobody has dug. If we wanted to find a lost chapter of the human story, that is where we would look first.',
  settle: [
    'Survey the drowned river mouths of Sundaland and the Persian Gulf the way the North Sea has been surveyed.',
    'Dive again at Sein and find a hearth or a tool that belongs to the wall.',
    'Look for any mention of Atlantis older than Plato. One line on one papyrus would do.',
  ],
};
export default thread;
