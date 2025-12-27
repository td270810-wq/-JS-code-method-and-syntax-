let randomNum = (parseInt(Math.random()*100+1))

const sumbitNum = document.querySelector('#subt');
 const userInput = document.querySelector('#guessField');
 const guessSlot = document.querySelector('.guesses');
 const lastResult = document.querySelector('.lastResult');
 const lowOrHi = document.querySelector('.lowOrHi');
 const startOver = document.querySelector('.resultParas');

 const p = document.createElement('p')

 let prevGuess = [];
 let numofGuess = 1;
 let playGame = true;

 if (playGame) {
    sumbitNum.addEventListener('click', function(e){
        e.preventDefault();
      const guess = parseInt (userInput.value)
      console.log(guess);
      validateGuess(guess)
    })
 }

 function validateGuess(guess) {
     if (isNaN(guess)) {
        alert('please enter a valid number')
     } else if (guess < 1) {
        alert('please enter a valid number')
     } else if (guess > 100){
        alert ('please enter a number less than 100')
     } else {
        prevGuess.push(guess)
        if(numofGuess === 11){
            displayGuess(guess)
            displayMessage(`Game Over. Random number was ${randomNum}`)
            endGame();
        }else {
            displayGuess(guess)
            checkGuess(guess)
        }
     }
     }

 function checkGuess(guess) {
    if (guess === randomNum) {
        displayMessage('you guessed it right')
        endGame();
    }else if (guess < randomNum){
        displayMessage('number is too low')
    }else if (guess > randomNum){
        displayMessage('number is too high')
 }
}

 function displayGuess(guess) {
  userInput.value = '';
  guessSlot.innerHTML += `${guess},  `
  numofGuess++;
  lastResult.innerHTML = `${11- numofGuess}`
 }

 function displayMessage(message) {
    lowOrHi.innerHTML = `<h2>${message}</h2>`
 }
 function endGame() {
    userInput.value = ''
    userInput.setAttribute('disabled', '')
    p.classList.add('button')
    p.innerHTML = `<h2 id="newGame">Start new Game</h2>`;
    startOver.appendChild(p)
    playGame = false
    newGame();
 }

 function newGame() {
   const newGame = document.querySelector('#newGame')
   newGame.addEventListener('click', function (e) {
    randomNum = (parseInt(Math.random()*100+1))
    prevGuess = []
    numofGuess = 1
    guessSlot.innerHTML = ''
    lastResult.innerHTML = `${11- numofGuess}`
    userInput.removeAttribute('disabled')
    startOver.removeChild(p)
    playGame = true
   })
    
 }

