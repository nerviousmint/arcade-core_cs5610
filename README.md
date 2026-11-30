# arcade-core

Board game logic for **2048** (slide, score, spawn, has-moves) and **Battleship** (10×10 board, ship placement, shots, win check).

Requires Node.js.

## Install

From another project:

```bash
npm install @irensuzy/arcade-core
```

## 2048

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

## Battleship

```js
import {
  createEmptyBoard,
  createRandomBoard,
  isValidShot,
  updateBoard,
  isGameComplete,
} from '@irensuzy/arcade-core';

let board = createRandomBoard(); // optional: createRandomBoard(rng) with () => number in [0, 1)

console.log(isValidShot(board, 3, 4)); // true if in bounds, integers, and not shot yet
board = updateBoard(board, 3, 4);      // new board; cell shot is 'hit' or 'miss'
console.log(isGameComplete(board));    // true when every ship cell has shot === 'hit'
```

### Board

- 10×10: `board[y][x]` is a cell `{ ship, shot }`.
- **`ship`**: `null` (water) or a ship name (`'carrier'`, `'battleship'`, `'cruiser'`, `'submarine'`, `'destroyer'`).
- **`shot`**: `null` (not fired), `'miss'`, or `'hit'`.

### API

| Function | Description |
|----------|-------------|
| `createEmptyBoard()` | 10×10 board with every cell `{ ship: null, shot: null }`. |
| `createRandomBoard(random?)` | Places all five ships (lengths 5, 4, 3, 3, 2); `random` defaults to `Math.random`. |
| `isValidShot(board, x, y)` | `true` when `x`/`y` are integers in range and `board[y][x].shot === null`. |
| `updateBoard(board, x, y)` | Returns a copy of the board with that cell's `shot` set to `'miss'` or `'hit'`. |
| `isGameComplete(board)` | `true` when every cell with a ship has `shot === 'hit'`. |

Shots use **column `x`**, **row `y`** (same as ship placement in `createRandomBoard`).