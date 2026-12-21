// Deep content for Job. Chapters live in data/books/job/ (five files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './job/part1.js';
import part2 from './job/part2.js';
import part3 from './job/part3.js';
import part4 from './job/part4.js';
import part5 from './job/part5.js';

export default {
  id: 'job',
  overview: {
    author: 'Unknown. Jewish tradition named Moses; others have suggested Solomon, Job himself, or a later wise man of Israel.',
    date: 'The story is set in the patriarchal era (around the time of Abraham), with wealth counted in livestock and Job offering sacrifices himself. The date of writing is uncertain, anywhere from Solomon\'s time to the exile.',
    setting: 'The land of Uz, probably east of Israel near Edom or Arabia, plus scenes in the heavenly court.',
    purpose: 'To wrestle honestly with why the righteous suffer, to show that suffering is not always punishment for sin, and to reveal that God is wise, sovereign and worthy of trust even when he does not explain himself.',
    themes: ['Suffering of the righteous', 'God\'s sovereignty and wisdom', 'Faith that holds on without answers', 'The failure of easy explanations (the friends)', 'Longing for a mediator and redeemer', 'Humility before the Creator', 'Restoration'],
    keyPeople: ['Job', 'Satan (the accuser)', 'Job\'s wife', 'Eliphaz', 'Bildad', 'Zophar', 'Elihu', 'The LORD'],
    outline: [['1–2', 'Prologue: Job tested in heaven and on earth'], ['3', 'Job curses the day he was born'], ['4–14', 'First cycle of speeches'], ['15–21', 'Second cycle of speeches'], ['22–31', 'Third cycle, the wisdom poem, and Job\'s final defense'], ['32–37', 'Elihu speaks'], ['38–41', 'The LORD answers from the whirlwind'], ['42', 'Job repents; epilogue and restoration']],
    fits: 'The first of the poetry and wisdom books (Job, Psalms, Proverbs, Ecclesiastes, Song of Songs). Ezekiel 14:14 names Job with Noah and Daniel as righteous men, and James 5:11 points to Job\'s endurance and the Lord\'s compassion in the end.',
    keyVerse: '19:25',
  },
  chapters: { ...part1, ...part2, ...part3, ...part4, ...part5 },
};
