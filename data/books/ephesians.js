// Deep content for Ephesians. Chapters live in data/books/ephesians/ (two files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './ephesians/part1.js';
import part2 from './ephesians/part2.js';

export default {
  id: 'ephesians',
  overview: {
    author: 'Paul the apostle (1:1), writing as "the prisoner of Christ Jesus" (3:1, 4:1).',
    date: 'About AD 60–62, during Paul\'s imprisonment, most likely in Rome (Acts 28). Tychicus carried it, along with Colossians and Philemon (6:21).',
    setting: 'A letter to the saints at Ephesus, the great city of Asia where Paul had spent about three years (Acts 19–20). It may also have been meant to circulate among nearby churches.',
    purpose: 'To show believers the riches they have in Christ: chosen, redeemed, saved by grace, and made into one new people of Jews and Gentiles. Then Paul calls them to live worthy of that calling: in unity, holiness, love, Spirit-filled homes, and the armor of God.',
    themes: ['Every spiritual blessing in Christ', 'Saved by grace through faith', 'Jew and Gentile made one', 'The church as Christ\'s body', 'Walking worthy of the calling', 'Put off the old, put on the new', 'Walking in love and light', 'Christ and the church in marriage', 'The armor of God'],
    keyPeople: ['Paul', 'Tychicus', 'Christ', 'The Holy Spirit', 'The devil'],
    outline: [
      ['1', 'Every spiritual blessing; Paul\'s prayer for enlightened hearts'],
      ['2', 'Saved by grace; Jew and Gentile one new people'],
      ['3', 'The mystery revealed; Paul\'s prayer to know Christ\'s love'],
      ['4', 'Unity, gifts, and the new self'],
      ['5–6:9', 'Walking in love and light; homes and households'],
      ['6:10–24', 'The armor of God; final greetings'],
    ],
    fits: 'Ephesians follows Galatians among Paul\'s letters and is the first of his "prison letters" (with Philippians, Colossians and Philemon). Its first half is about what God has done for us; its second half is about how we live in response.',
    keyVerse: '2:8',
  },
  chapters: { ...part1, ...part2 },
};
