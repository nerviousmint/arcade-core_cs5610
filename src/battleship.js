const BOARD_SIZE = 10;
const SHIPS = [
    { name: 'carrier', length: 5 },
    { name: 'battleship', length: 4 },
    { name: 'cruiser', length: 3 },
    { name: 'submarine', length: 3 },
    { name: 'destroyer', length: 2 }
];

export function createEmptyBoard() {
    return Array.from({ length: BOARD_SIZE }, () =>
        Array.from({ length: BOARD_SIZE }, () => ({ ship: null, shot: null }))
    );
}

export function createRandomBoard(random = Math.random) {
    const board = createEmptyBoard();

    for (const ship of SHIPS) {
        const placements = [];

        for (let y = 0; y < BOARD_SIZE; y++) {
            for (let x = 0; x < BOARD_SIZE; x++) {
                for (const direction of ['horizontal', 'vertical']) {
                    const cells = [];
                    let fits = true;

                    for (let offset = 0; offset < ship.length; offset++) {
                        const cellX = direction === 'horizontal' ? x + offset : x;
                        const cellY = direction === 'vertical' ? y + offset : y;

                        if (cellX >= BOARD_SIZE || cellY >= BOARD_SIZE || board[cellY][cellX].ship !== null) {
                            fits = false;
                            break;
                        }

                        cells.push([cellX, cellY]);
                    }

                    if (fits) {
                        placements.push(cells);
                    }
                }
            }
        }

        const placementIndex = Math.floor(random() * placements.length);
        const placement = placements[placementIndex];

        for (const [x, y] of placement) {
            board[y][x].ship = ship.name;
        }
    }

    return board;
}

export function isValidShot(board, x, y) {
    if (!Number.isInteger(x) || !Number.isInteger(y)) {
        return false;
    }

    if (x < 0 || x >= BOARD_SIZE || y < 0 || y >= BOARD_SIZE) {
        return false;
    }

    return board[y][x].shot === null;
}

export function updateBoard(board, x, y) {
    const newBoard = board.map((row) => row.map((cell) => ({ ...cell })));
    newBoard[y][x].shot = newBoard[y][x].ship === null ? 'miss' : 'hit';
    return newBoard;
}

export function isGameComplete(board) {
    return board.every((row) =>
        row.every((cell) => cell.ship === null || cell.shot === 'hit')
    );
}
