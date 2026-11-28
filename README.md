# arcade-core

2048 board logic: slide, score one move, spawn a tile, and check for moves left.

Requires Node.js.

## Install

From another project:

```bash
npm install @irensuzy/arcade-core
```

## Call

```js
import { move, spawn, hasMoves, score } from '@irensuzy/arcade-core';

let board = [
  [2, 0, 2, 2],
  [2, 2, 2, 2],
  [4, 4, 8, 8],
  [0, 0, 0, 0],
];

board = move(board, 'left'); // 'left' | 'right' | 'up' | 'down'
console.log(score(board));   // points from this move
board = spawn(board);        // put a 2 or 4 in an empty cell
console.log(hasMoves(board));
```

The board is a 4×4 array. `0` is an empty cell.

