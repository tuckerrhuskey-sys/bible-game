// Deep content for Jude. The single chapter lives in data/books/jude/part1.js.
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './jude/part1.js';

export default {
  id: 'jude',
  overview: {
    author: 'Jude, "a servant of Jesus Christ, and brother of James" (1:1), traditionally Judas, a half-brother of Jesus (Mark 6:3), like James.',
    date: 'Probably AD 65–80. It is closely related to 2 Peter 2.',
    setting: 'Written to believers "called, loved by God the Father, and kept for Jesus Christ" (1:1), whose churches had been infiltrated by ungodly teachers who used grace as an excuse for immorality.',
    purpose: 'To urge believers to contend for the faith once for all delivered to the saints, to warn them of the certain judgment of false teachers, and to call them to keep themselves in God\'s love.',
    themes: ['Contending for the faith', 'False teachers', 'God\'s judgment', 'Examples from Israel\'s history', 'Keeping yourselves in God\'s love', 'God who keeps us from stumbling'],
    keyPeople: ['Jude', 'James', 'Michael the archangel', 'Moses', 'Cain', 'Balaam', 'Korah', 'Enoch'],
    outline: [
      ['1:1–4', 'Greeting and reason for writing'],
      ['1:5–16', 'The judgment of the ungodly, with examples'],
      ['1:17–23', 'Remember, build up, keep yourselves, show mercy'],
      ['1:24–25', 'Doxology'],
    ],
    fits: 'Jude is the last letter before Revelation. It draws on Old Testament examples (Egypt, Sodom, Cain, Balaam, Korah) and ends with one of the Bible\'s best-loved doxologies.',
    keyVerse: '1:3',
  },
  chapters: { ...part1 },
};
