import { createCardElement, flipCard } from './card.js';


const time = 0 

const allCards = [
    '🍎', '🍐', '🍒', '🍉', '🍇', '🍓', '🍌', '🍍', '🥝', '🥥', '🍑', '🍈', '🍋', '🍊', '🍏', '🍅'
];
const gameBoard = document.getElementById('game-board');
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let currentCardCount = 0;
let matchedPairs = 0;
let num1 = 0; 

// from timer 
let timerId = null; 
let seconds = 0; 
let minuts = 0;
let hours = 0;



function shuffle(array) {
    array.sort(() => Math.random() - 0.5);
}

export function createBoard(cardCount) {
    if (cardCount) currentCardCount = cardCount; 
    
    num1 = 0; 
    updatenum1Display();
    
    gameBoard.innerHTML = ''; 
    matchedPairs = 0; 
    resetBoard();

    const selectedCards = allCards.slice(0, currentCardCount / 2);
    const cards = [...selectedCards, ...selectedCards];
    shuffle(cards);
    cards.forEach(card => {
        const cardElement = createCardElement(card);
        cardElement.addEventListener('click', () => handleCardFlip(cardElement));
        gameBoard.appendChild(cardElement);
    });
    resetTimer();
    startTimer();
    
}

function handleCardFlip(cardElement) {
    if (lockBoard || cardElement.classList.contains('flipped')) return;
    if (cardElement === firstCard) return;

    cardElement.classList.add('flipped');
    cardElement.textContent = cardElement.dataset.card;

    if (!firstCard) {
        firstCard = cardElement;
    } else {
        secondCard = cardElement;
        lockBoard = true;
        checkForMatch();
    }
}

function checkForMatch() {
    num1++; 
    updatenum1Display(); 

    let isMatch = firstCard.dataset.card === secondCard.dataset.card;
    isMatch ? disableCards() : unflipCards();
}

function disableCards() {

    firstCard.removeEventListener('click', handleCardFlip); 
    secondCard.removeEventListener('click', handleCardFlip);
    
    matchedPairs++;
    const totalPairs = document.querySelectorAll('.card').length / 2;
    
    if (matchedPairs === totalPairs) {
        clearInterval(timerId);
        setTimeout(() => {
            alert(`Onneksi olkoon! Voitit pelin! Yritykset: ${num1}`);
        }, 500);
    }
    resetBoard();
}

function unflipCards() {
    lockBoard = true;
    setTimeout(() => {
        firstCard.classList.remove('flipped');
        secondCard.classList.remove('flipped');
        firstCard.textContent = '';
        secondCard.textContent = '';
        resetBoard();
    }, 1500);
}

function resetBoard() {
    [firstCard, secondCard, lockBoard] = [null, null, false];

}

function updatenum1Display() {
    const display = document.getElementById('attempts-count');
    if (display) display.textContent = num1;
}



function startTimer() {
    const timeSec = document.getElementById('second');
    const timMin = document.getElementById('min');
    const timHours = document.getElementById('hours');


    timerId = setInterval(() => {
        seconds += 1; 
        
        if (seconds >= 60) {
            seconds = 0;
            minuts += 1;
        }

        if (minuts >= 60) {
            minuts = 0;
            hours += 1;
        }
        
        timeSec.textContent = seconds;
        timMin.textContent = minuts;
        timHours.textContent = hours;
    }, 1000);
}

function resetTimer() {
    clearInterval(timerId); 
    timerId = null;
    

    seconds = 0;
    minuts = 0;
    hours = 0; 


    document.getElementById('second').textContent = seconds;
    document.getElementById('min').textContent = minuts;
    document.getElementById('hours').textContent = hours;
}



function clearBoard() {
    
    createBoard(currentCardCount);
}

window.clearBoard = clearBoard;

