// Deep content for 2 Corinthians. Chapters live in data/books/2corinthians/ (three files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './2corinthians/part1.js';
import part2 from './2corinthians/part2.js';
import part3 from './2corinthians/part3.js';

export default {
  id: '2corinthians',
  overview: {
    author: 'Paul the apostle, with Timothy joining in the greeting (1:1).',
    date: 'About AD 55–56, written from Macedonia after Titus brought good news from Corinth (7:5–7).',
    setting: 'After 1 Corinthians, Paul made a painful visit to Corinth and wrote a tearful letter (2:1–4). Titus reported that most of the church had repented, but false "super apostles" were still attacking Paul. He writes before his third visit (12:14, 13:1).',
    purpose: 'To show his joy at their repentance, to explain and defend his ministry, to encourage generous giving to the poor believers in Jerusalem, and to warn against the false apostles before he comes. Throughout, Paul shows that God\'s power shines through human weakness.',
    themes: ['The God of all comfort', 'Forgiveness and restoration', 'The glory of the new covenant', 'Treasure in clay jars', 'A new creation in Christ', 'The ministry of reconciliation', 'Godly sorrow and repentance', 'Cheerful, generous giving', 'Strength made perfect in weakness'],
    keyPeople: ['Paul', 'Timothy', 'Titus', 'Silvanus', 'Moses', 'The false apostles', 'Satan', 'King Aretas'],
    outline: [
      ['1–2', 'Comfort in trouble; why Paul changed his plans; forgive the offender'],
      ['3–5', 'The new covenant ministry: glory, clay jars, a new creation, reconciliation'],
      ['6–7', 'Open your hearts; godly sorrow and Titus\'s good report'],
      ['8–9', 'The collection for Jerusalem: the grace of giving'],
      ['10–13', 'Paul defends his apostleship against false apostles; final warnings and blessing'],
    ],
    fits: 'Second Corinthians follows 1 Corinthians and continues the story of Paul and this troubled church. It is Paul\'s most personal letter, showing his heart, his sufferings and his love for the believers.',
    keyVerse: '5:17',
  },
  chapters: { ...part1, ...part2, ...part3 },
};
