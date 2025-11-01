// TEMPERATURE CONVERSION PROGRAM


const textBox = document.getElementById("textBox");
const fahrenheitBtn = document.getElementById("fahrenheit");
const celsiusBtn = document.getElementById("celsius");
const result = document.getElementById("result");

let temp;

function convert() {

    if(fahrenheitBtn.checked) {
        console.log("Fahrenheit radio button is selected");
    } else if (celsiusBtn.checked) {
        console.log("Celsius radio button is selected");
    } else {
        console.log("No button was checked.");
    }
}