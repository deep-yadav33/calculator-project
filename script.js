let display = document.getElementById('display');
let currentValue = '0';

function updateDisplay() {
    display.textContent = currentValue;
}

function appendNumber(number) {
    if (currentValue === '0' || currentValue === 'Error') {
        currentValue = number;
    } else {
        currentValue += number;
    }
    updateDisplay();
}

function appendOperator(operator) {
    if (currentValue === 'Error') {
        currentValue = '0';
    }
    const lastChar = currentValue[currentValue.length - 1];
    if (['+', '-', '*', '/'].includes(lastChar)) {
        currentValue = currentValue.slice(0, -1) + operator;
    } else {
        currentValue += operator;
    }
    updateDisplay();
}

function clearDisplay() {
    currentValue = '0';
    updateDisplay();
}

function deleteLast() {
    if (currentValue.length > 1) {
        currentValue = currentValue.slice(0, -1);
    } else {
        currentValue = '0';
    }
    updateDisplay();
}

function calculate() {
    try {
        currentValue = eval(currentValue).toString();
        updateDisplay();
    } catch (error) {
        currentValue = 'Error';
        updateDisplay();
    }
}
