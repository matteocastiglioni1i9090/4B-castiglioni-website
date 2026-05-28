let board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""]
];

let current = "X";
let gameOver = false;

function play(i, j) {

    if (gameOver) return;

    if (board[i][j] !== "") return;

    board[i][j] = current;

    let index = i * 3 + j;

    document.getElementById("board")
        .children[index]
        .innerText = current;

    checkWin();

    if (!gameOver) {

        current = current === "X" ? "O" : "X";

        document.getElementById("turno").innerText =
            "Turno: " + current;
    }
}

function checkWin() {

    let b = board;

    let win =

        (b[0][0] && b[0][0] === b[0][1] && b[0][1] === b[0][2]) ||
        (b[1][0] && b[1][0] === b[1][1] && b[1][1] === b[1][2]) ||
        (b[2][0] && b[2][0] === b[2][1] && b[2][1] === b[2][2]) ||

        (b[0][0] && b[0][0] === b[1][0] && b[1][0] === b[2][0]) ||
        (b[0][1] && b[0][1] === b[1][1] && b[1][1] === b[2][1]) ||
        (b[0][2] && b[0][2] === b[1][2] && b[1][2] === b[2][2]) ||

        (b[0][0] && b[0][0] === b[1][1] && b[1][1] === b[2][2]) ||
        (b[0][2] && b[0][2] === b[1][1] && b[1][1] === b[2][0]);

    if (win) {

        alert(current + " ha vinto!");

        gameOver = true;

        return;
    }

    let draw = true;

    for (let i = 0; i < 3; i++) {

        for (let j = 0; j < 3; j++) {

            if (b[i][j] === "") {
                draw = false;
            }
        }
    }

    if (draw) {

        alert("Pareggio!");

        gameOver = true;
    }
}

function resetGame() {

    board = [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""]
    ];

    current = "X";

    gameOver = false;

    document.getElementById("turno").innerText =
        "Turno: X";

    let buttons = document
        .getElementById("board")
        .children;

    for (let i = 0; i < buttons.length; i++) {

        buttons[i].innerText = "";
    }
}