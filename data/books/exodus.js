// Deep content for Exodus. Chapters live in data/books/exodus/ (four files of ten chapters).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './exodus/part1.js';
import part2 from './exodus/part2.js';
import part3 from './exodus/part3.js';
import part4 from './exodus/part4.js';

export default {
  id: 'exodus',
  overview: {
    author: 'Moses (Jewish and Christian tradition; see Mark 12:26, John 7:19).',
    date: 'Written c. 1440–1400 BC (traditional). Covers about 1526–1445 BC: from Moses\' birth to the second year after leaving Egypt.',
    setting: 'Egypt, the wilderness of Sinai, and Mount Sinai.',
    purpose: 'To show how God rescued Israel from slavery, made them His own people by covenant at Sinai, and came to live among them in the tabernacle.',
    themes: ['Redemption: God saves His people from slavery', 'Knowing God: "that you may know that I am the LORD"', 'Passover and the blood of the lamb', 'Covenant and Law (the Ten Commandments)', 'God\'s presence dwelling with His people', 'Grumbling, idolatry, and God\'s mercy'],
    keyPeople: ['Moses', 'Aaron', 'Miriam', 'Pharaoh', 'Jethro', 'Joshua', 'Bezalel'],
    outline: [['1–2', 'Israel enslaved; Moses born'], ['3–4', 'God calls Moses'], ['5–11', 'Moses vs. Pharaoh; the plagues'], ['12–15', 'Passover, exodus, and the Red Sea'], ['16–18', 'Journey to Sinai'], ['19–24', 'The covenant and the Law'], ['25–31', 'Plans for the tabernacle'], ['32–34', 'The golden calf and covenant renewed'], ['35–40', 'The tabernacle built and filled with glory']],
    fits: 'The second book of the Law (Torah). It picks up where Genesis ends, with Jacob\'s family in Egypt, and leads into Leviticus, which explains how to worship at the tabernacle.',
    keyVerse: '6:7',
  },
  chapters: { ...part1, ...part2, ...part3, ...part4 },
};
