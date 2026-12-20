// Deep content for 2 Chronicles. Chapters live in data/books/2chronicles/ (three files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './2chronicles/part1.js';
import part2 from './2chronicles/part2.js';
import part3 from './2chronicles/part3.js';

export default {
  id: '2chronicles',
  overview: {
    author: 'Unnamed ("the Chronicler"), the same writer as 1 Chronicles. Jewish tradition credits Ezra. The writer cites many sources, such as the book of the kings of Israel and Judah and the writings of prophets like Nathan, Iddo, and Isaiah.',
    date: 'Covers Solomon (c. 970 BC) to the fall of Jerusalem (586 BC) and Cyrus\'s decree (538 BC). Written after the return from exile, around 450–400 BC.',
    setting: 'Jerusalem and the kingdom of Judah, from Solomon\'s temple to its destruction by Babylon, told for the Jews who had come home and were rebuilding.',
    purpose: 'To show the returned exiles that God blesses those who seek him and humble themselves, and judges those who forsake him. The kings of Judah are measured by how they treated the temple and the law, and the book ends with hope: God stirs Cyrus to let his people go up and rebuild.',
    themes: ['Seeking the LORD and relying on him', 'Humbling yourself and returning to God (7:14)', 'The temple at the center of Israel\'s life', 'Revival and reform under faithful kings', 'Pride before a fall', 'God\'s patience and compassion, then judgment', 'Hope after exile'],
    keyPeople: ['Solomon', 'Queen of Sheba', 'Rehoboam', 'Abijah', 'Asa', 'Jehoshaphat', 'Micaiah', 'Athaliah', 'Jehoiada', 'Joash', 'Uzziah', 'Ahaz', 'Hezekiah', 'Isaiah', 'Manasseh', 'Josiah', 'Huldah', 'Zedekiah', 'Cyrus'],
    outline: [['1–9', 'Solomon: wisdom, the temple, and his glory'], ['10–12', 'The kingdom divides; Rehoboam'], ['13–16', 'Abijah and Asa'], ['17–20', 'Jehoshaphat'], ['21–24', 'Jehoram, Ahaziah, Athaliah, and Joash'], ['25–28', 'Amaziah, Uzziah, Jotham, and Ahaz'], ['29–32', 'Hezekiah\'s revival'], ['33–35', 'Manasseh, Amon, and Josiah'], ['36', 'The fall of Jerusalem and Cyrus\'s decree']],
    fits: 'Continues 1 Chronicles and retells 1 and 2 Kings with a focus on Judah and the temple. Its last verses are picked up in the first verses of Ezra, where the people go up to rebuild. In the Hebrew Bible, Chronicles is the very last book.',
    keyVerse: '7:14',
  },
  chapters: { ...part1, ...part2, ...part3 },
};
