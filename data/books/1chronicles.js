// Deep content for 1 Chronicles. Chapters live in data/books/1chronicles/ (three files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './1chronicles/part1.js';
import part2 from './1chronicles/part2.js';
import part3 from './1chronicles/part3.js';

export default {
  id: '1chronicles',
  overview: {
    author: 'Unnamed ("the Chronicler"). Jewish tradition credits Ezra. The writer used earlier records, including Samuel, Kings, and the histories of Samuel, Nathan, and Gad (29:29).',
    date: 'Covers Adam to David\'s death (c. 970 BC), but written after the return from exile, around 450–400 BC; the genealogies run past the exile (3:17–24, 9:1–2).',
    setting: 'Israel and Jerusalem under David, told for Jews who had come back from Babylon and were rebuilding the temple and their life as God\'s people.',
    purpose: 'To remind the returned exiles who they are and that God\'s promises still stand: they belong to the line from Adam to Israel, God\'s covenant with David continues, and true worship at the temple is at the center of their life.',
    themes: ['God\'s covenant with David and his line', 'Worship: the ark, the temple, priests, Levites, and music', 'Seeking the LORD (and the cost of not seeking him)', 'All Israel together as one people', 'Giving willingly to God from a whole heart', 'God\'s faithfulness from Adam to the exile and beyond'],
    keyPeople: ['Adam', 'Abraham', 'Jabez', 'Saul', 'David', 'Joab', 'Benaiah', 'Uzza', 'Obed-Edom', 'Asaph', 'Nathan', 'Gad', 'Ornan', 'Solomon'],
    outline: [['1–9', 'Genealogies from Adam to the returned exiles'], ['10', 'The death of Saul'], ['11–12', 'David made king; his mighty men'], ['13–16', 'The ark brought to Jerusalem'], ['17', 'God\'s covenant with David'], ['18–20', 'David\'s victories'], ['21–22', 'The census and the temple site'], ['23–27', 'David organizes Levites, priests, musicians, and officials'], ['28–29', 'David\'s charge to Solomon and his death']],
    fits: 'Retells the story of 2 Samuel, from a later point of view, focused on David as the king who prepared for the temple. It continues in 2 Chronicles. Matthew\'s genealogy of Jesus follows the same line through Judah and David.',
    keyVerse: '17:14',
  },
  chapters: { ...part1, ...part2, ...part3 },
};
