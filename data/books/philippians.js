// Deep content for Philippians. Chapters live in data/books/philippians/ (one file).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './philippians/part1.js';

export default {
  id: 'philippians',
  overview: {
    author: 'Paul the apostle, with Timothy joining in the greeting (1:1).',
    date: 'About AD 60–62, while Paul was in chains, most likely in Rome (1:13, 4:22).',
    setting: 'A thank-you letter to the church at Philippi in Macedonia, the first church Paul planted in Europe (Acts 16: Lydia, the jailer). They had sent gifts with Epaphroditus, who fell gravely ill while with Paul (2:25–30, 4:18).',
    purpose: 'To thank them for their partnership and gifts, to update them on his imprisonment, to urge unity and humility after the example of Christ, to warn against false teachers, and to call them to rejoice in the Lord and find contentment and peace in Him.',
    themes: ['Joy in every circumstance', 'Partnership in the gospel', 'To live is Christ', 'The humility of Christ', 'Unity and humility', 'Knowing Christ above all', 'Pressing on toward the goal', 'Heavenly citizenship', 'Peace and contentment'],
    keyPeople: ['Paul', 'Timothy', 'Epaphroditus', 'Euodia', 'Syntyche', 'Clement'],
    outline: [
      ['1', 'Thanks and prayer; Paul\'s chains advance the gospel; to live is Christ'],
      ['2', 'The mind of Christ; shine as lights; Timothy and Epaphroditus'],
      ['3', 'Count all as loss to know Christ; press on; citizenship in heaven'],
      ['4', 'Rejoice, pray, think on good things; contentment; thanks for gifts'],
    ],
    fits: 'Philippians follows Ephesians and is another of Paul\'s prison letters. Though written in chains, it is full of joy: "rejoice" appears again and again. Acts 16 tells how the church in Philippi began.',
    keyVerse: '4:4',
  },
  chapters: { ...part1 },
};
