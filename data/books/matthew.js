// Deep content for Matthew. Chapters live in data/books/matthew/ (seven files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './matthew/part1.js';
import part2 from './matthew/part2.js';
import part3 from './matthew/part3.js';
import part4 from './matthew/part4.js';
import part5 from './matthew/part5.js';
import part6 from './matthew/part6.js';
import part7 from './matthew/part7.js';

export default {
  id: 'matthew',
  overview: {
    author: 'Matthew (also called Levi), a tax collector whom Jesus called to be one of the twelve apostles (9:9). The book does not name its author, but early church tradition is united in naming Matthew.',
    date: 'Probably AD 50–70, before the destruction of the temple in AD 70.',
    setting: 'Judea and Galilee under Roman rule and the Herods, from Jesus\' birth in Bethlehem through His ministry around the Sea of Galilee to His death and resurrection in Jerusalem.',
    purpose: 'To show, especially to Jewish readers, that Jesus is the promised Messiah, the Son of David and Son of Abraham who fulfills the Law and the Prophets, to present His teaching about the kingdom of heaven, and to send His followers to make disciples of all nations.',
    themes: ['Jesus the promised Messiah and King', 'Prophecy fulfilled', 'The kingdom of heaven', 'True righteousness from the heart', 'Discipleship and the church', 'Faith versus religious hypocrisy', 'The Great Commission to all nations'],
    keyPeople: ['Jesus', 'Mary and Joseph', 'John the Baptist', 'Peter', 'The twelve disciples', 'The Pharisees and scribes', 'Herod', 'Caiaphas', 'Pontius Pilate', 'Judas Iscariot', 'Mary Magdalene'],
    outline: [
      ['1–2', 'Jesus\' genealogy, birth and childhood'],
      ['3–4', 'John the Baptist, baptism, temptation, first disciples'],
      ['5–7', 'The Sermon on the Mount'],
      ['8–10', 'Miracles and the mission of the Twelve'],
      ['11–13', 'Growing opposition and the kingdom parables'],
      ['14–18', 'Jesus reveals Himself; Peter\'s confession; life in the church'],
      ['19–25', 'The road to Jerusalem, conflict in the temple, the end times'],
      ['26–28', 'Death, resurrection and the Great Commission'],
    ],
    fits: 'Matthew is the first book of the New Testament and the first of the four Gospels. It opens with a genealogy that ties Jesus to Abraham and David and quotes the Old Testament more than any other Gospel ("that it might be fulfilled"), making it the bridge from Malachi\'s promises to their fulfillment. It is built around five great teaching sections (chapters 5–7, 10, 13, 18, 24–25). Matthew, Mark and Luke are called the Synoptic Gospels because they tell many of the same events.',
    keyVerse: '28:19',
  },
  chapters: { ...part1, ...part2, ...part3, ...part4, ...part5, ...part6, ...part7 },
};
