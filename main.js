const numberInput = document.getElementById('number-input');
const billInput = document.getElementById('bill-input');
const errorMessageBill = document.getElementById('validateBillError');
const errorMessageNumber = document.getElementById('validateNumberError');

const tipPercentages = document.querySelectorAll('.tip-button');

const fivePercent = tipPercentages[0];
const tenPercent = tipPercentages[1];
const fifteenPercent = tipPercentages[2];
const twentyFivePercent = tipPercentages[3];
const fiftyPercent = tipPercentages[4];

const customTip = document.getElementById('custom-tip-button');

let currentlyActivePercent = document.querySelector('.tip-button.active');

const resetButton = document.getElementById('reset-button');
const amountPerPerson = document.getElementById('amount-per-person');
const totalPerPerson = document.getElementById('total-per-person');


function showErrorNumber () {
    let valueNumber = numberInput.value.trim();

    if (valueNumber === "") {
        errorMessageNumber.classList.remove("active");
    }  else if (Number(valueNumber) <= 0 || numberInput.validity.typeMismatch) {
        errorMessageNumber.classList.add("active");
        numberInput.style.backgroundColor = "#ffffff";
        numberInput.style.borderColor = "#ff6257";
        numberInput.style.borderWidth = "2px";
    }

    amountPerPerson.textContent = '$0.00';
    totalPerPerson.textContent = '$0.00';
}

function showErrorBill() {
    let valueBill = billInput.value.trim();

    if (valueBill === "") {
        errorMessageBill.classList.remove("active");
    } else if (Number(valueBill) <= 0 || billInput.validity.typeMismatch) {
        errorMessageBill.classList.add("active");
        billInput.style.backgroundColor = "#ffffff";
        billInput.style.borderColor = "#ff6257";
        billInput.style.borderWidth = "2px";
    }

    amountPerPerson.textContent = '$0.00';
    totalPerPerson.textContent = '$0.00';
}

function showErrorCustom() {
    let valueCustom = customTip.value.trim();

    if (Number(valueCustom) <= 0 || Number(valueCustom) >= 100) {
        customTip.style.borderColor = "#ff6257";
        customTip.style.borderWidth = '2px';
    } 

    amountPerPerson.textContent = '$0.00';
    totalPerPerson.textContent = '$0.00';
}

function successNumberInput() {
    errorMessageNumber.classList.remove("active");
    numberInput.style.borderColor = "#26c0ab";
    numberInput.style.borderWidth = '2px';
    numberInput.style.backgroundColor = "#f4fafb";

    calculation();
}

function successBillInput() {
    errorMessageBill.classList.remove("active");
    billInput.style.borderColor = "#26c0ab";
    billInput.style.borderWidth = '2px';
    billInput.style.backgroundColor = "#f4fafb";

    calculation();
}

function successCustomInput() {
    customTip.style.borderColor = "#26c0ab";
    customTip.style.borderWidth = '2px';

    calculation();
}

function setUpView() {
    numberInput.addEventListener("input", handleNumberInput);
    billInput.addEventListener("input", handleBillInput);
}

function handleNumberInput() {
    resetButton.classList.remove('disabled');

    const numberInputValue = Number(numberInput.value.trim());
    if(numberInputValue > 0) {
        successNumberInput();
    } else {
        showErrorNumber();
    }
}

function handleBillInput() {
    resetButton.classList.remove('disabled');

    const billInputValue = Number(billInput.value.trim());
    if(billInputValue >= 0) {
        successBillInput();
    } else {
        showErrorBill();
    }
}


function handleTipButtonClick(button) {
    tipPercentages.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    currentlyActivePercent = button;

    customTip.value = "";
    customTip.style.borderColor = "#f4fafb";
    customTip.style.borderWidth = "1px";

    calculation();
    resetButton.classList.remove("disabled");
}

tipPercentages.forEach(button => {
    button.addEventListener("click", () => handleTipButtonClick(button));
});

customTip.addEventListener("click", () => {

    amountPerPerson.textContent = '$0.00';
    totalPerPerson.textContent = '$0.00';

    if (currentlyActivePercent !== null) {
        currentlyActivePercent.classList.remove('active');
        currentlyActivePercent = null;
    }
});

customTip.addEventListener("input", handleCustomButtonInput);

function handleCustomButtonInput() {
    resetButton.classList.remove('disabled');

    let customTipValue = Number(customTip.value.trim());
    if (customTipValue > 0 && customTipValue < 100) {
        successCustomInput();
    } else {
        showErrorCustom();
    }

}

function handleReset() {
    resetButton.classList.add('disabled');

    billInput.value = "";
    billInput.style.borderColor = '#f4fafb';
    billInput.style.borderWidth = '1px';

    numberInput.value = "";
    numberInput.style.borderColor = '#f4fafb';
    numberInput.style.borderWidth = '1px';

    errorMessageBill.classList.remove('active');
    errorMessageNumber.classList.remove('active');

    if (currentlyActivePercent !== null) {
        currentlyActivePercent.classList.remove('active');
        currentlyActivePercent = null;
    }

    customTip.value = "";
    customTip.style.borderColor = '#f4fafb';
    customTip.style.borderWidth = '1px';

    amountPerPerson.textContent = "$0.00";
    totalPerPerson.textContent = "$0.00";
}

resetButton.addEventListener("click", handleReset);

function calculation() {
    let numberInputValue = Number(numberInput.value.trim());
    let billInputValue = Number(billInput.value.trim());
    let customTipValue = Number(customTip.value.trim());
    let tipValue = 0;

    if (currentlyActivePercent !== null) {
        tipValue = Number(currentlyActivePercent.textContent.replace('%',''));
    }

    let tipPercent = currentlyActivePercent ? tipValue : customTipValue;

    let amtPerPerson = (billInputValue * (tipPercent * 0.01) / numberInputValue);
    let totPerPerson = ((billInputValue + (billInputValue * (tipPercent * 0.01))) / numberInputValue);

    if (isNaN(amtPerPerson) || isNaN(totPerPerson)) {
        amountPerPerson.textContent = "$0.00";
        totalPerPerson.textContent = "$0.00";
    } 
    else if (numberInputValue <= 0 || billInputValue <= 0) { 
        amountPerPerson.textContent = "$0.00"; 
        totalPerPerson.textContent = "$0.00"; 
    } else {
        amountPerPerson.textContent = `$${amtPerPerson.toFixed(2)}`;
        totalPerPerson.textContent = `$${totPerPerson.toFixed(2)}`;
    }

}

setUpView();



