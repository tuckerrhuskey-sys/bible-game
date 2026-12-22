// Deep content for Hebrews. Chapters live in data/books/hebrews/part1-3.js.
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './hebrews/part1.js';
import part2 from './hebrews/part2.js';
import part3 from './hebrews/part3.js';

export default {
  id: 'hebrews',
  overview: {
    author: 'Anonymous. The letter never names its writer. Early guesses include Paul, Barnabas, Apollos and others; the writer knew Timothy (13:23) and had heard the gospel from those who heard the Lord (2:3).',
    date: 'Probably before AD 70, since it speaks of the priests and sacrifices as still going on (10:11) and never mentions the temple\'s destruction.',
    setting: 'Written to believers, likely Jewish Christians, who had suffered for their faith (10:32–34) and were tempted to drift back from Christ to the old system of priests and sacrifices. Those from Italy send greetings (13:24).',
    purpose: 'To show that Jesus is better than angels, Moses, Aaron\'s priesthood and the old covenant sacrifices, and to urge the readers to hold fast their confession, draw near to God, and endure by faith.',
    themes: ['Jesus is better', 'The Son, God\'s final word', 'Jesus our great high priest', 'Melchizedek', 'The new covenant', 'One sacrifice once for all', 'Warnings against drifting', 'Faith and endurance', 'Rest for God\'s people'],
    keyPeople: ['Jesus', 'Moses', 'Aaron', 'Melchizedek', 'Abraham', 'Abel', 'Enoch', 'Noah', 'Sarah', 'Rahab', 'Esau', 'Timothy'],
    outline: [
      ['1:1–2:18', 'The Son is greater than the angels'],
      ['3:1–4:13', 'Greater than Moses; entering God\'s rest'],
      ['4:14–7:28', 'A great high priest like Melchizedek'],
      ['8:1–10:18', 'A better covenant and a better sacrifice'],
      ['10:19–11:40', 'Draw near and hold fast; the heroes of faith'],
      ['12:1–13:25', 'Run the race; final exhortations'],
    ],
    fits: 'Hebrews comes right after Paul\'s letters and opens the General Letters. It explains how Jesus fulfills the Old Testament priesthood, tabernacle and sacrifices, especially Leviticus, and quotes Psalms 2, 95 and 110 and Jeremiah 31 heavily.',
    keyVerse: '12:2',
  },
  chapters: { ...part1, ...part2, ...part3 },
};
