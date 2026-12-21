// Deep content for Zechariah. Chapters live in data/books/zechariah/ (two files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './zechariah/part1.js';
import part2 from './zechariah/part2.js';

export default {
  id: 'zechariah',
  overview: {
    author: 'Zechariah son of Berechiah, grandson of Iddo, from a priestly family that returned from Babylon (Nehemiah 12:16). His name means "the LORD remembers." Chapters 9–14 come from later in his ministry.',
    date: 'Chapters 1–8 are dated 520–518 BC, in the second and fourth years of Darius I, alongside Haggai. Chapters 9–14 are undated and probably later.',
    setting: 'Jerusalem after the return from exile, while the people were rebuilding the temple under Zerubbabel the governor and Joshua the high priest.',
    purpose: 'To call the returned exiles to return to the LORD, to encourage them to finish the temple through eight night visions of God\'s care, and to reveal God\'s plan for the future: a humble King riding a donkey, a pierced one mourned, a struck shepherd, a cleansing fountain, and the day the LORD will be King over all the earth.',
    themes: ['Return to Me and I will return to you', 'God\'s jealous love for Jerusalem', 'Not by might, but by My Spirit', 'The Branch: priest and king', 'Justice and mercy over empty fasting', 'The coming King and the pierced Shepherd', 'The LORD King over all the earth'],
    keyPeople: ['Zechariah', 'Joshua the high priest', 'Zerubbabel', 'The angel who talked with me', 'The Branch', 'Satan', 'The coming King'],
    outline: [
      ['1:1–6', 'Call to return to the LORD'],
      ['1:7–6:15', 'Eight night visions and the crowning of Joshua'],
      ['7–8', 'Questions about fasting; justice and future joy'],
      ['9–11', 'First oracle: the coming King and the rejected Shepherd'],
      ['12–14', 'Second oracle: the pierced one, cleansing and the LORD\'s reign'],
    ],
    fits: 'Zechariah is the eleventh Minor Prophet and worked alongside Haggai (Ezra 5:1; 6:14). It is the most quoted Minor Prophet in the Gospels\' account of Jesus\' last week: the King on a donkey (9:9; Matthew 21:5), thirty pieces of silver (11:12–13; Matthew 27:9–10), the pierced one (12:10; John 19:37), and the struck shepherd (13:7; Matthew 26:31). Its visions of horses, lampstands and olive trees are echoed in Revelation.',
    keyVerse: '4:6',
  },
  chapters: { ...part1, ...part2 },
};
