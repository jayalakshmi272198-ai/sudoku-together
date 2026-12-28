
// SUDOKU TOGETHER 💗

// CREATE ROOM
function createRoom() {

    // Generate a 6-digit room code
    const roomCode = Math.floor(
        100000 + Math.random() * 900000
    );

    alert(
        "Your room is created! 🎀\n" +
        "Room Code: " + roomCode
    );

    console.log("Room Code:", roomCode);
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
