const taxInput = document.querySelector('.js-amountInput');


function taxCalculate() {
  const taxValue = parseFloat(taxInput.value);
  let taxResult = 0;

  if (!taxValue || taxValue < 0) {
        document.querySelector(".taxResult").innerHTML = `<b>Invalid Input!</b> Please Try Again`;
    } 
  else if (taxValue >= 0 && taxValue < 250000) {
        document.querySelector(".taxResult").innerHTML = `Income Tax: <b>0</b>`;
    }
  else if (taxValue >= 250000 && taxValue < 400000) {
        taxResult = ((taxValue - 250000) * .2).toFixed(2);
        document.querySelector(".taxResult").innerHTML = `Income Tax: <b>${taxResult}</b>`;
    }
  else if (taxValue >= 400000 && taxValue < 800000) {
        taxResult = (((taxValue- 400000) * .25) + 30000).toFixed(2);
        document.querySelector(".taxResult").innerHTML = `Income Tax: <b>${taxResult}</b>`;
    }
  else if (taxValue >= 800000 && taxValue < 2000000) {
        taxResult = (((taxValue - 800000) * .3) + 130000).toFixed(2);
        document.querySelector(".taxResult").innerHTML = `Income Tax: <b>${taxResult}</b>`;
    }
  else if (taxValue >= 2000000 && taxValue < 8000000) {
      taxResult = (((taxValue - 2000000) * .32) + 490000).toFixed(2);
        document.querySelector(".taxResult").innerHTML = `Income Tax: <b>${taxResult}</b>`;
    }
  else if (taxValue >= 8000000) {
      taxResult = (((taxValue - 8000000) * .35) + 2410000).toFixed(2);
      document.querySelector(".taxResult").innerHTML = `Income Tax: <b>${taxResult}</b>`;
    }
}


function taxKeyDown(event) {
  if (event.key === 'Enter') {
    taxCalculate();
  } 
}