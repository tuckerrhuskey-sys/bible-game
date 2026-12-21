// Deep content for Jonah. Chapters live in data/books/jonah/ (one file).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './jonah/part1.js';

export default {
  id: 'jonah',
  overview: {
    author: 'The book is about Jonah son of Amittai, a prophet from Gath Hepher in Galilee who also prophesied in the days of Jeroboam II (2 Kings 14:25). It does not name its writer.',
    date: 'Jonah\'s ministry was in the 700s BC, during the reign of Jeroboam II (about 793–753 BC), before Assyria conquered Israel.',
    setting: 'Joppa on the coast, a ship bound for Tarshish, the belly of a great fish, and Nineveh, the huge capital of Assyria, Israel\'s cruel enemy.',
    purpose: 'To show that God is sovereign over sea, storm, fish and nations, that He is gracious and compassionate even to Israel\'s enemies when they repent, and to challenge His own people\'s narrow hearts through a prophet who ran from God\'s mercy.',
    themes: ['You cannot run from God', 'God rules creation', 'Salvation belongs to the LORD', 'Repentance and second chances', 'God\'s compassion for the nations', 'An angry heart versus God\'s mercy'],
    keyPeople: ['Jonah', 'The sailors', 'The ship\'s captain', 'The king of Nineveh', 'The people of Nineveh'],
    outline: [
      ['1', 'Jonah runs from God and is thrown into the sea'],
      ['2', 'Jonah\'s prayer from inside the fish'],
      ['3', 'Jonah preaches and Nineveh repents'],
      ['4', 'Jonah\'s anger and God\'s compassion'],
    ],
    fits: 'Jonah is the fifth Minor Prophet, but unlike the others it is mostly a story about the prophet rather than a collection of his messages. Jesus pointed to "the sign of Jonah" (three days in the fish) as a picture of His own death and resurrection, and said the men of Nineveh repented at Jonah\'s preaching (Matthew 12:39–41). Nahum later announces Nineveh\'s final fall, after it returned to its wicked ways.',
    keyVerse: '4:2',
  },
  chapters: { ...part1 },
};
