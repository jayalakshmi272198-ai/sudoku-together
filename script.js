
// SUDOKU TOGETHER 💗

// SHOW DIFFICULTY OPTIONS

function showDifficulty() {

    document.getElementById(
        "difficulty-section"
    ).style.display = "block";

}


// CREATE ROOM

function createRoom(difficulty) {

    // Generate a six-digit room code

    const roomCode = Math.floor(
        100000 + Math.random() * 900000
    );

    // Display room information

    alert(
        "Your room is created! 🎀\n\n" +
        "Room Code: " + roomCode + "\n" +
        "Difficulty: " + difficulty + "\n\n" +
        "Invite your friend!"
    );

    console.log("Room Code:", roomCode);
    console.log("Difficulty:", difficulty);

}


// JOIN ROOM

function joinRoom() {

    const roomCode = prompt(
        "Enter your friend's room code:"
    );

    if (roomCode && roomCode.trim() !== "") {

        alert(
            "You entered room: " +
            roomCode +
            "\nMultiplayer connection coming soon! 💗"
        );

    } else {

        alert("Please enter a room code!");

    }

}
