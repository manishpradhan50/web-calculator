let runningTotal = 0;
let buffer = "0";
let displayBuffer = "0";
let previousOperator;

const screen = document.querySelector(".calDisp");

function buttonClick(value) {
  if (isNaN(value)) {
    handleSymbol(value);
  } else {
    handleNumber(value);
  }
  screen.innerText = displayBuffer;
}

function handleSymbol(symbol) {
  switch (symbol) {
    case "CLEAR":
      buffer = "0";
      displayBuffer = "0";
      runningTotal = 0;
      break;
    case "=":
      if (previousOperator === null) {
        return;
      }
      flushOperation(parseFloat(buffer));
      previousOperator = null;
      buffer = runningTotal.toString();
      displayBuffer = buffer;
      runningTotal = 0;
      break;
    case "←":
      if (buffer.length === 1) {
        buffer = "0";
      } else {
        buffer = buffer.substring(0, buffer.length - 1);
      }
      if (displayBuffer.length === 1) {
        displayBuffer = "0";
      } else {
        displayBuffer = displayBuffer.substring(0, displayBuffer.length - 1);
      }
      break;
    case ".":
      if (buffer.indexOf(".") === -1) {
        if (buffer === "0") {
          buffer = "0.";
        } else {
          buffer += ".";
        }
        displayBuffer += ".";
      }
      break;
    case "+":
    case "-":
    case "×":
    case "÷":
      handleMath(symbol);
      break;
  }
}

function handleMath(symbol) {
  if (buffer === "0") {
    return;
  }
  const floatBuffer = parseFloat(buffer);

  if (runningTotal === 0) {
    runningTotal = floatBuffer;
  } else {
    flushOperation(floatBuffer);
  }

  previousOperator = symbol;
  buffer = "0";
  displayBuffer += symbol;
}

function flushOperation(floatBuffer) {
  if (previousOperator === "+") {
    runningTotal += floatBuffer;
  } else if (previousOperator === "-") {
    runningTotal -= floatBuffer;
  } else if (previousOperator === "×") {
    runningTotal *= floatBuffer;
  } else if (previousOperator === "÷") {
    runningTotal /= floatBuffer;
  }
}

function handleNumber(numberString) {
  if (buffer === "0") {
    buffer = numberString;
  } else {
    buffer += numberString;
  }
  if (displayBuffer === "0") {
    displayBuffer = numberString;
  } else {
    displayBuffer += numberString;
  }
}

function init() {
  let buttons = document.querySelector(".calButtons");
  buttons.addEventListener("click", function (event) {
    if (event.target.classList.contains("calBt")) {
      buttonClick(event.target.innerText);
    }
  });

  // features

  // Add keyboard support
  document.addEventListener("keydown", function (event) {
    const key = event.key;
    let value;
    if (key >= "0" && key <= "9") {
      value = key;
    } else if (key === ".") {
      value = ".";
    } else if (key === "+") {
      value = "+";
    } else if (key === "-") {
      value = "-";
    } else if (key === "*") {
      value = "×";
    } else if (key === "/") {
      value = "÷";
    } else if (key === "Enter") {
      value = "=";
    } else if (key === "Backspace") {
      value = "←";
    } else if (key === "Escape" || key === "c" || key === "C") {
      value = "CLEAR";
    } else {
      return; // ignore other keys
    }

    // Find the corresponding button and add pressed class for animation
    const buttons = document.querySelectorAll(".calBt");
    buttons.forEach((button) => {
      if (button.innerText === value) {
        button.classList.add("pressed");
        setTimeout(() => {
          button.classList.remove("pressed");
        }, 100); // Remove after 100ms to match transition duration
      }
    });

    buttonClick(value);
  });
}

init();
