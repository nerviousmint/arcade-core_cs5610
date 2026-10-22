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
export function moveRow(board, direction) {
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

export function moveCol(board, direction){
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
export const totalScores = new Map();
