// Deep content for Joshua. Chapters live in data/books/joshua/ (three files of eight chapters).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './joshua/part1.js';
import part2 from './joshua/part2.js';
import part3 from './joshua/part3.js';

export default {
  id: 'joshua',
  overview: {
    author: 'Unnamed; Jewish tradition credits Joshua, with the account of his death added later (24:26 says Joshua wrote words "in the book of the law of God").',
    date: 'Events c. 1406–1380 BC (traditional dating). Written down not long after, since it says Rahab still lived in Israel "to this day" (6:25).',
    setting: 'Canaan, from the crossing of the Jordan to the covenant at Shechem.',
    purpose: 'To show God keeping His promise to give Abraham\'s descendants the land, through Joshua\'s faithful leadership, and to call Israel to serve Him alone.',
    themes: ['God keeps every promise', 'Be strong and courageous', 'Holy war belongs to God', 'Obedience brings victory; sin brings defeat (Jericho vs. Ai)', 'The land as gift and inheritance', 'Choose whom you will serve'],
    keyPeople: ['Joshua', 'Rahab', 'Caleb', 'Achan', 'Eleazar', 'Phinehas', 'Adoni-Zedek', 'Jabin', 'Othniel'],
    outline: [['1–5', 'Entering the land: Rahab, the Jordan, Gilgal'], ['6–12', 'Conquering the land: Jericho, Ai, the south and north'], ['13–21', 'Dividing the land among the tribes'], ['22–24', 'Serving God in the land: farewells and covenant']],
    fits: 'The first of the history books. It picks up right after Moses dies in Deuteronomy and leads into Judges, which shows what happens when the next generation forgets. Joshua\'s name in Greek is "Jesus," both meaning "Yahweh saves."',
    keyVerse: '1:9',
  },
  chapters: { ...part1, ...part2, ...part3 },
};
