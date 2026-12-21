// Deep content for Daniel. Chapters live in data/books/daniel/ (two files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './daniel/part1.js';
import part2 from './daniel/part2.js';

export default {
  id: 'daniel',
  overview: {
    author: 'Daniel, a young noble from Judah taken to Babylon in 605 BC, who speaks in the first person in chapters 7–12.',
    date: 'Daniel served from about 605 BC, the third year of Jehoiakim, to at least 536 BC, the third year of Cyrus (1:1, 10:1).',
    setting: 'The royal courts of Babylon and then Persia during the exile, under Nebuchadnezzar, Belshazzar, Darius the Mede and Cyrus.',
    purpose: 'To show that the Most High rules over the kingdoms of men and gives them to whom he wills; to encourage God\'s people to stay faithful in a hostile culture; and to reveal that after a series of earthly empires God will set up an everlasting kingdom given to one like a son of man and to his saints.',
    themes: ['God is sovereign over kings and kingdoms', 'Faithfulness under pressure', 'Prayer', 'God rescues those who trust him', 'Pride brought low', 'Four kingdoms and God\'s everlasting kingdom', 'The Son of Man', 'Resurrection and the time of the end'],
    keyPeople: ['Daniel (Belteshazzar)', 'Shadrach, Meshach and Abednego', 'Nebuchadnezzar', 'Belshazzar', 'Darius the Mede', 'Cyrus', 'Gabriel', 'Michael', 'The Ancient of Days', 'One like a son of man'],
    outline: [
      ['1', 'Daniel and his friends stay faithful in Babylon'],
      ['2', 'The dream of the great statue'],
      ['3', 'The fiery furnace'],
      ['4', 'Nebuchadnezzar humbled'],
      ['5', 'The writing on the wall'],
      ['6', 'The lions\' den'],
      ['7–8', 'Visions of beasts, the Son of Man, the ram and the goat'],
      ['9', 'Daniel\'s prayer and the seventy weeks'],
      ['10–12', 'The final vision: kings of north and south, and the time of the end'],
    ],
    fits: 'Daniel is the last of the Major Prophets in English Bibles (in the Hebrew Bible it sits among the Writings). Part of it (2:4–7:28) is written in Aramaic. It overlaps with Ezekiel, who names Daniel as righteous and wise (Ezekiel 14:14, 28:3), and with Ezra, where Cyrus lets the exiles return. Jesus called himself "the Son of Man" and spoke of "the abomination of desolation, spoken of through Daniel the prophet" (Matthew 24:15), and Revelation draws heavily on Daniel\'s visions.',
    keyVerse: '2:44',
  },
  chapters: { ...part1, ...part2 },
};
