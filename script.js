
// =====================================
// SUDOKU TOGETHER 💗
// =====================================


// =====================================
// GAME VARIABLES
// =====================================

let selectedCell = null;
let puzzle = [];
let solution = [];

let mistakes = 0;
let seconds = 0;
let timerInterval = null;
let gameCompleted = false;

let originalPuzzle = [];
let currentDifficulty = "Easy";
let isPaused = false;
let currentRoomCode = null;
let currentPlayerRole = null;
// =====================================
// SHUFFLE ARRAY
// =====================================

function shuffle(array) {

    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] =
        [result[j], result[i]];

    }

    return result;

}


// =====================================
// GENERATE SHUFFLED INDEXES
// =====================================

function shuffledIndexes() {

    const groups = shuffle([0, 1, 2]);

    return groups.flatMap(group => {

        const offsets = shuffle([0, 1, 2]);

        return offsets.map(offset => group * 3 + offset);

    });

}


// =====================================
// GENERATE SUDOKU
// =====================================


 // =====================================
 // CHECK NUMBER OF SOLUTIONS
 // =====================================

function getCandidates(board, row, col) {

    const candidates = [];

    for (let number = 1; number <= 9; number++) {

        let valid = true;

        for (let i = 0; i < 9; i++) {

            if (board[row][i] === number ||
                board[i][col] === number) {

                valid = false;
                break;

            }

        }

        const boxRow = Math.floor(row / 3) * 3;
        const boxCol = Math.floor(col / 3) * 3;

        for (let r = boxRow; r < boxRow + 3; r++) {

            for (let c = boxCol; c < boxCol + 3; c++) {

                if (board[r][c] === number) {
                    valid = false;
                }

            }

        }

        if (valid) candidates.push(number);

    }

    return candidates;

}


// Count solutions (stop after finding 2)
function countSolutions(board, limit = 2) {

    let bestRow = -1;
    let bestCol = -1;
    let bestCandidates = null;

    // Find the empty cell with fewest candidates
    for (let row = 0; row < 9; row++) {

        for (let col = 0; col < 9; col++) {

            if (board[row][col] === 0) {

                const candidates =
                    getCandidates(board, row, col);

                if (candidates.length === 0) {
                    return 0;
                }

                if (
                    bestCandidates === null ||
                    candidates.length < bestCandidates.length
                ) {

                    bestRow = row;
                    bestCol = col;
                    bestCandidates = candidates;

                }

            }

        }

    }

    // No empty cells means one complete solution
    if (bestRow === -1) {
        return 1;
    }

    let solutions = 0;

    for (const number of bestCandidates) {

        board[bestRow][bestCol] = number;

        solutions += countSolutions(board, limit - solutions);

        board[bestRow][bestCol] = 0;

        if (solutions >= limit) {
            return solutions;
        }

    }

    return solutions;

}


// =====================================
// GENERATE DIFFICULTY-BASED PUZZLE
// =====================================

function generateSudoku(difficulty = "Easy") {

    const numbers = shuffle([1,2,3,4,5,6,7,8,9]);

    const rows = shuffledIndexes();
    const cols = shuffledIndexes();

    // Generate complete solution

    solution = rows.map(row => {

        return cols.map(col => {

            const index =
                (row * 3 + Math.floor(row / 3) + col) % 9;

            return numbers[index];

        });

    });

    // Copy solution

    puzzle = solution.map(row => [...row]);

    // Difficulty settings

    const removalTargets = {
        Easy: 35,
        Medium: 40,
        Hard: 45,
        Extreme: 50
    };

    const target = removalTargets[difficulty] ?? 35;

    // Shuffle all cell positions

    const positions = shuffle(
        Array.from({ length: 81 }, (_, i) => i)
    );

    let removed = 0;

    // Remove numbers only when one solution remains

    for (const position of positions) {

        if (removed >= target) break;

        const row = Math.floor(position / 9);
        const col = position % 9;

        const backup = puzzle[row][col];

        puzzle[row][col] = 0;

        const testBoard = puzzle.map(r => [...r]);

        if (countSolutions(testBoard) === 1) {

            removed++;

        } else {

            puzzle[row][col] = backup;

        }

    }

    console.log(
        difficulty + " puzzle generated. Numbers removed: " + removed
    );

}



