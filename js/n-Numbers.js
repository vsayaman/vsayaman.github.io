const nInput = document.querySelector('.js-nInput');
const resultInput = document.querySelector('.js-result');


function calculation() {
  const n = parseInt(nInput.value);
  if (!n) {
    alert("Invalid input")
  }
  else {
    let sum = nSum(n);
    let avg = nAverage(n);
    let factorial = nFactorial(n);

    document.querySelector(".js-sumResult").innerHTML = `${sum}`;
    document.querySelector(".js-avgResult").innerHTML = `${avg}`;
    document.querySelector(".js-factorialResult").innerHTML = `${factorial}`;

  }
}



function nAverage(input) {
  let avg = 0;
  let total = 0;
  for (let i = 0; i <= input; i++ ) {
    total += i;
  }
  return (total / input).toFixed(2);
}

function nFactorial(input) {
  let factorial = 1;
  let i = 1;
  while (i <= input) {
    factorial *= i;
    i++;
  }
  return factorial;
}

function nSum(input) {
  let i = 1;
  let totalSum = 0;
  do {
    totalSum +=  i;
    i++;
  } while (i <= input);
  return totalSum;
}

/* function clearValues() {
  nInput.value = "";
  resultInput.innerHTML = "";

} */

function onKeyDown(event) {
  if (event.key === 'Enter') {
    calculation();
  }

}