// Deep content for Proverbs. Chapters live in data/books/proverbs/ (five files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './proverbs/part1.js';
import part2 from './proverbs/part2.js';
import part3 from './proverbs/part3.js';
import part4 from './proverbs/part4.js';
import part5 from './proverbs/part5.js';

export default {
  id: 'proverbs',
  overview: {
    author: 'Mostly Solomon (1:1, 10:1, 25:1), with sayings of "the wise" (22:17–24:34), Agur son of Jakeh (ch. 30) and King Lemuel, taught by his mother (ch. 31).',
    date: 'Solomon\'s proverbs about 950 BC; the men of King Hezekiah copied more of them about 700 BC (25:1); the book was finished afterward.',
    setting: 'Israel\'s royal court and everyday family life: a father teaching his son, the city gate, the marketplace, the field and the home.',
    purpose: 'To teach wisdom for daily life, so the simple become prudent and the young gain knowledge, all grounded in the fear of the LORD (1:2–7).',
    themes: ['The fear of the LORD as the beginning of wisdom', 'Wisdom versus folly', 'The righteous and the wicked', 'Words and the tongue', 'Hard work versus laziness', 'Money, generosity and the poor', 'Family, friendship and marriage', 'Pride and humility'],
    keyPeople: ['Solomon', 'Wisdom (pictured as a woman)', 'The sluggard', 'The fool', 'Hezekiah', 'Agur', 'King Lemuel', 'The worthy woman'],
    outline: [
      ['1–9', 'A father\'s talks to his son; Wisdom calls out'],
      ['10–22', 'The proverbs of Solomon: short sayings'],
      ['22–24', 'The thirty sayings of the wise'],
      ['25–29', 'Solomon\'s proverbs copied by Hezekiah\'s men'],
      ['30–31', 'Agur, King Lemuel and the worthy woman'],
    ],
    fits: 'Proverbs follows Psalms among the books of poetry and wisdom. Where Psalms teaches how to talk to God, Proverbs teaches how to walk wisely before him every day. Jesus, who "grew in wisdom," is called "the wisdom of God" in the New Testament (1 Corinthians 1:24).',
    keyVerse: '1:7',
  },
  chapters: { ...part1, ...part2, ...part3, ...part4, ...part5 },
};
