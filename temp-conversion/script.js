// TEMPERATURE CONVERSION PROGRAM


const textBox = document.getElementById("textBox");
const fahrenheitBtn = document.getElementById("fahrenheit");
const celsiusBtn = document.getElementById("celsius");
const result = document.getElementById("result");

function toFahrenheit(celsius) {
    return (celsius * (9 / 5) + 32).toFixed(1);
}

function toCelsius(fahrenheit) {
    return ((5 / 9) * (fahrenheit - 32)).toFixed(1);
}

function convert() {

    let temp = Number(textBox.value);

    if(fahrenheitBtn.checked) {
        result.textContent = `${temp}°C = ${toFahrenheit(temp)}°F`;
    } else if (celsiusBtn.checked) {
        result.textContent = `${temp}°F = ${toCelsius(temp)}°C`;
    } else {
        window.alert("You must select a unit first!")
        result.textContent = "Select a Unit";
    }
}