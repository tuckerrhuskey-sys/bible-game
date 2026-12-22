// Deep content for Philemon. The single chapter lives in data/books/philemon/part1.js.
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './philemon/part1.js';

export default {
  id: 'philemon',
  overview: {
    author: 'Paul the apostle, a prisoner of Christ Jesus, with Timothy (1:1). Paul wrote part of it with his own hand (1:19).',
    date: 'About AD 60–62, during Paul\'s imprisonment, sent with Onesimus and Tychicus at the same time as Colossians (Colossians 4:7–9).',
    setting: 'Philemon was a believer, probably in Colossae, whose house hosted a church (1:2). His slave Onesimus had left him, met Paul in prison, and become a believer (1:10). Now Paul sends Onesimus back with this personal letter.',
    purpose: 'To ask Philemon to welcome Onesimus back not merely as a slave but as a beloved brother in Christ, receiving him as he would receive Paul, and to offer to pay any debt himself. It shows the gospel\'s power to reconcile and transform relationships.',
    themes: ['Love and refreshing the saints', 'Appealing out of love, not command', 'A changed life: useless to useful', 'Brothers in Christ', 'Forgiveness and reconciliation', 'Taking another\'s debt', 'Freely given goodness'],
    keyPeople: ['Paul', 'Timothy', 'Philemon', 'Apphia', 'Archippus', 'Onesimus', 'Epaphras', 'Mark', 'Aristarchus', 'Demas', 'Luke'],
    outline: [
      ['1:1–7', 'Greeting and thanks for Philemon\'s love and faith'],
      ['1:8–16', 'Paul\'s appeal for Onesimus, now a beloved brother'],
      ['1:17–25', 'Charge any debt to me; a guest room; greetings'],
    ],
    fits: 'Philemon is the shortest of Paul\'s letters and the last of the thirteen. It is a personal note, but it pictures the gospel: just as Paul offered to pay Onesimus\'s debt, Christ took on ours. Colossians 4:9 mentions Onesimus as "one of you."',
    keyVerse: '1:16',
  },
  chapters: { ...part1 },
};
