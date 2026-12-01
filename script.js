let display = document.getElementById('display');

function appendNumber(num) {
  if (display.textContent === '0' || display.textContent === 'Error') {
    display.textContent = num;
  } else {
    display.textContent += num;
  }
}

function appendOperator(op) {
  let lastChar = display.textContent.slice(-1);
  if (['+', '-', '*', '/'].includes(lastChar)) {
    display.textContent = display.textContent.slice(0, -1) + op;
  } else {
    display.textContent += op;
  }
}

function clearDisplay() {
  display.textContent = '0';
}

function backspace() {
  if (display.textContent.length > 1) {
    display.textContent = display.textContent.slice(0, -1);
  } else {
    display.textContent = '0';
  }
}

function calculate() {
  try {
    display.textContent = eval(display.textContent);
  } catch {
    display.textContent = 'Error';
  }
}
