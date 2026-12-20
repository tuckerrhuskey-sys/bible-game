// Deep content for Leviticus. Chapters live in data/books/leviticus/ (three files of nine chapters).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './leviticus/part1.js';
import part2 from './leviticus/part2.js';
import part3 from './leviticus/part3.js';

export default {
  id: 'leviticus',
  overview: {
    author: 'Moses (Jewish and Christian tradition; the book says "the LORD spoke to Moses" over 30 times).',
    date: 'Written c. 1440–1400 BC (traditional). Given at Mount Sinai during about one month after the tabernacle was set up.',
    setting: 'The tabernacle at Mount Sinai.',
    purpose: 'To show a holy God\'s people how to live near Him: how sin is atoned for through sacrifice, how priests serve, how to stay clean, and how to be holy in everyday life.',
    themes: ['Holiness: "Be holy, for I am holy"', 'Atonement through sacrifice and blood', 'Clean and unclean', 'Priests who stand between God and the people', 'Sabbaths, feasts, and the Jubilee', 'Love your neighbor as yourself'],
    keyPeople: ['Moses', 'Aaron', 'Nadab and Abihu', 'Eleazar and Ithamar'],
    outline: [['1–7', 'The five offerings'], ['8–10', 'The priests ordained; Nadab and Abihu'], ['11–15', 'Clean and unclean'], ['16', 'The Day of Atonement'], ['17–20', 'Holy living for the people'], ['21–22', 'Holy living for the priests'], ['23–25', 'Feasts, Sabbath year, and Jubilee'], ['26–27', 'Blessings, curses, vows, and tithes']],
    fits: 'The third book of the Law (Torah). Exodus ends with God\'s glory filling the tabernacle; Leviticus explains how to approach Him there. Hebrews in the New Testament shows how Jesus fulfills its priests and sacrifices.',
    keyVerse: '19:2',
  },
  chapters: { ...part1, ...part2, ...part3 },
};
