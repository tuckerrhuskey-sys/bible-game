// Deep content for 2 Peter. All three chapters live in data/books/2peter/part1.js.
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './2peter/part1.js';

export default {
  id: '2peter',
  overview: {
    author: 'Simon Peter, a servant and apostle of Jesus Christ (1:1), an eyewitness of the transfiguration (1:16–18). He calls it his second letter (3:1).',
    date: 'About AD 64–68, shortly before Peter\'s death, which he knew was near (1:14).',
    setting: 'Peter writes to the same believers as his first letter (3:1), now threatened less by outside persecution than by false teachers inside the church who denied Christ\'s return and lived immorally.',
    purpose: 'To urge believers to grow in godliness and knowledge of Christ, to warn them against false teachers, and to assure them that the Lord will surely return, so they should live holy lives while He patiently waits.',
    themes: ['Growing in godliness', 'True knowledge of Christ', 'The reliability of Scripture', 'False teachers', 'God\'s judgment and rescue', 'The day of the Lord', 'God\'s patience', 'New heavens and a new earth'],
    keyPeople: ['Simon Peter', 'Jesus Christ', 'Noah', 'Lot', 'Balaam', 'Paul'],
    outline: [
      ['1:1–21', 'Grow in godliness; the sure word of prophecy'],
      ['2:1–22', 'False teachers and their judgment'],
      ['3:1–18', 'The promise of the Lord\'s coming'],
    ],
    fits: '2 Peter is Peter\'s farewell. Chapter 2 closely parallels the letter of Jude. Peter\'s mention of Paul\'s letters as "Scriptures" (3:16) shows the early church already treasured Paul\'s writings.',
    keyVerse: '3:9',
  },
  chapters: { ...part1 },
};
