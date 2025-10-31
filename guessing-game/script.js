// NUMBER GUESSING GAME

const MIN_NUMBER = 0;
const MAX_NUMBER = 100;

const ANSWER = Math.floor(Math.random() * (MAX_NUMBER - MIN_NUMBER + 1)) + MIN_NUMBER;

console.log(ANSWER)