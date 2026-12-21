// Deep content for Lamentations. Chapters live in data/books/lamentations/ (one file).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './lamentations/part1.js';

export default {
  id: 'lamentations',
  overview: {
    author: 'The book does not name its author. Jewish and Christian tradition credits Jeremiah, who saw Jerusalem fall and wrote laments (2 Chronicles 35:25).',
    date: 'Written soon after Babylon destroyed Jerusalem and the temple in 586 BC.',
    setting: 'The ruins of Jerusalem after the Babylonian siege: famine, the burned temple, the king captured, and the people carried into exile.',
    purpose: 'To grieve honestly over Jerusalem\'s fall, to confess that it came as God\'s just judgment for sin, and to hold on to hope in the LORD\'s steadfast love and faithfulness in the middle of the ruins.',
    themes: ['Grief and honest lament', 'Sin and God\'s righteous judgment', 'No one to comfort', 'God\'s faithfulness and mercies new every morning', 'Waiting quietly for the LORD', 'Prayer for restoration'],
    keyPeople: ['The daughter of Zion (Jerusalem)', 'The man who has seen affliction', 'The prophets and priests', 'The LORD\'s anointed (the king)', 'The daughter of Edom'],
    outline: [
      ['1', 'Jerusalem the lonely widow'],
      ['2', 'The Lord\'s anger against Zion'],
      ['3', 'The suffering man\'s hope in God\'s faithfulness'],
      ['4', 'The horrors of the siege'],
      ['5', 'A prayer for restoration'],
    ],
    fits: 'Lamentations comes right after Jeremiah and mourns the fall of Jerusalem that Jeremiah 39 and 52 (and 2 Kings 25) record. Chapters 1–4 are acrostic poems following the Hebrew alphabet. Jews read it each year on Tisha B\'Av, the day remembering the temple\'s destruction. Its hope in 3:22–23 inspired the hymn "Great Is Thy Faithfulness."',
    keyVerse: '3:22',
  },
  chapters: { ...part1 },
};
