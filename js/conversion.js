const conversionInput = document.querySelector('.js-conversionInput');
const resultInput = document.querySelector('.js-result');
const selectType = document.getElementById('js-selectScreen');

function conversion () {
  const conValue = parseFloat(conversionInput.value);
  const type = selectType.value;
  let conResult = 0;

  if (!conValue) {
    document.querySelector('js-conversionResult').innerHTML = "Invalid Value."; 
  }
  else {
    switch (type) {
      case "celToFah":
        conResult = ((conValue * 1.8) + 32).toFixed(2);
        document.querySelector(".js-conversionResult").innerHTML = `${conValue} Celsius = ${conResult} Fahrenheit`; // add the degrees symbol
        break;
      case "fahToCel":
        conResult = ((conValue - 32) / 1.8).toFixed(2);
        document.querySelector(".js-conversionResult").innerHTML = `${conValue} Fahrenheit = ${conResult} Celcius`;  // add the degrees symbol
        break;
      case "metToFeet":
        conResult = ((conValue * 3.28084).toFixed(2));
        document.querySelector(".js-conversionResult").innerHTML = `${conValue} Meters = ${conResult} Feet`;
        break;
      case "feetToMet":
        conResult = ((conValue * 0.3048).toFixed(2));
        document.querySelector(".js-conversionResult").innerHTML = `${conValue} Feet = ${conResult} Meters`;
        break;
      case "cmToInch":
        conResult = ((conValue / 2.54).toFixed(2));
        document.querySelector(".js-conversionResult").innerHTML = `${conValue} cm = ${conResult} inch`;
        break;
      case "inchToCm":
        conResult = ((conValue * 2.54).toFixed(2));
        document.querySelector(".js-conversionResult").innerHTML = `${conValue} inch = ${conResult} cm`;
        break;
      case "kmToMil":
        conResult = ((conValue / 1.609).toFixed(2));
        document.querySelector(".js-conversionResult").innerHTML = `${conValue} km = ${conResult} miles`;
        break;
      case "milToKm":
        conResult = ((conValue * 1.609).toFixed(2));
        document.querySelector(".js-conversionResult").innerHTML = `${conValue} miles = ${conResult} km`;
        break;
    }
    }
  }

  function clearConversion() {
  conversionInput.value = '';
  document.querySelector(".js-conversionResult").innerHTML = '';

}
 function conversionKeyDown(event) {
  if (event.key === 'Enter'){
    conversion();
  }  

 }
