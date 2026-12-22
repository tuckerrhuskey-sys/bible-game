// Deep content for 3 John. The single chapter lives in data/books/3john/part1.js.
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './3john/part1.js';

export default {
  id: '3john',
  overview: {
    author: '"The elder" (1:1), traditionally John the apostle.',
    date: 'About AD 85–95, around the time of 1 and 2 John.',
    setting: 'A personal letter to Gaius, a faithful believer who welcomed traveling Christian teachers. In the same church, Diotrephes was refusing the elder\'s authority and turning the traveling brothers away.',
    purpose: 'To commend Gaius for his hospitality and faithfulness, to warn about Diotrephes\' pride, and to recommend Demetrius, probably the one carrying the letter.',
    themes: ['Walking in truth', 'Hospitality to Christian workers', 'Fellow workers for the truth', 'Pride and love of position', 'Imitating good', 'A good testimony'],
    keyPeople: ['The elder', 'Gaius', 'Diotrephes', 'Demetrius'],
    outline: [
      ['1:1–4', 'Greeting and joy over Gaius'],
      ['1:5–8', 'Gaius\'s faithful hospitality'],
      ['1:9–12', 'Diotrephes rebuked; Demetrius commended'],
      ['1:13–14', 'Hope to visit; greetings'],
    ],
    fits: '3 John is the shortest book in the Bible by word count. It is the companion to 2 John: where 2 John warns against welcoming false teachers, 3 John urges welcoming true ones.',
    keyVerse: '1:4',
  },
  chapters: { ...part1 },
};
