// Deep content for Amos. Chapters live in data/books/amos/ (one file).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './amos/part1.js';

export default {
  id: 'amos',
  overview: {
    author: 'Amos, a herdsman and grower of sycamore figs from Tekoa in Judah, called by God to prophesy to Israel (1:1, 7:14–15).',
    date: 'About 760 BC, in the days of Uzziah king of Judah and Jeroboam II king of Israel, "two years before the earthquake" (1:1).',
    setting: 'The northern kingdom of Israel at the height of its wealth and power. The rich lived in ivory-decorated houses while oppressing the poor, and worship at Bethel and Gilgal went on without justice.',
    purpose: 'To announce God\'s judgment on Israel and its neighbors for cruelty, injustice and empty religion; to call the people to "seek the LORD and live" and let justice roll down like waters; and to promise that God would one day raise up the fallen tent of David and restore his people.',
    themes: ['Justice for the poor', 'Empty religion without righteousness', 'God judges all nations', 'Privilege brings responsibility', 'The day of the LORD', 'A famine of God\'s word', 'Restoration of David\'s house'],
    keyPeople: ['Amos', 'Jeroboam son of Joash', 'Uzziah', 'Amaziah the priest of Bethel', 'The cows of Bashan'],
    outline: [
      ['1–2', 'Judgment on the nations, Judah and Israel'],
      ['3–6', 'Messages against Israel: privilege, empty worship, complacency'],
      ['7:1–9:10', 'Five visions of judgment (with Amaziah\'s opposition)'],
      ['9:11–15', 'The fallen tent of David restored'],
    ],
    fits: 'Amos is the third of the Minor Prophets. He prophesied a little before Hosea and was a contemporary of Jonah (2 Kings 14:25) and Isaiah. Stephen quotes Amos 5:25–27 in Acts 7, and James quotes Amos 9:11–12 at the Jerusalem council (Acts 15:16–17) to show that Gentiles are included in God\'s restored people. Amos 5:24 was famously quoted by Martin Luther King Jr.',
    keyVerse: '5:24',
  },
  chapters: { ...part1 },
};
