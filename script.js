const ROWS = 6;
const COLS = 7;
let board = [];
let currentPlayer = "red";
let gameOver = false;

const boardDiv = document.getElementById("board");
const statusText = document.getElementById("status");

// Initialize board
function createBoard() {
    boardDiv.innerHTML = "";
    board = [];
    gameOver = false;
    currentPlayer = "red";
    statusText.innerText = "Player 🔴 Turn";

    for (let r = 0; r < ROWS; r++) {
        board[r] = [];
        for (let c = 0; c < COLS; c++) {
            board[r][c] = "";
            const cell = document.createElement("div");
            cell.classList.add("cell");
            cell.dataset.row = r;
            cell.dataset.col = c;
            cell.addEventListener("click", () => dropDisc(c));
            boardDiv.appendChild(cell);
        }
    }
}

// Drop disc
function dropDisc(col) {
    if (gameOver) return;

    for (let r = ROWS - 1; r >= 0; r--) {
        if (board[r][col] === "") {
            board[r][col] = currentPlayer;
            updateBoard();
            if (checkWin(r, col)) {
                statusText.innerText = `🎉 Player ${currentPlayer === "red" ? "🔴" : "🟡"} Wins!`;
                gameOver = true;
            } else {
                currentPlayer = currentPlayer === "red" ? "yellow" : "red";
                statusText.innerText = `Player ${currentPlayer === "red" ? "🔴" : "🟡"} Turn`;
            }
            return;
        }
    }
}

// Update UI
function updateBoard() {
    document.querySelectorAll(".cell").forEach(cell => {
        const r = cell.dataset.row;
        const c = cell.dataset.col;
        cell.classList.remove("red", "yellow");
        if (board[r][c]) {
            cell.classList.add(board[r][c]);
        }
    });
}

// Check win
function checkWin(row, col) {
    return (
        checkDirection(row, col, 0, 1) ||  // Horizontal
        checkDirection(row, col, 1, 0) ||  // Vertical
        checkDirection(row, col, 1, 1) ||  // Diagonal /
        checkDirection(row, col, 1, -1)    // Diagonal \
    );
}

function checkDirection(row, col, rowDir, colDir) {
    let count = 1;

    count += countDiscs(row, col, rowDir, colDir);
    count += countDiscs(row, col, -rowDir, -colDir);

    return count >= 4;
}

function countDiscs(row, col, rowDir, colDir) {
    let r = row + rowDir;
    let c = col + colDir;
    let count = 0;

    while (
        r >= 0 && r < ROWS &&
        c >= 0 && c < COLS &&
        board[r][c] === currentPlayer
    ) {
        count++;
        r += rowDir;
        c += colDir;
    }
    return count;
}

// Reset game
function resetGame() {
    createBoard();
}

// Start game
createBoard();
