

let tablePayroll = [];

function addEmployee() {
  const name = document.getElementById('js-inputName').value;
  const daysWorked = parseFloat(document.querySelector('.js-inputDaysWorked').value);
  const dailyRate = parseFloat(document.querySelector('.js-inputDailyRate').value);
  const deduction = parseFloat(document.querySelector('.js-inputDeduction').value);


  if (!name || !daysWorked || !dailyRate || !deduction) {
    alert("Invalid Information. Type again"); 
    clearAll();
  }

  else {
    const listEmployee = { name, daysWorked, dailyRate, deduction };
    tablePayroll.push(listEmployee);
    showPayroll();
    clearAll();
  }
}

function delEmployee() {
  const empNum = parseInt(document.querySelector('.js-numEmployee').value);

  if (!empNum || empNum < 1 || empNum > tablePayroll.length) {
    alert("Invalid Employee Number");
    clearAll();
  }
  else {
    tablePayroll.splice(empNum - 1, 1);
    document.getElementById('js-inputDelete').value = "";
    showPayroll();
  }
}

function delAllEmployee() {
  document.getElementById("deleteConfirm").innerHTML = "Clear all employees?";
  document.getElementById("js-deleteConfirm").returnValue = "cancel";
  document.getElementById("js-deleteConfirm").showModal();
}


function showPayroll() {
  const tableDiv = document.querySelector('.details');

  if (tablePayroll.length === 0) {
    tableDiv.innerHTML = `<p>No Employees. Type in information to add detail</p>`;
  }
  else {
    let tableHTML = `
    <table border="1" cellpadding="5" width="100%">
      <thead>
        <tr>
          <th>No.</th>
          <th>Employee Name</th>
          <th>Days Worked</th>
          <th>Daily Rate</th>
          <th>Gross Pay</th>
          <th>Deduction</th>
          <th>Net Pay</th>
        </tr>
      <thead>
    `;
    for (let i = 0; i < tablePayroll.length; i++) {
      let employee = tablePayroll[i];
      let gross = employee.daysWorked * employee.dailyRate;
      let netPay = gross - employee.deduction;

      tableHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${employee.name}</td>
        <td>${employee.daysWorked}</td>
        <td>${employee.dailyRate.toFixed(2)}</td>
        <td>${gross.toFixed(2)}</td>
        <td>${employee.deduction.toFixed(2)}</td>
        <td>${netPay.toFixed(2)}</td>
      </tr>
      `;
    }
    tableHTML += `</table>`;
    tableDiv.innerHTML = tableHTML;
  }
}

function clearAll() {
  document.getElementById('js-inputName').value = "";
  document.getElementById('js-inputDaysWorked').value = "";
  document.getElementById('js-inputDailyRate').value = "";
  document.getElementById('js-inputDeduction').value = "";
}

const dlgConfirm = document.getElementById("js-deleteConfirm");
const dlgAreYouSure = document.getElementById("js-deleteSure");
dlgConfirm.returnValue = "cancel";
dlgAreYouSure.returnValue = "no";


dlgConfirm.addEventListener("close", (e) => {
  const result = dlgConfirm.returnValue;
  const msg = document.getElementById("deleteConfirm").innerHTML;


  if (result === "confirm") {
    dlgAreYouSure.showModal();
  }
});

dlgAreYouSure.addEventListener("close", (e) => {
  const result = dlgAreYouSure.returnValue;
  const msg = document.getElementById("deleteConfirm").innerHTML;

  if (result === "yes") {
    if (msg === "Clear all employees?") {
      tablePayroll = [];
      showPayroll();
    }

    if (msg.startsWith("Delete Employee")) {
      let num = parseInt(msg.replace("Delete Employee #", "").replace("?", ""));
      tablePayroll.splice(num - 1, 1);
      showPayroll();
      document.getElementById('js-inputDelete').value = "";
    }
  }
});