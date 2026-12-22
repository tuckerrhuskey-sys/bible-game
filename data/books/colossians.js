// Deep content for Colossians. Chapters live in data/books/colossians/ (one file).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './colossians/part1.js';

export default {
  id: 'colossians',
  overview: {
    author: 'Paul the apostle, with Timothy joining in the greeting (1:1). Paul signed it with his own hand (4:18).',
    date: 'About AD 60–62, during Paul\'s imprisonment (4:3, 4:18), sent with Tychicus and Onesimus at the same time as Ephesians and Philemon.',
    setting: 'A letter to the church at Colossae, a small city in Asia near Laodicea and Hierapolis. Paul had not visited it; Epaphras had brought them the gospel (1:7, 2:1). False teaching was mixing philosophy, Jewish rules and the worship of angels with faith in Christ.',
    purpose: 'To show that Jesus Christ is supreme over all creation and fully God, so believers are complete in Him and need no other wisdom, rules or powers. Then Paul shows how life raised with Christ looks: minds on things above, new character, Christ-centered homes and work, prayer and gracious speech.',
    themes: ['The supremacy of Christ', 'Christ the image of God and Creator', 'Complete (full) in Christ', 'Freedom from human rules', 'Raised with Christ', 'Put off the old, put on the new', 'Love, peace and thankfulness', 'Christ-centered homes and work', 'Prayer and wise speech'],
    keyPeople: ['Paul', 'Timothy', 'Epaphras', 'Tychicus', 'Onesimus', 'Aristarchus', 'Mark', 'Luke', 'Demas', 'Archippus'],
    outline: [
      ['1', 'Thanks and prayer; Christ supreme over creation and the church; Paul\'s labor'],
      ['2', 'Complete in Christ; beware of philosophy and human rules'],
      ['3', 'Set your minds above; new life; household instructions'],
      ['4', 'Prayer, wise speech, and greetings'],
    ],
    fits: 'Colossians follows Philippians among Paul\'s prison letters. It is a close cousin of Ephesians, written at the same time, and it is linked to Philemon through Onesimus and Archippus. Its great theme is that Christ is all, and in all (3:11).',
    keyVerse: '1:18',
  },
  chapters: { ...part1 },
};
