// Deep content for Ezekiel. Chapters live in data/books/ezekiel/ (six files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './ezekiel/part1.js';
import part2 from './ezekiel/part2.js';
import part3 from './ezekiel/part3.js';
import part4 from './ezekiel/part4.js';
import part5 from './ezekiel/part5.js';
import part6 from './ezekiel/part6.js';

export default {
  id: 'ezekiel',
  overview: {
    author: 'Ezekiel son of Buzi, a priest taken to Babylon with King Jehoiachin in 597 BC (1:1–3).',
    date: 'Ezekiel\'s dated prophecies run from 593 BC (the fifth year of Jehoiachin\'s exile) to about 571 BC (the twenty-seventh year, 29:17).',
    setting: 'Among the Jewish exiles at Tel Aviv by the river Chebar in Babylon, before and after Jerusalem and the temple were destroyed in 586 BC.',
    purpose: 'To show the exiles that Jerusalem fell because of their sin and idolatry, that God\'s glory left his defiled temple, and that God is holy and sovereign over all nations; then to promise that God would gather his people, give them a new heart and his Spirit, raise them like dry bones, set his servant David over them, and dwell among them forever.',
    themes: ['The glory of the LORD', '"You will know that I am Yahweh"', 'God\'s holiness and his holy name', 'Individual responsibility', 'The watchman', 'Judgment on Jerusalem and the nations', 'A new heart and a new spirit', 'The Good Shepherd', 'New life for dry bones', 'God dwelling with his people'],
    keyPeople: ['Ezekiel', 'The living creatures (cherubim)', 'The man clothed in linen', 'Pelatiah', 'Ezekiel\'s wife', 'Oholah and Oholibah', 'The prince of Tyre', 'Pharaoh', 'Gog of Magog', 'My servant David', 'The sons of Zadok', 'The man like bronze'],
    outline: [
      ['1–3', 'Ezekiel\'s call: the vision of God\'s glory'],
      ['4–24', 'Judgment on Jerusalem: signs, visions and parables'],
      ['25–32', 'Prophecies against the nations'],
      ['33', 'The watchman and the news of Jerusalem\'s fall'],
      ['34–37', 'Restoration: the Shepherd, a new heart, the dry bones'],
      ['38–39', 'Gog of Magog defeated'],
      ['40–48', 'The new temple, the river of life, and the city "The LORD is there"'],
    ],
    fits: 'Ezekiel is the third Major Prophet. He prophesied in Babylon at the same time Jeremiah prophesied in Jerusalem, and Daniel (whom he names in 14:14 and 28:3) served in Babylon\'s court. Jesus calls himself the Good Shepherd (John 10) in line with Ezekiel 34, and Revelation borrows Ezekiel\'s living creatures, the scroll, Gog and Magog, and the river of life with trees whose leaves are for healing (Revelation 22).',
    keyVerse: '36:26',
  },
  chapters: { ...part1, ...part2, ...part3, ...part4, ...part5, ...part6 },
};
