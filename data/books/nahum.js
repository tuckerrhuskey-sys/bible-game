// Deep content for Nahum. Chapters live in data/books/nahum/ (one file).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './nahum/part1.js';

export default {
  id: 'nahum',
  overview: {
    author: 'Nahum the Elkoshite, whose name means "comfort." The location of Elkosh is uncertain.',
    date: 'Between the fall of No-Amon (Thebes) in 663 BC, which Nahum mentions as past, and the fall of Nineveh in 612 BC.',
    setting: 'Assyria was the cruel superpower that had destroyed Israel and oppressed Judah. About a century after Jonah, when Nineveh had repented, it had returned to violence and pride.',
    purpose: 'To announce the certain fall of Nineveh, comfort Judah that the oppressor\'s yoke would be broken, and show that the LORD is slow to anger yet will not leave the guilty unpunished, while He is a stronghold for those who trust Him.',
    themes: ['God\'s justice against cruelty', 'Slow to anger but great in power', 'A stronghold for those who trust Him', 'Comfort for the oppressed', 'Pride brought low', 'Good news of peace'],
    keyPeople: ['Nahum', 'Nineveh', 'The king of Assyria', 'Judah', 'No-Amon (Thebes)'],
    outline: [
      ['1', 'The LORD\'s power and Nineveh\'s doom; comfort for Judah'],
      ['2', 'The siege and fall of Nineveh'],
      ['3', 'Woe to the bloody city'],
    ],
    fits: 'Nahum is the seventh Minor Prophet and a sequel to Jonah: both are about Nineveh, but where Jonah shows God\'s mercy when Nineveh repented, Nahum shows His judgment when it returned to evil. Nineveh fell to the Babylonians and Medes in 612 BC, just as Nahum foretold. Nahum 1:15 echoes Isaiah 52:7, and Zephaniah 2:13–15 also predicts Nineveh\'s fall.',
    keyVerse: '1:7',
  },
  chapters: { ...part1 },
};
