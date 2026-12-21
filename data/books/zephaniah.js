// Deep content for Zephaniah. Chapters live in data/books/zephaniah/ (one file).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './zephaniah/part1.js';

export default {
  id: 'zephaniah',
  overview: {
    author: 'Zephaniah son of Cushi, whose family line goes back four generations to King Hezekiah, making him a member of the royal family. His name means "the LORD hides" or "the LORD protects."',
    date: 'In the reign of Josiah (640–609 BC), probably before Josiah\'s reforms of 622 BC, when idol worship from Manasseh\'s reign was still common in Jerusalem.',
    setting: 'Jerusalem after the long wicked reign of Manasseh, full of Baal worship, star worship and complacent people who thought God would do nothing. Assyria was still powerful but near its end.',
    purpose: 'To warn that the great day of the LORD was near for Judah and all nations, to call the humble to seek the LORD, righteousness and humility, and to promise a purified remnant over whom God would rejoice with singing.',
    themes: ['The day of the LORD', 'Judgment on complacency and idolatry', 'Seek the LORD and humility', 'Judgment on the nations', 'A humble remnant', 'God rejoicing over His people'],
    keyPeople: ['Zephaniah', 'Josiah', 'Hezekiah (ancestor)', 'The humble remnant', 'Nineveh'],
    outline: [
      ['1', 'The day of the LORD against Judah'],
      ['2', 'Seek the LORD; judgment on the surrounding nations'],
      ['3', 'Jerusalem\'s sin and the joyful restoration of the remnant'],
    ],
    fits: 'Zephaniah is the ninth Minor Prophet and the last before the exile. He prophesied around the same time as young Jeremiah, and his message may have helped stir Josiah\'s reforms (2 Kings 22–23). His "day of the LORD" theme echoes Joel and Amos, his oracle against Nineveh agrees with Nahum, and his closing song of joy (3:14–17) looks ahead to the restoration Haggai, Zechariah and Malachi address.',
    keyVerse: '3:17',
  },
  chapters: { ...part1 },
};
