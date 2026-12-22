// Deep content for 2 Thessalonians. Chapters live in data/books/2thessalonians/ (one file).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './2thessalonians/part1.js';

export default {
  id: '2thessalonians',
  overview: {
    author: 'Paul the apostle, with Silvanus (Silas) and Timothy (1:1). Paul signed it with his own hand as a mark of a genuine letter (3:17).',
    date: 'About AD 51–52, from Corinth, a few months after 1 Thessalonians.',
    setting: 'The church in Thessalonica was still suffering persecution. Someone, perhaps even by a letter falsely claiming to be from Paul, was saying the day of the Lord had already come (2:2), and some believers had stopped working (3:11).',
    purpose: 'To encourage them in persecution with the promise of God\'s just judgment at Jesus\' coming, to correct the false teaching that the day of the Lord had already arrived by explaining what must happen first, and to command the idle to work quietly and earn their own living.',
    themes: ['Perseverance in persecution', 'God\'s just judgment', 'The revealing of Jesus from heaven', 'The man of lawlessness', 'Love of the truth', 'Chosen for salvation', 'Standing firm in the teaching', 'The faithfulness of the Lord', 'Work and the danger of idleness'],
    keyPeople: ['Paul', 'Silvanus (Silas)', 'Timothy', 'The man of lawlessness'],
    outline: [
      ['1', 'Thanks for their faith; God\'s judgment when Jesus is revealed'],
      ['2', 'The day of the Lord and the man of lawlessness; stand firm'],
      ['3', 'Prayer request; warning against idleness; final greeting'],
    ],
    fits: 'Second Thessalonians follows 1 Thessalonians and continues its teaching about the Lord\'s return, correcting a misunderstanding. It closes the group of Paul\'s letters to churches; the next letters (1 and 2 Timothy, Titus, Philemon) are to individuals.',
    keyVerse: '3:3',
  },
  chapters: { ...part1 },
};
