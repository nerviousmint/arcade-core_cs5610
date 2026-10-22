// 1. merge function for 4 directions
// merge: to left
function mergeLeftRow(row){
    //filer non-zero number
    const values = row.filter(function(value){
        return value !== 0;
    });
    const merge = []
    let score = 0;
    // for loop from left to right: if same number, add; else,keep
    for (let i = 0; i < values.length; i++){
        if (values[i] === values[i+1]){
            const new_tile =  values[i] * 2;
            merge.push(new_tile);
            score += new_tile;
            i++;
        }else{
        merge.push(values[i]);
        }
    }
    // fill the row with 0
    while (merge.length < row.length){
        merge.push(0);
    }
    return {row: merge, scores : score};
}

// merge：to right 
function mergeRightRow(row){
    //filer non-zero number
    const values = row.filter(function(value){
        return value !== 0;
    });
    const merge = []
    let score = 0;
   // add from right
    for (let i = values.length - 1; i >= 0; i--){
        if (values[i] === values[i-1]){
            const new_tile =  values[i] * 2;
            merge.unshift(new_tile);
            score += new_tile;
            i--;
        }else{
        merge.unshift(values[i]);
        }
    }
    // fill the row with 0
    while (merge.length < row.length){
        merge.unshift(0);
    }
    return {row: merge, scores : score};
}

// merge: up
function mergeUpCol(column){
    //filer non-zero number
    const values = column.filter(function(value){
        return value !== 0;
    });
    const merge = []
    let score = 0;
    for (let i = 0; i < values.length; i++){
        if (values[i] === values[i+1]){
            const new_tile =  values[i] * 2;
            merge.push(new_tile);
            score += new_tile;
            i++;
        }else{
        merge.push(values[i]);
        }
    }
  
    while (merge.length < column.length){
        merge.push(0);
    }
    return {col: merge, scores : score};
}

//merge:down
function mergeDownCol(column){
    //filer non-zero number
    const values = column.filter(function(value){
        return value !== 0;
    });
    const merge = []
    let score = 0;
    for (let i = values.length - 1; i >= 0; i--){
        if (values[i] === values[i-1]){
            const new_tile =  values[i] * 2;
            merge.unshift(new_tile);
            score += new_tile;
            i--;
        }else{
        merge.unshift(values[i]);
        }
    }
    // fill the column with 0
    while (merge.length < column.length){
        merge.unshift(0);
    }
    return {col: merge, scores : score};
}

// 2. move on the board
function moveRow(board, direction) {
    const newBoard = [];
    let sum = 0;

    for (const row of board) {
        let result;
        if (direction === 'left') {
            result = mergeLeftRow(row)
            newBoard.push(result.row);
        } else {
            result = mergeRightRow(row)
            newBoard.push(result.row);
        }
        sum += result.scores
    }
    return {board: newBoard, scores: sum};
}

function moveCol(board, direction){
    const newBoard = [
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0]
    ];
    let sum = 0;
    // get value from each column
    for(let j = 0; j < 4; j++){
        const column = [board[0][j],board[1][j],board[2][j],board[3][j]]

        let result;
        if (direction === 'up'){
            result = mergeUpCol(column);
        }else{
            result = mergeDownCol(column);
        }
        sum += result.scores
        // get new value to form a new board
        for (let i = 0; i < 4; i++){
            newBoard[i][j] = result.col[i];
        } 
    }
    return {board: newBoard, scores: sum};
}


// totalScores: the board from one move -> the sum of those scores
const totalScores = new Map();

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