// Calculator state
let display = '0';
let previousValue = null;
let operation = null;
let shouldResetDisplay = false;

// DOM elements
const displayElement = document.getElementById('display');

// Update display
function updateDisplay() {
    displayElement.textContent = display;
    displayElement.classList.remove('error');
}

// Handle number input
function handleNumber(num) {
    if (shouldResetDisplay) {
        display = num;
        shouldResetDisplay = false;
    } else {
        display = display === '0' ? num : display + num;
    }
    updateDisplay();
}

// Handle decimal point
function handleDecimal() {
    if (shouldResetDisplay) {
        display = '0.';
        shouldResetDisplay = false;
    } else if (!display.includes('.')) {
        display += '.';
    }
    updateDisplay();
}

// Handle operations
function handleOperation(op) {
    if (previousValue !== null && operation !== null && !shouldResetDisplay) {
        handleEquals();
    }
    previousValue = parseFloat(display);
    operation = op;
    shouldResetDisplay = true;
}

// Perform calculation
function calculate(a, b, op) {
    switch (op) {
        case '+':
            return a + b;
        case '-':
            return a - b;
        case '×':
            return a * b;
        case '÷':
            if (b === 0) {
                return 'Error';
            }
            return a / b;
        default:
            return b;
    }
}

// Handle equals
function handleEquals() {
    if (operation === null || previousValue === null) {
        return;
    }

    const currentValue = parseFloat(display);
    const result = calculate(previousValue, currentValue, operation);

    if (result === 'Error') {
        display = 'Error';
        displayElement.classList.add('error');
        previousValue = null;
        operation = null;
        shouldResetDisplay = true;
    } else {
        display = String(result);
        previousValue = null;
        operation = null;
        shouldResetDisplay = true;
    }

    updateDisplay();
}

// Handle clear (AC)
function handleClear() {
    display = '0';
    previousValue = null;
    operation = null;
    shouldResetDisplay = false;
    updateDisplay();
}

// Handle percentage
function handlePercentage() {
    const value = parseFloat(display);
    display = String(value / 100);
    updateDisplay();
}

// Handle toggle sign
function handleToggleSign() {
    if (display === '0' || display === 'Error') return;
    display = String(parseFloat(display) * -1);
    updateDisplay();
}

// Event listeners
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        const action = button.dataset.action;

        switch (action) {
            case 'number':
                handleNumber(button.dataset.number);
                break;
            case 'decimal':
                handleDecimal();
                break;
            case 'operator':
                handleOperation(button.dataset.operator);
                break;
            case 'equals':
                handleEquals();
                break;
            case 'clear':
                handleClear();
                break;
            case 'percentage':
                handlePercentage();
                break;
            case 'toggle-sign':
                handleToggleSign();
                break;
        }
    });
});

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') {
        handleNumber(e.key);
    } else if (e.key === '.') {
        handleDecimal();
    } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        const opMap = { '+': '+', '-': '-', '*': '×', '/': '÷' };
        handleOperation(opMap[e.key]);
    } else if (e.key === 'Enter' || e.key === '=') {
        handleEquals();
    } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
        handleClear();
    } else if (e.key === '%') {
        handlePercentage();
    }
});

// Initialize display
updateDisplay();