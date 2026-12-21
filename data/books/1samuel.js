// Deep content for 1 Samuel. Chapters live in data/books/1samuel/ (four files of seven or eight chapters).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './1samuel/part1.js';
import part2 from './1samuel/part2.js';
import part3 from './1samuel/part3.js';
import part4 from './1samuel/part4.js';

export default {
  id: '1samuel',
  overview: {
    author: 'Unnamed. Jewish tradition credits Samuel for the early chapters, with the prophets Nathan and Gad finishing the record (1 Chronicles 29:29).',
    date: 'Events c. 1105–1010 BC (traditional dating), from Samuel\'s birth to Saul\'s death. 1 and 2 Samuel were one book, written down after the kingdom split (c. 930 BC) or later.',
    setting: 'Israel at the end of the judges: Shiloh, Ramah, Gibeah, Bethlehem, the wilderness of Judah, and Philistine cities like Gath and Ziklag.',
    purpose: 'To show how Israel moved from judges to kings, why Saul failed and David was chosen, and that God honors those who honor him and looks at the heart.',
    themes: ['God raises up the humble and brings down the proud (Hannah\'s song)', 'To obey is better than sacrifice', 'God looks at the heart', 'Faithful friendship (David and Jonathan)', 'Waiting for God\'s timing instead of seizing power', 'The danger of wanting to be "like all the nations"'],
    keyPeople: ['Hannah', 'Eli', 'Samuel', 'Saul', 'Jonathan', 'David', 'Goliath', 'Michal', 'Abigail', 'Abner', 'Achish'],
    outline: [['1–7', 'Samuel: birth, call, and the ark'], ['8–15', 'Saul: Israel asks for a king; Saul\'s rise and rejection'], ['16–20', 'David anointed; Goliath; Saul\'s jealousy'], ['21–30', 'David on the run; sparing Saul twice'], ['31', 'Saul\'s death on Mount Gilboa']],
    fits: 'Follows Ruth, which ends with David\'s family line, and leads into 2 Samuel, where David becomes king. Hannah\'s song echoes in Mary\'s song (Luke 1:46–55), and David the shepherd-king points ahead to Jesus, the Son of David.',
    keyVerse: '16:7',
  },
  chapters: { ...part1, ...part2, ...part3, ...part4 },
};
