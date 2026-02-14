const cells = document.querySelectorAll('.cell');
const board = document.getElementById('board');
const turnInfo = document.getElementById('turnInfo');
const resetBtn = document.getElementById('resetBtn');

let currentPlayer = 'X';
let boardState = ['', '', '', '', '', '', '', '', ''];
let gameOver = false;

const winningCombinations = [
    [0,1,2], [3,4,5], [6,7,8], // rows
    [0,3,6], [1,4,7], [2,5,8], // columns
    [0,4,8], [2,4,6]           // diagonals
];

// Function to check winner
function checkWinner() {
    for (let combo of winningCombinations) {
        const [a, b, c] = combo;
        if (boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {
            turnInfo.textContent = `Player ${currentPlayer} Wins!`;
            gameOver = true;
            highlightWinner(combo);
            return;
        }
    }

    if (!boardState.includes('')) {
        turnInfo.textContent = "It's a Draw!";
        gameOver = true;
    }
}

// Highlight winning cells
function highlightWinner(combo) {
    combo.forEach(index => {
        cells[index].style.background = '#ffdbdb';
        cells[index].style.color = '#ff3b2e';
        cells[index].style.fontWeight = 'bold';
    });
}

// Handle cell click
cells.forEach(cell => {
    cell.addEventListener('click', () => {
        const index = cell.getAttribute('data-index');

        if (boardState[index] === '' && !gameOver) {
            boardState[index] = currentPlayer;
            cell.textContent = currentPlayer;
            checkWinner();
            if (!gameOver) {
                currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
                turnInfo.textContent = `Player ${currentPlayer}'s turn`;
            }
        }
    });
});

// Reset game
resetBtn.addEventListener('click', () => {
    boardState = ['', '', '', '', '', '', '', '', ''];
    cells.forEach(cell => {
        cell.textContent = '';
        cell.style.background = '#fff';
        cell.style.color = '#000';
        cell.style.fontWeight = 'normal';
    });
    currentPlayer = 'X';
    gameOver = false;
    turnInfo.textContent = `Player ${currentPlayer}'s turn`;
});
