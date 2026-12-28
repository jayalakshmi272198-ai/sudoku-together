
// =====================================
// SUDOKU TOGETHER 💗
// =====================================


// =====================================
// SUDOKU PUZZLE DATA
// =====================================

const easyPuzzle = [
    [5, 3, 0, 0, 7, 0, 0, 0, 0],
    [6, 0, 0, 1, 9, 5, 0, 0, 0],
    [0, 9, 8, 0, 0, 0, 0, 6, 0],
    [8, 0, 0, 0, 6, 0, 0, 0, 3],
    [4, 0, 0, 8, 0, 3, 0, 0, 1],
    [7, 0, 0, 0, 2, 0, 0, 0, 6],
    [0, 6, 0, 0, 0, 0, 2, 8, 0],
    [0, 0, 0, 4, 1, 9, 0, 0, 5],
    [0, 0, 0, 0, 8, 0, 0, 7, 9]
];

const easySolution = [
    [5, 3, 4, 6, 7, 8, 9, 1, 2],
    [6, 7, 2, 1, 9, 5, 3, 4, 8],
    [1, 9, 8, 3, 4, 2, 5, 6, 7],
    [8, 5, 9, 7, 6, 1, 4, 2, 3],
    [4, 2, 6, 8, 5, 3, 7, 9, 1],
    [7, 1, 3, 9, 2, 4, 8, 5, 6],
    [9, 6, 1, 5, 3, 7, 2, 8, 4],
    [2, 8, 7, 4, 1, 9, 6, 3, 5],
    [3, 4, 5, 2, 8, 6, 1, 7, 9]
];


// =====================================
// GAME VARIABLES
// =====================================

let selectedCell = null;
let puzzle = [];
let solution = easySolution;

let mistakes = 0;
let seconds = 0;
let timerInterval = null;


// =====================================
// SHOW DIFFICULTY OPTIONS
// =====================================

function showDifficulty() {

    document.getElementById("difficulty-section").style.display = "block";

}


// =====================================
// CREATE ROOM
// =====================================

function createRoom(difficulty) {

    document.getElementById("difficulty-section").style.display = "none";

    document.getElementById("game-section").style.display = "block";

    document.getElementById("game-difficulty").textContent =
        "Difficulty: " + difficulty;

    // Reset game variables
    mistakes = 0;
    seconds = 0;
    selectedCell = null;

    document.getElementById("mistakes").textContent = mistakes;

    document.getElementById("game-message").textContent =
        "Your Sudoku board is ready! 💗";

    // Select puzzle
    solution = easySolution;

    // Create and display board
    createGrid();
    displayPuzzle();

    // Start timer
    startTimer();

}


// =====================================
// JOIN ROOM
// =====================================

function joinRoom() {

    const roomCode = prompt("Enter your friend's room code:");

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
// CREATE 9 × 9 SUDOKU GRID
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

    if (!selectedCell) return;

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

        document.getElementById("mistakes").textContent = mistakes;

        selectedCell.classList.add("wrong");

        document.getElementById("game-message").textContent =
            "Not quite! Try again! 🎀";

    }

}


// =====================================
// ERASE CELL
// =====================================

function eraseCell() {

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

    puzzle = easyPuzzle.map(row => [...row]);

    const cells = document.querySelectorAll(".sudoku-cell");

    cells.forEach(cell => {

        const row = Number(cell.dataset.row);
        const col = Number(cell.dataset.col);

        const value = puzzle[row][col];

        cell.textContent = value === 0 ? "" : value;

        cell.classList.remove("given", "wrong", "selected");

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

    let completed = true;

    cells.forEach(cell => {

        if (cell.textContent === "") {

            completed = false;

        }

    });

    if (completed) {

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
