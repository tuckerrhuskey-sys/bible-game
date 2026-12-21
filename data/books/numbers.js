// Deep content for Numbers. Chapters live in data/books/numbers/ (four files of nine chapters).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './numbers/part1.js';
import part2 from './numbers/part2.js';
import part3 from './numbers/part3.js';
import part4 from './numbers/part4.js';

export default {
  id: 'numbers',
  overview: {
    author: 'Moses (Jewish and Christian tradition; 33:2 says Moses wrote down the journeys).',
    date: 'Written c. 1440–1400 BC (traditional). Covers about 39 years, from the second year after the Exodus to the plains of Moab.',
    setting: 'The wilderness between Mount Sinai and the plains of Moab across the Jordan from Jericho.',
    purpose: 'To show how God led, provided for, and disciplined His people in the wilderness: the unbelieving generation dies, God stays faithful, and a new generation is prepared to enter the land.',
    themes: ['Faith vs. unbelief', 'God\'s faithfulness despite complaining', 'Holiness and order around God\'s presence', 'Leadership: Moses, Aaron, Joshua', 'Blessing that cannot be cursed (Balaam)', 'A new generation and the promised land'],
    keyPeople: ['Moses', 'Aaron', 'Miriam', 'Joshua', 'Caleb', 'Korah', 'Balaam', 'Balak', 'Phinehas', 'Eleazar'],
    outline: [['1–10', 'Preparing to leave Sinai: census, camp, Levites'], ['11–14', 'Complaints, the spies, and refusing the land'], ['15–19', 'Korah\'s rebellion and the priesthood confirmed'], ['20–21', 'Meribah, Aaron\'s death, the bronze serpent'], ['22–25', 'Balaam and the sin at Peor'], ['26–30', 'A new generation: second census, Joshua, offerings'], ['31–36', 'Ready for the land: Midian, borders, refuge cities']],
    fits: 'The fourth book of the Law (Torah). It picks up at Sinai where Leviticus ends and leaves Israel on the plains of Moab, where Moses gives the speeches of Deuteronomy. 1 Corinthians 10 and Hebrews 3–4 use its wilderness stories as warnings.',
    keyVerse: '14:18',
  },
  chapters: { ...part1, ...part2, ...part3, ...part4 },
};
