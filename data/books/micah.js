// Deep content for Micah. Chapters live in data/books/micah/ (one file).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './micah/part1.js';

export default {
  id: 'micah',
  overview: {
    author: 'Micah of Moresheth (Moresheth Gath), a country town in the Judean lowlands south-west of Jerusalem. His name means "Who is like Yahweh?"',
    date: 'About 740–700 BC, in the reigns of Jotham, Ahaz and Hezekiah of Judah, around the time Assyria destroyed Samaria (722 BC). He was a younger contemporary of Isaiah.',
    setting: 'Judah and Israel in the age of Assyrian expansion, when wealthy landowners and corrupt leaders, priests and prophets oppressed the poor while assuming God would protect them.',
    purpose: 'To warn Samaria and Jerusalem that God would judge their injustice and false religion, to call them to act justly, love mercy and walk humbly with God, and to promise a remnant, a ruler from Bethlehem, peace among the nations and a God who pardons sin.',
    themes: ['Justice for the poor', 'Judgment on corrupt leaders', 'True versus false prophets', 'A ruler from Bethlehem', 'Swords into plowshares', 'God\'s requirements: justice, mercy, humility', 'A God who pardons sin'],
    keyPeople: ['Micah', 'Jotham, Ahaz and Hezekiah', 'The ruler from Bethlehem', 'The false prophets', 'Balak and Balaam (recalled)'],
    outline: [
      ['1–2', 'Judgment on Samaria and Judah; woe to land grabbers; a remnant gathered'],
      ['3–5', 'Corrupt leaders judged; Zion exalted; a ruler from Bethlehem'],
      ['6–7', 'The LORD\'s case against His people; what He requires; who is a God like you'],
    ],
    fits: 'Micah is the sixth Minor Prophet. His promise of a ruler from Bethlehem (5:2) is quoted in Matthew 2:6 to show where the Messiah would be born, and Jesus quotes 7:6 in Matthew 10:35–36. Micah 4:1–3 closely matches Isaiah 2:2–4, and Jeremiah 26:18 quotes Micah 3:12, showing that King Hezekiah took his warning to heart.',
    keyVerse: '6:8',
  },
  chapters: { ...part1 },
};
