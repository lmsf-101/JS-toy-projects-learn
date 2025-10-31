// NUMBER GUESSING GAME

const MIN_NUMBER = 0;
const MAX_NUMBER = 100;

const ANSWER = Math.floor(Math.random() * (MAX_NUMBER - MIN_NUMBER + 1)) + MIN_NUMBER;

console.log(ANSWER)

let attempts = 0;
let guess;
let running = true;

while (running) {
    // Accepting user input:
    guess = window.prompt(`Guess a number between ${MIN_NUMBER} and ${MAX_NUMBER}:`);
    guess = Number(guess);
    console.log(guess, typeof guess);

    running = false;
}