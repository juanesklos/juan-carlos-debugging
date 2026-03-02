const guessInput = document.getElementById('guess');
const submitButton = document.getElementById('submit');
const resetButton = document.getElementById('reset');
const messages = document.getElementsByClassName('message');
const tooHighMessage = document.getElementById('too-high');
const tooLowMessage = document.getElementById('too-low');
const maxGuessesMessage = document.getElementById('max-guesses');
const numberOfGuessesMessage = document.getElementById('number-of-guesses');
const correctMessage = document.getElementById('correct');

let targetNumber;
let attempts = 0;
const maxNumberOfAttempts = 5;

// Returns a random number from min (inclusive) to max (exclusive)
// Usage:
// > getRandomNumber(1, 50)
// <- 32
// > getRandomNumber(1, 50)
// <- 11
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function checkGuess() {
  // Get value from guess input element
  const guess = parseInt(guessInput.value, 10);

  //Stretch goal: If the guess is not a number, display an error message and return early from the function
  if (isNaN(guess)) {
    alert('Please enter a valid number');
    return;
  }else if (guess < 1 || guess > 100) {
    alert('Please enter a number between 1 and 100');
    return;
  }

  // increment number of attempts
  attempts = attempts + 1;

  //Call function to
  hideAllMessages();

  //Compare the guess to the target number and display appropriate messages
  if (guess === targetNumber) {
    //error 6 : numberOfGuessesMessage should not display
    numberOfGuessesMessage.style.display = '';
    //numberOfGuessesMessage.innerHTML = `You made ${attempts} guesses`;

    correctMessage.style.display = '';

    submitButton.disabled = true;
    guessInput.disabled = true;
  }

  //COnditional else should be tooHighMessage instead of tooLowMessage
  if (guess !== targetNumber) {
    if (guess < targetNumber) {
      tooLowMessage.style.display = '';
    } else {
      //error 4: tooHighMessage instead of tooLowMessage
      tooHighMessage.style.display = '';
    }

    const remainingAttempts = maxNumberOfAttempts - attempts;

    numberOfGuessesMessage.style.display = '';
    //Strecht goal: If there is only one guess remaining, the message should say "1 guess remaining" instead of "1 guesses remaining"
    if(remainingAttempts > 1){
      numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guesses remaining`;
    }else {
      numberOfGuessesMessage.innerHTML = `You guessed ${guess}. <br> ${remainingAttempts} guess remaining`;
    }
    
  }

  //error 2: Conditional If ==== instead of ===
  if (attempts === maxNumberOfAttempts) {
    submitButton.disabled = true;
    guessInput.disabled = true;

    //error 7 : numberOfGuessesMessage should not display
    numberOfGuessesMessage.style.display = '';
    tooLowMessage.style.display = 'none';
    tooHighMessage.style.display = 'none';

  }

  guessInput.value = '';

  resetButton.style.display = '';
}

function hideAllMessages() {
  //error 3: sign < instead of <=
  for (let elementIndex = 0; elementIndex < messages.length; elementIndex++) {
    messages[elementIndex].style.display = 'none';
  }
}
//Error 1: Function word is misspelled as "funtion"
function setup() {
  // Get random number
  targetNumber = getRandomNumber(1, 100);
  console.log(`target number: ${targetNumber}`);

  // Reset number of attempts
  //error 5: attempts instead of maxNumberOfAttempts
  attempts = 0;

  // Enable the input and submit button
  //error 8: disabled instead of disabeld
  submitButton.disabled = false;
  guessInput.disabled = false;

  hideAllMessages();
  resetButton.style.display = 'none';
}

submitButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', setup);

setup();
