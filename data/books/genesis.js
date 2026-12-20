// Deep content for Genesis. Chapters live in data/books/genesis/ (split in two files to keep them manageable).
// Schema: see data/README.md
import part1 from './genesis/part1.js';
import part2 from './genesis/part2.js';
import deep1 from './genesis/deep1.js';
import deep2 from './genesis/deep2.js';
import deep3 from './genesis/deep3.js';
import deep4 from './genesis/deep4.js';
import { mergeDeep } from '../helpers.js';

export default {
  id: 'genesis',
  overview: {
    author: 'Moses (Jewish and Christian tradition; see Luke 24:27, John 5:46).',
    date: 'Written c. 1440–1400 BC (traditional). Covers creation to about 1800 BC.',
    setting: 'Eden, Mesopotamia (Ur, Haran), Canaan, and Egypt.',
    purpose: 'To show where everything began (the world, humanity, sin, nations, and Israel) and how God chose Abraham\'s family to bring blessing to all nations, keeping His promises through every failure.',
    themes: ['God as Creator', 'Sin and its spread', 'Covenant and promise (land, offspring, blessing)', 'God\'s providence: "God meant it for good"', 'Faith (Abraham believed God)', 'Election: the younger chosen over the older'],
    keyPeople: ['Adam and Eve', 'Noah', 'Abraham and Sarah', 'Isaac and Rebekah', 'Jacob (Israel), Leah, and Rachel', 'Joseph', 'Judah'],
    outline: [['1–2', 'Creation'], ['3–11', 'The fall, the flood, and Babel'], ['12–25', 'Abraham'], ['25–36', 'Isaac and Jacob'], ['37–50', 'Joseph and his brothers']],
    fits: 'The first book of the Law (the Torah or Pentateuch). It sets up the whole Bible story; Exodus picks up with Israel growing into a nation in Egypt.',
    keyVerse: '12:3',
  },
  // Base questions are Easy; deep files add Medium and Hard ones.
  chapters: mergeDeep({ ...part1, ...part2 }, deep1, deep2, deep3, deep4),
};
