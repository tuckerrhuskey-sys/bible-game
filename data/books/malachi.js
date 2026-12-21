// Deep content for Malachi. Chapters live in data/books/malachi/ (one file).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './malachi/part1.js';

export default {
  id: 'malachi',
  overview: {
    author: 'Malachi, whose name means "my messenger." Nothing else is known about him; some think the name may be a title.',
    date: 'About 430 BC, around the time of Nehemiah, after the second temple was rebuilt and its worship had grown routine and careless.',
    setting: 'Jerusalem under Persian rule, about a century after the return from exile. The temple stood, but priests offered blemished sacrifices, people withheld tithes, married idol worshipers and divorced their wives, and many doubted that serving God was worth it.',
    purpose: 'To answer a cynical people\'s questions, remind them of God\'s love, call priests and people back to wholehearted worship and faithfulness, and announce that God would send His messenger, come to His temple to refine His people, and send Elijah before the great day of the LORD.',
    themes: ['God\'s love for His people', 'Honor God with your best', 'Faithful priests and teaching', 'Faithfulness in marriage', 'Tithes and trusting God', 'The coming messenger and the Lord', 'The day of the LORD and Elijah'],
    keyPeople: ['Malachi', 'The priests', 'Levi', 'Jacob and Esau', 'My messenger', 'Elijah'],
    outline: [
      ['1:1–5', 'God\'s love for Israel'],
      ['1:6–2:9', 'The priests dishonor God'],
      ['2:10–16', 'Unfaithfulness in marriage'],
      ['2:17–3:6', 'The messenger and the Lord\'s coming'],
      ['3:7–12', 'Robbing God in tithes'],
      ['3:13–4:6', 'The book of remembrance and the day of the LORD'],
    ],
    fits: 'Malachi is the twelfth Minor Prophet and the last book of the Old Testament, written during the time of Ezra and Nehemiah, who fought the same sins (Nehemiah 13). Its promise of a messenger to prepare the way (3:1) and of Elijah (4:5) is fulfilled in John the Baptist (Matthew 11:10–14; Mark 1:2; Luke 1:17), which links the end of the Old Testament directly to the start of the New. Hebrew Bibles number chapter 4 as 3:19–24.',
    keyVerse: '3:1',
  },
  chapters: { ...part1 },
};