// =====================================
// SHOW DIFFICULTY OPTIONS
// =====================================

function showDifficulty() {

    document.getElementById("difficulty-section").style.display =
        "block";

}


// =====================================
// CREATE ROOM
// =====================================

function createRoom(difficulty) {

    document.getElementById("difficulty-section").style.display =
        "none";

    document.getElementById("game-section").style.display =
        "block";

    document.getElementById("game-difficulty").textContent =
        "Difficulty: " + difficulty;
    currentRoomCode = generateRoomCode();

document.getElementById("room-code").textContent =
    currentRoomCode;

document.getElementById("room-info").style.display = "block";

    // Reset variables

    mistakes = 0;
    seconds = 0;
    selectedCell = null;
    gameCompleted = false;

    document.getElementById("mistakes").textContent = mistakes;

    document.getElementById("game-message").textContent =
        "Your Sudoku board is ready! 💗";

    // Generate new puzzle

    generateSudoku(difficulty);
    
  currentDifficulty = difficulty;
originalPuzzle = puzzle.map(row => [...row]);
isPaused = false;
    // Create board

    createGrid();

    displayPuzzle();

    // Start timer

    startTimer();

}


// =====================================
// JOIN ROOM
// =====================================

function joinRoom() {

    const roomCode = prompt(
        "Enter your friend's room code:"
    );

    if (roomCode && roomCode.trim() !== "") {

        alert(
            "You entered room: " +
            roomCode.trim() +
            "\nMultiplayer connection coming soon! 💗"
        );

    } else {

        alert("Please enter a room code!");

    }

}


// =====================================
// CREATE 9 × 9 GRID
// =====================================

function createGrid() {

    const grid = document.getElementById("sudoku-grid");

    grid.innerHTML = "";

    for (let row = 0; row < 9; row++) {

        for (let col = 0; col < 9; col++) {

            const cell = document.createElement("button");

            cell.className = "sudoku-cell";

            cell.type = "button";

            cell.dataset.row = row;
            cell.dataset.col = col;

            cell.addEventListener("click", function () {

                if (gameCompleted) return;

                selectCell(cell);

            });

            grid.appendChild(cell);

        }

    }

}


// =====================================
// SELECT CELL
// =====================================

function selectCell(cell) {

    if (selectedCell) {

        selectedCell.classList.remove("selected");

    }

    selectedCell = cell;

    selectedCell.classList.add("selected");

}


// =====================================
// ENTER NUMBER
// =====================================

function enterNumber(number) {

    if (gameCompleted) return;

    if (!selectedCell) {

        document.getElementById("game-message").textContent =
            "Please select a cell first! 💗";

        return;

    }

    if (selectedCell.classList.contains("given")) {

        document.getElementById("game-message").textContent =
            "You cannot change an original number! 🎀";

        return;

    }

    checkNumber(Number(number));

}


// =====================================
// CHECK NUMBER
// =====================================

function checkNumber(number) {

    if (!selectedCell || gameCompleted) return;

    if (selectedCell.classList.contains("given")) return;

    const row = Number(selectedCell.dataset.row);

    const col = Number(selectedCell.dataset.col);

    if (number === solution[row][col]) {

        selectedCell.textContent = number;

        selectedCell.classList.remove("wrong");

        document.getElementById("game-message").textContent =
            "Correct! Great job! 💗";

        checkWin();

    } else {

        mistakes++;

        document.getElementById("mistakes").textContent =
            mistakes;

        selectedCell.classList.add("wrong");

        document.getElementById("game-message").textContent =
            "Not quite! Try again! 🎀";

    }

}


// =====================================
// ERASE CELL
// =====================================

