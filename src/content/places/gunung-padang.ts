import { at } from '../../core/gunung-padang';
import type { Place, V3 } from '../types';

/** A point on the hill: s uphill along the terraces, v to the east side, and metres above the ground there. */
const P = (s: number, v: number, y: number): V3 => { const [x, z] = at(s, v); return [x, y, z]; };

const paper = { title: 'RETRACTED: Geo-archaeological prospecting of Gunung Padang buried prehistoric pyramid in West Java, Indonesia', by: 'Natawidjaja and others, Archaeological Prospection', url: 'https://onlinelibrary.wiley.com/doi/10.1002/arp.1912', year: 2023 };
const notice = { title: 'Retraction: Geo-Archaeological prospecting of Gunung Padang buried prehistoric pyramid in West Java, Indonesia', by: 'Archaeological Prospection', url: 'https://onlinelibrary.wiley.com/doi/10.1002/arp.1932', year: 2024 };
const reply = { title: 'The Unjust Retraction of Groundbreaking Research: A Call for Academic Integrity', by: 'Danny Hilman Natawidjaja', url: 'https://grahamhancock.com/natawidjajadh1/', year: 2024 };
const mag = { title: 'Java’s Megalithic Mountain', by: 'Archaeology Magazine', url: 'https://archaeology.org/issues/july-august-2024/features/javas-megalithic-mountain/', year: 2024 };
const tempo = { title: 'Penanggalan Karbon dan Kontroversi Situs Gunung Padang', by: 'Tempo', url: 'https://www.tempo.co/sains/penanggalan-karbon-dan-kontroversi-situs-gunung-padang-74940' };
const artnet = { title: 'Archaeologists Call Foul on the Purported Discovery of a 27,000-Year-Old Pyramid', by: 'Artnet News', url: 'https://news.artnet.com/art-world/gunung-padang-27000-year-old-pyramid-controversy-2404113', year: 2023 };
const cores = { title: 'Gunung Padang: What Archaeology Really Says', by: 'Archaeology Review', url: 'https://ahotcupofjoe.net/2023/08/gunung-padang-what-archaeology-really-says/', year: 2023 };
const lateral = { title: 'Pyramids Pt.3: Radiocarbon at Gunung Padang', by: 'The Lateral Truth', url: 'https://skepticink.com/lateraltruth/2017/01/01/pyramids-pt-3-radiocarbon-at-gunung-padang/', year: 2017 };
const cnn = { title: 'Gunung Padang Dibangun 6.000 SM, Lebih Tua dari Piramida Mesir', by: 'CNN Indonesia', url: 'https://www.cnnindonesia.com/teknologi/20251202125157-199-1301822/gunung-padang-dibangun-6000-sm-lebih-tua-dari-piramida-mesir', year: 2025 };
const cement = { title: 'Characterization of Filler Cement and Columnar Joint Rocks of Prehistoric Megalithic Site Gunung Padang West Java', by: 'Nurhandoko and others, IOP Conference Series', url: 'https://iopscience.iop.org/article/10.1088/1755-1315/1472/1/012040', year: 2025 };
const survey = { title: 'Geologi Gunung Padang dan sekitarnya, Kabupaten Cianjur, Jawa Barat', by: 'Geological Agency of Indonesia' };
const bronto = { title: 'Batuan Situs Gunung Padang Hasil Letusan Gunung Api Purba', by: 'Kompas', url: 'https://sains.kompas.com/read/2014/10/07/23274751/Batuan.Situs.Gunung.Padang.Hasil.Letusan.Gunung.Api.Purba', year: 2014 };
const goehring = { title: 'Scaling of columnar joints in basalt', by: 'Lucas Goehring and Stephen Morris, Journal of Geophysical Research', url: 'https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2007jb005018', year: 2008 };
const lamur = { title: 'Disclosing the temperature of columnar jointing in lavas', by: 'Lamur and others, Nature Communications', url: 'https://www.nature.com/articles/s41467-018-03842-4', year: 2018 };
const music = { title: 'Musical Tradition in Megalithic Site of Indonesian Gunung Padang?', by: 'Rolan Mauludy and Hokky Situngkir', url: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=1112242', year: 2008 };
const riddle = { title: 'Teka-teki Musik di Balik Gunung Padang', by: 'detikNews', url: 'https://news.detik.com/berita/d-1836861/teka-teki-musik-di-balik-gunung-padang' };
const situngkir = { title: 'Situs Megalitikum Gunung Padang: Perspektif untuk Studi Arkeo-musikologi, Arkeo-Geografi, & Arkeo-Astronomi', by: 'Hokky Situngkir', url: 'https://www.infobudaya.net/wp-content/uploads/2023/07/2012situs_megalitikum_gunung_padang_-_perspektif_untuk_studi_arkeomusikologi_arkeo8208geografi_arkeo8208astronomi.pdf', year: 2012 };
const collins = { title: 'Gunung Padang: Is it a Pyramid Hill 12,000 years older than Göbekli Tepe?', by: 'Andrew Collins', url: 'https://www.andrewcollins.com/page/articles/gp.htm' };
const djamaluddin = { title: 'Gunung Padang dan Perspektif Astronomis', by: 'Thomas Djamaluddin', url: 'https://tdjamaluddin.com/2024/09/12/gunung-padang-dari-perspektif-astronomis/', year: 2024 };
const rites = { title: 'Gunung Padang dalam Perlintasan Sains dan Budaya', by: 'Etnis', url: 'https://etnis.id/gunung-padang-dalam-perlintasan-sains-dan-budaya/' };
const magicians = { title: 'Magicians of the Gods', by: 'Graham Hancock', year: 2015 };
const netflix = { title: 'Ancient Apocalypse, episode 1: Once There Was a Flood', by: 'Graham Hancock, Netflix', url: 'https://www.netflix.com/title/81211003', year: 2022 };
const eden = { title: 'Eden in the East: The Drowned Continent of Southeast Asia', by: 'Stephen Oppenheimer', url: 'https://www.bradshawfoundation.com/books/eden_in_the_east.php' };
const santos = { title: 'Indonesia, the lost Atlantis', by: 'The Jakarta Post, on Arysio dos Santos', url: 'https://www.thejakartapost.com/news/2010/03/23/indonesia-the-lost-atlantis', year: 2010 };
const sea = { title: 'Sea level and global ice volumes from the Last Glacial Maximum to the Holocene', by: 'Lambeck and others, PNAS', url: 'https://doi.org/10.1073/pnas.1411762111', year: 2014 };

const place: Place = {
  id: 'gunung-padang', name: 'Gunung Padang', where: 'West Java, Indonesia', lat: -6.9937, lon: 107.0563, people: 'Megalith builders of West Java', from: -199, to: 100,
  hook: 'Five terraces on a jungle hill, built from thousands of ready-made stone columns. One team says the hill underneath is a pyramid, begun in the ice age.',
  question: 'If you drilled into a hill and found soil 27,000 years old, what else would you need to find?',
  when: { hour: 7.4, day: 200, year: 2024 }, threads: ['drowned-lands', 'floods', 'pyramids'],
  stops: [
    {
      id: 'hill', title: 'A hill of ready-made stones', eye: P(143, 13, 19), look: P(60, -3, 4), when: { hour: 6.9 },
      text: [
        'A steep green hill in the mountains of West Java. Its top has been stepped into five terraces, and every one is strewn with long dark stones.',
        'Nobody carved them. Each is a column that cracked out of cooling lava, with flat sides and sharp edges, as if a workshop had delivered them.',
        'Most archaeologists say people laid them out about 2,000 years ago. In 2023 a team said that is only the skin, and that somebody began shaping this hill in the last ice age.',
      ],
      claims: ['terraces', 'pyramid'],
    },
    {
      id: 'stair', title: 'Three hundred and seventy steps', eye: P(-187, 3, 1.9), look: P(-120, -5, 4), when: { hour: 8.6 }, stay: true,
      text: [
        'This is the way up. The steps are columns too, laid crosswise, and there are some 370 of them. The top is as high above you as a 25-storey building.',
        'A typical column here is about a metre and a half long and weighs around 250 kilograms. Six people could carry one. Then they would have to come back down for the next.',
      ],
      claims: ['stair', 'neck'],
    },
    {
      id: 'lava', title: 'A volcano makes bricks', eye: P(-196.8, 21.8, 4.6), look: P(-203, 15.3, 1.3), when: { hour: 6.5 },
      text: [
        'Here is where such stones come from. Lava shrinks as it cools. It cannot shrink sideways without tearing, so it cracks, and the cracks march inwards from the cold side and leave columns behind them.',
        'Fast cooling gives thin columns, slow cooling gives fat ones. Try it. Then take the block apart and build something.',
        'So flat sides prove nothing about people. What people do is move them.',
      ],
      claims: ['lava', 'width'],
    },
    {
      id: 'terraces', title: 'The lowest terrace', eye: P(4, -9, 2.3), look: P(37, 2, 2.6), when: { hour: 8.2 }, stay: true,
      text: [
        'You are on the first and largest terrace. The slope ahead rises nine metres to the second, and it is covered in columns from side to side.',
        'Stones stand in rows and make rooms with no roofs, doorways with no doors. Nobody knows what each one was for.',
        'Under one of the walls here, Lutfi Yondri’s team found charcoal and broken pots. The charcoal was from about 117 BC.',
      ],
      claims: ['terraces', 'eight'],
    },
    {
      id: 'music', title: 'The stones that ring', eye: P(5.5, 3.2, 1.9), look: P(9.6, 7.4, 0.5), when: { hour: 16.2 }, stay: true,
      text: [
        'Most stones here say "thunk". A few of them ring, high and clear like a glass. People call them the gamelan stones, after the bronze orchestras of Java.',
        'In 2008 two researchers recorded them and heard four notes: F, G, D and A. Strike them yourself.',
      ],
      claims: ['notes', 'tuned'],
    },
    {
      id: 'cut', title: 'Slice the hill open', eye: P(50, 100, 34), look: P(50, 0, -6), when: { hour: 8.4 },
      text: [
        'Now take half the hill away. This is the picture that Danny Hilman Natawidjaja’s team drew from cores, trenches, radar and echoes: four layers, each older than the one above.',
        'Read it their way and you are looking at 25,000 years of building, with a hidden chamber. Read it their critics’ way and you are looking at a volcano that is slowly turning to soil, with one human layer on top.',
        'It is the same hill. Nobody disputes that the layers are there.',
      ],
      claims: ['pyramid', 'retraction', 'reply', 'chamber', 'cement'],
    },
    {
      id: 'drill', title: 'Your turn to drill', eye: P(114, 23, 3.2), look: P(114, 0, -7), when: { hour: 9 },
      text: [
        'Choose a hole and bore. Each time the bit meets a sample that was dated, the date comes up.',
        'Even the critics mostly accept the laboratory’s numbers. But a date belongs to the thing you dated. Soil is old wherever you dig, even where nobody has ever been.',
        'So ask what you would have to find beside it. Put it in the glass and see.',
      ],
      claims: ['soil', 'jumbled', 'charcoal', 'retraction'],
    },
    {
      id: 'gede', title: 'The mountain they face', eye: P(124, 1, 3.6), look: P(10, 0, 9), when: { hour: 6.35 }, stay: true,
      text: [
        'From the top terrace, turn round. The whole line of terraces points down the hill and across the valleys at Mount Gede, a volcano 24 kilometres away and three kilometres high.',
        'North of those mountains the land once went on. When the ice was at its greatest you could have walked from here to Borneo and to mainland Asia. The sea took that country, half a continent of it, while people watched.',
        'People still climb up here to pray, Muslims with the Quran, Hindus from Bali at the full moon. If you come, you are a guest.',
      ],
      claims: ['faces', 'sunda', 'eden', 'atlantis', 'holy'],
    },
  ],
  claims: [
    { id: 'terraces', label: 'accepted', text: 'The stone terraces on the top were built by people of West Java about 2,000 years ago, over several generations.', why: 'Lutfi Yondri has dug here for decades. He reports charcoal of about 117 BC from Terrace 1 and 45 BC from Terrace 4, lying under the terrace walls with broken pots. There are only a few such dates, we know them from the press, and others have put the terraces centuries earlier or later.', by: 'Lutfi Yondri and others', sources: [tempo, mag] },
    { id: 'charcoal', label: 'accepted', text: 'Charcoal and broken pots under a terrace wall give the wall an oldest possible age.', why: 'A wall cannot be older than what lies sealed beneath it, and pots do not make themselves. This is the kind of find the deep layers do not have so far.', sources: [tempo, mag] },
    { id: 'pyramid', label: 'against', text: 'Under the terraces lies a pyramid, begun as sculpted lava between 25,000 and 14,000 BC and added to in later ages.', why: 'It was published in 2023 after years of drilling, trenching, radar and seismic work. The dates come from soil, not from anything made or used by people, and the journal withdrew the paper. No tool, hearth or bone from that age has been shown. A find like that would change this label.', by: 'Danny Hilman Natawidjaja and others', sources: [paper, notice, magicians, netflix] },
    { id: 'retraction', label: 'measured', text: 'The journal withdrew the paper in March 2024 for one "major error": the dates were from soil "not associated with any artifacts or features that could be reliably interpreted as anthropogenic or man-made".', why: 'Those are the words of the notice. It goes on to say that the reading of the site as a pyramid 9,000 or more years old is incorrect.', sources: [notice] },
    { id: 'reply', label: 'debated', text: 'The authors say the retraction was unjust, and that the soil was dated in its place among layers that people had built.', why: 'All of them disagreed with it. They say it rested on "unfounded claims raised by third parties", and that the columns, their arrangement and a blade-shaped stone are signs of people. Their critics answer that the arrangement is the very thing that has to be shown.', by: 'Danny Hilman Natawidjaja', sources: [reply, notice] },
    { id: 'soil', label: 'accepted', text: 'Old soil in a hill does not show that people were there when it formed.', why: 'Flint Dibble put it like this: a core drilled deep enough under the Palace of Westminster would also bring up something very old. Bill Farley noted that the deep samples came without charcoal or bone, the usual marks of people.', by: 'Flint Dibble, Bill Farley', sources: [artnet, notice] },
    { id: 'jumbled', label: 'measured', text: 'In the second core the soil labelled 1130 is about 3,500 years younger than the soil labelled 750.', why: 'Laboratory ages of 19,400 and 22,750 years. The labels look like depths in centimetres, which would put the younger soil underneath. We infer that from the labels. Soil gets mixed by roots, water and slides. It also gets mixed when people dig and fill, so it cuts both ways.', sources: [cores, lateral] },
    { id: 'eight', label: 'debated', text: 'The building of the site began about 6000 BC.', why: 'Announced in November 2025 by Ali Akbar, who leads the present research and restoration, from material some four metres down in Terrace 5. We found only news reports so far, with no published paper or list of samples, and Lutfi Yondri’s charcoal is 6,000 years younger.', by: 'Ali Akbar', sources: [cnn, tempo] },
    { id: 'chamber', label: 'speculative', text: 'There is a chamber of about 10 by 10 by 15 metres under the slope between the first two terraces.', why: 'The echoes and electric soundings look like a hollow, and drilling nearby lost a lot of water. A gap in broken lava, or an old lava tube, could do the same. Nobody has looked inside.', by: 'Danny Hilman Natawidjaja and others', sources: [paper, cores] },
    { id: 'cement', label: 'debated', text: 'The fine filling between the columns is an ancient cement.', why: 'Some of the same team studied its minerals in a 2025 paper that set natural against man-made origins. Lava also rots to clay and iron crust along its cracks by itself, and we found no independent test.', by: 'Nurhandoko, Akbar and others', sources: [cement] },
    { id: 'neck', label: 'accepted', text: 'The hill is the plugged throat of a dead volcano, and its columns are natural.', why: 'Indonesia’s geological survey mapped it as a neck of andesite with columns cracked into it. The 2023 team also starts from natural lava. The quarrel is about whether people reshaped it and stacked the layers above.', by: 'Sutikno Bronto and others', sources: [survey, bronto] },
    { id: 'stair', label: 'measured', text: 'A stair of about 370 stone steps climbs to the terraces.', why: 'Given by several accounts of the site. We have not found a date for the stair itself.', sources: [mag] },
    { id: 'lava', label: 'measured', text: 'Cooling basalt cracks into columns when it is still between 890 and 840 °C.', why: 'Measured on real lava from Iceland, held in a press while it cooled. The rock here is a close relative with a little more silica.', by: 'Anthony Lamur, Yan Lavallée and others', sources: [lamur] },
    { id: 'width', label: 'accepted', text: 'The slower the cracks advance, the wider the columns.', why: 'In lava, and even in drying starch, crack speed times width comes to a steady share of the speed at which heat or water spreads, near 0.2. Later work puts it anywhere from 0.1 to 0.5, so our numbers could be out by a factor of two.', by: 'Lucas Goehring, Stephen Morris', sources: [goehring] },
    { id: 'notes', label: 'debated', text: 'The ringing stones give notes close to F, G, D and A.', why: 'Two groups of stones were recorded, between about 2,700 and 5,200 hertz. That is very high, at the top end of a piano and beyond. Most stones that were tried had no clear note.', by: 'Rolan Mauludy and Hokky Situngkir', sources: [music, riddle] },
    { id: 'tuned', label: 'speculative', text: 'The builders chose these stones for their sound and played them.', why: 'Rock gongs are known in many lands, and the ringing stones here lie together. No old account or wear mark that we know of shows that they were played.', sources: [music] },
    { id: 'faces', label: 'debated', text: 'The terraces were lined up on Mount Gede on purpose.', why: 'Different surveys give the line of the site as 335 to 345 degrees. We get 340 for the bearing of the summit from height data. It is a fine match. But the terraces also simply follow the ridge they stand on.', sources: [situngkir, collins, djamaluddin] },
    { id: 'sunda', label: 'measured', text: 'In the ice age Java, Sumatra, Borneo and the mainland were one land, and the rising sea has since drowned the plains between.', why: 'The sea stood up to 134 metres lower some 21,000 years ago, and the Java Sea is shallower than that. It had come most of the way back by 6000 BC.', sources: [sea] },
    { id: 'eden', label: 'speculative', text: 'The drowned plains of Sundaland were home to the people whose stories and skills spread across Eurasia after the floods.', why: 'Stephen Oppenheimer, a doctor who turned to genetics, argues it from genes, languages and flood stories. People surely lived there. That they were ahead of everybody else is not shown, and the best evidence, if there is any, is under the sea.', by: 'Stephen Oppenheimer', sources: [eden] },
    { id: 'atlantis', label: 'against', text: 'Plato’s Atlantis was in Indonesia.', why: 'Arysio dos Santos matched its climate, volcanoes and size to the story. Plato puts his island outside the Pillars of Heracles, near Spain, and nothing has been found in Indonesia that carries the story.', by: 'Arysio dos Santos', sources: [santos] },
    { id: 'holy', label: 'measured', text: 'People still come here to worship.', why: 'Archaeology Magazine describes local Muslims reading the Quran aloud among the stones and Balinese Hindus holding rites for the full moon. A full-moon rite of the local community is held each month.', sources: [mag, rites] },
  ],
  idea: {
    title: 'A pyramid from the ice age', by: 'Danny Hilman Natawidjaja, Graham Hancock',
    text: [
      'Start with a dead volcano. In the last ice age somebody sees its cone of naturally columned rock and does what nobody is meant to have done yet: they shape it. Thousands of years later others wrap it in stonework. Then others again. The terraces we climb are the last coat of paint.',
      'Natawidjaja is a geologist who studies earthquakes, and he treated the hill as a geologist would. His team ran radar, electric and seismic soundings through it, drilled seven holes, and found layers, a hollow, and soil between the stones that reached back 8,000, then 16,000, then 27,000 years.',
      'Graham Hancock came here with him, for Magicians of the Gods and again for Ancient Apocalypse. For Hancock the hill is where a lost people of the ice age left their mark, on high ground beside a country the size of a continent that was about to drown.',
      'And consider how it would hide. Nobody digs under a site they think is finished. If the oldest building on Earth were anywhere, it might well be under a younger one, being taken for a hill.',
    ],
    claims: ['pyramid', 'reply', 'chamber', 'sunda'],
  },
  settle: [
    'Open the deep layers with a wide trench, not a narrow drill. One hearth, one chipped tool or one cut bone from Unit 3 would do more than a hundred soil dates.',
    'Date the last time sunlight touched the undersides of the buried columns. If people stacked them, neighbours should share one date. If the hill crumbled, they should not.',
    'Put a camera down a borehole into the hollow under the first slope.',
    'Drill the next hill along. If it has the same old soil between the same broken columns, the hill makes such layers by itself.',
  ],
  rebuilt: 'The land is measured, and we took the trees off the top. The terraces have their published sizes and stand on the hill as well as the height data allows. Individual stones, walls, trees and tea rows are ours, placed after descriptions. The slice is a simplified drawing: thicknesses vary from core to core, the depths of the "chamber" and of the charcoal on the lowest terrace are our guesses, and we do not know exactly where the second core was drilled. The drill, its bit and the glass are drawn larger than life. The lava block is a model, and its cooling is speeded up.',
};
export default place;
