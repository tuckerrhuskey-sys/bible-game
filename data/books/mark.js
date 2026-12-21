// Deep content for Mark. Chapters live in data/books/mark/ (four files).
// Schema: see data/README.md. Every question carries its own Easy/Medium/Hard level.
import part1 from './mark/part1.js';
import part2 from './mark/part2.js';
import part3 from './mark/part3.js';
import part4 from './mark/part4.js';

export default {
  id: 'mark',
  overview: {
    author: 'John Mark, a companion of Peter and Paul (early church tradition says he recorded Peter\'s preaching).',
    date: 'c. AD 55–65, probably written in Rome.',
    setting: 'Galilee and the region around it, then the final week in Jerusalem.',
    purpose: 'To show that Jesus is the Christ, the Son of God (1:1), who came not to be served but to serve and give His life as a ransom (10:45). Written for a mostly Gentile (likely Roman) audience facing suffering.',
    themes: ['Jesus\' identity: Christ and Son of God', 'The suffering Servant', 'Discipleship and taking up your cross', 'Faith versus fear', 'The Kingdom of God', 'The "Messianic secret" (Jesus often says to tell no one)'],
    keyPeople: ['Jesus', 'John the Baptist', 'Peter', 'James and John', 'Judas Iscariot', 'Pilate', 'Mary Magdalene'],
    outline: [
      ['1:1–13', 'John prepares the way; Jesus baptized and tempted'],
      ['1:14–3', 'Ministry begins in Galilee; conflict and the twelve'],
      ['4–5', 'Parables and miracles of power'],
      ['6–8:26', 'Rejection, mission of the twelve, feedings and healings'],
      ['8:27–10', 'On the way to Jerusalem: who Jesus is and what following costs'],
      ['11–13', 'Jesus in Jerusalem: temple, conflict and the end times'],
      ['14–15', 'Last Supper, trial and the cross'],
      ['16', 'The empty tomb'],
    ],
    fits: 'The shortest Gospel and likely the earliest. Matthew and Luke share much of its material. The word "immediately" appears over 40 times, giving it a fast pace.',
    keyVerse: '10:45',
  },
  chapters: { ...part1, ...part2, ...part3, ...part4 },
};
