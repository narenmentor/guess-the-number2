// =========================================================
//  GUESS THE NUMBER — script.js
//  Beginner-friendly JavaScript with detailed comments
// =========================================================

// ----- GAME CONSTANTS -----
const MIN          = 1;    // lowest possible number
const MAX          = 100;  // highest possible number
const MAX_ATTEMPTS = 10;   // maximum allowed guesses

// ----- GAME STATE VARIABLES -----
// These change every time a new game starts or a guess is made.
let secretNumber;    // the number the computer picks
let attemptsLeft;    // how many guesses the player still has
let gameOver;        // true once the player wins or runs out of guesses

// ----- DOM REFERENCES -----
// We grab the HTML elements once and store them in variables
// so we don't have to look them up every time we need them.
const guessInput     = document.getElementById('guessInput');
const guessBtn       = document.getElementById('guessBtn');
const messageEl      = document.getElementById('message');
const historyList    = document.getElementById('historyList');
const attemptsLabel  = document.getElementById('attemptsLabel');
const dotRow         = document.getElementById('dotRow');
const resultOverlay  = document.getElementById('resultOverlay');
const resultIcon     = document.getElementById('resultIcon');
const resultTitle    = document.getElementById('resultTitle');
const resultBody     = document.getElementById('resultBody');


// =========================================================
//  initGame()
//  Sets up (or resets) everything for a fresh game.
// =========================================================
function initGame() {
  // Math.random() gives a decimal between 0 and 1.
  // Multiply by MAX, floor it to drop the decimal,
  // then add MIN so the range is MIN–MAX inclusive.
  secretNumber  = Math.floor(Math.random() * MAX) + MIN;
  attemptsLeft  = MAX_ATTEMPTS;
  gameOver      = false;

  // Clear any previous feedback and history
  messageEl.textContent = '';
  messageEl.className   = 'message';
  historyList.innerHTML = '';
  guessInput.value      = '';

  // Re-enable the input and button (they get disabled on game over)
  guessInput.disabled = false;
  guessBtn.disabled   = false;
  guessInput.focus();

  // Hide the win/lose overlay
  resultOverlay.classList.add('hidden');

  // Build the row of attempt dots
  buildDots();

  // Update the "X attempts left" label
  updateAttemptsLabel();

  // --- FOR DEBUGGING: uncomment the line below to reveal the answer ---
  // console.log('Secret number:', secretNumber);
}


// =========================================================
//  buildDots()
//  Creates 10 small dot elements in the HTML.
//  They start empty and turn yellow as guesses are used.
// =========================================================
function buildDots() {
  dotRow.innerHTML = ''; // clear any old dots first

  for (let i = 0; i < MAX_ATTEMPTS; i++) {
    const dot = document.createElement('div'); // create a <div>
    dot.classList.add('dot');                  // give it the "dot" CSS class
    dot.id = `dot-${i}`;                       // unique id: dot-0, dot-1 …
    dotRow.appendChild(dot);                   // add it to the page
  }
}


// =========================================================
//  markDotUsed()
//  Turns the next dot yellow (or red if it's the last one).
// =========================================================
function markDotUsed() {
  // Which dot should we fill? The one that matches how many
  // attempts have already been used.
  const usedIndex = MAX_ATTEMPTS - attemptsLeft; // e.g. 10-8 = dot index 2
  const dot = document.getElementById(`dot-${usedIndex}`);
  if (dot) {
    dot.classList.add('used');

    // If this is the last attempt AND the game isn't over yet,
    // colour the dot red to warn the player.
    if (attemptsLeft === 1 && !gameOver) {
      dot.classList.add('danger');
    }
  }
}


// =========================================================
//  updateAttemptsLabel()
//  Updates the "X attempts left" text next to the dots.
// =========================================================
function updateAttemptsLabel() {
  // "attempt" vs "attempts" — proper grammar
  const word = attemptsLeft === 1 ? 'attempt' : 'attempts';
  attemptsLabel.textContent = `${attemptsLeft} ${word} left`;
}


// =========================================================
//  showMessage(text, type)
//  Displays a feedback message below the input.
//  type: 'too-high' | 'too-low' | 'correct' | 'error'
// =========================================================
function showMessage(text, type) {
  messageEl.textContent = text;
  messageEl.className   = `message ${type}`; // CSS class controls colour
}


