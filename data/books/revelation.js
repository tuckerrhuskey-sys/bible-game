// Deep content for Revelation. Chapters live in data/books/revelation/part1-6.js.
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './revelation/part1.js';
import part2 from './revelation/part2.js';
import part3 from './revelation/part3.js';
import part4 from './revelation/part4.js';
import part5 from './revelation/part5.js';
import part6 from './revelation/part6.js';

export default {
  id: 'revelation',
  overview: {
    author: 'John (1:1, 1:4, 1:9, 22:8), traditionally John the apostle, writing what Jesus Christ revealed to him while exiled on the island of Patmos.',
    date: 'Most likely about AD 95, near the end of the emperor Domitian\'s reign, though some date it to the late 60s.',
    setting: 'John, a "brother and partner" in suffering (1:9), writes to seven churches in the Roman province of Asia (now western Turkey). They faced pressure to worship the emperor, persecution, false teaching and the pull of wealth and comfort.',
    purpose: 'To reveal Jesus Christ as the risen, reigning Lord; to call the churches to faithfulness and repentance; to show that God will judge evil and defeat Satan, the beast and Babylon; and to give hope in the coming of Christ and the new heaven and earth.',
    themes: ['The risen and reigning Christ', 'Faithful endurance', 'Worship around God\'s throne', 'The worthy Lamb', 'God\'s judgment on evil', 'Victory over Satan and the beast', 'The fall of Babylon', 'The return of Christ', 'New heaven, new earth, New Jerusalem'],
    keyPeople: ['John', 'Jesus Christ (the Lamb)', 'The twenty-four elders', 'The four living creatures', 'The two witnesses', 'The dragon (Satan)', 'Michael', 'The beast', 'The false prophet', 'Babylon the great', 'The bride of the Lamb'],
    outline: [
      ['1:1–3:22', 'The risen Christ and His letters to the seven churches'],
      ['4:1–5:14', 'The throne in heaven and the worthy Lamb'],
      ['6:1–8:5', 'The seven seals'],
      ['8:6–11:19', 'The seven trumpets'],
      ['12:1–14:20', 'The dragon, the beasts and the Lamb on Mount Zion'],
      ['15:1–16:21', 'The seven bowls of wrath'],
      ['17:1–19:21', 'The fall of Babylon and the return of the King'],
      ['20:1–22:21', 'The thousand years, final judgment and all things made new'],
    ],
    fits: 'Revelation is the last book of the Bible and completes its story. What began in Genesis with creation, the tree of life and paradise lost ends here with a new creation, the tree of life restored and God dwelling with His people. It is full of Old Testament images from Daniel, Ezekiel, Isaiah, Zechariah and Exodus.',
    keyVerse: '21:4',
  },
  chapters: { ...part1, ...part2, ...part3, ...part4, ...part5, ...part6 },
};
