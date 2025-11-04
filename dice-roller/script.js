// DICE ROLLER PROGRAM

const imgsPerRow = 6;
const diceResult = document.getElementById("diceResult");
const diceImages = document.getElementById("diceImages");

function adjustImages() {
    const images = diceImages.getElementsByTagName("img");
    const numImages = images.length;
    const containerWidth = diceImages.offsetWidth

    console.log(containerWidth);
    
    if (numImages === 0) return;
    
    const divisor = Math.min(numImages, imgsPerRow);
    const imgWidth = Math.min(30, (100 / divisor) - 2);
    
    
    for(let i = 0; i < numImages; i++) {
        images[i].style.width = imgWidth + "%";
        images[i].style.margin = "5px";
        images[i].style.boxSizing = "border-box";
    }
    
    
}

function rollDice() {
    const numberOfDice = document.getElementById("numOfDice").value;

    const values = [];
    const images = [];

    for(let i = 0; i < numberOfDice; i++) {
        const diceNum = Math.floor((Math.random() * 6) + 1);
        console.log(diceNum);
        values.push(diceNum);
        images.push(`<img src="dice-images/dice-${diceNum}.svg" alt="Dice #${diceNum}">`);
    }

    diceResult.textContent = `Dice : ${values.join(" , ")}`;
    diceImages.innerHTML = images.join(" ");

    adjustImages()
}