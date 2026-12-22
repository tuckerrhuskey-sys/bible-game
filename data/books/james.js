// Deep content for James. All five chapters live in data/books/james/part1.js.
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './james/part1.js';

export default {
  id: 'james',
  overview: {
    author: 'James, "a servant of God and of the Lord Jesus Christ" (1:1), traditionally James the brother of Jesus, a leader of the Jerusalem church (Acts 15:13; Galatians 1:19).',
    date: 'Probably the mid-40s AD, making it one of the earliest New Testament writings; certainly before James\'s death around AD 62.',
    setting: 'Written to "the twelve tribes scattered abroad" (1:1), Jewish believers living outside Israel who faced trials, poverty and oppression from the rich.',
    purpose: 'To urge believers to live out real faith: endure trials with joy, ask God for wisdom, control the tongue, care for the poor, avoid favoritism, submit to God, and show faith by works.',
    themes: ['Trials and endurance', 'Wisdom from God', 'Hearing and doing the word', 'Favoritism and the poor', 'Faith and works', 'The tongue', 'Humility and submission to God', 'Patience and prayer'],
    keyPeople: ['James', 'Abraham', 'Rahab', 'Job', 'Elijah', 'The elders', 'The rich and the poor'],
    outline: [
      ['1:1–27', 'Trials, wisdom and doing the word'],
      ['2:1–26', 'No favoritism; faith shown by works'],
      ['3:1–18', 'The tongue and true wisdom'],
      ['4:1–17', 'Submit to God; humility; don\'t boast about tomorrow'],
      ['5:1–20', 'The rich warned; patience; prayer'],
    ],
    fits: 'James is the first of the letters named after their authors (the General Letters). It reads like Proverbs for the church and echoes Jesus\' Sermon on the Mount. Its teaching on works complements Paul: true saving faith always shows itself in action.',
    keyVerse: '1:22',
  },
  chapters: { ...part1 },
};
