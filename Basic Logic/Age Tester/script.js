const form = document.querySelector("form");
const input = document.querySelector("input");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (Number(input.value) > 13 && Number(input.value) < 19) {
    console.log(true);
  } else {
    console.log(false);
  }
});
