// Deep content for 1 Peter. All five chapters live in data/books/1peter/part1.js.
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './1peter/part1.js';

export default {
  id: '1peter',
  overview: {
    author: 'Peter, an apostle of Jesus Christ (1:1), a fellow elder and witness of Christ\'s sufferings (5:1), writing through Silvanus (5:12).',
    date: 'About AD 62–64, likely from Rome (called "Babylon" in 5:13), shortly before Nero\'s persecution.',
    setting: 'Written to believers scattered as "foreigners" through Pontus, Galatia, Cappadocia, Asia and Bithynia (1:1), in what is now Turkey. They faced slander and suffering for their faith.',
    purpose: 'To encourage suffering believers with their living hope in Christ, call them to holy living as God\'s people among unbelievers, and show them how to suffer well, following Christ\'s example.',
    themes: ['Living hope', 'Holiness', 'Suffering and glory', 'Following Christ\'s example', 'God\'s people as living stones and a royal priesthood', 'Foreigners and pilgrims', 'Submission and humility', 'Standing firm against the devil'],
    keyPeople: ['Peter', 'Jesus Christ', 'Sarah', 'Abraham', 'Noah', 'The elders', 'Silvanus', 'Mark'],
    outline: [
      ['1:1–2:10', 'A living hope and a holy people'],
      ['2:11–3:12', 'Good conduct among unbelievers, at work and at home'],
      ['3:13–4:19', 'Suffering for doing good, like Christ'],
      ['5:1–14', 'Shepherds, humility and standing firm'],
    ],
    fits: '1 Peter follows James among the General Letters. Peter, who once denied Jesus, now strengthens others (Luke 22:32). The letter echoes Jesus\' words to him: "Feed my sheep" (John 21:16; 1 Peter 5:2).',
    keyVerse: '1:3',
  },
  chapters: { ...part1 },
};
