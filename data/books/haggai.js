// Deep content for Haggai. Chapters live in data/books/haggai/ (one file).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './haggai/part1.js';

export default {
  id: 'haggai',
  overview: {
    author: 'Haggai the prophet, whose name likely means "festive." He is also mentioned with Zechariah in Ezra 5:1 and 6:14.',
    date: 'Four messages dated precisely between August and December of 520 BC, in the second year of Darius I of Persia.',
    setting: 'Jerusalem about 18 years after the first exiles returned from Babylon under Cyrus\'s decree. The temple foundation had been laid in 536 BC, but opposition and discouragement stopped the work, and the people turned to their own homes and farms.',
    purpose: 'To rouse the returned exiles to finish rebuilding the temple by showing that their hardships came from neglecting God\'s house, and to encourage them that God was with them, that the new temple\'s glory would surpass the old, and that He would bless them and keep His promises to David\'s line through Zerubbabel.',
    themes: ['Put God first', 'Consider your ways', 'God is with you: be strong and work', 'Future glory greater than the past', 'Holiness and uncleanness', 'God\'s chosen servant'],
    keyPeople: ['Haggai', 'Zerubbabel', 'Joshua the high priest', 'Darius', 'The remnant'],
    outline: [
      ['1:1–15', 'Message 1: consider your ways and build; the people obey'],
      ['2:1–9', 'Message 2: the latter glory will be greater'],
      ['2:10–19', 'Message 3: unclean offerings; from today I will bless you'],
      ['2:20–23', 'Message 4: Zerubbabel, God\'s signet ring'],
    ],
    fits: 'Haggai is the tenth Minor Prophet and the first of the three post-exile prophets (with Zechariah and Malachi). Its events fit into Ezra 5–6, where Haggai and Zechariah encourage the rebuilding, finished in 516 BC. Zerubbabel, a grandson of King Jehoiachin, appears in both Matthew\'s and Luke\'s genealogies of Jesus, and Hebrews 12:26–27 quotes God\'s promise to shake heaven and earth.',
    keyVerse: '1:5',
  },
  chapters: { ...part1 },
};
