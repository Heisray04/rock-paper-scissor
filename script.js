// ROCK, PAPER, SCISSOR


// Start button, text container, and image
const imgSection = document.querySelector('.image');
const begin = document.querySelector('.begin');
const startBtn = document.getElementById('start-game-btn');

// Game Menu
const optionsMenu = document.querySelector('.options-menu');
const seeRules = document.getElementById('see-rules');
const toggle = document.querySelector('.material-symbols-outlined.toggle');
const closeRulesBtn = document.getElementById('close-btn');
const rules = document.querySelector('.rules');
const onOffText = document.getElementById('on-off');
const menuBackground = document.getElementById('menu-background');

// Player and computer scoreboard, and Round display
const scoreBoard = document.querySelector('.score-board');
const player = document.getElementById('player-score');
const computer = document.getElementById('computer-score');
const displayRound = document.querySelector('.display-round');
const roundNumber = document.getElementById('round-number');

// Game buttons container
const buttonSection = document.querySelector('.button-section');
const gameBtns = document.querySelectorAll('.button-section .btn');

// Buttons for end of game
const gameEnd = document.querySelector('.last-section');
const tryAgainBtn = document.getElementById('try-again');
const restartBtn = document.getElementById('restart');

// Feedback text: Round result...
const feedback = document.querySelector('.feedback');
const result = document.getElementById('result');
const winnerMsg = document.getElementById('winner-msg');


let computerScore = 0;
let playerScore = 0;
let round = 1;
const audio1 = new Audio('sounds/game-beginning.mp3');
const audio2 = new Audio();
const options = 'Rock Paper Scissor '.repeat(3).trimEnd().split(' ');

audio1.play();
audio1.loop = true;
begin.style.marginTop = 'auto';
[scoreBoard, buttonSection, feedback, gameEnd].forEach(section => section.style.display = 'none');

startBtn.addEventListener('click', () => {
    setTimeout(() => {
        optionsMenu.style.display = 'block';
        [begin, tryAgainBtn, restartBtn, imgSection].forEach(elem => elem.style.display = 'none');
        [scoreBoard, buttonSection].forEach(section => section.style.display = 'flex');
        [feedback, gameEnd].forEach(section => section.style.display = 'block');
        audio2.src = 'sounds/game-start.mp3';
        audio2.play();
        audio1.src = 'sounds/background-music.mp3';
        audio1.play();
        audio1.loop = true;
        displayRound.style.display = 'block';
    }, 300);
});

seeRules.addEventListener('click', () => {
    setTimeout(() => {
        rules.style.display = 'flex';
        audio2.src = 'sounds/click-button.mp3';
        audio2.play();
    }, 200);
});

closeRulesBtn.addEventListener('click', () => {
    setTimeout(() => {
        rules.style.display = 'none';
        optionsMenu.open = false;
        audio2.src = 'sounds/click-button.mp3';
        audio2.play();
    }, 200);
});

optionsMenu.querySelector('summary').addEventListener('click', () => {
    if (!optionsMenu.open) {
        menuBackground.classList.add('menu-background');
    } else {
        menuBackground.classList.remove('menu-background');
    }
});

toggle.addEventListener('click', () => {
    if (toggle.textContent === 'toggle_on') {
        onOffText.textContent = 'Off';
        toggle.textContent = 'toggle_off';
        toggle.style.color = 'rgb(56, 55, 55)';
        audio1.muted = true;
        audio2.muted = true;
        audio1.pause();
        audio2.pause();
    } else {
        onOffText.textContent = 'On';
        toggle.textContent = 'toggle_on';
        toggle.style.color = 'rgb(1, 61, 9)';
        audio1.currentTime = 0;
        audio1.muted = false;
        audio2.muted = false;
        audio1.play();
    }
});

const generateComputerScore = () => options[Math.floor(Math.random() * options.length)];

function givePoints(playerPick) {
    restartBtn.style.display = 'inline-block';
    const computerPick = generateComputerScore();
    if (playerPick === 'Rock' && computerPick === 'Scissor' || 
        playerPick === 'Scissor' && computerPick === 'Paper' ||
        playerPick === 'Paper' && computerPick === 'Rock') {
        playerScore++;
        player.textContent = playerScore;
        result.textContent = `${playerPick} beats ${computerPick}! Player wins round ${round}.`;
        audio2.src = 'sounds/win-round.mp3';
        audio2.play();
    } else if (playerPick === computerPick) {
        result.textContent = `It's a tie! Both picked ${playerPick}`;
        audio2.src = 'sounds/tie.mp3';
        audio2.play();
    } else {
        computerScore++;
        computer.textContent = computerScore;
        result.textContent = `${computerPick} beats ${playerPick}! Computer wins round ${round}.`;
        audio2.src = 'sounds/lose-round.mp3';
        audio2.play();
    }
    if (playerScore === 3 || computerScore === 3) {
        tryAgainBtn.style.display = 'inline-block';
        winnerMsg.textContent = playerScore === 3 ? 'Player Wins!' : 'Computer Wins!';
        audio2.src = playerScore === 3 ? 'sounds/win-game.mp3' : 'sounds/lose-game.mp3';
        audio2.play();
        audio1.pause();
        audio1.currentTime = 0;
        displayRound.style.display = 'none';
        optionsMenu.style.display = 'none';
        setInterval(() => {
            audio1.play();
        }, 7000);
        [...gameBtns, restartBtn].forEach(btn => btn.style.display = 'none');
    }
    round++;
    roundNumber.textContent = round;
}

function resetOutput() {
    player.textContent = 0;
    computer.textContent = 0;
    result.textContent = '';
    winnerMsg.textContent = '';
    optionsMenu.style.display = 'block';
    displayRound.style.display = 'block';
}

function resetScores() {
    playerScore = 0;
    computerScore = 0;
    round = 1;
}

function resetGame() {
    resetOutput();
    resetScores();
    restartBtn.style.display = 'none';
    roundNumber.textContent = round;
    audio2.play();
}

gameBtns.forEach(btn => btn.addEventListener('click', () => givePoints(btn.textContent)));

restartBtn.addEventListener('click', () => {
    setTimeout(() => {
        audio2.src = 'sounds/game-start.mp3';
        resetGame();
    }, 200);
});

tryAgainBtn.addEventListener('click', () => {
    setTimeout(() => {
        gameBtns.forEach(btn => btn.style.display = 'inline-block');
        tryAgainBtn.style.display = 'none';
        audio2.src = 'sounds/click-button.mp3';
        resetGame();
    });
}, 200);