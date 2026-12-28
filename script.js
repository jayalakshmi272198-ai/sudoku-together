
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

function generateSudoku() {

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

    // Copy solution into puzzle

    puzzle = solution.map(row => [...row]);

    // Remove 40 numbers

    let removed = 0;

    while (removed < 40) {

        const row = Math.floor(Math.random() * 9);
        const col = Math.floor(Math.random() * 9);

        if (puzzle[row][col] !== 0) {

            puzzle[row][col] = 0;

            removed++;

        }

    }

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

    // Reset variables

    mistakes = 0;
    seconds = 0;
    selectedCell = null;
    gameCompleted = false;

    document.getElementById("mistakes").textContent = mistakes;

    document.getElementById("game-message").textContent =
        "Your Sudoku board is ready! 💗";

    // Generate new puzzle

    generateSudoku();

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

    clearInterval(timerInterval);

    seconds = 0;

    updateTimerDisplay();

    timerInterval = setInterval(function () {

        seconds++;

        updateTimerDisplay();

    }, 1000);

}


// =====================================
// STOP TIMER
// =====================================

function stopTimer() {

    clearInterval(timerInterval);

    timerInterval = null;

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