// =========================================================
//  addToHistory(guess, hint)
//  Adds a row to the guess history list.
//  hint: 'high' | 'low' | 'exact'
// =========================================================
function addToHistory(guess, hint) {
  const li = document.createElement('li');

  // Left side: which attempt number and the guessed value
  const attemptNum = MAX_ATTEMPTS - attemptsLeft; // e.g. guess #3
  li.innerHTML = `
    <span>#${attemptNum} &nbsp;→&nbsp; <strong>${guess}</strong></span>
    <span class="hint ${hint}">${hintLabel(hint)}</span>
  `;

  // Prepend so the most recent guess appears at the top
  historyList.prepend(li);
}


// =========================================================
//  hintLabel(hint)
//  Returns the display text for a history row's hint tag.
// =========================================================
function hintLabel(hint) {
  if (hint === 'high')  return '▲ Too High';
  if (hint === 'low')   return '▼ Too Low';
  if (hint === 'exact') return '✓ Correct';
}


// =========================================================
//  handleGuess()
//  Called when the player clicks GO (or presses Enter).
//  This is the core game logic.
// =========================================================
function handleGuess() {
  // Don't do anything if the game has already ended
  if (gameOver) return;

  // Read what the player typed and convert it to a number
  const rawValue = guessInput.value.trim();
  const guess    = parseInt(rawValue, 10);

  // --- INPUT VALIDATION ---

  // Check if the field is empty
  if (rawValue === '') {
    showMessage('Please enter a number first!', 'error');
    guessInput.focus();
    return; // stop here — don't process an empty guess
  }

  // Check if it's actually a number (parseInt returns NaN for letters)
  if (isNaN(guess)) {
    showMessage('That\'s not a valid number. Try again!', 'error');
    guessInput.value = '';
    guessInput.focus();
    return;
  }

  // Check if the number is in the allowed range
  if (guess < MIN || guess > MAX) {
    showMessage(`Out of range! Please guess between ${MIN} and ${MAX}.`, 'error');
    guessInput.value = '';
    guessInput.focus();
    return;
  }

  // --- A VALID GUESS WAS MADE ---

  // Use up one attempt
  attemptsLeft--;

  // Fill in the next dot
  markDotUsed();

  // Update the attempts label
  updateAttemptsLabel();

  // Clear the input for the next guess
  guessInput.value = '';

  // --- CHECK THE GUESS ---

  if (guess === secretNumber) {
    // 🎉 CORRECT GUESS
    gameOver = true;
    addToHistory(guess, 'exact');
    showMessage(`🎉 Correct! The number was ${secretNumber}.`, 'correct');
    endGame(true);  // true = player won

  } else if (guess > secretNumber) {
    // Guess is TOO HIGH
    showMessage(`▲ Too high! Try a lower number.`, 'too-high');
    addToHistory(guess, 'high');

    // Check if the player has used all their attempts
    if (attemptsLeft === 0) {
      gameOver = true;
      endGame(false); // false = player lost
    }

  } else {
    // Guess is TOO LOW
    showMessage(`▼ Too low! Try a higher number.`, 'too-low');
    addToHistory(guess, 'low');

    // Check if the player has used all their attempts
    if (attemptsLeft === 0) {
      gameOver = true;
      endGame(false);
    }
  }

  // Keep focus on the input so the player can type again immediately
  if (!gameOver) guessInput.focus();
}


// =========================================================
//  endGame(playerWon)
//  Shows the win or lose overlay with a summary message.
// =========================================================
function endGame(playerWon) {
  // Disable input so no more guesses can be submitted
  guessInput.disabled = true;
  guessBtn.disabled   = true;

  const usedAttempts = MAX_ATTEMPTS - attemptsLeft;

  if (playerWon) {
    resultIcon.textContent  = '🏆';
    resultTitle.textContent = 'You Got It!';
    resultBody.textContent  =
      `The number was ${secretNumber}. You found it in ${usedAttempts} ${usedAttempts === 1 ? 'guess' : 'guesses'}. Nice work!`;
  } else {
    resultIcon.textContent  = '💀';
    resultTitle.textContent = 'Game Over';
    resultBody.textContent  =
      `You've used all ${MAX_ATTEMPTS} attempts. The secret number was ${secretNumber}. Better luck next time!`;
  }

  // Show the overlay (removing 'hidden' triggers a CSS opacity transition)
  resultOverlay.classList.remove('hidden');
}


// =========================================================
//  restartGame()
//  Called by the "Play Again" button — simply re-runs initGame.
// =========================================================
function restartGame() {
  initGame();
}


// =========================================================
//  KEYBOARD SUPPORT
//  Allow the player to press Enter instead of clicking GO.
// =========================================================
guessInput.addEventListener('keydown', function (event) {
  // event.key is the name of the key pressed
  if (event.key === 'Enter') {
    handleGuess();
  }
});


// =========================================================
//  START THE GAME when the page first loads
// =========================================================
initGame();
