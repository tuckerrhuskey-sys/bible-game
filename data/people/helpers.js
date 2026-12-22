// Short-hand for character profile files (data/people/<era>.js).
//
// P(id, name, gender 'm' | 'f', fields)
//   fields:
//     aka      other names it also goes by, e.g. ['Abram']
//     role     a short role, e.g. 'Patriarch', 'Judge', 'King of Judah'
//     known    what they are best known for, short (used in Match Up)
//     places   main places in their story
//     father, mother: a person id (or a plain name if they have no profile)
//     spouse   list of ids/names; kids: children with no profile of their own (others are found automatically)
//     read     where to read their story in your own Bible
//     summary  2–3 sentences in our own words (no Bible text)
//     events   [['What happened', 'Book 1:2'], ...] in the order of their life (Life in Order)
//     clues    [['Clue in the first person', 'Book 1:2'], ...] hardest first, easiest last (Who Am I?)
//     match    how their name shows up in each chapter's Key People:
//              { names: ['Joseph'], books: ['genesis', 'exodus'] } (defaults: name + aka, in every book)
export const P = (id, name, g, f) => ({ id, name, g, aka: [], places: [], spouse: [], kids: [], events: [], clues: [], ...f });
