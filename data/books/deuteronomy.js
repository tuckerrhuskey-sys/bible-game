// Deep content for Deuteronomy. Chapters live in data/books/deuteronomy/ (four files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './deuteronomy/part1.js';
import part2 from './deuteronomy/part2.js';
import part3 from './deuteronomy/part3.js';
import part4 from './deuteronomy/part4.js';

export default {
  id: 'deuteronomy',
  overview: {
    author: 'Moses (Jewish and Christian tradition; the book says Moses wrote the law, 31:9, 24). Chapter 34, about his death, was likely added by Joshua or a later writer.',
    date: 'Spoken c. 1406 BC (traditional), in the 40th year after the Exodus, over the last weeks of Moses\' life.',
    setting: 'The plains of Moab, east of the Jordan across from Jericho, just before Israel enters Canaan.',
    purpose: 'To renew God\'s covenant with the new generation before they enter the land: remember what God did, love Him with all your heart, obey His law, and choose life.',
    themes: ['Remember and do not forget', 'Love God with all your heart (the Shema)', 'Covenant blessings and curses', 'One God, one place of worship, no idols', 'Care for the poor, the foreigner, the orphan, and the widow', 'Choose life'],
    keyPeople: ['Moses', 'Joshua', 'Caleb', 'Aaron', 'Og', 'Sihon', 'Balaam'],
    outline: [['1–4', 'First speech: looking back at the journey'], ['5–11', 'Second speech: the heart of the law, the Shema'], ['12–26', 'The detailed laws for life in the land'], ['27–30', 'Blessings, curses, and "choose life"'], ['31–34', 'Joshua, the Song of Moses, the blessings, and Moses\' death']],
    fits: 'The fifth and last book of the Law (Torah). It leaves Israel on the edge of the promised land; Joshua continues the story. Jesus quoted Deuteronomy more than almost any other book, including all three answers to Satan in the wilderness (Matthew 4).',
    keyVerse: '6:5',
  },
  chapters: { ...part1, ...part2, ...part3, ...part4 },
};
