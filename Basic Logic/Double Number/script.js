const form = document.querySelector("form");
const input = document.querySelector("input");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  input.value = input.value * 2;
});
