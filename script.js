const display = document.getElementById("display");

function appendToDisplay(input) {
  display.value += input;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    // eval() toma el string (ej: "2+2") y lo resuelve matemáticamente
    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
    setTimeout(clearDisplay, 1500);
  }
}
