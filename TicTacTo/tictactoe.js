const cells = document.querySelectorAll('.cell');
const status = document.getElementById('status');
const restartBtn = document.getElementById('restart');
const scoreX = document.getElementById('scoreX');
const scoreO = document.getElementById('scoreO');
const scoreTie = document.getElementById('scoreTie');

const WINS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
  [0, 4, 8], [2, 4, 6]             // diagonals
];

let board = Array(9).fill('');
let currentPlayer = 'X';
let gameOver = false;
let scores = { X: 0, O: 0, Tie: 0 };

function checkWinner() {
  for (const [a, b, c] of WINS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] };
    }
  }
  if (board.every(cell => cell !== '')) return { winner: 'Tie', line: [] };
  return null;
}

function handleClick(e) {
  const idx = e.target.dataset.index;
  if (gameOver || board[idx]) return;

  board[idx] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add('taken', currentPlayer.toLowerCase());

  const result = checkWinner();
  if (result) {
    gameOver = true;
    if (result.winner === 'Tie') {
      status.textContent = "It's a tie!";
      scores.Tie++;
      scoreTie.textContent = scores.Tie;
    } else {
      status.textContent = `Player ${result.winner} wins!`;
      scores[result.winner]++;
      if (result.winner === 'X') scoreX.textContent = scores.X;
      else scoreO.textContent = scores.O;
      result.line.forEach(i => cells[i].classList.add('win'));
    }
  } else {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    status.textContent = `Player ${currentPlayer}'s turn`;
  }
}

function restart() {
  board = Array(9).fill('');
  currentPlayer = 'X';
  gameOver = false;
  status.textContent = "Player X's turn";
  cells.forEach(cell => {
    cell.textContent = '';
    cell.className = 'cell';
  });
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
restartBtn.addEventListener('click', restart);
