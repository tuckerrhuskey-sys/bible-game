// Deep content for Jeremiah. Chapters live in data/books/jeremiah/ (seven files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './jeremiah/part1.js';
import part2 from './jeremiah/part2.js';
import part3 from './jeremiah/part3.js';
import part4 from './jeremiah/part4.js';
import part5 from './jeremiah/part5.js';
import part6 from './jeremiah/part6.js';
import part7 from './jeremiah/part7.js';

export default {
  id: 'jeremiah',
  overview: {
    author: 'Jeremiah son of Hilkiah, a priest from Anathoth (1:1), with his scribe Baruch son of Neriah writing down his words (36:4).',
    date: 'Jeremiah prophesied about 627–580 BC, from the thirteenth year of King Josiah through Jehoiakim and Zedekiah to the fall of Jerusalem in 586 BC and afterward in Egypt.',
    setting: 'Judah\'s last forty years: Josiah\'s reforms, the rise of Babylon under Nebuchadnezzar, three sieges of Jerusalem, the burning of the temple, and the flight of the remnant to Egypt.',
    purpose: 'To call Judah to repent before judgment fell, to explain that the exile was God\'s just punishment for breaking his covenant, and to promise that after seventy years God would bring his people back, raise up a righteous Branch from David, and make a new covenant written on their hearts.',
    themes: ['Repentance ("Return, backsliding children")', 'Judgment for idolatry and broken covenant', 'True and false prophets', 'God\'s sovereignty over the nations (the potter and the clay)', 'The suffering of a faithful messenger', 'Seventy years of exile', 'Hope: "a future and a hope"', 'The new covenant written on the heart'],
    keyPeople: ['Jeremiah', 'Baruch', 'King Josiah', 'King Jehoiakim', 'King Zedekiah', 'Nebuchadnezzar', 'Pashhur', 'Hananiah', 'Ebedmelech the Ethiopian', 'Gedaliah', 'Ishmael', 'Johanan'],
    outline: [
      ['1', 'Jeremiah\'s call'],
      ['2–25', 'Warnings to Judah: sermons, signs and Jeremiah\'s complaints'],
      ['26–29', 'Conflict with kings, priests and false prophets'],
      ['30–33', 'The Book of Comfort: restoration and the new covenant'],
      ['34–39', 'The last days of Jerusalem'],
      ['40–45', 'After the fall: Gedaliah, Ishmael and the flight to Egypt'],
      ['46–51', 'Prophecies against the nations, ending with Babylon'],
      ['52', 'Appendix: Jerusalem destroyed; Jehoiachin released'],
    ],
    fits: 'Jeremiah follows Isaiah as the second Major Prophet. His life overlaps 2 Kings 22–25, Habakkuk, Zephaniah and Ezekiel, and Lamentations is his tearful poem over Jerusalem. Daniel later read Jeremiah\'s "seventy years" (Daniel 9:2), and Hebrews 8 quotes his new covenant promise as fulfilled in Jesus.',
    keyVerse: '31:33',
  },
  chapters: { ...part1, ...part2, ...part3, ...part4, ...part5, ...part6, ...part7 },
};
