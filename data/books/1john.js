// Deep content for 1 John. All five chapters live in data/books/1john/part1.js.
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './1john/part1.js';

export default {
  id: '1john',
  overview: {
    author: 'The letter does not name its writer, but from early times it has been credited to John the apostle, who writes as an eyewitness who heard, saw and touched the Word of life (1:1). Its style closely matches the Gospel of John.',
    date: 'About AD 85–95, probably from Ephesus, late in John\'s life.',
    setting: 'Written to churches John cared for ("my little children," 2:1) after some false teachers left the fellowship (2:19). They denied that Jesus Christ had come in the flesh (4:2–3) and claimed to know God while living in sin and without love.',
    purpose: 'To give believers assurance that they have eternal life (5:13), and to show the marks of true faith: walking in the light, obeying God, loving one another, and believing that Jesus is the Christ come in the flesh.',
    themes: ['Fellowship with God', 'God is light', 'God is love', 'Confession and forgiveness', 'Obedience', 'Love for one another', 'Testing the spirits', 'Assurance of eternal life'],
    keyPeople: ['John', 'Jesus Christ', 'The Father', 'The Holy Spirit', 'Cain', 'The antichrists', 'The devil'],
    outline: [
      ['1:1–2:2', 'The Word of life; walking in the light; our Advocate'],
      ['2:3–2:29', 'Obedience, love, the world and antichrists'],
      ['3:1–3:24', 'Children of God; love in deed and truth'],
      ['4:1–4:21', 'Test the spirits; God is love'],
      ['5:1–5:21', 'Faith that overcomes; knowing we have eternal life'],
    ],
    fits: '1 John is the first of three letters by John among the General Letters. It echoes John\'s Gospel ("In the beginning was the Word," John 1:1; "that you may have life," John 20:31) and gives the Bible\'s famous short statement "God is love."',
    keyVerse: '5:13',
  },
  chapters: { ...part1 },
};
