// Deep content for Obadiah. Chapters live in data/books/obadiah/ (one file).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './obadiah/part1.js';

export default {
  id: 'obadiah',
  overview: {
    author: 'Obadiah, whose name means "servant of the LORD." Nothing else is known about him.',
    date: 'Most likely soon after Babylon destroyed Jerusalem in 586 BC, when Edom joined in and gloated (compare Psalm 137:7).',
    setting: 'Edom, the rocky land south-east of the Dead Sea where Esau\'s descendants lived in cliff-top strongholds, after it betrayed Judah in its darkest hour.',
    purpose: 'To announce that God would bring proud Edom down for its violence against its brother Jacob, that the day of the LORD will repay every nation for what it has done, and that God\'s people will be delivered on Mount Zion and the kingdom will be the LORD\'s.',
    themes: ['Pride goes before a fall', 'Brotherly betrayal', 'You reap what you sow', 'The day of the LORD for all nations', 'Deliverance on Mount Zion', 'The kingdom belongs to the LORD'],
    keyPeople: ['Obadiah', 'Edom (Esau)', 'Jacob (Judah)', 'Teman'],
    outline: [
      ['1:1–9', 'Edom\'s pride will be brought low'],
      ['1:10–14', 'Edom\'s crimes against his brother Jacob'],
      ['1:15–21', 'The day of the LORD and Zion\'s deliverance'],
    ],
    fits: 'Obadiah is the fourth Minor Prophet and the shortest book in the Old Testament. The feud between Edom and Israel goes back to the twins Esau and Jacob (Genesis 25–27) and Edom refusing Israel passage in the wilderness (Numbers 20). Jeremiah 49:7–22 has a very similar message against Edom, and Malachi 1:2–4 and Psalm 137:7 also speak of Edom\'s judgment.',
    keyVerse: '1:15',
  },
  chapters: { ...part1 },
};
