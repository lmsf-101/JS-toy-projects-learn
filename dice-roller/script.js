// DICE ROLLER PROGRAM

function rollDice() {

    const numberOfDice = document.getElementById("numOfDice").value;
    const diceResult = document.getElementById("diceResult");
    const diceImages = document.getElementById("diceImages");
    const values = [];
    const images = [];

    for(let i = 0; i < numberOfDice; i++) {
        const diceNum = Math.floor((Math.random() * 6) + 1);
        console.log(`Dice #${i} : ${diceNum}`);
    }
}