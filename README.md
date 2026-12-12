# arcade-core

Board game logic for **2048** (slide, score, spawn, has-moves), **Battleship** (10×10 board, ship placement, shots, win check), and **Liar’s Dice** (roll, bid compare, wild ones, challenge).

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

## Liar’s Dice

Rules used in this package:

- A bid is `{ quantity, face }` (`quantity` ≥ 1, `face` 1–6).
- A raise is more dice, or the same count with a higher face. No Dudo “halve ones” rule.
- Ones are wild: they count toward any face except 1.
- On a challenge, the bid holds if matching dice ≥ the bid quantity (equal counts as a good bid).

```js
import {
  rollDice,
  isHigherBid,
  countMatching,
  resolveChallenge,
} from '@irensuzy/arcade-core';

const dice = rollDice(5); // optional: rollDice(5, rng) with () => number in [0, 1)

isHigherBid({ quantity: 2, face: 3 }, null); // first bid
isHigherBid({ quantity: 2, face: 4 }, { quantity: 2, face: 3 }); // same count, higher face

const allDice = [1, 1, 5, 5, 3];
countMatching(allDice, 5); // 4 (two 5s + two wild 1s)

resolveChallenge({ quantity: 4, face: 5 }, allDice);
// { matches: 4, bidHolds: true }
```

### API

| Function | Description |
|----------|-------------|
| `rollDice(count, random?)` | `count` dice, each 1–6. `random` defaults to `Math.random`. |
| `isHigherBid(bid, previousBid)` | `true` for the first bid (`previousBid` empty), or when the new bid raises quantity or face. |
| `countMatching(allDice, face)` | How many dice match `face`. Ones are wild unless `face` is 1. |
| `resolveChallenge(bid, allDice)` | `{ matches, bidHolds }`. `bidHolds` is `true` when `matches >= bid.quantity`. |