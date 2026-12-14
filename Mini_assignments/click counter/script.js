const counter = document.querySelector("div");
const button = document.querySelector("button");
let num = 0;

button.addEventListener("click", function (e) {
  e.preventDefault();
  num++;
  counter.innerText = num;
});
