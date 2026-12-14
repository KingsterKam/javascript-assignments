const form = document.querySelector("form");
const input = document.querySelector("input");
const button = document.querySelector("button");
const div = document.getElementById("firstDiv");
const tryDiv = document.getElementById("secondDiv");

const num = Math.floor(Math.random() * 10);
let tries = 0;

form.addEventListener("submit", function (e) {
  e.preventDefault();
  if (input.value > num) {
    div.innerText = "Go Lower";
    tries++;
  } else if (input.value < num) {
    div.innerText = "Go Higher";
    tries++;
  } else if (input.value == num) {
    div.innerText = "YOU WIN!!!";
    tries++;
    tryDiv.innerText = `Took ${tries} tries`;
    input.classList.add("hidden");
    button.classList.add("hidden");
  } else {
    div.innerText = "Not a valid number";
  }
  console.log("here");
});
