// Deep content for Galatians. Chapters live in data/books/galatians/ (two files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './galatians/part1.js';
import part2 from './galatians/part2.js';

export default {
  id: 'galatians',
  overview: {
    author: 'Paul the apostle, with all the brothers who were with him (1:1–2). He wrote the closing lines in large letters with his own hand (6:11).',
    date: 'About AD 48–55. Some date it soon after Paul\'s first missionary journey, making it possibly his earliest letter; others place it during his third journey.',
    setting: 'A letter to the churches of Galatia (in what is now central Turkey), which Paul founded. After he left, teachers arrived insisting that Gentile believers must be circumcised and keep the law of Moses to be right with God (1:6–7, 5:2).',
    purpose: 'To defend the one true gospel and Paul\'s calling as an apostle, to show that people are justified by faith in Christ and not by works of the law, and to call believers to live in the freedom of the Spirit, serving one another in love.',
    themes: ['One true gospel', 'Justified by faith, not works of the law', 'Abraham\'s faith and God\'s promise', 'Sons and heirs, not slaves', 'Freedom in Christ', 'Walking by the Spirit', 'The fruit of the Spirit', 'Bearing one another\'s burdens', 'Boasting only in the cross'],
    keyPeople: ['Paul', 'Peter (Cephas)', 'James, the Lord\'s brother', 'John', 'Barnabas', 'Titus', 'Abraham', 'Hagar', 'Isaac'],
    outline: [
      ['1–2', 'Paul\'s gospel came from Christ; his story; confronting Peter'],
      ['3–4', 'Justified by faith: Abraham, the law\'s purpose, sons not slaves, Hagar and Sarah'],
      ['5–6', 'Living in freedom: walk by the Spirit, bear burdens, boast in the cross'],
    ],
    fits: 'Galatians follows 2 Corinthians among Paul\'s letters. It is a short, fiery version of the message of Romans: we are made right with God by faith in Christ alone. Acts 13–14 tells how Paul first brought the gospel to Galatia.',
    keyVerse: '2:20',
  },
  chapters: { ...part1, ...part2 },
};
