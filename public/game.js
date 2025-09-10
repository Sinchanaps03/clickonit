const gameArea = document.getElementById('game-area');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');
const gameOverDisplay = document.getElementById('game-over');

let score = 0;
let timeLeft = 30.0; // time in seconds (float for 0.1s updates)
let spawnInterval = 1500; // initial spawn rate in milliseconds
let gameInterval;
let timerInterval;
let isGameOver = false;

// Get random position inside game area
function getRandomPosition() {
  const x = Math.random() * (gameArea.clientWidth - 60);
  const y = Math.random() * (gameArea.clientHeight - 60);
  return { x, y };
}

// Play click sound (optional)
function playClickSound() {
  const audio = new Audio('https://freesound.org/data/previews/256/256113_3263906-lq.mp3');
  audio.volume = 0.1;
  audio.play();
}

// Show game over message
function showGameOver() {
  gameOverDisplay.textContent = `Game Over! Final Score: ${score}`;
  gameOverDisplay.style.display = 'block';
}

// Spawn a circle (planet)
function spawnCircle() {
  if (isGameOver) return;

  const circle = document.createElement('div');
  circle.classList.add('circle');

  // Set random position
  const { x, y } = getRandomPosition();
  circle.style.left = `${x}px`;
  circle.style.top = `${y}px`;

  gameArea.appendChild(circle);

  // Animate shrinking & fading if not clicked after 1.5 seconds
  setTimeout(() => {
    circle.style.transition = 'transform 0.01s ease, opacity 0.10s ease';
    circle.style.transform = 'scale(0)';
    circle.style.opacity = '0';
  }, 1500);

  // Remove circle & apply penalty if not clicked
  const timeoutId = setTimeout(() => {
    if (gameArea.contains(circle)) {
      circle.remove();
      score = Math.max(score - 1, 0); // lose 1 point if missed
      scoreDisplay.textContent = score;
    }
  }, 2700);

  // Handle click event
  circle.addEventListener('click', () => {
    clearTimeout(timeoutId);
    score++;
    scoreDisplay.textContent = score;

    playClickSound();

    // Pop effect on click
    circle.style.transition = 'transform 0.01s ease, opacity 0.3s ease';
    circle.style.transform = 'scale(0.08)';
    circle.style.opacity = '0';
    setTimeout(() => circle.remove(), 300);

    // Speed up spawn interval every 5 points, min 400ms
    if (score % 5 === 0 && spawnInterval > 400) {
      clearInterval(gameInterval);
      spawnInterval -= 100;
      gameInterval = setInterval(spawnCircle, spawnInterval);
    }
  });
}

// Start the countdown timer with 0.1s updates
function startTimer() {
  timerDisplay.textContent = `Time: ${timeLeft.toFixed(1)}s`;

  timerInterval = setInterval(() => {
    timeLeft -= 0.1;

    if (timeLeft <= 0) {
      timeLeft = 0;
      clearInterval(timerInterval);
      clearInterval(gameInterval);
      isGameOver = true;
      showGameOver();
    }

    timerDisplay.textContent = `Time: ${timeLeft.toFixed(1)}s`;
  }, 100);
}

// Initialize and start the game
function initGame() {
  score = 0;
  timeLeft = 30.0;
  spawnInterval = 1500;
  isGameOver = false;
  scoreDisplay.textContent = score;
  gameOverDisplay.style.display = 'none';

  // Start spawning circles repeatedly
  gameInterval = setInterval(spawnCircle, spawnInterval);

  // Start the timer countdown
  startTimer();
}

// Start game on page load
window.onload = initGame;
