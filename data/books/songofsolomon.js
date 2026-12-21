// Deep content for Song of Solomon. Chapters live in data/books/songofsolomon/ (one file).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './songofsolomon/part1.js';

export default {
  id: 'songofsolomon',
  overview: {
    author: 'Solomon, by its title: "The Song of songs, which is Solomon\'s" (1:1).',
    date: 'About 950 BC, during Solomon\'s reign.',
    setting: 'Israel\'s countryside and royal court: vineyards, gardens, shepherds\' fields, Jerusalem and the mountains of Lebanon.',
    purpose: 'A love poem celebrating the joy, faithfulness and strength of love between a bride and her beloved as God\'s good gift. Many readers through history have also seen in it a picture of God\'s love for his people and Christ\'s love for the church.',
    themes: ['The goodness of love and marriage', 'Faithful, exclusive love ("my beloved is mine, and I am his")', 'Waiting for the right time ("don\'t awaken love until it so desires")', 'Longing, searching and finding', 'Love strong as death', 'The beauty of God\'s creation'],
    keyPeople: ['The bride (the Shulammite)', 'The beloved', 'King Solomon', 'The daughters of Jerusalem', 'The watchmen', 'The bride\'s brothers'],
    outline: [
      ['1–2', 'Longing and delight; "his banner over me is love"'],
      ['3', 'Seeking and finding; Solomon\'s wedding procession'],
      ['4–5', 'The bride praised; the night of searching'],
      ['6–7', 'Together again; "I am my beloved\'s"'],
      ['8', 'Love strong as death; many waters can\'t quench it'],
    ],
    fits: 'Song of Solomon closes the books of poetry and wisdom, after Ecclesiastes and before the prophets. After Ecclesiastes shows how empty life is without God, the Song celebrates one of his best gifts. The Bible often pictures God\'s people as a bride (Isaiah 62:5; Revelation 19:7).',
    keyVerse: '8:7',
  },
  chapters: { ...part1 },
};
