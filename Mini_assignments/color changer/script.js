const colorButton = document.getElementById("getColor");
const inputs = document.getElementById("hides");
const toggleButton = document.getElementById("toggleColor");
const inputR = document.getElementById("r");
const inputG = document.getElementById("g");
const inputB = document.getElementById("b");
const color = document.getElementById("color");

colorButton.addEventListener("click", function (e) {
  e.preventDefault();
  if (!inputs.classList.contains("hidden")) {
    r = inputR.value;
    g = inputG.value;
    b = inputB.value;
  } else {
    r = Math.floor(Math.random() * 256);
    g = Math.floor(Math.random() * 256);
    b = Math.floor(Math.random() * 256);
  }
  document.body.style.backgroundColor = `rgb(${r},${g},${b})`;
  color.innerText = `rgb(${r},${g},${b})`;
});

toggleButton.addEventListener("click", function (e) {
  inputs.classList.toggle("hidden");
});
