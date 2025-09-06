const display = document.getElementById("display");
const themeToggle = document.getElementById("toggle-theme");
const body = document.body;

function insert(value) {
  if (value === "√") {
    display.value += "√(";
  } else {
    display.value += value;
  }
}

function clearDisplay() {
  display.value = "";
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    let expr = display.value.replace(/√\(/g, "Math.sqrt(");
    expr = expr.replace(/%/g, "/100");
    display.value = eval(expr);
  } catch {
    display.value = "Error";
  }
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  themeToggle.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
});
