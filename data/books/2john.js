// Deep content for 2 John. The single chapter lives in data/books/2john/part1.js.
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './2john/part1.js';

export default {
  id: '2john',
  overview: {
    author: '"The elder" (1:1), traditionally John the apostle, who also wrote 1 and 3 John.',
    date: 'About AD 85–95, around the same time as 1 John, probably from Ephesus.',
    setting: 'Written to "the chosen lady and her children" (1:1), which may be a Christian woman and her family or, more likely, a local church and its members. Traveling false teachers were going from church to church.',
    purpose: 'To encourage the church to keep walking in truth and love, and to warn them not to welcome or support deceivers who deny that Jesus Christ came in the flesh.',
    themes: ['Truth', 'Love one another', 'Obedience to God\'s commands', 'Deceivers and antichrist', 'Remaining in Christ\'s teaching', 'Careful hospitality'],
    keyPeople: ['The elder', 'The chosen lady', 'Her children', 'The deceivers'],
    outline: [
      ['1:1–3', 'Greeting in truth and love'],
      ['1:4–6', 'Walk in truth; love one another'],
      ['1:7–11', 'Beware of deceivers'],
      ['1:12–13', 'Hope to visit; greetings'],
    ],
    fits: '2 John is one of the shortest books in the Bible (13 verses). It applies 1 John\'s teaching on truth and love to the practical question of whom to welcome. 3 John is its companion, encouraging hospitality to faithful teachers.',
    keyVerse: '1:6',
  },
  chapters: { ...part1 },
};
