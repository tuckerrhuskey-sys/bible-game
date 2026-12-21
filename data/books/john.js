// Deep content for John. Chapters live in data/books/john/ (seven files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './john/part1.js';
import part2 from './john/part2.js';
import part3 from './john/part3.js';
import part4 from './john/part4.js';
import part5 from './john/part5.js';
import part6 from './john/part6.js';
import part7 from './john/part7.js';

export default {
  id: 'john',
  overview: {
    author: 'John the apostle, son of Zebedee, who calls himself "the disciple whom Jesus loved" and says he is the one who wrote these things (21:20–24).',
    date: 'Probably about AD 85–95, likely written from Ephesus.',
    setting: 'Jesus moves between Galilee and Jerusalem, often at the Jewish feasts (Passover, Booths, Dedication), with the last third of the book covering His final week, the Upper Room, the cross and the resurrection.',
    purpose: 'Stated plainly in 20:31: "these are written, that you may believe that Jesus is the Christ, the Son of God, and that believing you may have life in his name."',
    themes: ['Jesus is the Word, God made flesh', 'Believing and eternal life', 'Signs that reveal Jesus\' glory', 'The "I am" sayings', 'Light and darkness', 'Love one another', 'The Holy Spirit, the Counselor', 'Truth and testimony'],
    keyPeople: ['Jesus', 'John the Baptist', 'Peter', 'The disciple whom Jesus loved', 'Nicodemus', 'The Samaritan woman', 'Lazarus', 'Mary and Martha', 'Thomas', 'Judas Iscariot', 'Pilate', 'Mary Magdalene'],
    outline: [
      ['1:1–18', 'Prologue: the Word became flesh'],
      ['1:19–4', 'First disciples and first signs: Cana, Nicodemus, the Samaritan woman'],
      ['5–10', 'Signs and conflict at the feasts: bread of life, light of the world, good shepherd'],
      ['11–12', 'Lazarus raised; the hour comes'],
      ['13–17', 'The Upper Room: foot washing, farewell teaching, Jesus\' prayer'],
      ['18–19', 'Arrest, trial and crucifixion'],
      ['20–21', 'Resurrection appearances and Peter restored'],
    ],
    fits: 'John is the fourth Gospel. Unlike the Synoptic Gospels (Matthew, Mark and Luke), about 90% of it is unique: the seven signs, the seven "I am" sayings, long conversations like those with Nicodemus and the Samaritan woman, and the Upper Room teaching. It opens by echoing Genesis 1 ("In the beginning"), and its purpose statement (20:31) makes it a favorite book for anyone exploring faith.',
    keyVerse: '20:31',
  },
  chapters: { ...part1, ...part2, ...part3, ...part4, ...part5, ...part6, ...part7 },
};
