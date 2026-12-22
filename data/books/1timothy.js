// Deep content for 1 Timothy. Chapters live in data/books/1timothy/ (two files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './1timothy/part1.js';
import part2 from './1timothy/part2.js';

export default {
  id: '1timothy',
  overview: {
    author: 'Paul the apostle, writing to Timothy, "my true child in faith" (1:1–2).',
    date: 'About AD 62–64, after Paul\'s first Roman imprisonment, when he had traveled on to Macedonia (1:3).',
    setting: 'Paul left his young coworker Timothy in charge at Ephesus to deal with false teachers who were spreading myths, arguments and wrong uses of the law (1:3–7). Timothy\'s mother was Jewish and his father Greek; Paul had taken him along since his second journey (Acts 16:1–3).',
    purpose: 'To guide Timothy in leading the church: stopping false teaching, ordering prayer and worship, choosing qualified overseers and deacons, caring for widows and elders, and warning against the love of money. Paul also encourages Timothy personally to be an example and fight the good fight of faith.',
    themes: ['Sound teaching versus false teaching', 'Christ came to save sinners', 'Prayer for all people', 'One mediator, Christ Jesus', 'Qualified church leaders', 'The church, pillar of the truth', 'Training in godliness', 'Caring for widows and elders', 'Contentment and the danger of loving money', 'Fight the good fight'],
    keyPeople: ['Paul', 'Timothy', 'Hymenaeus', 'Alexander', 'Pontius Pilate'],
    outline: [
      ['1', 'Stop false teachers; Paul\'s testimony of mercy; fight the good fight'],
      ['2', 'Prayer for all; one mediator; men and women in worship'],
      ['3', 'Overseers and deacons; the mystery of godliness'],
      ['4', 'False teaching in later times; train for godliness; be an example'],
      ['5', 'Widows, elders and family responsibilities'],
      ['6', 'Contentment, the love of money, and the good fight of faith'],
    ],
    fits: 'First Timothy begins Paul\'s "pastoral letters" (1 and 2 Timothy and Titus), written to coworkers leading churches. It follows 2 Thessalonians and moves from letters to churches to letters to individuals.',
    keyVerse: '1:15',
  },
  chapters: { ...part1, ...part2 },
};
