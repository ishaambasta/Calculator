let currentInput ="";

const display = document.getElementById('display');

function appendNumber(number) {
    currentInput += number;
    updateDisplay();
}

function appendOperator(op) {
    if (currentInput === "" && op !== "-") return;
    currentInput += op;
    updateDisplay();
}

function clearDisplay() {
    currentInput ="";
    updateDisplay("0");
}

function deleteLast() {
    currentInput = currentInput.slice(0,-1);
    updateDisplay();
}

function calculateResult() { 
    try { 
        let expression = currentInput.replace(/%/g, '/100');
        let result = eval(expression);

        currentInput= result.toString();
        updateDisplay();
    }
    catch (error) {
        updateDisplay("Error");
        currentInput = "";
    }
}

function updateDisplay(value) {
    display.value = value || currentInput || "0";
}

