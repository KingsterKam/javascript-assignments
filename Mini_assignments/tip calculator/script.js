const form = document.querySelector("form");
const bill = document.getElementById("bill");
const percent = document.getElementById("percent");
const tip = document.getElementById("tipAmount");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  tip.innerText = bill.value * (percent.value / 100);
});
