import { move, score } from './src/index.js';

const board = [
  [2, 0, 2, 2],
  [2, 2, 2, 2],
  [4, 4, 8, 8],
  [0, 0, 0, 0]
];

const next = move(board, 'left');

console.log('after left');
console.log(next);
console.log('score of this move', score(next));
console.log('score of the old board', score(board));
