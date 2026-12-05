const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart-btn");

let board = ["", "", "", "", "", "", "", "", ""];
let gameOver = false;

const winLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

function getWinner(b) {
  for (let i = 0; i < winLines.length; i++) {
    const a = winLines[i][0];
    const c = winLines[i][1];
    const d = winLines[i][2];
    if (b[a] !== "" && b[a] === b[c] && b[a] === b[d]) {
      return b[a];
    }
  }
  if (!b.includes("")) {
    return "draw";
  }
  return null;
}

function showBoard() {
  for (let i = 0; i < 9; i++) {
    cells[i].textContent = board[i];
    cells[i].disabled = board[i] !== "" || gameOver;
  }
}

function checkEnd() {
  const winner = getWinner(board);
  if (winner === null) return false;

  gameOver = true;
  if (winner === "X") statusText.textContent = "You win!";
  else if (winner === "O") statusText.textContent = "Computer wins!";
  else statusText.textContent = "It's a draw!";
  showBoard();
  return true;
}

// Minimax: the computer imagines every possible future of the game.
// +1 = computer wins, -1 = player wins, 0 = draw
function minimax(b, isComputerTurn) {
  const winner = getWinner(b);
  if (winner === "O") return 1;
  if (winner === "X") return -1;
  if (winner === "draw") return 0;

  if (isComputerTurn) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (b[i] === "") {
        b[i] = "O";
        const score = minimax(b, false);
        b[i] = "";
        best = Math.max(best, score);
      }
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (b[i] === "") {
        b[i] = "X";
        const score = minimax(b, true);
        b[i] = "";
        best = Math.min(best, score);
      }
    }
    return best;
  }
}

// The computer tries every empty square and picks the one with the best score
function computerMove() {
  let bestScore = -Infinity;
  let bestIndex = -1;
  for (let i = 0; i < 9; i++) {
    if (board[i] === "") {
      board[i] = "O";
      const score = minimax(board, false);
      board[i] = "";
      if (score > bestScore) {
        bestScore = score;
        bestIndex = i;
      }
    }
  }
  board[bestIndex] = "O";
}

function playerMove(i) {
  if (board[i] !== "" || gameOver) return;

  board[i] = "X";
  showBoard();
  if (checkEnd()) return;

  computerMove();
  showBoard();
  if (checkEnd()) return;

  statusText.textContent = "Your turn: you are X";
}

for (let i = 0; i < 9; i++) {
  cells[i].addEventListener("click", function () {
    playerMove(i);
  });
}

restartBtn.addEventListener("click", function () {
  board = ["", "", "", "", "", "", "", "", ""];
  gameOver = false;
  statusText.textContent = "Your turn: you are X";
  showBoard();
});