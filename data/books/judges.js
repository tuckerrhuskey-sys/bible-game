// Deep content for Judges. Chapters live in data/books/judges/ (three files of seven chapters).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './judges/part1.js';
import part2 from './judges/part2.js';
import part3 from './judges/part3.js';

export default {
  id: 'judges',
  overview: {
    author: 'Unnamed; Jewish tradition credits Samuel. The repeated line "there was no king in Israel" suggests it was written early in the time of the kings.',
    date: 'Events c. 1380–1050 BC (traditional dating), from after Joshua\'s death to just before Samuel. Written c. 1000 BC.',
    setting: 'Canaan, with Israel\'s tribes scattered and surrounded by Canaanites, Moabites, Midianites, Ammonites, and Philistines.',
    purpose: 'To show what happens when God\'s people forget Him: a downward cycle of sin, oppression, crying out, and rescue, getting worse each time, which shows Israel\'s need for a faithful king.',
    themes: ['The cycle: sin, oppression, crying out, deliverance, rest', 'God\'s patience and mercy toward a stubborn people', 'Partial obedience leads to ruin', 'God uses weak and flawed people', 'Everyone doing what is right in his own eyes', 'The need for a true king'],
    keyPeople: ['Othniel', 'Ehud', 'Deborah', 'Barak', 'Jael', 'Gideon', 'Abimelech', 'Jephthah', 'Samson', 'Delilah', 'Micah'],
    outline: [['1–2', 'Unfinished conquest and the cycle explained'], ['3–8', 'Early judges: Othniel, Ehud, Deborah, Gideon'], ['9–12', 'Abimelech, Jephthah, and minor judges'], ['13–16', 'Samson and the Philistines'], ['17–21', 'Israel without a king: idolatry and civil war']],
    fits: 'Follows Joshua and shows the next generation failing to finish the conquest. Ruth happens "in the days when the judges judged," and 1 Samuel brings the last judge, Samuel, and the first kings. Hebrews 11:32 names Gideon, Barak, Samson, and Jephthah as people of faith.',
    keyVerse: '21:25',
  },
  chapters: { ...part1, ...part2, ...part3 },
};
