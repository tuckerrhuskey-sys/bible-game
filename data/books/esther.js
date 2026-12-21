// Deep content for Esther. Chapters live in data/books/esther/ (two files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './esther/part1.js';
import part2 from './esther/part2.js';

export default {
  id: 'esther',
  overview: {
    author: 'Unknown. Possibly a Jew living in Persia who knew the Persian court well; some traditions suggest Mordecai or the men of the Great Assembly.',
    date: 'Events from about 483 to 473 BC, during the reign of Ahasuerus (Xerxes I), between Ezra 6 and Ezra 7. Written some time after, around 460–350 BC.',
    setting: 'Susa, the Persian capital, among the Jews who stayed in exile instead of returning to Jerusalem.',
    purpose: 'To show how God quietly protected his people through ordinary people, timing and "coincidences," even though his name never appears in the book, and to explain the origin of the feast of Purim.',
    themes: ['God\'s hidden providence', 'Courage at the right time', 'Pride before a fall (Haman)', 'Reversal: the plot turns back on the plotter', 'Fasting and solidarity', 'Remembering deliverance (Purim)'],
    keyPeople: ['Ahasuerus', 'Vashti', 'Esther', 'Mordecai', 'Hegai', 'Haman', 'Zeresh', 'Hathach', 'Harbonah'],
    outline: [['1–2', 'Vashti removed; Esther made queen; Mordecai saves the king'], ['3–4', 'Haman\'s plot and Mordecai\'s challenge'], ['5–7', 'Esther\'s banquets and Haman\'s downfall'], ['8–9', 'The new decree, the Jews\' victory, and Purim'], ['10', 'Mordecai\'s greatness']],
    fits: 'Takes place in Persia during the time between the temple\'s completion (Ezra 6) and Ezra\'s return (Ezra 7). It shows God caring for the Jews who stayed in exile. Haman the Agagite echoes Israel\'s old conflict with King Agag of Amalek (1 Samuel 15), and Mordecai, like Saul, is a Benjamite descended from Kish.',
    keyVerse: '4:14',
  },
  chapters: { ...part1, ...part2 },
};
