// Deep content for Ezra. Chapters live in data/books/ezra/ (two files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './ezra/part1.js';
import part2 from './ezra/part2.js';

export default {
  id: 'ezra',
  overview: {
    author: 'Traditionally Ezra the priest and scribe. Chapters 7–9 are told in his own voice ("I"). Ezra and Nehemiah were one book in the Hebrew Bible.',
    date: 'Covers about 538 BC (Cyrus\'s decree) to about 457 BC (Ezra\'s arrival and reforms). Written around 440–400 BC. Parts (4:8–6:18, 7:12–26) are in Aramaic, the official language of the Persian empire.',
    setting: 'Jerusalem and Judah after the exile, a small province of the Persian empire, with opposition from the peoples around them.',
    purpose: 'To show that God kept his promise to bring his people home, moving the hearts of pagan kings to do it, and that the restored community had to be rebuilt around true worship (the temple) and God\'s word (the law), with repentance when they went astray.',
    themes: ['God keeps his promises (Jeremiah\'s 70 years)', 'God moves the hearts of kings', 'Rebuilding worship: the altar, then the temple', 'Opposition and perseverance', 'The hand of God on his servants', 'Studying, doing and teaching God\'s word', 'Holiness, confession and repentance'],
    keyPeople: ['Cyrus', 'Sheshbazzar', 'Zerubbabel', 'Jeshua', 'Haggai', 'Zechariah', 'Tattenai', 'Darius', 'Artaxerxes', 'Ezra', 'Shecaniah'],
    outline: [['1–2', 'Cyrus\'s decree and the first return'], ['3', 'The altar and the temple foundation'], ['4', 'Opposition stops the work'], ['5–6', 'The prophets, Darius, and the finished temple'], ['7–8', 'Ezra\'s return with the law'], ['9–10', 'Confession and repentance over mixed marriages']],
    fits: 'Picks up where 2 Chronicles ends, with Cyrus\'s decree. It continues in Nehemiah, which tells of rebuilding Jerusalem\'s walls about 13 years after Ezra arrived. The prophets Haggai and Zechariah preached during Ezra 5–6, and the events of Esther happen between Ezra 6 and 7.',
    keyVerse: '7:10',
  },
  chapters: { ...part1, ...part2 },
};
