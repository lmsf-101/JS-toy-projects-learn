// NUMBER GUESSING GAME

const MIN_NUMBER = 0;
const MAX_NUMBER = 100;
const TOTAL_ATTEMPTS = 10;

const ANSWER = Math.floor(Math.random() * (MAX_NUMBER - MIN_NUMBER + 1)) + MIN_NUMBER;

console.log(ANSWER)

let attempts = 1;
let guess;
let running = true;

while (running) {

    if (attempts > TOTAL_ATTEMPTS) {
        window.alert(`You've lost! The lucky number was ${ANSWER}`);
        break;
    }

    // Accepting user input:
    guess = window.prompt(`Guess a number between ${MIN_NUMBER} and ${MAX_NUMBER} (Attempt #${attempts} of ${TOTAL_ATTEMPTS}):`);

    if (guess == null) break;

    else if (guess.trim().length == 0)  {
        window.alert("Please provide a number.");
        continue;
    }

    guess = Number(guess);
    console.log(guess, typeof guess);

    // Check if the input is a valid number:

    if(isNaN(guess)) { 
        window.alert("Please insert a valid number!");
        continue;
    } else if (guess < MIN_NUMBER || guess > MAX_NUMBER) {
        window.alert(`Invalid number (${guess}). Must be between ${MIN_NUMBER} and ${MAX_NUMBER}`);
        continue;
    } else {
        attempts++;

        if (guess < ANSWER) {
            window.alert("Number too low! Try higher!");
        } else if (guess > ANSWER) {
            window.alert("Number too high! Try lower!");
        } else {
            window.alert(`YOU'VE GUESSED IT! ${ANSWER} was the answer! Total Attempts : ${attempts}`);
            running = false;
        }
    }

}