// 1. Gameboard Module (Data)
const gameBoard = (function() {
    let board = ["", "", "", "", "", "", "", "", ""];

    const getBoard = () => board;

    const setField = (index, marker) => {
        if (index >= 0 && index < board.length) {
            board[index] = marker;
        }
    };

    const reset = () => {
        for (let i = 0; i < board.length; i++) {
            board[i] = "";
        }
    };

    return { getBoard, setField, reset };
})();

const createPlayer = (name, marker) => {
    return { name, marker };
};

const gameController = (function() {
    const playerOne = createPlayer("Player 1", "X");
    const playerTwo = createPlayer("Player 2", "O");
    let activePlayer = playerOne;
    let isGameOver = false;

    const switchPlayer = () => {
        activePlayer = activePlayer === playerOne ? playerTwo : playerOne;
    };

    const checkWinner = () => {
        const board = gameBoard.getBoard();
        const winConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        for (let condition of winConditions) {
            const [a, b, c] = condition;
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return board[a];
            }
        }
        return board.includes("") ? null : "draw";
    };

    const playRound = (index) => {
        if (isGameOver || gameBoard.getBoard()[index] !== "") return;

        gameBoard.setField(index, activePlayer.marker);
        
        const result = checkWinner();
        if (result) {
            isGameOver = true;
            displayController.setMessage(result === "draw" ? "It's a Tie!" : `${activePlayer.name} Wins!`);
        } else {
            switchPlayer();
            displayController.setMessage(`${activePlayer.name}'s Turn (${activePlayer.marker})`);
        }
    };

    const restartGame = () => {
        gameBoard.reset();
        activePlayer = playerOne;
        isGameOver = false;
        displayController.setMessage(`${activePlayer.name}'s Turn (${activePlayer.marker})`);
    };

    return { playRound, restartGame };
})();

const displayController = (function() {
    const boardElement = document.getElementById("gameboard");
    const statusText = document.getElementById("status-text");
    const restartBtn = document.getElementById("restart-btn");

    const render = () => {
        boardElement.innerHTML = ""; // Clear current view
        gameBoard.getBoard().forEach((marker, index) => {
            const square = document.createElement("div");
            square.classList.add("square");
            square.textContent = marker;
            square.addEventListener("click", () => {
                gameController.playRound(index);
                render();
            });
            boardElement.appendChild(square);
        });
    };

    const setMessage = (msg) => {
        statusText.textContent = msg;
    };

    restartBtn.addEventListener("click", () => {
        gameController.restartGame();
        render();
    });

    render();
    return { setMessage };
})();