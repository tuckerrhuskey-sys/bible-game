// Deep content for 2 Kings. Chapters live in data/books/2kings/ (three files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './2kings/part1.js';
import part2 from './2kings/part2.js';
import part3 from './2kings/part3.js';

export default {
  id: '2kings',
  overview: {
    author: 'Unnamed. Jewish tradition credits Jeremiah; the writer used royal chronicles of Israel and Judah. It was one book with 1 Kings.',
    date: 'Events c. 850–560 BC (traditional dating), from Elijah\'s last days to Jehoiachin\'s release in Babylon. Finished during the exile, after 560 BC (25:27).',
    setting: 'The divided kingdom: Israel in the north (capital Samaria) until Assyria destroys it in 722 BC, then Judah alone (capital Jerusalem) until Babylon burns the city in 586 BC.',
    purpose: 'To explain why both kingdoms went into exile: they kept turning to other gods and would not listen to the prophets. It also shows God\'s patience, his power through Elijah and Elisha, his faithfulness to David\'s line, and a small hope at the end.',
    themes: ['God\'s word through the prophets always comes true', 'Idolatry leads to exile', 'God\'s power through Elijah and Elisha', 'Good kings who reform (Hezekiah, Josiah) and how far one king can lead a nation astray (Manasseh)', 'Trusting the LORD instead of Egypt or Assyria', 'God keeps a lamp for David, even in exile'],
    keyPeople: ['Elijah', 'Elisha', 'Naaman', 'Gehazi', 'Jehu', 'Jezebel', 'Athaliah', 'Joash', 'Jehoiada', 'Hezekiah', 'Isaiah', 'Sennacherib', 'Manasseh', 'Josiah', 'Hilkiah', 'Huldah', 'Nebuchadnezzar', 'Zedekiah', 'Jehoiachin'],
    outline: [['1–2', 'Elijah\'s last acts and his going up'], ['3–8', 'Elisha\'s ministry'], ['9–10', 'Jehu wipes out Ahab\'s house and Baal'], ['11–16', 'Kings of Israel and Judah'], ['17', 'Israel falls to Assyria'], ['18–20', 'Hezekiah and God\'s deliverance from Assyria'], ['21–23', 'Manasseh\'s evil and Josiah\'s reforms'], ['24–25', 'Judah falls to Babylon']],
    fits: 'Continues 1 Kings and ends the history from Joshua through Kings. Prophets like Isaiah, Jeremiah, Hosea, Amos, Jonah, and Micah spoke during these years, and 2 Chronicles retells Judah\'s side. Jesus pointed to Elisha and Naaman (Luke 4:27), and Elijah appears again with Jesus on the mountain.',
    keyVerse: '17:13',
  },
  chapters: { ...part1, ...part2, ...part3 },
};
