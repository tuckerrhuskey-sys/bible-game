// Deep content for 1 Kings. Chapters live in data/books/1kings/ (three files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './1kings/part1.js';
import part2 from './1kings/part2.js';
import part3 from './1kings/part3.js';

export default {
  id: '1kings',
  overview: {
    author: 'Unnamed. Jewish tradition credits Jeremiah; the writer drew on sources like "the book of the acts of Solomon" and the chronicles of the kings of Israel and Judah (11:41, 14:19, 14:29).',
    date: 'Events c. 970–850 BC (traditional dating), from Solomon to Ahaziah. Written in final form during the exile (c. 560 BC); it was one book with 2 Kings.',
    setting: 'Jerusalem and the united kingdom under Solomon, then the divided kingdom: Israel in the north (Shechem, Tirzah, Samaria) and Judah in the south, with Elijah\'s ministry in Gilead, Sidon, Carmel, and Horeb.',
    purpose: 'To show that the kingdom\'s rise and fall depended on faithfulness to the LORD: Solomon\'s glory, his turning to idols, the split of the kingdom, and God\'s prophets calling kings back to him.',
    themes: ['Obedience brings blessing; idolatry brings ruin', 'God keeps his promise to David ("a lamp in Jerusalem")', 'The temple as the place of God\'s name and prayer', 'True prophets versus false prophets', 'The LORD versus Baal: "The LORD, he is God!"', 'The sin of Jeroboam that made Israel sin'],
    keyPeople: ['David', 'Solomon', 'Hiram', 'Queen of Sheba', 'Jeroboam', 'Rehoboam', 'Ahijah', 'Asa', 'Omri', 'Ahab', 'Jezebel', 'Elijah', 'Obadiah', 'Elisha', 'Naboth', 'Micaiah', 'Jehoshaphat'],
    outline: [['1–2', 'Solomon becomes king'], ['3–4', 'Solomon\'s wisdom'], ['5–8', 'Building and dedicating the temple'], ['9–11', 'Solomon\'s glory and his fall'], ['12–16', 'The kingdom divides; early kings of Israel and Judah'], ['17–19', 'Elijah: drought, Carmel, Horeb'], ['20–22', 'Ahab\'s wars, Naboth, and Ahab\'s death']],
    fits: 'Follows 2 Samuel and continues straight into 2 Kings. 1 and 2 Chronicles retell much of the same history from Judah\'s side. Jesus pointed to Solomon\'s glory, the queen of Sheba, and Elijah and the widow of Zarephath (Matthew 6:29, 12:42; Luke 4:25–26).',
    keyVerse: '18:39',
  },
  chapters: { ...part1, ...part2, ...part3 },
};
