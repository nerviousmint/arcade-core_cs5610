import { moveRow, moveCol, totalScores } from './internal/helper.js';

//3. move: slide the whole board, then save this move's total into totalScores
export function move(board, direction) {
    let result;

    if (direction === 'left' || direction === 'right') {
        result = moveRow(board, direction);
    } else if (direction === 'up' || direction === 'down') {
        result = moveCol(board, direction);
    } else {
        throw new Error('Invalid direction');
    }

    totalScores.set(result.board, result.scores);

    return result.board;
}

//4. score function : for one move merge
export function score(board){
    return totalScores.get(board) ?? 0;
}

//5. randomly generate a 2 or 4 in empty cell
export function spawn(board, rng){
    const empty = []
    for(let i=0;i<4;i++){
        for(let j=0; j<4; j++){
            if (board[i][j] === 0){
                empty.push([i,j]);
            }
        }
    }

    if(empty.length === 0){
        return board;
    }
    // get randow cell index from rng; rng is optional
    let randomIndex;
    if (rng){
        randomIndex = Math.floor(empty.length * rng());;
    } else {
        randomIndex = Math.floor(Math.random() * empty.length);
    }

    const [row , col] = empty[randomIndex];
    // copy the board
    const newBoard = board.map((row) => [...row]);
    // generate a 2 or 4 according to the odd or even
    const value = randomIndex;
    if (value % 2 !== 0){
        newBoard[row][col] = 2;
    } else {
        newBoard[row][col] = 4;
    }
    return newBoard;
}

//6. check function:returns true if any direction would still change the board
export function hasMoves(board){
    // check empty cell
    for(let i = 0; i < 4; i++){
        for(let j = 0; j < 4; j++){
            if(board[i][j] === 0){
                return true;
            }
        }
    }
    // check row merge
    for(let i = 0; i < 4; i++){
        for(let j = 0; j < 3; j++){
            if(board[i][j] === board[i][j + 1]){
                return true;
            }
        }
    }
    // check column merge
    for(let i = 0; i < 3; i++){
        for(let j = 0; j < 4; j++){
            if(board[i][j] === board[i + 1][j]){
                return true;
            }
        }
    }
    return false;
}

export { createEmptyBoard, createRandomBoard, isValidShot, updateBoard, isGameComplete } from './battleship.js';
export { rollDice, isHigherBid, countMatching, resolveChallenge } from './liars-dice.js';

