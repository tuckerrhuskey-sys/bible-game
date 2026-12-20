// Registry of activities. To add a new game type: write a module with
// { id, name, icon, desc, scopes: ['chapter' and/or 'book'], available(pack), run(root, pack, finish) }
// and add it to the lists below. Order here = order on screen.
import { summary, bookSummary } from './summary.js';
import { quiz } from './quiz.js';
import { typing } from './typing.js';
import { flashcards } from './flashcards.js';
import { people } from './people.js';
import { order } from './order.js';
import { keyverse } from './keyverse.js';
import { truefalse } from './truefalse.js';
import { chaptermatch } from './chaptermatch.js';

export const CHAPTER_GAMES = [summary, quiz, typing, flashcards, people, order, keyverse, truefalse];
export const BOOK_GAMES = [bookSummary, quiz, chaptermatch, typing, flashcards, people, order, keyverse, truefalse];

export const ALL_GAMES = [...new Set([...CHAPTER_GAMES, ...BOOK_GAMES])];
export const gameById = (id) => ALL_GAMES.find((g) => g.id === id);
