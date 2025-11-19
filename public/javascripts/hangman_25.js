const wordList = [
   {
     word: "Global",
     hint: "Module-wide variable."
   },
 ];
 
 const hangmanImage = document.querySelector(".hangman-box img");
 const wordDisplay = document.querySelector(".word-display");
 const guessesText = document.querySelector(".guesses-text b");
 const keyboardDiv = document.querySelector(".keyboard");
 const gameModal = document.querySelector(".game-modal");
 
 let currentWord, correctLetters = [], wrongGuessCount = 0;
 const maxGuesses = 6;
 
 const getRandomWord = () => {
    // Selecting a random word and hint from the wordList
    const { word, hint } = wordList[Math.floor(Math.random() * wordList.length)];
    currentWord = word;
    console.log(word);
    document.querySelector(".hint-text b").innerText = hint;
 
    // Clear previous word display
    wordDisplay.innerHTML = '';
 
    // Create li elements for each letter and append to wordDisplay
    word.split("").forEach(() => {
      const letterEl = document.createElement("li");
      letterEl.className = "letter";
      wordDisplay.appendChild(letterEl);
    });
 }
 
 const gameOver = (isVictory) => {
    setTimeout(() => {
      const modalText = isVictory ? `You found the word:` : `The correct word was:`;
      gameModal.querySelector("img").src = `/images/${isVictory ? 'victory' : 'lost'}.gif`;
      gameModal.querySelector("h4").innerText = `${isVictory ? 'Congrats' : 'Game Over!'}`;
      gameModal.querySelector("p").innerHTML = `${modalText} <b>${currentWord}</b>`;
      gameModal.classList.add("show");
    }, 300);
 }
 
 const initGame = (button, clickedLetter) => {
    const lowerCaseWord = currentWord.toLowerCase();
    const lowerCaseLetter = clickedLetter.toLowerCase();
 
    if(lowerCaseWord.includes(lowerCaseLetter)) {
      [...currentWord].forEach((letter, index) => {
        if(letter.toLowerCase() === lowerCaseLetter) {
          correctLetters.push(letter);
          wordDisplay.querySelectorAll("li")[index].innerText = letter;
          wordDisplay.querySelectorAll("li")[index].classList.add("guessed");
        }
      });
    } else {
      wrongGuessCount++;
      hangmanImage.src = `/images/hangman-${wrongGuessCount}.png`
    }
 
    button.disabled = true;
    guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;
 
    if(wrongGuessCount === maxGuesses) return gameOver(false);
    if(correctLetters.length === currentWord.length) return gameOver(true);
 };
 
 // Creating keyboard buttons
 for (let i = 97; i <= 122; i++) {
    const button = document.createElement("button");
    button.innerText = String.fromCharCode(i);
    keyboardDiv.appendChild(button);
    button.addEventListener("click", e => initGame(e.target, String.fromCharCode(i)));
 }

 // Add event listener to the play again button
document.querySelector(".play-again").addEventListener("click", () => {
  window.location.href = '/flip_card'; // Redirect to the flip_card page
});

 
 getRandomWord();
