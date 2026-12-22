// Deep content for Titus. Chapters live in data/books/titus/ (one file).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './titus/part1.js';

export default {
  id: 'titus',
  overview: {
    author: 'Paul the apostle, writing to Titus, "my true child according to a common faith" (1:1–4).',
    date: 'About AD 62–64, between Paul\'s first and second Roman imprisonments, around the time of 1 Timothy. Paul planned to winter at Nicopolis (3:12).',
    setting: 'Paul had left Titus, a Greek believer and trusted coworker (Galatians 2:3; 2 Corinthians 7–8), on the island of Crete to organize the new churches there. Crete had a reputation for dishonesty, and false teachers from the circumcision party were upsetting whole households (1:10–12).',
    purpose: 'To instruct Titus to appoint godly elders, silence false teachers, and teach sound doctrine to every group in the church, showing how God\'s grace, which saved us by mercy and not by works, trains believers to live self-controlled, godly lives devoted to good works.',
    themes: ['Godly leadership', 'Sound doctrine', 'Faith shown by deeds', 'Grace that trains us', 'The blessed hope of Christ\'s appearing', 'Saved by mercy, not works', 'The washing of regeneration', 'Devotion to good works', 'Avoiding foolish controversies'],
    keyPeople: ['Paul', 'Titus', 'Artemas', 'Tychicus', 'Zenas the lawyer', 'Apollos'],
    outline: [
      ['1', 'Greeting; appoint elders; rebuke false teachers in Crete'],
      ['2', 'Sound teaching for every group; the grace of God has appeared'],
      ['3', 'Saved by mercy; devoted to good works; final instructions'],
    ],
    fits: 'Titus follows 2 Timothy among Paul\'s pastoral letters. It is shorter than 1 Timothy but covers similar ground: church leaders, sound teaching, and good works flowing from grace.',
    keyVerse: '2:11',
  },
  chapters: { ...part1 },
};
