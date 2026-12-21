// Deep content for Nehemiah. Chapters live in data/books/nehemiah/ (two files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './nehemiah/part1.js';
import part2 from './nehemiah/part2.js';

export default {
  id: 'nehemiah',
  overview: {
    author: 'Mostly Nehemiah\'s own first-person memoir ("I"), with other records added. Ezra and Nehemiah were one book in the Hebrew Bible; tradition credits Ezra with putting it together.',
    date: 'Covers about 445 BC (Nehemiah\'s return in Artaxerxes\'s 20th year) to about 432 BC and a little after (his second visit, 13:6). Written around 430–400 BC.',
    setting: 'Susa, the Persian capital, then Jerusalem, a small and broken-down city in the Persian province of Judah surrounded by hostile neighbors.',
    purpose: 'To show how God used prayer, wise leadership and the whole community to rebuild Jerusalem\'s walls against opposition, and how the people rebuilt their life around God\'s word, confession and covenant faithfulness, while warning how quickly they could slip back.',
    themes: ['Prayer before and during action', 'Perseverance through opposition', 'The whole community working together', 'God\'s word read and understood', 'The joy of the LORD as strength', 'Confession and covenant renewal', 'Keeping the Sabbath and holiness'],
    keyPeople: ['Nehemiah', 'Hanani', 'Artaxerxes', 'Sanballat', 'Tobiah', 'Geshem', 'Eliashib', 'Shemaiah', 'Noadiah', 'Hananiah', 'Ezra'],
    outline: [['1–2', 'Nehemiah\'s prayer and return to Jerusalem'], ['3', 'The builders of the wall'], ['4–6', 'Opposition outside and inside; the wall finished'], ['7', 'Guarding the city; the list of returnees'], ['8–10', 'The law read, confession, and the covenant'], ['11–12', 'Repopulating and dedicating Jerusalem'], ['13', 'Nehemiah\'s final reforms']],
    fits: 'Continues Ezra, about 13 years after Ezra arrived. Ezra rebuilt the people around the temple and the law; Nehemiah rebuilt the walls. It is the last history book in the Old Testament timeline, and the prophet Malachi spoke to the same problems around the same time.',
    keyVerse: '8:10',
  },
  chapters: { ...part1, ...part2 },
};
