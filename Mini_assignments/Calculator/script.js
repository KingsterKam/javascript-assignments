const input = document.querySelector("input");
const add = document.getElementById("add");
const subtract = document.getElementById("subtract");
const multiply = document.getElementById("multiply");
const divide = document.getElementById("divide");
const equal = document.getElementById("equal");
const form = document.querySelector("form");
const numbers = document.querySelectorAll("#num");
const decimal = document.getElementById("decimal");

const ops = {
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
  "/": (a, b) => a / b,
};
let equation = 0;
let symbol = "";

add.addEventListener("click", function (e) {
  e.preventDefault();
  if (Number(input.value)) {
    if (Number(equation) !== 0) {
      equation = ops[symbol](Number(equation), Number(input.value));
      symbol = "+";
    } else {
      equation = Number(input.value);
      symbol = "+";
    }
    input.value = "";
    console.log(equation);
  } else {
    window.alert("No words");
  }
});
subtract.addEventListener("click", function (e) {
  e.preventDefault();
  if (Number(input.value)) {
    if (Number(equation) !== 0) {
      equation = ops[symbol](Number(equation), Number(input.value));
      symbol = "-";
    } else {
      equation = Number(input.value);
      symbol = "-";
    }
    input.value = "";
    console.log(equation);
  } else {
    window.alert("No words");
  }
});
multiply.addEventListener("click", function (e) {
  e.preventDefault();
  if (Number(input.value)) {
    if (Number(equation) !== 0) {
      equation = ops[symbol](Number(equation), Number(input.value));
      symbol = "*";
    } else {
      equation = Number(input.value);
      symbol = "*";
    }
    input.value = "";
    console.log(equation);
  } else {
    window.alert("No words");
  }
});
divide.addEventListener("click", function (e) {
  e.preventDefault();
  if (Number(input.value)) {
    if (Number(equation) !== 0) {
      equation = ops[symbol](Number(equation), Number(input.value));
      symbol = "/";
    } else {
      equation = Number(input.value);
      symbol = "/";
    }
    input.value = "";
    console.log(equation);
  } else {
    window.alert("No words");
  }
});
equal.addEventListener("click", function (e) {
  e.preventDefault();
  if (Number(input.value)) {
    if (Number(equation) !== 0) {
      equation = ops[symbol](Number(equation), Number(input.value));
    } else {
      equation = Number(input.value);
    }
    input.value = "";
    console.log(equation);
  } else {
    window.alert("No words");
  }
  input.value = equation;
  equation = 0;
  input.classList.toggle("equaled");
});

numbers.forEach((number) => {
  number.addEventListener("click", (e) => {
    e.preventDefault();
    if (input.classList.contains("equaled")) {
      input.value = "";
      input.classList.toggle("equaled");
      input.value = input.value + number.textContent;
    } else {
      input.value = input.value + number.textContent;
    }
  });
});

decimal.addEventListener("click", (e) => {
  e.preventDefault();
  if (input.classList.contains("equaled")) {
    input.value = "";
    input.classList.toggle("equaled");
    input.value = input.value + decimal.textContent;
  } else {
    input.value = input.value + decimal.textContent;
  }
});