function eraseCell() {

    if (gameCompleted) return;

    if (!selectedCell) {

        document.getElementById("game-message").textContent =
            "Please select a cell first! 💗";

        return;

    }

    if (selectedCell.classList.contains("given")) {

        document.getElementById("game-message").textContent =
            "You cannot erase an original number! 🎀";

        return;

    }

    selectedCell.textContent = "";

    selectedCell.classList.remove("wrong");

    document.getElementById("game-message").textContent = "";

}


// =====================================
// DISPLAY PUZZLE
// =====================================

function displayPuzzle() {

    const cells = document.querySelectorAll(".sudoku-cell");

    cells.forEach(cell => {

        const row = Number(cell.dataset.row);

        const col = Number(cell.dataset.col);

        const value = puzzle[row][col];

        cell.textContent = value === 0 ? "" : value;

        cell.classList.remove(
            "given",
            "wrong",
            "selected"
        );

        if (value !== 0) {

            cell.classList.add("given");

        }

    });

}


// =====================================
// CHECK WIN
// =====================================

function checkWin() {

    const cells = document.querySelectorAll(".sudoku-cell");

    const completed = Array.from(cells).every(cell => {

        return Number(cell.textContent) ===
            solution[
                Number(cell.dataset.row)
            ][
                Number(cell.dataset.col)
            ];

    });

    if (completed) {

        gameCompleted = true;

        stopTimer();

        document.getElementById("game-message").textContent =
            "Congratulations! Sudoku completed! 🎉💗";

    }

}


// =====================================
// START TIMER
// =====================================

function startTimer() {
    stopTimer();

    if (isPaused || gameCompleted) return;

    timerInterval = setInterval(() => {
        seconds++;
        updateTimerDisplay();
    }, 1000);
}


// =====================================
// UPDATE TIMER DISPLAY
// =====================================

function updateTimerDisplay() {

    const minutes = Math.floor(seconds / 60);

    const remainingSeconds = seconds % 60;

    document.getElementById("timer").textContent =

        String(minutes).padStart(2, "0") + ":" +

        String(remainingSeconds).padStart(2, "0");

}
function newGame() {
    createRoom(currentDifficulty);
}
function restartGame() {
    if (!originalPuzzle.length) return;

    puzzle = originalPuzzle.map(row => [...row]);

    mistakes = 0;
    seconds = 0;
    selectedCell = null;
    gameCompleted = false;
    isPaused = false;

    document.getElementById("mistakes").textContent = mistakes;
    document.getElementById("game-message").textContent = "";

    const pauseButton = document.getElementById("pause-button");
    pauseButton.textContent = "⏸️ Pause";

    displayPuzzle();
    startTimer();
}
function togglePause() {
    if (gameCompleted) return;

    const pauseButton = document.getElementById("pause-button");

    if (isPaused) {
        isPaused = false;
        pauseButton.textContent = "⏸️ Pause";
        startTimer();
    } else {
        isPaused = true;
        stopTimer();
        pauseButton.textContent = "▶️ Resume";
    }
}
function backToHome() {
    stopTimer();

    document.getElementById("game-section").style.display = "none";
    document.getElementById("difficulty-section").style.display = "none";

    document.querySelector(".welcome-card > h2").style.display = "block";
    document.querySelector(".welcome-card > p").style.display = "block";
    document.querySelector(".buttons").style.display = "flex";
    document.querySelector(".puzzle-icon").style.display = "block";
    document.querySelector(".footer-text").style.display = "block";
}
function generateRoomCode() {
    const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";

    for (let i = 0; i < 6; i++) {
        code += characters.charAt(
            Math.floor(Math.random() * characters.length)
        );
    }

    return code;
}

function copyRoomCode() {
    navigator.clipboard.writeText(currentRoomCode)
        .then(() => {
            document.getElementById("game-message").textContent =
                "Room code copied! Share it with your friend 💗";
        })
        .catch(() => {
            document.getElementById("game-message").textContent =
                "Please copy this code manually: " + currentRoomCode;
        });
}

