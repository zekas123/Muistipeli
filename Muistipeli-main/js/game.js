import { createBoard } from './board.js';

window.clearBoard = () => {
    const input = document.getElementById('cardCount');
    const cardCount = parseInt(input.value, 10);

    if (isNaN(cardCount) || cardCount <= 0 || cardCount % 2 !== 0) {
        alert("Syötä voimassa oleva parillinen luku!");
        return;
    }

    createBoard(cardCount);
};

document.addEventListener('DOMContentLoaded', () => {
    console.log("Peli valmis. Syötä korttien määrä и нажми кнопку.");
});
