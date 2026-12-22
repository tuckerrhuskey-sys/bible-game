// Deep content for 2 Timothy. Chapters live in data/books/2timothy/ (one file).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './2timothy/part1.js';

export default {
  id: '2timothy',
  overview: {
    author: 'Paul the apostle, writing to Timothy, "my beloved child" (1:1–2).',
    date: 'About AD 64–67, during Paul\'s final imprisonment in Rome, shortly before his death (1:17, 4:6).',
    setting: 'Paul is chained as a criminal (2:9) and knows his life is ending. Many have deserted him; only Luke is with him (4:10–11). Timothy is probably still leading the church in Ephesus, facing false teaching and the temptation to be ashamed or afraid.',
    purpose: 'To encourage Timothy to be bold and unashamed, to guard and pass on the gospel, to endure suffering like a soldier, to handle God\'s word rightly, to stay rooted in the God-breathed Scriptures, and to preach the word faithfully. It is Paul\'s farewell, with a request for Timothy to come quickly.',
    themes: ['Not ashamed of the gospel', 'A spirit of power, love and self-control', 'Passing the faith to faithful people', 'Enduring hardship', 'Handling the word of truth', 'Last-days ungodliness', 'All Scripture is God-breathed', 'Preach the word', 'Finishing the race well'],
    keyPeople: ['Paul', 'Timothy', 'Lois', 'Eunice', 'Onesiphorus', 'Hymenaeus and Philetus', 'Demas', 'Luke', 'Mark', 'Alexander the coppersmith'],
    outline: [
      ['1', 'Thanks for Timothy\'s faith; don\'t be ashamed; guard the deposit'],
      ['2', 'Soldier, athlete, farmer; an approved worker; a vessel for honor'],
      ['3', 'Godlessness in the last days; the God-breathed Scriptures'],
      ['4', 'Preach the word; Paul\'s finished race; final requests and greetings'],
    ],
    fits: 'Second Timothy follows 1 Timothy and is very likely the last letter Paul wrote. It passes the work on from Paul to the next generation, ending with "I have fought the good fight, I have finished the course, I have kept the faith" (4:7).',
    keyVerse: '3:16',
  },
  chapters: { ...part1 },
};
