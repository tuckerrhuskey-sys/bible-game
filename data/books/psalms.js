// Deep content for Psalms. Psalms live in data/books/psalms/ (fifteen files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './psalms/part1.js';
import part2 from './psalms/part2.js';
import part3 from './psalms/part3.js';
import part4 from './psalms/part4.js';
import part5 from './psalms/part5.js';
import part6 from './psalms/part6.js';
import part7 from './psalms/part7.js';
import part8 from './psalms/part8.js';
import part9 from './psalms/part9.js';
import part10 from './psalms/part10.js';
import part11 from './psalms/part11.js';
import part12 from './psalms/part12.js';
import part13 from './psalms/part13.js';
import part14 from './psalms/part14.js';
import part15 from './psalms/part15.js';

export default {
  id: 'psalms',
  overview: {
    author: 'Many writers: David (73 psalms by their headings), Asaph (12), the sons of Korah (11), Solomon (2), Moses (1, Psalm 90), Heman and Ethan (1 each), and about 50 with no named author.',
    date: 'Written over roughly 1,000 years, from Moses (about 1440 BC) through David\'s reign (about 1000 BC) to after the return from exile (about 450 BC), then gathered into five books.',
    setting: 'Israel\'s worship: the tabernacle and temple in Jerusalem, David\'s life on the run and on the throne, the fall of Jerusalem, the exile in Babylon and the return to Zion.',
    purpose: 'Israel\'s songbook and prayer book. The Psalms teach God\'s people how to talk to God in every situation: praise, thanks, grief, confession, anger, fear and trust, and they look ahead to the coming Messiah-King.',
    themes: ['Praise and thanksgiving', 'Trust in God as refuge, rock and shepherd', 'Honest lament and cries for help', 'Confession and forgiveness', 'God\'s word and law', 'God as King over all the earth', 'The Messiah, David\'s greater son', 'The righteous and the wicked'],
    keyPeople: ['David', 'Asaph', 'The sons of Korah', 'Solomon', 'Moses', 'Heman', 'Ethan'],
    outline: [
      ['1–41', 'Book 1: mostly psalms of David'],
      ['42–72', 'Book 2: sons of Korah, then David; ends with Solomon'],
      ['73–89', 'Book 3: Asaph and Korah; the crisis of David\'s throne'],
      ['90–106', 'Book 4: Moses\' prayer and "The LORD reigns"'],
      ['107–150', 'Book 5: thanksgiving, Psalm 119, Songs of Ascents, final Hallelujahs'],
    ],
    fits: 'Psalms sits in the middle of the Bible among the books of poetry and wisdom, after Job and before Proverbs. It is the New Testament\'s most quoted Old Testament book, and Jesus prayed it, even on the cross (Psalm 22:1, Psalm 31:5).',
    keyVerse: '150:6',
  },
  chapters: { ...part1, ...part2, ...part3, ...part4, ...part5, ...part6, ...part7, ...part8, ...part9, ...part10, ...part11, ...part12, ...part13, ...part14, ...part15 },
};
