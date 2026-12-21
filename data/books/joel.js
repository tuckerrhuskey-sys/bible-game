// Deep content for Joel. Chapters live in data/books/joel/ (one file).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './joel/part1.js';

export default {
  id: 'joel',
  overview: {
    author: 'Joel son of Pethuel (1:1). Nothing else is known about him.',
    date: 'The book gives no king\'s name or date. Suggestions range from the 800s BC to after the exile; its focus on Judah, the temple and the priests is clear either way.',
    setting: 'Judah and Jerusalem after a devastating locust plague and drought that wiped out crops and stopped the temple offerings.',
    purpose: 'To use a real locust disaster as a warning of the coming day of the LORD, to call God\'s people to return to him with all their hearts, and to promise restoration, the outpouring of God\'s Spirit on all people, judgment on the nations, and God dwelling in Zion.',
    themes: ['The day of the LORD', 'Repentance from the heart', 'God\'s grace and mercy', 'Restoration of what was lost', 'The outpouring of the Spirit', 'Salvation for all who call on the LORD', 'Judgment of the nations'],
    keyPeople: ['Joel', 'The elders', 'The priests', 'The nations', 'Tyre, Sidon and Philistia'],
    outline: [
      ['1', 'The locust plague and a call to mourn'],
      ['2', 'The coming army, a call to return, and the promise of the Spirit'],
      ['3', 'Judgment of the nations and blessing on Zion'],
    ],
    fits: 'Joel is the second of the Minor Prophets. Its call to "tear your heart, and not your garments" echoes God\'s self-description in Exodus 34:6. At Pentecost Peter said the coming of the Holy Spirit was what Joel had spoken of (Acts 2:16–21), and Paul quotes Joel 2:32, "Whoever will call on the name of the Lord will be saved" (Romans 10:13). Joel 3:10 reverses the "swords into plowshares" promise of Isaiah 2:4 and Micah 4:3.',
    keyVerse: '2:13',
  },
  chapters: { ...part1 },
};
