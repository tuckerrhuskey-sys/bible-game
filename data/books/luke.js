// Deep content for Luke. Chapters live in data/books/luke/ (six files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './luke/part1.js';
import part2 from './luke/part2.js';
import part3 from './luke/part3.js';
import part4 from './luke/part4.js';
import part5 from './luke/part5.js';
import part6 from './luke/part6.js';

export default {
  id: 'luke',
  overview: {
    author: 'Luke, a doctor and a companion of Paul (Colossians 4:14). He also wrote Acts; both books are addressed to Theophilus. Luke was not an eyewitness but carefully gathered the accounts of those who were (1:1–4).',
    date: 'Probably about AD 60–62, before Acts.',
    setting: 'From the temple in Jerusalem and the birth in Bethlehem, through Jesus\' ministry in Galilee, a long journey toward Jerusalem (9:51–19:27), and His death, resurrection and ascension near Jerusalem.',
    purpose: 'To give Theophilus an orderly, reliable account so he can be certain of what he was taught (1:4), showing Jesus as the Savior of all people who came "to seek and to save that which was lost" (19:10), with special care for the poor, women, outsiders, Samaritans and sinners.',
    themes: ['Jesus the Savior of all people', 'Seeking and saving the lost', 'Care for the poor and outsiders', 'Prayer', 'The Holy Spirit', 'Joy and praise', 'Repentance and forgiveness', 'The danger of riches'],
    keyPeople: ['Jesus', 'Zacharias and Elizabeth', 'Mary and Joseph', 'John the Baptist', 'Simeon and Anna', 'Peter', 'Mary and Martha', 'Zacchaeus', 'Herod', 'Pilate', 'Cleopas'],
    outline: [
      ['1–2', 'The births of John and Jesus; Jesus\' childhood'],
      ['3–4:13', 'John\'s preaching; Jesus\' baptism, genealogy and temptation'],
      ['4:14–9:50', 'Ministry in Galilee'],
      ['9:51–13', 'The journey to Jerusalem begins: the seventy, parables and prayer'],
      ['14–19:27', 'More journey teaching: the lost, riches, faith; Zacchaeus'],
      ['19:28–21', 'Jesus in Jerusalem: entry, temple, the end times'],
      ['22–23', 'Last Supper, trial and crucifixion'],
      ['24', 'Resurrection, Emmaus and ascension'],
    ],
    fits: 'Luke is the third Gospel and the longest book in the New Testament. With Matthew and Mark it is one of the Synoptic Gospels, but about half of its material is found only in Luke, including the Good Samaritan, the prodigal son, Zacchaeus, the songs of Mary and Zacharias, and the road to Emmaus. It is the first volume of a two-part work: Acts continues the story of what Jesus "began both to do and to teach" (Acts 1:1).',
    keyVerse: '19:10',
  },
  chapters: { ...part1, ...part2, ...part3, ...part4, ...part5, ...part6 },
};
